import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import fs from 'node:fs';
import crypto from 'node:crypto';
import {GoogleGenAI} from '@google/genai';

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

const app = express();
app.use(express.json({limit: '55mb'}));

function getApiKey(): string | null {
  const key = process.env.GEMINI_API_KEY?.trim();
  return key && key.length > 0 ? key : null;
}

function getAiClient(): GoogleGenAI {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error('MISSING_API_KEY');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function getDecisionsClient(): GoogleGenAI {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error('MISSING_API_KEY');
  }
  return new GoogleGenAI({
    apiKey,
    apiVersion: 'v1beta',
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function formatApiError(err: unknown): {status: number; error: string} {
  if (err instanceof Error && err.message === 'MISSING_API_KEY') {
    return {
      status: 503,
      error:
        'GEMINI_API_KEY is not configured. Please add your API key in Settings > Secrets.',
    };
  }
  const msg = err instanceof Error ? err.message : 'Unexpected server error.';
  if (msg.includes('API_KEY_INVALID') || msg.includes('PERMISSION_DENIED') || msg.includes('403')) {
    return {
      status: 403,
      error: 'The Gemini API key was rejected. Please verify it in Settings > Secrets.',
    };
  }
  if (msg.includes('RESOURCE_EXHAUSTED') || msg.includes('429')) {
    return {
      status: 429,
      error: 'Rate limit or quota reached. Please wait a moment and try again.',
    };
  }
  if (
    msg.toLowerCase().includes('timeout') ||
    msg.includes('DEADLINE_EXCEEDED') ||
    msg.includes('ETIMEDOUT') ||
    msg.includes('AbortError')
  ) {
    return {
      status: 504,
      error: 'AI processing timed out for this chunk. Please click Generate again to retry.',
    };
  }
  return {status: 500, error: msg.slice(0, 320)};
}

function cosineSimilarity(a: number[], b: number[]): number {
  const len = Math.min(a.length, b.length);
  if (len === 0) return 0;
  let dot = 0;
  let magA = 0;
  let magB = 0;
  for (let i = 0; i < len; i++) {
    dot += a[i] * b[i];
    magA += a[i] * a[i];
    magB += b[i] * b[i];
  }
  const denom = Math.sqrt(magA) * Math.sqrt(magB);
  return denom === 0 ? 0 : dot / denom;
}

// Bounded in-memory embedding cache to avoid re-embedding static curriculum items
const embeddingCache = new Map<string, number[]>();

function cacheEmbedding(key: string, vec: number[]) {
  if (embeddingCache.size >= 300) {
    const firstKey = embeddingCache.keys().next().value;
    if (firstKey) embeddingCache.delete(firstKey);
  }
  embeddingCache.set(key, vec);
}

app.get('/api/health', (_req, res) => {
  res.json({ok: true, configured: Boolean(getApiKey())});
});

// 1. Multi-Turn Tutor Chatbot + Optional Live Google Search Grounding
app.post('/api/ai/chat', async (req, res) => {
  try {
    const body = req.body as {
      model?: string;
      systemInstruction?: string;
      messages?: Array<{role: 'user' | 'assistant'; text: string}>;
      useSearch?: boolean;
    };

    const messages = Array.isArray(body.messages)
      ? body.messages
          .filter(
            (m) =>
              m &&
              (m.role === 'user' || m.role === 'assistant') &&
              typeof m.text === 'string' &&
              m.text.trim().length > 0,
          )
          .slice(-24)
      : [];

    if (messages.length === 0) {
      res.status(400).json({error: 'Please enter a message to send.'});
      return;
    }

    const useSearch = Boolean(body.useSearch);
    const requestedModel = body.model === 'gemini-3.5-flash-lite' ? 'gemini-3.5-flash-lite' : 'gemini-helium';
    // Search grounding runs on gemini-helium
    const model = useSearch ? 'gemini-helium' : requestedModel;

    const systemInstruction =
      typeof body.systemInstruction === 'string' && body.systemInstruction.trim()
        ? body.systemInstruction.trim().slice(0, 1200)
        : 'You are Nimo AI, a smart, clear, encouraging tutor for Ethiopian Grade 9–12 students. Explain ideas in plain language using short paragraphs or crisp bullet points, include one concrete example or formula when helpful, and never skip important facts.';

    const ai = getAiClient();

    const input =
      messages.length === 1
        ? messages[0].text.slice(0, 4000)
        : messages.map((m) =>
            m.role === 'user'
              ? {
                  type: 'user_input' as const,
                  content: [{type: 'text' as const, text: m.text.slice(0, 4000)}],
                }
              : {
                  type: 'model_output' as const,
                  content: [{type: 'text' as const, text: m.text.slice(0, 4000)}],
                },
          );

    const interaction = await ai.interactions.create({
      model,
      input,
      system_instruction: systemInstruction,
      ...(useSearch ? {tools: [{type: 'google_search' as const}]} : {}),
      store: false,
    });

    const sourcesMap = new Map<string, {url: string; title?: string}>();
    for (const step of interaction.steps ?? []) {
      if (step.type === 'model_output') {
        for (const block of step.content ?? []) {
          if (block.type === 'text') {
            for (const ann of block.annotations ?? []) {
              if (ann.type === 'url_citation' && ann.url && !sourcesMap.has(ann.url)) {
                sourcesMap.set(ann.url, {url: ann.url, title: ann.title});
              }
            }
          }
        }
      }
    }

    res.json({
      text: interaction.output_text ?? 'No response text was returned.',
      sources: Array.from(sourcesMap.values()).slice(0, 6),
      model,
    });
  } catch (err) {
    const formatted = formatApiError(err);
    res.status(formatted.status).json({error: formatted.error});
  }
});

// 2. Semantic & Multimodal Search & Match (gemini-embedding-2)
app.post('/api/ai/embed-search', async (req, res) => {
  try {
    const body = req.body as {
      query?: string;
      imageBase64?: string;
      imageMimeType?: string;
      items?: Array<{id: string; text: string}>;
    };

    const queryText = typeof body.query === 'string' ? body.query.trim().slice(0, 1200) : '';
    const imageBase64 = typeof body.imageBase64 === 'string' ? body.imageBase64.trim() : '';
    const imageMimeType =
      typeof body.imageMimeType === 'string' && body.imageMimeType.startsWith('image/')
        ? body.imageMimeType
        : 'image/jpeg';

    if (!queryText && !imageBase64) {
      res.status(400).json({error: 'Enter a search query or attach an image to match.'});
      return;
    }

    const items = Array.isArray(body.items)
      ? body.items
          .filter((i) => i && typeof i.id === 'string' && typeof i.text === 'string' && i.text.trim())
          .slice(0, 60)
      : [];

    if (items.length === 0) {
      res.json({results: []});
      return;
    }

    const ai = getAiClient();

    // Embed query (text + optional image for multimodal similarity search)
    const queryContents: Array<string | {inlineData: {data: string; mimeType: string}}> = [];
    if (queryText) queryContents.push(queryText);
    if (imageBase64) {
      queryContents.push({
        inlineData: {
          data: imageBase64,
          mimeType: imageMimeType,
        },
      });
    }

    const queryRes = await ai.models.embedContent({
      model: 'gemini-embedding-2',
      contents: queryContents.length === 1 ? queryContents[0] : queryContents,
    });
    const queryVec = queryRes.embeddings?.[0]?.values ?? [];
    if (queryVec.length === 0) {
      res.status(502).json({error: 'Could not compute query embedding.'});
      return;
    }

    // Determine which candidate items are not yet cached
    const missingItems = items.filter((item) => !embeddingCache.has(`${item.id}:${item.text.slice(0, 64)}`));
    if (missingItems.length > 0) {
      // gemini-embedding-2 returns a single embedding per request contents, so embed each item with bounded concurrency
      const concurrency = 8;
      for (let i = 0; i < missingItems.length; i += concurrency) {
        const chunk = missingItems.slice(i, i + concurrency);
        await Promise.all(
          chunk.map(async (item) => {
            const itemRes = await ai.models.embedContent({
              model: 'gemini-embedding-2',
              contents: item.text.slice(0, 500),
            });
            const vec = itemRes.embeddings?.[0]?.values;
            if (vec && vec.length > 0) {
              cacheEmbedding(`${item.id}:${item.text.slice(0, 64)}`, vec);
            }
          }),
        );
      }
    }

    const scored = items
      .map((item) => {
        const vec = embeddingCache.get(`${item.id}:${item.text.slice(0, 64)}`);
        const score = vec ? cosineSimilarity(queryVec, vec) : 0;
        return {id: item.id, score: Math.round(score * 1000) / 1000};
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 12);

    res.json({results: scored});
  } catch (err) {
    const formatted = formatApiError(err);
    res.status(formatted.status).json({error: formatted.error});
  }
});

// 3. Document & File Analysis (.pdf, .docx, .xlsx, .pptx, images, .txt)
app.post('/api/ai/analyze-doc', async (req, res) => {
  try {
    const body = req.body as {
      fileName?: string;
      mimeType?: string;
      dataBase64?: string;
      question?: string;
      task?: 'summary' | 'extract' | 'quiz' | 'qa';
    };

    const fileName = typeof body.fileName === 'string' ? body.fileName.slice(0, 160) : 'document';
    const mimeType = typeof body.mimeType === 'string' ? body.mimeType.trim() : '';
    const dataBase64 = typeof body.dataBase64 === 'string' ? body.dataBase64.trim() : '';
    const task = body.task ?? 'summary';
    const question = typeof body.question === 'string' ? body.question.trim().slice(0, 1200) : '';

    if (!dataBase64 || !mimeType) {
      res.status(400).json({error: 'Please upload a supported file (.pdf, .docx, .xlsx, .pptx, .txt, or image).'});
      return;
    }

    const allowedMimes = new Set([
      'application/pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.presentationml.presentation',
      'application/vnd.ms-powerpoint',
      'text/plain',
      'text/csv',
      'image/png',
      'image/jpeg',
      'image/webp',
    ]);

    if (!allowedMimes.has(mimeType)) {
      res.status(400).json({error: 'Unsupported file type. Upload PDF, Word, Excel, PowerPoint, TXT, CSV, or image.'});
      return;
    }

    let taskPrompt = 'Summarize the key points clearly for a Grade 9-12 student using bullet points.';
    if (task === 'extract') {
      taskPrompt =
        'Extract structured study data from this file: key definitions, formulas/equations, dates/numbers, and exam-relevant facts grouped cleanly by topic.';
    } else if (task === 'quiz') {
      taskPrompt =
        'Create 5 exam-style multiple-choice practice questions grounded strictly in this file, with options A-D, the correct answer, and a short explanation for each.';
    } else if (task === 'qa' && question) {
      taskPrompt = `Answer this student question strictly grounded in the attached file: "${question}". If the answer is not in the file, clearly say so.`;
    }

    const inputBlocks: Array<
      | {type: 'text'; text: string}
      | {type: 'image'; mime_type: string; data: string}
      | {type: 'document'; mime_type: string; data: string}
    > = [];

    if (mimeType === 'text/plain' || mimeType === 'text/csv') {
      const decoded = Buffer.from(dataBase64, 'base64').toString('utf-8').slice(0, 80000);
      inputBlocks.push({type: 'text', text: `File: ${fileName}\n\n${decoded}`});
    } else if (mimeType.startsWith('image/')) {
      inputBlocks.push({type: 'image', mime_type: mimeType, data: dataBase64});
    } else {
      inputBlocks.push({type: 'document', mime_type: mimeType, data: dataBase64});
    }

    inputBlocks.push({type: 'text', text: taskPrompt});

    const ai = getAiClient();
    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input: inputBlocks,
      system_instruction:
        'You are a careful academic study assistant helping Ethiopian Grade 9-12 students analyze textbooks, notes, worksheets, and slides. Ground every claim strictly in the attached document.',
      store: false,
    });

    res.json({
      analysis: interaction.output_text ?? 'No analysis returned.',
      fileName,
      task,
    });
  } catch (err) {
    const formatted = formatApiError(err);
    res.status(formatted.status).json({error: formatted.error});
  }
});

// 3b. Owner Textbook -> Structured Roadmap Course Generator (gemini-helium)
app.post('/api/ai/generate-course', async (req, res) => {
  try {
    const body = req.body as {
      fileName?: string;
      mimeType?: string;
      dataBase64?: string;
      grade?: number;
      subject?: string;
      unitTitle?: string;
    };

    const fileName = typeof body.fileName === 'string' ? body.fileName.slice(0, 160) : 'textbook-chapter';
    const mimeType = typeof body.mimeType === 'string' ? body.mimeType.trim() : '';
    const dataBase64 = typeof body.dataBase64 === 'string' ? body.dataBase64.trim() : '';
    const rawGrade = Number(body.grade);
    const grade: 9 | 10 | 11 | 12 =
      rawGrade === 9 || rawGrade === 10 || rawGrade === 11 || rawGrade === 12 ? rawGrade : 9;
    const subject = typeof body.subject === 'string' ? body.subject.trim().slice(0, 60) : '';
    const requestedUnitTitle =
      typeof body.unitTitle === 'string' ? body.unitTitle.trim().slice(0, 100) : '';

    if (!dataBase64 || !mimeType) {
      res.status(400).json({error: 'Upload a textbook chapter or study file first.'});
      return;
    }
    if (!subject) {
      res.status(400).json({error: 'Select a target subject before generating a roadmap unit.'});
      return;
    }

    const allowedMimes = new Set([
      'application/pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.presentationml.presentation',
      'application/vnd.ms-powerpoint',
      'text/plain',
      'text/csv',
      'image/png',
      'image/jpeg',
      'image/webp',
    ]);

    if (!allowedMimes.has(mimeType)) {
      res.status(400).json({error: 'Unsupported file type. Upload PDF, Word, Excel, PowerPoint, TXT, CSV, or image.'});
      return;
    }

    const inputBlocks: Array<
      | {type: 'text'; text: string}
      | {type: 'image'; mime_type: string; data: string}
      | {type: 'document'; mime_type: string; data: string}
    > = [];

    if (mimeType === 'text/plain' || mimeType === 'text/csv') {
      const decoded = Buffer.from(dataBase64, 'base64').toString('utf-8').slice(0, 80000);
      inputBlocks.push({type: 'text', text: `File: ${fileName}\n\n${decoded}`});
    } else if (mimeType.startsWith('image/')) {
      inputBlocks.push({type: 'image', mime_type: mimeType, data: dataBase64});
    } else {
      inputBlocks.push({type: 'document', mime_type: mimeType, data: dataBase64});
    }

    const promptText = [
      `Create 1 structured Ethiopian Grade ${grade} ${subject} roadmap unit strictly grounded in the attached file "${fileName}".`,
      requestedUnitTitle ? `Use this unit title: "${requestedUnitTitle}".` : 'Choose a clear, descriptive unit title from the file.',
      'Return ONLY valid JSON (no markdown fences, no commentary) matching this exact shape:',
      '{',
      '  "shortTitle": "Concise 2-4 word unit course label",',
      '  "description": "1 sentence describing what students master",',
      '  "unitTitle": "Clear unit title",',
      '  "unitSubtitle": "Short subtitle (5-9 words)",',
      '  "guideSummary": "2-3 sentence unit study guide summary",',
      '  "guideNotes": [{"term": "Key Term or Formula", "detail": "Concise definition or formula explanation"}],',
      '  "lessons": [',
      '    {',
      '      "title": "Lesson Title",',
      '      "shortLabel": "2-3 words",',
      '      "kind": "lesson",',
      '      "durationMin": 5,',
      '      "xp": 20,',
      '      "steps": [',
      '        {"type": "concept", "kicker": "Core Idea", "title": "...", "body": "...", "formula": "optional", "formulaLabel": "optional", "callout": "optional exam tip", "tipFromPip": "short encouraging tip"},',
      '        {"type": "mcq", "prompt": "...", "hint": "optional", "options": ["A", "B", "C", "D"], "correctIndex": 0, "explanation": "..."},',
      '        {"type": "true-false", "statement": "...", "correctAnswer": true, "explanation": "..."},',
      '        {"type": "fill-blank", "promptBefore": "...", "promptAfter": "...", "wordBank": ["word1", "word2", "word3", "word4"], "correctAnswer": "word1", "explanation": "..."},',
      '        {"type": "match-pairs", "prompt": "Match each term with its meaning", "pairs": [{"left": "...", "right": "..."}, {"left": "...", "right": "..."}, {"left": "...", "right": "..."}], "explanation": "..."}',
      '      ]',
      '    }',
      '  ]',
      '}',
      'Requirements:',
      '- Include 3 to 5 guideNotes.',
      '- Include 3 to 5 lessons. Make the final lesson "kind": "boss" and at least one lesson "kind": "practice".',
      '- Each lesson must have 3 to 5 varied interactive steps grounded strictly in the attached content.',
      '- For fill-blank, correctAnswer must appear verbatim inside wordBank.',
      '- For mcq, provide 4 distinct options and valid 0-based correctIndex.',
      '- For match-pairs, provide 3 to 4 pairs.',
    ].join('\n');

    inputBlocks.push({type: 'text', text: promptText});

    const ai = getAiClient();
    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input: inputBlocks,
      system_instruction:
        'You are an Ethiopian New Curriculum textbook author. Output strictly valid raw JSON with zero markdown formatting or extra text. Ground every fact, formula, and question strictly in the attached file.',
      store: false,
    });

    const rawText = (interaction.output_text ?? '').trim();
    const cleaned = rawText
      .replace(/^```(?:json)?\s*/i, '')
      .replace(/\s*```$/i, '')
      .trim();
    const firstBrace = cleaned.indexOf('{');
    const lastBrace = cleaned.lastIndexOf('}');
    if (firstBrace < 0 || lastBrace <= firstBrace) {
      res.status(502).json({error: 'The AI did not return structured JSON. Try a clearer chapter file or excerpt.'});
      return;
    }

    let parsed: Record<string, unknown>;
    try {
      parsed = JSON.parse(cleaned.slice(firstBrace, lastBrace + 1)) as Record<string, unknown>;
    } catch {
      res.status(502).json({error: 'Could not parse generated unit JSON. Please retry with a smaller chapter excerpt.'});
      return;
    }

    const accentBySubject: Record<string, 'green' | 'blue' | 'orange' | 'purple' | 'teal'> = {
      Biology: 'green',
      Chemistry: 'teal',
      Economics: 'orange',
      English: 'purple',
      Geography: 'teal',
      History: 'orange',
      Mathematics: 'blue',
      Physics: 'purple',
    };
    const accent = accentBySubject[subject] ?? 'blue';
    const subjectSlug = subject.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 12) || 'sub';
    const stamp = Date.now().toString(36).slice(-6);
    const courseId = `up-g${grade}-${subjectSlug}-${stamp}`;
    const unitId = `${courseId}-u1`;

    const asStr = (val: unknown, fallback: string, maxLen = 400): string => {
      if (typeof val !== 'string') return fallback;
      const trimmed = val.trim();
      return trimmed ? trimmed.slice(0, maxLen) : fallback;
    };

    const rawNotes = Array.isArray(parsed.guideNotes) ? parsed.guideNotes : [];
    const guideNotes = rawNotes
      .map((n) => {
        if (!n || typeof n !== 'object') return null;
        const rec = n as Record<string, unknown>;
        const term = asStr(rec.term, '', 80);
        const detail = asStr(rec.detail, '', 260);
        return term && detail ? {term, detail} : null;
      })
      .filter((x): x is {term: string; detail: string} => x !== null)
      .slice(0, 6);

    const rawLessons = Array.isArray(parsed.lessons) ? parsed.lessons : [];
    const lessons = rawLessons
      .map((rawL, lIdx) => {
        if (!rawL || typeof rawL !== 'object') return null;
        const rec = rawL as Record<string, unknown>;
        const rawSteps = Array.isArray(rec.steps) ? rec.steps : [];
        const steps = rawSteps
          .map((rawS, sIdx) => {
            if (!rawS || typeof rawS !== 'object') return null;
            const s = rawS as Record<string, unknown>;
            const stepId = `${unitId}-l${lIdx + 1}-s${sIdx + 1}`;
            const type = asStr(s.type, '', 20);

            if (type === 'concept') {
              const title = asStr(s.title, '', 120);
              const bodyText = asStr(s.body, '', 900);
              if (!title || !bodyText) return null;
              const step: Record<string, unknown> = {
                id: stepId,
                type: 'concept',
                kicker: asStr(s.kicker, 'Key Concept', 60),
                title,
                body: bodyText,
                tipFromPip: asStr(s.tipFromPip, 'Review this idea carefully before testing yourself!', 220),
              };
              const formula = asStr(s.formula, '', 180);
              const formulaLabel = asStr(s.formulaLabel, '', 80);
              const callout = asStr(s.callout, '', 260);
              if (formula) step.formula = formula;
              if (formulaLabel) step.formulaLabel = formulaLabel;
              if (callout) step.callout = callout;
              return step;
            }

            if (type === 'mcq') {
              const prompt = asStr(s.prompt, '', 420);
              const options = Array.isArray(s.options)
                ? s.options.map((o) => asStr(o, '', 180)).filter(Boolean).slice(0, 5)
                : [];
              if (!prompt || options.length < 2) return null;
              const idxRaw = Number(s.correctIndex);
              const correctIndex =
                Number.isInteger(idxRaw) && idxRaw >= 0 && idxRaw < options.length ? idxRaw : 0;
              const step: Record<string, unknown> = {
                id: stepId,
                type: 'mcq',
                prompt,
                options,
                correctIndex,
                explanation: asStr(s.explanation, 'Check the uploaded chapter for the supporting explanation.', 420),
              };
              const hint = asStr(s.hint, '', 180);
              if (hint) step.hint = hint;
              return step;
            }

            if (type === 'true-false') {
              const statement = asStr(s.statement, '', 360);
              if (!statement) return null;
              return {
                id: stepId,
                type: 'true-false',
                statement,
                correctAnswer: Boolean(s.correctAnswer),
                explanation: asStr(s.explanation, 'Verify this statement against the unit summary.', 420),
              };
            }

            if (type === 'fill-blank') {
              const promptBefore = asStr(s.promptBefore, '', 240);
              const promptAfter = asStr(s.promptAfter, '', 240);
              const correctAnswer = asStr(s.correctAnswer, '', 80);
              if (!correctAnswer || (!promptBefore && !promptAfter)) return null;
              const bankRaw = Array.isArray(s.wordBank)
                ? s.wordBank.map((w) => asStr(w, '', 80)).filter(Boolean)
                : [];
              const wordBank = Array.from(new Set([...bankRaw, correctAnswer])).slice(0, 6);
              return {
                id: stepId,
                type: 'fill-blank',
                promptBefore,
                promptAfter,
                wordBank,
                correctAnswer,
                explanation: asStr(s.explanation, `The correct term is "${correctAnswer}".`, 420),
              };
            }

            if (type === 'match-pairs') {
              const pairsRaw = Array.isArray(s.pairs) ? s.pairs : [];
              const pairs = pairsRaw
                .map((p, pIdx) => {
                  if (!p || typeof p !== 'object') return null;
                  const pr = p as Record<string, unknown>;
                  const left = asStr(pr.left, '', 120);
                  const right = asStr(pr.right, '', 180);
                  return left && right ? {id: `${stepId}-p${pIdx + 1}`, left, right} : null;
                })
                .filter((x): x is {id: string; left: string; right: string} => x !== null)
                .slice(0, 5);
              if (pairs.length < 2) return null;
              return {
                id: stepId,
                type: 'match-pairs',
                prompt: asStr(s.prompt, 'Match each term with its correct description.', 240),
                pairs,
                explanation: asStr(s.explanation, 'Great matching! These terms come straight from the chapter.', 420),
              };
            }

            return null;
          })
          .filter((x): x is Record<string, unknown> => x !== null)
          .slice(0, 7);

        if (steps.length === 0) return null;
        const kindRaw = asStr(rec.kind, 'lesson', 16);
        const kind: 'lesson' | 'practice' | 'boss' =
          kindRaw === 'boss' || kindRaw === 'practice' ? kindRaw : 'lesson';
        const durRaw = Number(rec.durationMin);
        const xpRaw = Number(rec.xp);

        return {
          id: `${unitId}-l${lIdx + 1}`,
          title: asStr(rec.title, `Lesson ${lIdx + 1}`, 120),
          shortLabel: asStr(rec.shortLabel, `Part ${lIdx + 1}`, 32),
          xp: Number.isFinite(xpRaw) ? Math.min(80, Math.max(10, Math.round(xpRaw))) : kind === 'boss' ? 40 : 20,
          durationMin: Number.isFinite(durRaw) ? Math.min(20, Math.max(3, Math.round(durRaw))) : 5,
          kind,
          steps,
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null)
      .slice(0, 6);

    if (lessons.length === 0) {
      res.status(502).json({error: 'No valid interactive lessons could be extracted. Try a text-rich textbook excerpt.'});
      return;
    }

    const unitTitle = requestedUnitTitle || asStr(parsed.unitTitle, fileName.replace(/\.[^.]+$/, ''), 100);
    const shortTitle = asStr(parsed.shortTitle, `${subject}: ${unitTitle}`.slice(0, 38), 44);
    const codePrefix = subject.slice(0, 4).toUpperCase().replace(/[^A-Z]/g, 'X');

    const course = {
      id: courseId,
      grade,
      subject,
      shortTitle,
      code: `${codePrefix}${grade}-${stamp.slice(0, 3).toUpperCase()}`,
      accent,
      textbookRef: `Uploaded textbook: ${fileName}`.slice(0, 120),
      description: asStr(parsed.description, `Interactive Grade ${grade} ${subject} unit generated from ${fileName}.`, 240),
      units: [
        {
          id: unitId,
          unitNumber: 1,
          title: unitTitle,
          subtitle: asStr(parsed.unitSubtitle, `Grade ${grade} ${subject} chapter study`, 120),
          color: accent,
          guideSummary: asStr(
            parsed.guideSummary,
            `Study notes and practice drills extracted from ${fileName}.`,
            500,
          ),
          guideNotes:
            guideNotes.length > 0
              ? guideNotes
              : [{term: unitTitle, detail: `Key ideas extracted from ${fileName}.`}],
          lessons,
        },
      ],
    };

    if (JSON.stringify(course).length > 240000) {
      res.status(413).json({error: 'Generated unit exceeds the Firestore size limit. Upload a shorter excerpt.'});
      return;
    }

    res.json({course});
  } catch (err) {
    const formatted = formatApiError(err);
    res.status(formatted.status).json({error: formatted.error});
  }
});

// 4. Sort, Score & Decide (gemini-decision-2 via Decisions API on v1beta)
app.post('/api/ai/decide', async (req, res) => {
  try {
    const body = req.body as {
      mode?: 'answer-rubric' | 'question-router';
      questionPrompt?: string;
      studentAnswer?: string;
      referenceHint?: string;
      text?: string;
    };

    const decisionsAi = getDecisionsClient();

    if (body.mode === 'question-router') {
      const text = typeof body.text === 'string' ? body.text.trim().slice(0, 4000) : '';
      if (!text) {
        res.status(400).json({error: 'Please enter a study question or note to categorize.'});
        return;
      }

      const result = await decisionsAi.decisions.create({
        model: 'gemini-decision-2',
        input: text,
        questions: {
          subject: {
            type: 'choice',
            instructions: 'Which Ethiopian Grade 9-12 subject best matches this text?',
            criteria: {
              biology: 'Cells, genetics, human systems, ecology, plants, or evolution.',
              chemistry: 'Atoms, periodic table, reactions, stoichiometry, acids/bases, or organic chemistry.',
              economics: 'Supply, demand, inflation, GDP, markets, banking, or trade.',
              math: 'Algebra, geometry, trigonometry, calculus, vectors, or probability.',
              other: 'General study habits, scheduling, or unrelated topics.',
              physics: 'Forces, motion, energy, waves, electricity, magnetism, or optics.',
            },
          },
          is_exam_relevant: {
            type: 'noul',
            instructions: 'Is this question or note directly useful for preparing for a high school exam?',
            criteria: {
              true_description: 'Contains testable concepts, formulas, definitions, or exam practice.',
              false_description: 'Casual chat, logistics, or unrelated text.',
            },
          },
          difficulty: {
            type: 'score',
            instructions: 'Rate the conceptual difficulty for a high school student.',
            criteria: [
              'Basic recall or simple definition.',
              'Straightforward concept or single-step problem.',
              'Multi-step application or combined concepts.',
              'Advanced exam synthesis or challenging proof.',
            ],
          },
        },
      });

      if (!result.answers) {
        res.status(400).json({error: 'Input could not be evaluated. Try rephrasing.'});
        return;
      }

      res.json({mode: 'question-router', answers: result.answers});
      return;
    }

    // Default: answer-rubric mode
    const questionPrompt =
      typeof body.questionPrompt === 'string' ? body.questionPrompt.trim().slice(0, 1500) : '';
    const studentAnswer =
      typeof body.studentAnswer === 'string' ? body.studentAnswer.trim().slice(0, 2500) : '';
    const referenceHint =
      typeof body.referenceHint === 'string' ? body.referenceHint.trim().slice(0, 1200) : '';

    if (!questionPrompt || !studentAnswer) {
      res.status(400).json({error: 'Please enter both the exam question and your answer.'});
      return;
    }

    const payload = {
      question: questionPrompt,
      student_answer: studentAnswer,
      ...(referenceHint ? {expected_key_point: referenceHint} : {}),
    };

    const result = await decisionsAi.decisions.create({
      model: 'gemini-decision-2',
      input: [{type: 'text', text: JSON.stringify(payload)}],
      questions: {
        is_correct: {
          type: 'noul',
          instructions:
            'Is `student_answer` fundamentally correct in response to `question` (and `expected_key_point` if provided)?',
          criteria: {
            true_description: 'Factually accurate and addresses what the question asks.',
            false_description: 'Contains major errors, misses the core point, or is blank/off-topic.',
          },
        },
        rubric_score: {
          type: 'score',
          instructions: 'Score `student_answer` on a 5-level high school exam rubric for `question`.',
          criteria: [
            'Off-topic, blank, or completely incorrect.',
            'Shows minimal awareness with major conceptual mistakes.',
            'Partially correct: right idea but missing key reasoning, steps, or units.',
            'Mostly correct: clear and accurate with only minor omissions.',
            'Complete, precise, exam-ready answer.',
          ],
        },
        next_step: {
          type: 'choice',
          instructions: 'Which study action should the student take next based on `student_answer`?',
          criteria: {
            mastered: 'Answer is strong and exam-ready; move to the next topic.',
            minor_gap: 'Mostly right; tighten wording, units, or one supporting step.',
            needs_review: 'Core concept is shaky; re-read the lesson before retrying.',
            off_topic: 'Response does not answer the question asked.',
          },
        },
      },
    });

    if (!result.answers) {
      res.status(400).json({error: 'Answer could not be scored. Try rephrasing.'});
      return;
    }

    res.json({mode: 'answer-rubric', answers: result.answers});
  } catch (err) {
    const formatted = formatApiError(err);
    res.status(formatted.status).json({error: formatted.error});
  }
});

// 5. Admin Textbook Importer (Google Drive fileId OR local base64 -> chunked outline + unit batches + 20-Q exam batches)
const drivePdfCache = new Map<string, {base64: string; mimeType: string; fileName: string; ts: number}>();
const uploadedTextbookCache = new Map<
  string,
  {base64: string; mimeType: string; fileName: string; ts: number}
>();

function setDrivePdfCache(key: string, value: {base64: string; mimeType: string; fileName: string}) {
  const now = Date.now();
  for (const [k, v] of drivePdfCache.entries()) {
    if (now - v.ts > 20 * 60 * 1000) drivePdfCache.delete(k);
  }
  if (drivePdfCache.size >= 3) {
    const oldest = drivePdfCache.keys().next().value;
    if (oldest) drivePdfCache.delete(oldest);
  }
  drivePdfCache.set(key, {...value, ts: now});
}

function setUploadedTextbookCache(value: {base64: string; mimeType: string; fileName: string}): string {
  const now = Date.now();
  for (const [k, v] of uploadedTextbookCache.entries()) {
    if (now - v.ts > 20 * 60 * 1000) uploadedTextbookCache.delete(k);
  }
  if (uploadedTextbookCache.size >= 4) {
    const oldest = uploadedTextbookCache.keys().next().value;
    if (oldest) uploadedTextbookCache.delete(oldest);
  }
  const token = crypto.randomUUID();
  uploadedTextbookCache.set(token, {...value, ts: now});
  return token;
}

async function fetchDriveFileAsBase64(
  fileId: string,
  bearerToken: string,
  fallbackName: string,
): Promise<{base64: string; mimeType: string; fileName: string}> {
  const cached = drivePdfCache.get(fileId);
  if (cached && Date.now() - cached.ts < 20 * 60 * 1000) {
    return {base64: cached.base64, mimeType: cached.mimeType, fileName: cached.fileName};
  }
  const safeId = encodeURIComponent(fileId);
  const metaResp = await fetch(
    `https://www.googleapis.com/drive/v3/files/${safeId}?fields=id,name,mimeType,size`,
    {headers: {Authorization: `Bearer ${bearerToken}`}},
  );
  if (!metaResp.ok) {
    throw new Error(`DRIVE_FETCH_${metaResp.status}`);
  }
  const meta = (await metaResp.json()) as {name?: string; mimeType?: string; size?: string};
  const fileMime = meta.mimeType || 'application/pdf';
  const fileName = meta.name || fallbackName || 'textbook.pdf';
  const sizeBytes = Number(meta.size || 0);
  if (sizeBytes > 32 * 1024 * 1024) {
    throw new Error('FILE_TOO_LARGE');
  }

  let dlUrl = `https://www.googleapis.com/drive/v3/files/${safeId}?alt=media`;
  let effectiveMime = fileMime;
  if (fileMime === 'application/vnd.google-apps.document') {
    dlUrl = `https://www.googleapis.com/drive/v3/files/${safeId}/export?mimeType=application/pdf`;
    effectiveMime = 'application/pdf';
  }
  const dlResp = await fetch(dlUrl, {headers: {Authorization: `Bearer ${bearerToken}`}});
  if (!dlResp.ok) {
    throw new Error(`DRIVE_DOWNLOAD_${dlResp.status}`);
  }
  const arrayBuf = await dlResp.arrayBuffer();
  const base64 = Buffer.from(arrayBuf).toString('base64');
  const entry = {base64, mimeType: effectiveMime, fileName};
  setDrivePdfCache(fileId, entry);
  return entry;
}

function repairTruncatedJson(slice: string): string {
  const stack: string[] = [];
  let inString = false;
  let escapeNext = false;

  for (let i = 0; i < slice.length; i++) {
    const ch = slice[i];
    if (escapeNext) {
      escapeNext = false;
      continue;
    }
    if (inString) {
      if (ch === '\\') escapeNext = true;
      else if (ch === '"') inString = false;
      continue;
    }
    if (ch === '"') {
      inString = true;
    } else if (ch === '{') {
      stack.push('}');
    } else if (ch === '[') {
      stack.push(']');
    } else if (ch === '}' || ch === ']') {
      if (stack[stack.length - 1] === ch) stack.pop();
    }
  }

  let repaired = slice.trimEnd();
  if (escapeNext) repaired = repaired.slice(0, -1);
  if (inString) repaired += '"';
  repaired = repaired.replace(/,\s*$/, '');
  while (stack.length > 0) {
    repaired += stack.pop();
  }
  return repaired;
}

function extractRawJsonObject(rawText: string): Record<string, unknown> | null {
  const cleaned = rawText
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
  const firstBrace = cleaned.indexOf('{');
  if (firstBrace < 0) return null;

  const lastBrace = cleaned.lastIndexOf('}');
  if (lastBrace > firstBrace) {
    try {
      return JSON.parse(cleaned.slice(firstBrace, lastBrace + 1)) as Record<string, unknown>;
    } catch {
      // Fall through to truncated-JSON repair
    }
  }

  try {
    return JSON.parse(repairTruncatedJson(cleaned.slice(firstBrace))) as Record<string, unknown>;
  } catch {
    return null;
  }
}

async function runFreeTierInteraction(
  ai: GoogleGenAI,
  inputBlocks: Array<
    | {type: 'text'; text: string}
    | {type: 'document'; mime_type: string; data: string}
  >,
  systemInstruction: string,
): Promise<string> {
  // Keep total fallback time safely under client 120s HTTP timeout
  const attempts: Array<{model: string; timeoutMs: number}> = [
    {model: 'gemini-helium', timeoutMs: 65000},
    {model: 'gemini-4-hydrogen', timeoutMs: 42000},
  ];
  let lastErr: unknown = null;
  for (const {model, timeoutMs} of attempts) {
    try {
      const interaction = await ai.interactions.create(
        {
          model,
          input: inputBlocks,
          system_instruction: systemInstruction,
          response_format: {
            type: 'text',
            mime_type: 'application/json',
          },
          generation_config: {
            thinking_level: 'low',
          },
          store: false,
        },
        {timeout_ms: timeoutMs},
      );
      const text = (interaction.output_text ?? '').trim();
      if (text) return text;
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr ?? new Error('AI model did not return content.');
}

app.post('/api/ai/import-textbook', async (req, res) => {
  try {
    const body = req.body as {
      action?: 'outline' | 'unit-batch' | 'roadmap' | 'exam-batch' | 'past-exam-batch';
      sourceToken?: string;
      fileId?: string;
      fileName?: string;
      mimeType?: string;
      dataBase64?: string;
      grade?: number;
      subject?: string;
      examYear?: string;
      examTitle?: string;
      targetCourseId?: string;
      startUnitIndex?: number;
      batchSize?: number;
      batchIndex?: number; // 0, 1, 2 for Q1-20, Q21-40, Q41-60
      unitsOutline?: Array<string | {unitNumber?: number; title?: string; subtitle?: string; pageHint?: string}>;
      existingPrompts?: string[];
    };

    const action =
      body.action === 'outline' ||
      body.action === 'unit-batch' ||
      body.action === 'exam-batch' ||
      body.action === 'past-exam-batch'
        ? body.action
        : 'roadmap';
    const gradeRaw = Number(body.grade);
    const grade = [9, 10, 11, 12].includes(gradeRaw) ? gradeRaw : 9;
    const subject = typeof body.subject === 'string' ? body.subject.trim().slice(0, 48) : '';
    const targetCourseId =
      typeof body.targetCourseId === 'string'
        ? body.targetCourseId.trim().replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64)
        : '';

    if (!subject) {
      res.status(400).json({error: 'Please select a subject before importing.'});
      return;
    }

    let fileName = typeof body.fileName === 'string' ? body.fileName.trim().slice(0, 160) : 'textbook.pdf';
    let mimeType = typeof body.mimeType === 'string' ? body.mimeType.trim() : 'application/pdf';
    let dataBase64 = typeof body.dataBase64 === 'string' ? body.dataBase64.trim() : '';
    let sourceToken = typeof body.sourceToken === 'string' ? body.sourceToken.trim() : '';

    if (!dataBase64 && sourceToken) {
      const cachedUpload = uploadedTextbookCache.get(sourceToken);
      if (cachedUpload && Date.now() - cachedUpload.ts < 20 * 60 * 1000) {
        dataBase64 = cachedUpload.base64;
        mimeType = cachedUpload.mimeType;
        fileName = cachedUpload.fileName;
      }
    }

    if (!dataBase64 && body.fileId && typeof body.fileId === 'string') {
      const authHeader = String(req.headers.authorization || '');
      const bearerToken = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
      if (!bearerToken) {
        res.status(401).json({error: 'Google Drive session expired. Please reconnect Google Drive.'});
        return;
      }
      try {
        const fetched = await fetchDriveFileAsBase64(body.fileId.trim(), bearerToken, fileName);
        dataBase64 = fetched.base64;
        mimeType = fetched.mimeType;
        fileName = fetched.fileName;
      } catch (err) {
        const code = err instanceof Error ? err.message : '';
        if (code === 'FILE_TOO_LARGE') {
          res.status(413).json({error: 'This PDF is larger than 32 MB. Please upload a smaller or split textbook PDF.'});
          return;
        }
        if (code.includes('401') || code.includes('403')) {
          res.status(401).json({error: 'Google Drive permission expired or denied. Click Connect Google Drive again.'});
          return;
        }
        res.status(502).json({error: 'Could not download the file from Google Drive. Verify it is a valid PDF and try again.'});
        return;
      }
    }

    if (!dataBase64) {
      res.status(400).json({error: 'Textbook session expired or missing file. Please re-select the PDF and click Generate.'});
      return;
    }

    if (!sourceToken || !uploadedTextbookCache.has(sourceToken)) {
      sourceToken = setUploadedTextbookCache({base64: dataBase64, mimeType, fileName});
    }

    const inputBlocks: Array<
      | {type: 'text'; text: string}
      | {type: 'document'; mime_type: string; data: string}
    > = [];

    if (mimeType === 'text/plain' || mimeType === 'text/csv') {
      const decoded = Buffer.from(dataBase64, 'base64').toString('utf-8').slice(0, 120000);
      inputBlocks.push({type: 'text', text: `Textbook file: ${fileName}\n\n${decoded}`});
    } else {
      inputBlocks.push({type: 'document', mime_type: mimeType, data: dataBase64});
    }

    const accentBySubject: Record<string, 'green' | 'blue' | 'orange' | 'purple' | 'teal'> = {
      Biology: 'green',
      Chemistry: 'teal',
      Economics: 'orange',
      English: 'purple',
      Geography: 'teal',
      History: 'orange',
      Mathematics: 'blue',
      Physics: 'purple',
    };
    const accent = accentBySubject[subject] ?? 'blue';
    const ai = getAiClient();
    const asStr = (v: unknown, fallback: string, maxLen: number): string => {
      if (typeof v !== 'string') return fallback;
      const t = v.trim();
      return t ? t.slice(0, maxLen) : fallback;
    };

    const slug = subject.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 16);
    const courseId = targetCourseId || `g${grade}-${slug}`;
    const colors: Array<'green' | 'blue' | 'orange' | 'purple' | 'teal'> = [
      accent,
      'teal',
      'blue',
      'purple',
      'orange',
      'green',
    ];

    const normalizeUnits = (rawUnits: unknown[], unitOffset: number) =>
      rawUnits
        .map((uRaw, localIdx) => {
          if (!uRaw || typeof uRaw !== 'object') return null;
          const u = uRaw as Record<string, unknown>;
          const parsedUnitNum = Number(u.unitNumber);
          const unitNumber =
            Number.isInteger(parsedUnitNum) && parsedUnitNum > 0
              ? parsedUnitNum
              : unitOffset + localIdx + 1;
          const unitId = `${courseId}-u${unitNumber}`;
          const unitColor = colors[(unitNumber - 1) % colors.length];
          const guideNotes = (Array.isArray(u.guideNotes) ? u.guideNotes : [])
            .map((gn) => {
              if (!gn || typeof gn !== 'object') return null;
              const g = gn as Record<string, unknown>;
              const term = asStr(g.term, '', 80);
              const detail = asStr(g.detail, '', 240);
              return term && detail ? {term, detail} : null;
            })
            .filter((x): x is {term: string; detail: string} => x !== null)
            .slice(0, 6);

          const lessons = (Array.isArray(u.lessons) ? u.lessons : [])
            .slice(0, 4)
            .map((lRaw, lIdx) => {
              if (!lRaw || typeof lRaw !== 'object') return null;
              const l = lRaw as Record<string, unknown>;
              const steps = (Array.isArray(l.steps) ? l.steps : [])
                .slice(0, 8)
                .map((sRaw, sIdx) => {
                  if (!sRaw || typeof sRaw !== 'object') return null;
                  const s = sRaw as Record<string, unknown>;
                  const stepId = `${unitId}-l${lIdx + 1}-s${sIdx + 1}`;
                  const type = asStr(s.type, '', 20);

                  if (type === 'concept') {
                    const variantRaw = asStr(s.variant, '', 20);
                    const variant =
                      variantRaw === 'definition' ||
                      variantRaw === 'formula' ||
                      variantRaw === 'trick' ||
                      variantRaw === 'example'
                        ? variantRaw
                        : undefined;
                    const workedSteps = Array.isArray(s.workedSteps)
                      ? s.workedSteps.map((ws) => asStr(ws, '', 280)).filter(Boolean).slice(0, 6)
                      : undefined;
                    const step: Record<string, unknown> = {
                      id: stepId,
                      type: 'concept',
                      kicker: asStr(s.kicker, `Grade ${grade} ${subject} · Unit ${unitNumber}`, 80),
                      title: asStr(s.title, 'Key Concept', 120),
                      body: asStr(s.body, '', 750),
                      tipFromPip: asStr(s.tipFromPip, 'Review this textbook point carefully before the quiz!', 220),
                    };
                    if (variant) step.variant = variant;
                    const tp = asStr(s.textbookPage, '', 60);
                    if (tp) step.textbookPage = tp;
                    const formula = asStr(s.formula, '', 360);
                    if (formula) step.formula = formula;
                    const formulaLabel = asStr(s.formulaLabel, '', 80);
                    if (formulaLabel) step.formulaLabel = formulaLabel;
                    const callout = asStr(s.callout, '', 260);
                    if (callout) step.callout = callout;
                    if (workedSteps && workedSteps.length > 0) step.workedSteps = workedSteps;
                    if (!step.body) return null;
                    return step;
                  }

                  if (type === 'mcq') {
                    const promptStr = asStr(s.prompt, '', 360);
                    const options = Array.isArray(s.options)
                      ? s.options.map((o) => asStr(o, '', 180)).filter(Boolean).slice(0, 4)
                      : [];
                    if (!promptStr || options.length < 2) return null;
                    const ci = Number(s.correctIndex);
                    return {
                      id: stepId,
                      type: 'mcq',
                      prompt: promptStr,
                      options,
                      correctIndex: Number.isInteger(ci) && ci >= 0 && ci < options.length ? ci : 0,
                      explanation: asStr(s.explanation, 'Check the textbook section for this unit.', 360),
                    };
                  }

                  if (type === 'true-false') {
                    const statement = asStr(s.statement, '', 320);
                    if (!statement) return null;
                    return {
                      id: stepId,
                      type: 'true-false',
                      statement,
                      correctAnswer: Boolean(s.correctAnswer),
                      explanation: asStr(s.explanation, 'Verify against the textbook unit summary.', 360),
                    };
                  }

                  if (type === 'fill-blank') {
                    const promptBefore = asStr(s.promptBefore, '', 220);
                    const promptAfter = asStr(s.promptAfter, '', 220);
                    const correctAnswer = asStr(s.correctAnswer, '', 80);
                    if (!correctAnswer || (!promptBefore && !promptAfter)) return null;
                    const bankRaw = Array.isArray(s.wordBank)
                      ? s.wordBank.map((w) => asStr(w, '', 80)).filter(Boolean)
                      : [];
                    return {
                      id: stepId,
                      type: 'fill-blank',
                      promptBefore,
                      promptAfter,
                      wordBank: Array.from(new Set([...bankRaw, correctAnswer])).slice(0, 5),
                      correctAnswer,
                      explanation: asStr(s.explanation, `The correct answer is "${correctAnswer}".`, 360),
                    };
                  }

                  if (type === 'match-pairs') {
                    const pairs = (Array.isArray(s.pairs) ? s.pairs : [])
                      .map((p, pIdx) => {
                        if (!p || typeof p !== 'object') return null;
                        const pr = p as Record<string, unknown>;
                        const left = asStr(pr.left, '', 100);
                        const right = asStr(pr.right, '', 160);
                        return left && right ? {id: `${stepId}-p${pIdx + 1}`, left, right} : null;
                      })
                      .filter((x): x is {id: string; left: string; right: string} => x !== null)
                      .slice(0, 4);
                    if (pairs.length < 2) return null;
                    return {
                      id: stepId,
                      type: 'match-pairs',
                      prompt: asStr(s.prompt, 'Match each item correctly.', 220),
                      pairs,
                      explanation: asStr(s.explanation, 'Great matching from the textbook!', 360),
                    };
                  }
                  return null;
                })
                .filter((x): x is Record<string, unknown> => x !== null);
              if (steps.length === 0) return null;
              const kindRaw = asStr(l.kind, 'lesson', 16);
              const kind: 'lesson' | 'practice' | 'boss' =
                kindRaw === 'boss' || kindRaw === 'practice' ? kindRaw : 'lesson';
              return {
                id: `${unitId}-l${lIdx + 1}`,
                title: asStr(l.title, `Lesson ${lIdx + 1}`, 120),
                shortLabel: asStr(l.shortLabel, `Part ${lIdx + 1}`, 28),
                xp: kind === 'boss' ? 35 : 25,
                durationMin: Math.min(10, Math.max(3, Number(l.durationMin) || 5)),
                kind,
                steps,
              };
            })
            .filter((x): x is NonNullable<typeof x> => x !== null);

          if (lessons.length === 0) return null;
          return {
            id: unitId,
            unitNumber,
            title: asStr(u.title, `Unit ${unitNumber}`, 120),
            subtitle: asStr(u.subtitle, `Grade ${grade} ${subject}`, 140),
            color: unitColor,
            guideSummary: asStr(u.guideSummary, `Textbook notes for Unit ${unitNumber}.`, 420),
            guideNotes: guideNotes.length > 0 ? guideNotes : [{term: `Unit ${unitNumber}`, detail: fileName}],
            lessons,
          };
        })
        .filter((x): x is NonNullable<typeof x> => x !== null);

    // Step A: Fast textbook table-of-contents outline
    if (action === 'outline') {
      const outlinePrompt = [
        `Inspect the attached Ethiopian Grade ${grade} ${subject} textbook "${fileName}" and extract its complete Table of Contents units.`,
        'Return ONLY raw valid JSON matching this schema:',
        '{',
        `  "shortTitle": "${subject} · G${grade}",`,
        '  "description": "1 concise sentence summarizing all textbook units",',
        '  "unitsOutline": [',
        '    {"unitNumber": 1, "title": "Exact Unit Title", "subtitle": "5-9 word summary", "pageHint": "pp. 1-24"}',
        '  ]',
        '}',
        'Include ALL units in the textbook (typically 4 to 8 units). Keep fields short and exact.',
      ].join('\n');

      inputBlocks.push({type: 'text', text: outlinePrompt});
      const rawText = await runFreeTierInteraction(
        ai,
        inputBlocks,
        'You are an Ethiopian MoE New Curriculum textbook indexer. Output ONLY valid raw JSON matching the exact schema.',
      );
      const parsed = extractRawJsonObject(rawText);
      const rawOutline = parsed && Array.isArray(parsed.unitsOutline) ? parsed.unitsOutline : [];
      const unitsOutline = rawOutline
        .slice(0, 10)
        .map((item, idx) => {
          if (!item || typeof item !== 'object') return null;
          const o = item as Record<string, unknown>;
          const title = asStr(o.title, '', 120);
          if (!title) return null;
          const num = Number(o.unitNumber);
          return {
            unitNumber: Number.isInteger(num) && num > 0 ? num : idx + 1,
            title,
            subtitle: asStr(o.subtitle, `Grade ${grade} ${subject}`, 120),
            pageHint: asStr(o.pageHint, '', 40),
          };
        })
        .filter((x): x is NonNullable<typeof x> => x !== null);

      if (unitsOutline.length === 0) {
        res.status(502).json({error: 'Could not detect the textbook units from this file. Verify it contains readable text.'});
        return;
      }

      res.json({
        sourceToken,
        shortTitle: asStr(parsed?.shortTitle, `${subject} · G${grade}`, 36),
        description: asStr(
          parsed?.description,
          `Complete Grade ${grade} ${subject} roadmap generated from ${fileName}.`,
          240,
        ),
        unitsOutline,
      });
      return;
    }

    // Step B: Chunked 1- or 2-unit batch generation (prevents timeouts on large MoE PDFs)
    if (action === 'unit-batch') {
      const startUnitIndex = Math.max(0, Number(body.startUnitIndex) || 0);
      const batchSize = Math.min(2, Math.max(1, Number(body.batchSize) || 2));
      const normalizedOutline = (Array.isArray(body.unitsOutline) ? body.unitsOutline : [])
        .map((item, idx) => {
          if (typeof item === 'string') {
            return {unitNumber: idx + 1, title: item.trim().slice(0, 120), subtitle: '', pageHint: ''};
          }
          if (!item || typeof item !== 'object') return null;
          const o = item as {unitNumber?: unknown; title?: unknown; subtitle?: unknown; pageHint?: unknown};
          const title = asStr(o.title, '', 120);
          if (!title) return null;
          const num = Number(o.unitNumber);
          return {
            unitNumber: Number.isInteger(num) && num > 0 ? num : idx + 1,
            title,
            subtitle: asStr(o.subtitle, '', 120),
            pageHint: asStr(o.pageHint, '', 40),
          };
        })
        .filter((x): x is NonNullable<typeof x> => x !== null);

      const targetSlice = normalizedOutline.slice(startUnitIndex, startUnitIndex + batchSize);
      if (targetSlice.length === 0) {
        res.status(400).json({error: 'No unit slice specified for generation.'});
        return;
      }

      const sliceListText = targetSlice
        .map(
          (u) =>
            `- Unit ${u.unitNumber}: ${u.title}${u.pageHint ? ` (${u.pageHint})` : ''}${u.subtitle ? ` — ${u.subtitle}` : ''}`,
        )
        .join('\n');

      const unitPrompt = [
        `Build ONLY the following ${targetSlice.length} unit(s) for Ethiopian Grade ${grade} ${subject} from the attached textbook "${fileName}":`,
        sliceListText,
        'Return ONLY raw valid JSON with this exact schema:',
        '{',
        '  "units": [',
        '    {',
        `      "unitNumber": ${targetSlice[0].unitNumber},`,
        '      "title": "Exact Unit Title from textbook",',
        '      "subtitle": "5-10 word summary",',
        '      "guideSummary": "2-3 sentence unit overview",',
        '      "guideNotes": [{"term": "Key Term", "detail": "Concise definition or formula"}],',
        '      "lessons": [',
        '        {',
        '          "title": "Lesson Title",',
        '          "shortLabel": "1-2 words",',
        '          "kind": "lesson",',
        '          "durationMin": 5,',
        '          "xp": 30,',
        '          "steps": [',
        '            {"type": "concept", "variant": "definition", "kicker": "Grade X Subject · Unit N", "textbookPage": "Textbook pp. X–Y", "title": "...", "body": "...", "callout": "key summary", "tipFromPip": "..."},',
        '            {"type": "concept", "variant": "formula", "kicker": "Key Formula & Rule", "textbookPage": "Textbook p. X", "title": "...", "body": "...", "formulaLabel": "...", "formula": "...", "tipFromPip": "..."},',
        '            {"type": "concept", "variant": "trick", "kicker": "Exam Shortcut", "textbookPage": "Textbook p. X", "title": "...", "body": "...", "callout": "mnemonic or trick", "tipFromPip": "..."},',
        '            {"type": "concept", "variant": "example", "kicker": "Textbook Worked Example", "textbookPage": "Textbook p. X", "title": "...", "body": "...", "workedSteps": ["Step 1...", "Step 2...", "Step 3..."], "tipFromPip": "..."},',
        '            {"type": "mcq", "prompt": "Question grounded directly in the textbook", "options": ["A", "B", "C", "D"], "correctIndex": 0, "explanation": "..."},',
        '            {"type": "fill-blank", "promptBefore": "...", "promptAfter": "...", "wordBank": ["w1", "w2", "w3", "w4"], "correctAnswer": "w1", "explanation": "..."}',
        '          ]',
        '        }',
        '      ]',
        '    }',
        '  ]',
        '}',
        'RULES:',
        `- Generate ONLY the ${targetSlice.length} requested unit(s) above with exact unitNumber values.`,
        '- Every unit MUST have 2 lessons (mark the 2nd lesson "kind": "boss").',
        '- Every lesson teaches: definition → formula/rule (when applicable) → exam shortcut → worked example with textbookPage → 2 quiz steps.',
        '- Ground every formula, example, and question strictly in the textbook.',
      ].join('\n');

      inputBlocks.push({type: 'text', text: unitPrompt});
      const rawText = await runFreeTierInteraction(
        ai,
        inputBlocks,
        'You are an Ethiopian MoE New Curriculum master textbook author. Output ONLY valid raw JSON matching the exact schema requested.',
      );
      const parsed = extractRawJsonObject(rawText);
      const units = parsed && Array.isArray(parsed.units)
        ? normalizeUnits(parsed.units.slice(0, 2), startUnitIndex)
        : [];

      if (units.length === 0) {
        res.status(502).json({
          error: `Could not build Unit ${targetSlice[0].unitNumber} from the textbook. Please retry.`,
        });
        return;
      }

      res.json({sourceToken, units});
      return;
    }

    if (action === 'roadmap') {
      const prompt = [
        `Build a complete Ethiopian Grade ${grade} ${subject} interactive roadmap strictly grounded in the attached textbook "${fileName}".`,
        'Return ONLY raw valid JSON (no markdown fences, no commentary) with this exact structure:',
        '{',
        '  "shortTitle": "Subject · G9",',
        '  "description": "1 concise sentence summarizing all units",',
        '  "units": [',
        '    {',
        '      "unitNumber": 1,',
        '      "title": "Exact Unit Title from textbook",',
        '      "subtitle": "5-10 word summary",',
        '      "guideSummary": "2-3 sentence unit overview",',
        '      "guideNotes": [{"term": "Key Term", "detail": "Concise definition or formula"}],',
        '      "lessons": [',
        '        {',
        '          "title": "Lesson Title",',
        '          "shortLabel": "1-2 words",',
        '          "kind": "lesson",',
        '          "durationMin": 5,',
        '          "xp": 30,',
        '          "steps": [',
        '            {"type": "concept", "variant": "definition", "kicker": "Grade X Subject · Unit N", "textbookPage": "Textbook pp. X–Y", "title": "...", "body": "...", "callout": "key summary", "tipFromPip": "..."},',
        '            {"type": "concept", "variant": "formula", "kicker": "Key Formula & Rule", "textbookPage": "Textbook p. X", "title": "...", "body": "...", "formulaLabel": "...", "formula": "...", "tipFromPip": "..."},',
        '            {"type": "concept", "variant": "trick", "kicker": "Exam Shortcut", "textbookPage": "Textbook p. X", "title": "...", "body": "...", "callout": "mnemonic or trick", "tipFromPip": "..."},',
        '            {"type": "concept", "variant": "example", "kicker": "Textbook Worked Example", "textbookPage": "Textbook p. X", "title": "...", "body": "...", "workedSteps": ["Step 1...", "Step 2...", "Step 3..."], "tipFromPip": "..."},',
        '            {"type": "mcq", "prompt": "Question grounded directly in the textbook", "options": ["A", "B", "C", "D"], "correctIndex": 0, "explanation": "..."},',
        '            {"type": "fill-blank", "promptBefore": "...", "promptAfter": "...", "wordBank": ["w1", "w2", "w3", "w4"], "correctAnswer": "w1", "explanation": "..."}',
        '          ]',
        '        }',
        '      ]',
        '    }',
        '  ]',
        '}',
        'CRITICAL QUALITY RULES:',
        '- Cover ALL major units from the textbook table of contents (typically 4 to 8 units).',
        '- Every unit must have 2 lessons (mark the last lesson of each unit "kind": "boss").',
        '- EVERY lesson MUST teach in this exact order: (1) definition, (2) formula/rule (when applicable), (3) trick/exam shortcut, (4) worked example taken from the textbook with numbered workedSteps[] and textbookPage, (5) 2 interactive quiz steps (mcq/true-false/fill-blank/match-pairs) taken from the textbook.',
        '- Correct any obvious textbook unit typos silently (e.g., µm vs mm). Never invent facts absent from the textbook.',
      ].join('\n');

      inputBlocks.push({type: 'text', text: prompt});
      const rawText = await runFreeTierInteraction(
        ai,
        inputBlocks,
        'You are an Ethiopian MoE New Curriculum master textbook author. Output ONLY valid raw JSON matching the exact schema requested. Keep copy crisp, accurate, and grounded in the attached textbook.',
      );
      const parsed = extractRawJsonObject(rawText);
      if (!parsed || !Array.isArray(parsed.units) || parsed.units.length === 0) {
        res.status(502).json({error: 'The AI did not return valid roadmap units. Try retrying or splitting the PDF.'});
        return;
      }

      const units = normalizeUnits(parsed.units.slice(0, 10), 0);

      if (units.length === 0) {
        res.status(502).json({error: 'No valid units could be built from this textbook.'});
        return;
      }

      const codePrefix = subject.slice(0, 3).toUpperCase().replace(/[^A-Z]/g, 'X');
      const course = {
        id: courseId,
        grade,
        subject,
        shortTitle: asStr(parsed.shortTitle, `${subject} · G${grade}`, 36),
        code: `${codePrefix}-${String(grade).padStart(2, '0')}`,
        accent,
        textbookRef: `MoE Textbook · ${fileName}`.slice(0, 120),
        description: asStr(
          parsed.description,
          `Complete Grade ${grade} ${subject} roadmap generated from ${fileName}.`,
          240,
        ),
        textbookVerified: true,
        units,
      };

      const serializedLen = JSON.stringify(course).length;
      if (serializedLen > 390000) {
        res.status(413).json({
          error: `Generated roadmap is ${Math.round(serializedLen / 1000)} KB (limit 390 KB). Split the textbook into fewer units and retry.`,
        });
        return;
      }

      res.json({sourceToken, course});
      return;
    }

    // Past / Old Exam Paper extraction batch (extracts real questions Q_start..Q_end + topic tags for Exam Mode & Practice)
    if (action === 'past-exam-batch') {
      const batchIndex = Math.min(4, Math.max(0, Number(body.batchIndex) || 0));
      const perBatch = 25;
      const qStart = batchIndex * perBatch + 1;
      const qEnd = qStart + perBatch - 1;
      const requestedYear = asStr(body.examYear, '', 40);
      const requestedTitle = asStr(body.examTitle, '', 120);
      const existingPrompts = Array.isArray(body.existingPrompts)
        ? body.existingPrompts.map((p) => asStr(p, '', 140)).filter(Boolean).slice(-60)
        : [];

      const pastPrompt = [
        `Inspect the uploaded Ethiopian Grade ${grade} ${subject} past/old exam paper "${fileName}".`,
        `Extract real multiple-choice questions numbered Q${qStart} through Q${qEnd} (or fewer if the paper ends earlier) faithfully from the paper.`,
        requestedYear ? `Exam year hint: ${requestedYear}.` : 'Detect the exam year if shown on the paper.',
        requestedTitle ? `Paper title hint: ${requestedTitle}.` : '',
        existingPrompts.length > 0
          ? `Do NOT repeat these already-extracted questions:\n- ${existingPrompts.join('\n- ')}`
          : '',
        'Return ONLY raw valid JSON (no markdown fences) matching this exact shape:',
        '{',
        '  "detectedTitle": "Clean exam paper title (e.g., ESSLCE Biology 2016 E.C.)",',
        '  "detectedYear": "2016 E.C.",',
        '  "hasMore": false,',
        '  "questions": [',
        '    {',
        '      "prompt": "Exact question stem from the exam paper",',
        '      "options": ["Choice A", "Choice B", "Choice C", "Choice D"],',
        '      "correctIndex": 0,',
        '      "topic": "Short 2-4 word topic name (e.g., Cell Biology)",',
        '      "trick": "1-sentence exam tip or rule tested by this question",',
        '      "textbookRef": "Topic / Q# reference",',
        '      "explanation": "Clear step-by-step explanation of why the correct option wins"',
        '    }',
        '  ]',
        '}',
        `Rules: Extract up to ${perBatch} distinct questions from Q${qStart}–Q${qEnd}. Set "hasMore": true ONLY if the attached paper clearly has additional unread questions numbered beyond Q${qEnd}. If a paper has non-MCQ items, convert them cleanly into rigorous 4-option MCQs preserving the original problem.`,
      ]
        .filter(Boolean)
        .join('\n');

      inputBlocks.push({type: 'text', text: pastPrompt});
      const rawText = await runFreeTierInteraction(
        ai,
        inputBlocks,
        'You are an Ethiopian National Exam digitizer and master tutor. Output ONLY valid raw JSON extracting real past-paper questions accurately with solved explanations and topic tags.',
      );
      const parsed = extractRawJsonObject(rawText);
      const rawQs = parsed && Array.isArray(parsed.questions) ? parsed.questions : [];
      const examSlug = subject.toLowerCase().replace(/[^a-z0-9]+/g, '').slice(0, 8);
      const questions = rawQs
        .slice(0, perBatch)
        .map((qRaw, idx) => {
          if (!qRaw || typeof qRaw !== 'object') return null;
          const q = qRaw as Record<string, unknown>;
          const promptStr = asStr(q.prompt, '', 480);
          const options = Array.isArray(q.options)
            ? q.options.map((o) => asStr(o, '', 220)).filter(Boolean).slice(0, 5)
            : [];
          if (!promptStr || options.length < 2) return null;
          const ci = Number(q.correctIndex);
          return {
            id: `past-g${grade}${examSlug}-q${qStart + idx}`,
            prompt: promptStr,
            options,
            correctIndex: Number.isInteger(ci) && ci >= 0 && ci < options.length ? ci : 0,
            topic: asStr(q.topic, `${subject} Past Paper`, 48),
            trick: asStr(q.trick, '', 220),
            textbookRef: asStr(q.textbookRef, `${subject} · Q${qStart + idx}`, 80),
            explanation: asStr(q.explanation, 'Review the underlying concept from your textbook notes.', 420),
          };
        })
        .filter((x): x is NonNullable<typeof x> => x !== null);

      if (questions.length === 0) {
        res.status(502).json({
          error:
            batchIndex === 0
              ? 'Could not extract readable exam questions from this file. Try a clearer PDF or text file.'
              : 'No additional questions found past the previous batch.',
        });
        return;
      }

      res.json({
        sourceToken,
        detectedTitle: requestedTitle || asStr(parsed?.detectedTitle, `${subject} Past Exam Paper`, 110),
        detectedYear: requestedYear || asStr(parsed?.detectedYear, 'Past Paper', 32),
        hasMore: Boolean(parsed?.hasMore) && questions.length >= 18 && batchIndex < 3,
        questions,
        batchIndex,
      });
      return;
    }

    // action === 'exam-batch' (generates 20 original textbook-aligned MCQs per call -> 3 calls = 60 questions)
    const batchIndex = Math.min(2, Math.max(0, Number(body.batchIndex) || 0));
    const qStart = batchIndex * 20 + 1;
    const qEnd = qStart + 19;
    const unitsOutline = Array.isArray(body.unitsOutline)
      ? body.unitsOutline
          .map((u) =>
            typeof u === 'string'
              ? asStr(u, '', 120)
              : u && typeof u === 'object'
                ? asStr((u as {title?: string}).title, '', 120)
                : '',
          )
          .filter(Boolean)
          .slice(0, 12)
      : [];
    const existingPrompts = Array.isArray(body.existingPrompts)
      ? body.existingPrompts.map((p) => asStr(p, '', 140)).filter(Boolean).slice(-40)
      : [];

    const examPrompt = [
      `Write EXACTLY 20 original multiple-choice exam questions (numbered Q${qStart}–Q${qEnd} out of a 60-question Grade ${grade} ${subject} textbook exam) strictly grounded in the attached textbook "${fileName}".`,
      unitsOutline.length > 0 ? `Textbook units: ${unitsOutline.join(' | ')}` : '',
      batchIndex === 0
        ? 'Focus primarily on the FIRST third of the textbook units.'
        : batchIndex === 1
          ? 'Focus primarily on the MIDDLE third of the textbook units.'
          : 'Focus primarily on the FINAL third of the textbook units (plus synthesis calculations).',
      existingPrompts.length > 0
        ? `Do NOT duplicate these already-written questions:\n- ${existingPrompts.join('\n- ')}`
        : '',
      'Return ONLY raw valid JSON (no markdown fences) matching this exact shape:',
      '{',
      '  "questions": [',
      '    {',
      '      "prompt": "Clear original exam question grounded in textbook facts/examples",',
      '      "options": ["Choice A", "Choice B", "Choice C", "Choice D"],',
      '      "correctIndex": 0,',
      '      "textbookRef": "Unit N · p. X",',
      '      "explanation": "Concise step-by-step explanation citing the textbook rule or formula"',
      '    }',
      '  ]',
      '}',
      'Rules: Exactly 20 questions, 4 distinct options each, accurate 0-based correctIndex, vary correctIndex across 0/1/2/3.',
    ]
      .filter(Boolean)
      .join('\n');

    inputBlocks.push({type: 'text', text: examPrompt});
    const rawText = await runFreeTierInteraction(
      ai,
      inputBlocks,
      'You are an Ethiopian National Exam writer. Produce ONLY valid raw JSON containing 20 rigorous textbook-matched MCQs with textbookRef citations and step-by-step explanations.',
    );
    const parsed = extractRawJsonObject(rawText);
    const rawQs = parsed && Array.isArray(parsed.questions) ? parsed.questions : [];
    const examSlug = subject.toLowerCase().replace(/[^a-z0-9]+/g, '').slice(0, 8);
    const questions = rawQs
      .slice(0, 20)
      .map((qRaw, idx) => {
        if (!qRaw || typeof qRaw !== 'object') return null;
        const q = qRaw as Record<string, unknown>;
        const promptStr = asStr(q.prompt, '', 400);
        const options = Array.isArray(q.options)
          ? q.options.map((o) => asStr(o, '', 200)).filter(Boolean).slice(0, 4)
          : [];
        if (!promptStr || options.length < 2) return null;
        const ci = Number(q.correctIndex);
        return {
          id: `g${grade}${examSlug}-q${qStart + idx}`,
          prompt: promptStr,
          options,
          correctIndex: Number.isInteger(ci) && ci >= 0 && ci < options.length ? ci : 0,
          textbookRef: asStr(q.textbookRef, `Grade ${grade} ${subject} Textbook`, 80),
          explanation: asStr(q.explanation, 'Review the referenced unit in the textbook.', 380),
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    if (questions.length < 10) {
      res.status(502).json({error: `Batch ${batchIndex + 1} returned too few valid questions (${questions.length}). Please retry.`});
      return;
    }

    res.json({sourceToken, questions, batchIndex});
  } catch (err) {
    const formatted = formatApiError(err);
    res.status(formatted.status).json({error: formatted.error});
  }
});

async function startServer() {
  if (!isProduction) {
    // Self-destruct any stale dev-sw.js previously registered in user browsers
    app.get('/dev-sw.js', (_req, res) => {
      res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
      res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
      res.send(
        `self.addEventListener('install',()=>self.skipWaiting());` +
          `self.addEventListener('activate',(e)=>{e.waitUntil((async()=>{` +
          `const ks=await caches.keys();await Promise.all(ks.map((k)=>caches.delete(k)));` +
          `await self.registration.unregister();` +
          `const cs=await self.clients.matchAll({type:'window'});` +
          `cs.forEach((c)=>c.navigate(c.url));` +
          `})());});`,
      );
    });
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    if (fs.existsSync(distDir)) {
      app.use(
        express.static(distDir, {
          setHeaders(res, filePath) {
            if (
              filePath.endsWith('index.html') ||
              filePath.endsWith('sw.js') ||
              filePath.endsWith('manifest.webmanifest')
            ) {
              res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
            }
          },
        }),
      );
      app.use((req, res, next) => {
        if (req.path.startsWith('/api/')) return next();
        res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Nimo server listening on http://0.0.0.0:${PORT}`);
  });
}

void startServer();
