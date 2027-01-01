import {Course} from '../types';

export const GRADE_9_HISTORY_TEXTBOOK: Course = {
  "id": "g9-hist",
  "grade": 9,
  "subject": "History",
  "shortTitle": "History · G9",
  "code": "HIST-09",
  "accent": "orange",
  "textbookRef": "MoE New Curriculum (Aug 2023) · Grade 9 History Student Textbook (pp. 1–210)",
  "description": "Full section-by-section Grade 9 Ethiopian New Curriculum History built directly from the 210-page student textbook — every section, sub-section, key term, Ethiopian state, unit summary, and review question.",
  "textbookVerified": true,
  "units": [
    {
      "id": "g9-hist-u1",
      "unitNumber": 1,
      "title": "The Discipline of History and Human Evolution",
      "subtitle": "Sections 1.1–1.5: Complete textbook lessons & review (pp. 1–21)",
      "color": "green",
      "guideSummary": "Prehistory refers to the long period before writing was invented, whereas history studies the human past starting with written records (~5,500 years ago). Historiography traces how historical knowledge is produced from verified primary and secondary sources, organized using calendars and timelines. Two theories explain human origins (creationist and evolutionist), with Ethiopia and East Africa providing the richest fossil record. Human tool-making evolved across the Paleolithic, Mesolithic, and Neolithic ages, laying the foundation for agriculture and early states.",
      "guideNotes": [
        {
          "term": "Istoria & Prehistory",
          "detail": "Greek 'Istoria' means inquiry. Prehistory precedes writing (~5,500 years ago); history begins with written records."
        },
        {
          "term": "Fact vs. Opinion",
          "detail": "A historical fact can be proved with evidence; an opinion is a writer's personal viewpoint that cannot be proved."
        },
        {
          "term": "Historiography",
          "detail": "Oldest written history: China (before 1000 BC). Herodotus = 'father of history'; Leopold von Ranke = 'father of modern historiography'; Ethiopian academic history = 1960s."
        },
        {
          "term": "Primary vs. Secondary Sources",
          "detail": "Primary: original contemporary evidence (artifacts, Enudybis coins, inscriptions, diaries, archives). Secondary: derived accounts (textbooks, articles, biographies, oral traditions)."
        },
        {
          "term": "Dating & Calendars",
          "detail": "Decade = 10 yrs; century = 100 yrs; millennium = 1,000 yrs. Ethiopian calendar lags 7–8 yrs behind Gregorian (BC/AD). Islamic calendar starts at Hijra (622 AD, BH/AH)."
        },
        {
          "term": "Hominid Fossils in Ethiopia",
          "detail": "Aramis (Ardipithecus ramidus, 4.4M yrs), Hadar (Lucy/Dinkinesh, 3.18M yrs), Bouri (A. garhi, 2.5M yrs), Bodo (Homo, 0.64M yrs), plus Homo habilis, erectus & sapiens."
        },
        {
          "term": "Three Stone Ages",
          "detail": "Paleolithic (to 9000 BC: hand-axes, caves, fire, language), Mesolithic (9000–8000 BC: transitional tools), Neolithic (8000–4000 BC: agriculture, sedentary life, pottery)."
        },
        {
          "term": "State Features & Theories",
          "detail": "5 features: population, territory, government, sovereignty, recognition. Theories: religion (theocratic), agricultural surplus/elites, trade control, and war/conflict."
        }
      ],
      "lessons": [
        {
          "id": "g9-hist-u1-s1",
          "title": "1.1 Meaning of Prehistory and History",
          "shortLabel": "1.1 Meaning",
          "xp": 30,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-1-1-c1",
              "type": "concept",
              "kicker": "Section 1.1 · Meaning",
              "title": "Prehistory vs. History",
              "body": "The word history comes from the Greek 'Istoria,' meaning inquiry or an account of one's inquiries. Historians say history began about 5,500 years ago when people first invented writing. Prehistory covers the much longer distant past before writing existed, studied by archaeologists and anthropologists using physical clues.",
              "variant": "definition",
              "textbookPage": "pp. 2",
              "tipFromPip": "Remember: writing is the dividing line between prehistory and history!",
              "formula": "Prehistory  →  (Invention of writing, ~5,500 yrs ago)  →  History",
              "formulaLabel": "Dividing Line"
            },
            {
              "id": "h9-1-1-c2",
              "type": "concept",
              "kicker": "Section 1.1 · Critical Skill",
              "title": "Human–Environment Link & Fact vs. Opinion",
              "body": "History studies human interaction, civilizations, technology, and how people interacted with the natural environment in the past to meet primary needs (food, shelter, clothing). A historical fact can be proved with supporting evidence, whereas an opinion is a writer's belief or viewpoint that cannot be proved.",
              "variant": "trick",
              "textbookPage": "pp. 2–3",
              "tipFromPip": "On exams, ask: can this statement be proved with evidence? If yes, it is a fact.",
              "callout": "Fact: provable by evidence  |  Opinion: personal viewpoint (history is NOT novel writing or opinion)."
            },
            {
              "id": "h9-1-1-q1",
              "type": "true-false",
              "statement": "History studies events only from the distant past before people invented writing.",
              "correctAnswer": false,
              "explanation": "That defines prehistory. History mainly studies the past beginning from when writing and recording started (~5,500 years ago)."
            },
            {
              "id": "h9-1-1-q2",
              "type": "mcq",
              "prompt": "What does the Greek word 'Istoria' mean?",
              "options": [
                "Storytelling",
                "Inquiry or an account of one's inquiries",
                "Written law",
                "Ancient ruins"
              ],
              "correctIndex": 1,
              "explanation": "History derives from the Greek word 'Istoria,' meaning 'inquiry' or 'an account of one's inquiries.'"
            }
          ]
        },
        {
          "id": "g9-hist-u1-s2",
          "title": "1.2.1 The Importance of History",
          "shortLabel": "1.2.1 Why History",
          "xp": 25,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-1-2a-c1",
              "type": "concept",
              "kicker": "Section 1.2.1 · Value",
              "title": "Why We Study History",
              "body": "History is a branch of social science examining past political, economic, social, and cultural changes. It helps us know the past, understand the present, and foresee future developments. It also builds understanding of democratic principles, nationalism, national and international issues, and provides a sense of identity.",
              "variant": "definition",
              "textbookPage": "pp. 3–4",
              "tipFromPip": "Connect the three time anchors: know past → understand present → shape future.",
              "formula": "Past (causes)  →  Present (understanding)  →  Future (informed citizenship)"
            },
            {
              "id": "h9-1-2a-c2",
              "type": "concept",
              "kicker": "Section 1.2.1 · Skills",
              "title": "Critical Thinking & Research Skills",
              "body": "Studying history trains students to collect, analyze, and evaluate information before reaching conclusions. These critical and research skills help people live as conscious citizens actively participating in society.",
              "variant": "definition",
              "textbookPage": "p. 4",
              "tipFromPip": "History teaches HOW to think with evidence, not just dates."
            },
            {
              "id": "h9-1-2a-q1",
              "type": "mcq",
              "prompt": "Which of the following is NOT listed as a benefit of studying history?",
              "options": [
                "Developing critical research skills",
                "Understanding the present and our identity",
                "Predicting every future event with 100% certainty",
                "Understanding democratic principles"
              ],
              "correctIndex": 2,
              "explanation": "History helps us foresee trends and make informed choices, not predict exact future events with certainty."
            }
          ]
        },
        {
          "id": "g9-hist-u1-s3",
          "title": "1.2.2 Historiography & Historical Interpretation",
          "shortLabel": "1.2.2 Historiography",
          "xp": 30,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-1-2b-c1",
              "type": "concept",
              "kicker": "Section 1.2.2 · A",
              "title": "Historiography Around the World & in Ethiopia",
              "body": "Historiography studies how knowledge of the past is attained and transmitted. The oldest written history comes from China (before 1000 BC). Ancient Greeks Herodotus (c. 484–425 BC, the 'father of history') and Thucydides (critical, accurate writer) organized narration of the past. In the 19th century, German historian Leopold von Ranke (1795–1886) became the 'father of modern historiography' by making history an independent scientific discipline. Ethiopia had an indigenous chronicle tradition and developed academic history in the 1960s.",
              "variant": "formula",
              "textbookPage": "p. 4",
              "tipFromPip": "Memorize the trio: Herodotus (history), Ranke (modern historiography), 1960s (academic Ethiopia).",
              "formula": "China (<1000 BC) → Herodotus & Thucydides → Ranke (19th C.) → Ethiopia Academic (1960s)"
            },
            {
              "id": "h9-1-2b-c2",
              "type": "concept",
              "kicker": "Section 1.2.2 · B",
              "title": "Historical Interpretation",
              "body": "Because past events are endless, historians select topics and study them systematically (following established rules and methods) and objectively (pursuing truth and avoiding bias). Historical interpretation describes, analyzes, evaluates, and explains past events using primary and/or secondary sources.",
              "variant": "definition",
              "textbookPage": "pp. 4–5",
              "tipFromPip": "Systematic = clear rules; Objective = avoiding bias."
            },
            {
              "id": "h9-1-2b-q1",
              "type": "mcq",
              "prompt": "Who is widely known as the 'father of modern historiography'?",
              "options": [
                "Herodotus",
                "Thucydides",
                "Leopold von Ranke",
                "Charles Darwin"
              ],
              "correctIndex": 2,
              "explanation": "Leopold von Ranke (1795–1886) established history as an independent academic discipline using scientific study."
            },
            {
              "id": "h9-1-2b-q2",
              "type": "true-false",
              "statement": "History emerged as an academic discipline in Ethiopia in the 1960s.",
              "correctAnswer": true,
              "explanation": "The textbook notes the 1960s were vital in the growth of academic Ethiopian historiography after earlier chronicle traditions."
            }
          ]
        },
        {
          "id": "g9-hist-u1-s4",
          "title": "1.2.3 Sources of History",
          "shortLabel": "1.2.3 Sources",
          "xp": 35,
          "durationMin": 6,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-1-2c-c1",
              "type": "concept",
              "kicker": "Section 1.2.3 · Primary",
              "title": "Primary Sources (Original Evidence)",
              "body": "Primary sources are contemporary with the events under study and have a direct relation to them. Examples include monuments, tools, ornaments, artifacts (coins such as silver coins of Enudybis, fossils, inscriptions, weapons, utensils, ruins), handwritten manuscripts, chronicles, diaries, letters, minutes, law codes, court records, archives, travel documents, photographs, maps, and audiovisual recordings.",
              "variant": "definition",
              "textbookPage": "p. 5",
              "tipFromPip": "If it was made AT the time of the event, it is primary!",
              "callout": "Textbook Figure 1.1: Silver coins of Enudybis & handwritten archives are primary sources."
            },
            {
              "id": "h9-1-2c-c2",
              "type": "concept",
              "kicker": "Section 1.2.3 · Secondary",
              "title": "Secondary Sources & Critical Evaluation",
              "body": "Secondary sources are derived from primary sources and give second-hand information—such as articles, books, textbooks, biographies, published stories, movies, and oral traditions (passed by word of mouth across generations). Every source must be critically evaluated: check primary sources for authenticity (against forgery), secondary sources for reliability, and cross-check oral data against written records because memory can distort over time.",
              "variant": "example",
              "textbookPage": "pp. 5–6",
              "tipFromPip": "In the car-accident case study (p. 6): the driver & passenger at the scene are primary; parents hearing it later are secondary.",
              "workedSteps": [
                "Check Primary sources for originality/authenticity to detect forgery.",
                "Examine Secondary sources for reliability of reconstruction.",
                "Cross-check Oral Traditions against written/archaeological evidence."
              ]
            },
            {
              "id": "h9-1-2c-q1",
              "type": "mcq",
              "prompt": "In Activity 1.3's car-accident case study, which evidence is a PRIMARY source?",
              "options": [
                "A story told later to the victim's parents",
                "Testimony from the driver and passenger inside the car",
                "A newspaper article published 13 months later",
                "A movie made about traffic accidents"
              ],
              "correctIndex": 1,
              "explanation": "The driver and passenger directly witnessed the event when it happened."
            },
            {
              "id": "h9-1-2c-q2",
              "type": "mcq",
              "prompt": "Why must oral traditions be cross-checked with other sources?",
              "options": [
                "They are always completely false",
                "They may lose authenticity due to distortion over time",
                "They are banned by historians",
                "They count as physical fossils"
              ],
              "correctIndex": 1,
              "explanation": "Because oral traditions pass by word of mouth across generations, details can shift or distort."
            }
          ]
        },
        {
          "id": "g9-hist-u1-s5",
          "title": "1.2.4 Dating, Calendars & Timelines",
          "shortLabel": "1.2.4 Dating",
          "xp": 35,
          "durationMin": 6,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-1-2d-c1",
              "type": "concept",
              "kicker": "Section 1.2.4 · Units",
              "title": "Subdivisions of Time & Chronology",
              "body": "Dating expresses when historical events occurred using numerical statements—for example, Battle of Adwa (March 1, 1896) and GERD initiation (April 2, 2011). A decade is 10 years, a century is 100 years, and a millennium is 1,000 years (e.g., 1900–1909 = first decade of 20th C.; 1900–1999 = 20th C.; 1000–1999 = 2nd millennium). Organizing events in sequence using calendars is called chronology.",
              "variant": "formula",
              "textbookPage": "pp. 6–7",
              "tipFromPip": "Careful! Year 1054 AD is in the 11th century, NOT the 10th century!",
              "formula": "Decade = 10 yrs  |  Century = 100 yrs  |  Millennium = 1,000 yrs"
            },
            {
              "id": "h9-1-2d-c2",
              "type": "concept",
              "kicker": "Section 1.2.4 · Calendars",
              "title": "Gregorian, Ethiopian & Islamic Calendars + Timelines",
              "body": "Worldwide calendars include Gregorian (BC = Before Christ; AD = anno Domini, 'Year of the Lord') and Islamic (anchored at Hijra, 622 AD, counting BH before and AH after). The Ethiopian calendar lags 7 to 8 years behind the Gregorian calendar. Historians also use graphic timelines and periodisation (Ancient, Medieval, Modern) to visualize eras clearly.",
              "variant": "trick",
              "textbookPage": "pp. 7–8",
              "tipFromPip": "Figure 1.2 spans Prehistory (3M–3000 BC: Paleolithic & Neolithic) and History (3000 BC–present: Ancient, Medieval, Modern, Contemporary).",
              "callout": "Key date anchor: Hijra = 622 AD  |  Ethiopian Calendar = Gregorian minus 7 or 8 years."
            },
            {
              "id": "h9-1-2d-q1",
              "type": "fill-blank",
              "promptBefore": "The flight of Prophet Mohammed from Mecca to Medina in 622 AD is called the ",
              "promptAfter": ".",
              "wordBank": [
                "Hijra",
                "Chronology",
                "Renaissance",
                "Periodisation"
              ],
              "correctAnswer": "Hijra",
              "explanation": "The Islamic calendar marks time BH (Before Hijra) and AH (After Hijra) starting in 622 AD."
            },
            {
              "id": "h9-1-2d-q2",
              "type": "mcq",
              "prompt": "How many years does the Ethiopian calendar lag behind the Gregorian calendar?",
              "options": [
                "2 to 3 years",
                "5 to 6 years",
                "7 to 8 years",
                "12 to 13 years"
              ],
              "correctIndex": 2,
              "explanation": "According to the textbook (p. 7), the Ethiopian calendar is 7 to 8 years behind the Gregorian calendar."
            }
          ]
        },
        {
          "id": "g9-hist-u1-s6",
          "title": "1.3 The Evolution of Human Beings",
          "shortLabel": "1.3 Evolution",
          "xp": 35,
          "durationMin": 6,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-1-3-c1",
              "type": "concept",
              "kicker": "Section 1.3 · Hominids",
              "title": "Bipedalism & Early Hominids in Ethiopia",
              "body": "According to evolutionist theory, modern humans (Homo sapiens) descended from a common ancestor in the Hominid family, distinguished by bipedalism (walking upright on two feet). Ethiopia's earliest hominid was found at Aramis (Middle Awash, Afar) by Tim White's team (~4.4 million years ago). In 1974, Donald Johanson discovered the oldest complete skeleton, Australopithecus afarensis, named 'Lucy' (Dinkinesh).",
              "variant": "definition",
              "textbookPage": "pp. 9, 11",
              "tipFromPip": "Map 1.1 Afar sites: Aramis (4.4M), Maka (3.4M), Bouri (2.5M), Bodo (0.64M).",
              "formula": "Ardipithecus ramidus (4.4M) → A. afarensis / Lucy (3.18M) → Genus Homo"
            },
            {
              "id": "h9-1-3-c2",
              "type": "concept",
              "kicker": "Section 1.3 · Genus Homo",
              "title": "Homo habilis, Homo erectus & Homo sapiens",
              "body": "Three successive species belong to genus Homo — ALL found in Ethiopia! Homo habilis ('handy human,' oldest toolmaker) lived in the Omo valley. Homo erectus ('upright human,' ~2M yrs ago) made varied tools, mastered fire, and was the first to leave Africa (sites: Omo Basin, Melka-Kunture, Konso-Gardula, Middle Awash). Homo sapiens ('wise human,' modern form ~100,000 yrs ago) had large brains, language, culture, and complex tools (Awash, Omo, Dire Dawa).",
              "variant": "example",
              "textbookPage": "pp. 9–10",
              "tipFromPip": "Ethiopia preserves evidence of ALL three Homo species in succession!",
              "workedSteps": [
                "Homo habilis — 'handy man,' oldest human toolmaker (Omo Valley).",
                "Homo erectus — ~2M yrs ago, mastered fire, first out of Africa.",
                "Homo sapiens — ~100,000 yrs ago, large brain, language & culture."
              ]
            },
            {
              "id": "h9-1-3-q1",
              "type": "mcq",
              "prompt": "Which hominid species mastered fire and was the first to migrate out of Africa?",
              "options": [
                "Australopithecus afarensis",
                "Homo habilis",
                "Homo erectus",
                "Ardipithecus ramidus"
              ],
              "correctIndex": 2,
              "explanation": "Homo erectus (~2 million years ago) used fire to stay warm and moved out of Africa into Europe and Asia."
            }
          ]
        },
        {
          "id": "g9-hist-u1-s7",
          "title": "1.3.1 Theories of Human Evolution",
          "shortLabel": "1.3.1 Theories",
          "xp": 25,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-1-3a-c1",
              "type": "concept",
              "kicker": "Section 1.3.1 · Theories",
              "title": "Creationist vs. Evolutionist Views",
              "body": "Two major opposing theories explain human origins. The creationist view states that God or a supernatural being created humans and all living things. The scientific (evolutionist) theory, formulated by English scientist Charles Darwin (1809–1882), explains that living things including humans emerged gradually through succession and variation from earlier forms.",
              "variant": "definition",
              "textbookPage": "pp. 11–12",
              "tipFromPip": "Both viewpoints are taught distinctly: religious belief vs. scientific theory.",
              "callout": "Evolutionist theory = Charles Darwin (1809–1882) | Creationist view = divine creation."
            },
            {
              "id": "h9-1-3a-q1",
              "type": "true-false",
              "statement": "Charles Darwin formulated the scientific theory of evolution.",
              "correctAnswer": true,
              "explanation": "Darwin (1809–1882) proposed the gradual succession and variation process known as evolution."
            },
            {
              "id": "h9-1-3a-q2",
              "type": "true-false",
              "statement": "The evolutionist theory argues that humans were created instantly by a supernatural being.",
              "correctAnswer": false,
              "explanation": "That describes the creationist theory, not the evolutionist (scientific) theory."
            }
          ]
        },
        {
          "id": "g9-hist-u1-s8",
          "title": "1.3.2 Africa and Human Evolution",
          "shortLabel": "1.3.2 Africa Fossils",
          "xp": 30,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-1-3b-c1",
              "type": "concept",
              "kicker": "Section 1.3.2 · Cradle of Humankind",
              "title": "Major African Archaeological Sites",
              "body": "Africa—especially the East African Rift Valley—is central to human origins. Key fossils include Sahelian chadensis (Chad, 2001; 6–7M yrs), Ardipithecus/Australopithecus ramidus (Afar, Ethiopia, 1994; 4.4M yrs), Lucy/Dinkinesh (Hadar, Ethiopia, 1974; 3.18M yrs, bipedal), Australopithecus africanus (Taung, South Africa, 1924; 2.5M yrs), and Homo habilis at Olduvai Gorge (Tanzania) and Lake Turkana (Kenya).",
              "variant": "formula",
              "textbookPage": "pp. 12–13",
              "tipFromPip": "Map 1.2 traces Homo sapiens sapiens leaving East Africa 150,000–200,000 yrs ago to Asia, Europe, Australia, and the Americas.",
              "formula": "Chad (6–7M)  |  Afar: Aramis (4.4M) & Hadar/Lucy (3.18M)  |  Taung SA (2.5M)  |  Olduvai & Turkana"
            },
            {
              "id": "h9-1-3b-q1",
              "type": "mcq",
              "prompt": "Where was the 2.5-million-year-old Australopithecus africanus discovered in 1924?",
              "options": [
                "Hadar, Ethiopia",
                "Taung, South Africa",
                "Olduvai Gorge, Tanzania",
                "Northern Chad"
              ],
              "correctIndex": 1,
              "explanation": "Australopithecus africanus (2.5M yrs) was found at Taung, South Africa in 1924."
            }
          ]
        },
        {
          "id": "g9-hist-u1-s9",
          "title": "1.4 The Stone Age",
          "shortLabel": "1.4 Stone Age",
          "xp": 35,
          "durationMin": 6,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-1-4-c1",
              "type": "concept",
              "kicker": "Section 1.4 · Early & Middle",
              "title": "Paleolithic & Mesolithic Ages",
              "body": "Stone tools define the long Stone Age, divided into three periods. The Paleolithic (Old Stone Age, lasting until ~9,000 BC) was the longest: humans made crude stone hand-axes (Oldowan & Acheulian), lived in caves, discovered fire, and began using language. The Mesolithic (Middle Stone Age, 9000–8000 BC) was a short transitional era with slightly improved, adaptable stone tools (microliths).",
              "variant": "definition",
              "textbookPage": "pp. 14–15",
              "tipFromPip": "Figure 1.5 shows Oldowan tools, Acheulian hand-axes, microliths, and bone harpoons.",
              "formula": "Paleolithic (to 9000 BC)  →  Mesolithic (9000–8000 BC)  →  Neolithic (8000–4000 BC)"
            },
            {
              "id": "h9-1-4-c2",
              "type": "concept",
              "kicker": "Section 1.4 · Neolithic",
              "title": "Neolithic Agricultural Revolution & Ethiopia",
              "body": "The Neolithic (New Stone Age, ~8000–4000 BC) brought the Neolithic Agricultural Revolution: shifting from hunting & gathering to systematic agriculture (growing crops & domesticating animals). Results: food production, sedentary life, stone houses, religious places, granaries, hoe/yoke/wheel, and complex society. In Ethiopia (~7,000 yrs ago), domesticated crops included teff, dagussa, nug, and enset, plus pottery. Key Neolithic sites: Aksum, Lalibela, Chercher (Hararghe), and Metehara.",
              "variant": "example",
              "textbookPage": "pp. 16–17",
              "tipFromPip": "Remember the 4 classic Ethiopian Neolithic crops: teff, dagussa, nug, and enset!",
              "callout": "Major shift: Hunter-gatherer  →  Food producer & settled community dweller."
            },
            {
              "id": "h9-1-4-q1",
              "type": "mcq",
              "prompt": "Which crop was among those domesticated in Ethiopia during the Neolithic Age (~7,000 years ago)?",
              "options": [
                "Wheat only",
                "Teff, dagussa, nug, and enset",
                "Potatoes and tomatoes",
                "Rubber and cocoa"
              ],
              "correctIndex": 1,
              "explanation": "The textbook (p. 17) specifies teff, dagussa, nug, and enset as early domesticated plants in Ethiopia."
            },
            {
              "id": "h9-1-4-q2",
              "type": "true-false",
              "statement": "The Paleolithic Age was the longest of the three Stone Age periods.",
              "correctAnswer": true,
              "explanation": "Paleolithic lasted millions of years until around 9,000 BC, much longer than Mesolithic (1,000 yrs) or Neolithic (~4,000 yrs)."
            }
          ]
        },
        {
          "id": "g9-hist-u1-s10",
          "title": "1.5 The Emergence of States",
          "shortLabel": "1.5 States",
          "xp": 30,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-1-5-c1",
              "type": "concept",
              "kicker": "Section 1.5 · Features",
              "title": "Definition & Five Features of a State",
              "body": "As Neolithic villages grew larger and more complex, states emerged. A state is a politically organized body of people occupying a defined territory with an organized legitimate government free from external control (sovereignty). Five essential features distinguish a state: population, territory, government, sovereignty, and recognition.",
              "variant": "formula",
              "textbookPage": "pp. 17–18",
              "tipFromPip": "Note: a state differs from a kingdom or empire.",
              "formula": "State = Population + Territory + Government + Sovereignty + Recognition"
            },
            {
              "id": "h9-1-5-c2",
              "type": "concept",
              "kicker": "Section 1.5 · Theories",
              "title": "Four Theories on the Origin of States",
              "body": "Scholars offer four major theories: (1) Religion theory — priests played central administrative roles in early theocratic states; (2) Agriculture theory — surplus harvest created economic classes and wealthy elites who controlled others; (3) Trade theory — village chiefs controlling markets and trade routes collected tribute and provided security; (4) War/Conflict theory — powerful chiefs forcibly united small villages.",
              "variant": "example",
              "textbookPage": "p. 18",
              "tipFromPip": "Think of the 4 triggers: Religion · Agriculture · Trade · War.",
              "workedSteps": [
                "Religion → priest-led theocratic states.",
                "Agriculture → surplus food created class division & elites.",
                "Trade → chiefs controlled routes, taxes/tribute & security.",
                "War → villages merged under strong chiefs by force."
              ]
            },
            {
              "id": "h9-1-5-q1",
              "type": "mcq",
              "prompt": "An early state ruled centrally by priests is called a:",
              "options": [
                "Democratic state",
                "Theocratic state",
                "Republic",
                "Feudal manor"
              ],
              "correctIndex": 1,
              "explanation": "In the religion theory, priests administered early societies known as theocratic states."
            }
          ]
        },
        {
          "id": "g9-hist-u1-rev",
          "title": "Unit 1 Review Questions (Textbook)",
          "shortLabel": "U1 Review",
          "xp": 55,
          "durationMin": 7,
          "kind": "boss",
          "steps": [
            {
              "id": "h9-1-r-1",
              "type": "true-false",
              "statement": "Prehistory refers to the long period before people invented the system of writing.",
              "correctAnswer": true,
              "explanation": "Textbook Unit 1 Review Part I #1: True."
            },
            {
              "id": "h9-1-r-2",
              "type": "true-false",
              "statement": "History is about everything that will happen in the human future.",
              "correctAnswer": false,
              "explanation": "Textbook Unit 1 Review Part I #2: False — history studies the human past."
            },
            {
              "id": "h9-1-r-3",
              "type": "true-false",
              "statement": "Oral traditions are historical sources transmitted by written materials.",
              "correctAnswer": false,
              "explanation": "Textbook Unit 1 Review Part I #4: False — oral traditions are transmitted by word of mouth."
            },
            {
              "id": "h9-1-r-4",
              "type": "mcq",
              "prompt": "The invention of __________ marks the end of human prehistory.",
              "options": [
                "Stone tools",
                "Art of writing",
                "Bronze wheels",
                "Iron plough"
              ],
              "correctIndex": 1,
              "explanation": "Textbook Unit 1 Review Part II #1: The art of writing marks the transition from prehistory to history."
            },
            {
              "id": "h9-1-r-5",
              "type": "mcq",
              "prompt": "In human evolution, which Homo species appeared first?",
              "options": [
                "Homo sapiens",
                "Homo erectus",
                "Homo habilis",
                "Modern human"
              ],
              "correctIndex": 2,
              "explanation": "Textbook Unit 1 Review Part II #3: Homo habilis ('handy human') appeared first."
            },
            {
              "id": "h9-1-r-6",
              "type": "mcq",
              "prompt": "All of the following are primary-source artifacts EXCEPT:",
              "options": [
                "Chronicles",
                "Inscriptions",
                "Utensils",
                "Ruins of buildings"
              ],
              "correctIndex": 0,
              "explanation": "Textbook Unit 1 Review Part II #4: Chronicles are written primary sources, not physical artifacts."
            },
            {
              "id": "h9-1-r-7",
              "type": "mcq",
              "prompt": "Which is NOT a characteristic of modern human beings?",
              "options": [
                "Bipedal",
                "Large brain",
                "Large jaws",
                "Use language"
              ],
              "correctIndex": 2,
              "explanation": "Textbook Unit 1 Review Part II #5: Modern humans have smaller jaws, not large jaws."
            },
            {
              "id": "h9-1-r-8",
              "type": "mcq",
              "prompt": "Which one of the following is a specific feature of a state?",
              "options": [
                "Population",
                "Government",
                "Definite territory",
                "All of the above"
              ],
              "correctIndex": 3,
              "explanation": "Textbook Unit 1 Review Part II #6: Population, government, definite territory, sovereignty, and recognition are all features of a state."
            }
          ]
        }
      ]
    },
    {
      "id": "g9-hist-u2",
      "unitNumber": 2,
      "title": "Ancient World Civilizations up to c. 500 AD",
      "subtitle": "Sections 2.1–2.5: Africa, Asia, Americas, Europe & Christianity (pp. 22–38)",
      "color": "blue",
      "guideSummary": "Early river-valley and classical civilizations flourished across Africa (Egypt, Nubia), Asia (Mesopotamia, Persia, India, China), the Americas (Maya, Inca, Aztecs), and Europe (Greece, Rome), leaving lasting legacies in writing, law, architecture, philosophy, science, and government. The unit closes with the rise and spread of Christianity inside the Roman Empire.",
      "guideNotes": [
        {
          "term": "Egypt (c. 3000 BC)",
          "detail": "Nile Valley, unified by Menes (3200 BC), pharaohs/viziers, mummification, pyramids, hieroglyphics & papyrus."
        },
        {
          "term": "Nubia / Kush (2000 BC–350 AD)",
          "detail": "NE Sudan, divine rulers, Meroe iron industry, conquered Egypt (8th C. BC), destroyed by Aksum's King Ezana (~350 AD)."
        },
        {
          "term": "Mesopotamia & Persia",
          "detail": "Sumerians (Tigris-Euphrates, Ziggurats, cuneiform 3200 BC, plough, wheel). Persia (Cyrus the Great ~550 BC, postal service, Zoroastrianism)."
        },
        {
          "term": "India & China",
          "detail": "Indus Valley (2500–1500 BC, caste hierarchy, Hinduism & Buddhism). China (Yellow River, Shang, Zhou, Confucius, Great Wall 7,400 km, logographic script)."
        },
        {
          "term": "Maya, Inca & Aztecs",
          "detail": "Maya (250–900 AD, calendar/pyramids); Inca (1438, Cusco, Andes roads); Aztecs (Tenochtitlan, pictographic writing, fell 1521)."
        },
        {
          "term": "Greece & Rome",
          "detail": "Greece (Polis: Athens/Sparta, Parthenon, drama, Herodotus, Hippocrates, Plato/Aristotle). Rome (Republic 509–27 BC, Punic Wars, Empire to 476 AD, law, Latin, Julian calendar)."
        },
        {
          "term": "Christianity",
          "detail": "1st C. AD Palestine; Nero persecution; Constantine Edict of Milan (313 AD); Theodosius official religion (392 AD); 1054 Schism (Catholic vs. Orthodox)."
        }
      ],
      "lessons": [
        {
          "id": "g9-hist-u2-s1",
          "title": "2.1.1 Ancient Egypt",
          "shortLabel": "2.1.1 Egypt",
          "xp": 30,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-2-1a-c1",
              "type": "concept",
              "kicker": "Section 2.1.1 · Nile Valley",
              "title": "Economy, Pharaohs & Religion",
              "body": "Ancient Egypt began about 3000 BC in the fertile Nile Valley; tradition says Menes unified Upper and Lower Egypt around 3200 BC. Nile silt supported wheat, barley, livestock, and trade. Absolute kings called pharaohs were regarded as divine incarnations, ruling through officials called viziers (mayors, tax collectors, judges). Polytheistic Egyptians believed in life after death and practiced mummification, advancing medicine.",
              "variant": "definition",
              "textbookPage": "p. 23",
              "tipFromPip": "Figure 2.1 social pyramid: Pharaoh → Officials/Nobles/Priests → Soldiers → Scribes → Merchants → Craftsmen → Farmers & Slaves.",
              "formula": "Upper + Lower Egypt unified (~3200 BC by Menes)  |  Officials = Viziers"
            },
            {
              "id": "h9-2-1a-c2",
              "type": "concept",
              "kicker": "Section 2.1.1 · Achievements",
              "title": "Pyramids, Hieroglyphics & Papyrus",
              "body": "Egyptian peasants built irrigation works, palaces, temples, and monumental royal tombs called pyramids. Around 3000 BC, Egyptians invented hieroglyphic writing (mixing pictograms, ideograms, phonograms, and determinatives) and introduced papyrus, a paper-like writing material.",
              "variant": "trick",
              "textbookPage": "p. 24",
              "tipFromPip": "Contrast: Egypt wrote on PAPYRUS; Mesopotamia wrote on clay tablets!",
              "callout": "Key distinction: Hieroglyphics + Papyrus = Egypt  |  Cuneiform + Clay = Sumer/Mesopotamia."
            },
            {
              "id": "h9-2-1a-q1",
              "type": "mcq",
              "prompt": "What were the officials who helped the pharaoh collect taxes and judge cases called?",
              "options": [
                "Consuls",
                "Viziers",
                "Senators",
                "Satraps"
              ],
              "correctIndex": 1,
              "explanation": "Viziers acted as mayors, tax collectors, and judges under the Egyptian pharaoh."
            }
          ]
        },
        {
          "id": "g9-hist-u2-s2",
          "title": "2.1.2 Nubia (Kingdom of Kush)",
          "shortLabel": "2.1.2 Nubia",
          "xp": 25,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-2-1b-c1",
              "type": "concept",
              "kicker": "Section 2.1.2 · Kush & Meroe",
              "title": "Economy, Iron Industry & Fall",
              "body": "Kush flourished along the Nile in northeastern Sudan from ~2000 BC to 350 AD. Built on agriculture (cereals, vegetables, dates), pastoralism, and trade, it was ruled by divine kings and queens. Meroe became famous for its metalworking—gold, copper, silver, and especially iron. Kush conquered Egypt in the 8th century BC, before Aksumite King Ezana invaded and destroyed Meroe around 350 AD.",
              "variant": "definition",
              "textbookPage": "p. 25",
              "tipFromPip": "Notice how Unit 2 connects directly to Ethiopian history through King Ezana (~350 AD)!",
              "callout": "Meroe = iron technology hub  |  Fall: ~350 AD to King Ezana of Aksum."
            },
            {
              "id": "h9-2-1b-q1",
              "type": "mcq",
              "prompt": "Which Aksumite king invaded and destroyed Meroe around 350 AD?",
              "options": [
                "King Kaleb",
                "King Ezana",
                "King Lalibela",
                "Yekuno Amlak"
              ],
              "correctIndex": 1,
              "explanation": "Around 350 AD, Aksum's King Ezana invaded and destroyed the Kushite capital Meroe."
            }
          ]
        },
        {
          "id": "g9-hist-u2-s3",
          "title": "2.2.1 Mesopotamia (Sumerians)",
          "shortLabel": "2.2.1 Sumer",
          "xp": 30,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-2-2a-c1",
              "type": "concept",
              "kicker": "Section 2.2.1 · Tigris–Euphrates",
              "title": "Cities, Ziggurats & Inventions",
              "body": "Mesopotamia spanned eastern Syria, southern Turkey, and most of Iraq. Sumerians built the world's first cities between the Tigris and Euphrates rivers using sun-dried mud bricks and stepped temple towers called Ziggurats. Kings had divine authority; religion was polytheistic. Sumerians pioneered the plough, potter's wheel, bronze use, mathematics, astronomy, medicine, and cuneiform writing (ideographs on clay tablets, c. 3200 BC).",
              "variant": "formula",
              "textbookPage": "p. 26",
              "tipFromPip": "Remember: Ziggurats = stepped mud-brick temples; Cuneiform = wedge-shaped ideograph script.",
              "formula": "Sumerian firsts: Cities · Ziggurats · Plough · Potter's wheel · Bronze · Cuneiform (3200 BC)"
            },
            {
              "id": "h9-2-2a-q1",
              "type": "true-false",
              "statement": "Cuneiform was a simple 26-letter alphabet system.",
              "correctAnswer": false,
              "explanation": "The textbook emphasizes (p. 26) that cuneiform was NOT an alphabet, but a complex system of ideographs."
            }
          ]
        },
        {
          "id": "g9-hist-u2-s4",
          "title": "2.2.2 Persia",
          "shortLabel": "2.2.2 Persia",
          "xp": 25,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-2-2b-c1",
              "type": "concept",
              "kicker": "Section 2.2.2 · Persian Empire",
              "title": "Cyrus the Great, Postal Service & Zoroastrianism",
              "body": "Persia covered parts of modern Iran ('Land of Aryans') and Afghanistan. Founded by Cyrus the Great around 550 BC, the Persian Empire stretched from Europe's Balkan Peninsula to India's Indus Valley. Persians advanced government and law, built extensive road networks, created the world's first postal service, and followed Zoroastrianism, founded by the prophet Zoroaster.",
              "variant": "definition",
              "textbookPage": "pp. 26–27",
              "tipFromPip": "Link Persia to its signature innovation: the world's first postal service!",
              "callout": "Cyrus the Great (~550 BC) · First postal service · Zoroastrianism."
            },
            {
              "id": "h9-2-2b-q1",
              "type": "mcq",
              "prompt": "Who founded the first Persian Empire around 550 BC?",
              "options": [
                "Menes",
                "Cyrus the Great",
                "Confucius",
                "Julius Caesar"
              ],
              "correctIndex": 1,
              "explanation": "Cyrus the Great founded the first Persian Empire (~550 BC), stretching from the Balkans to the Indus Valley."
            }
          ]
        },
        {
          "id": "g9-hist-u2-s5",
          "title": "2.2.3 Ancient India",
          "shortLabel": "2.2.3 India",
          "xp": 25,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-2-2c-c1",
              "type": "concept",
              "kicker": "Section 2.2.3 · Indus Valley",
              "title": "Social Hierarchy, Hinduism & Buddhism",
              "body": "India's earliest civilization began in the Indus Valley (Pakistan/western India) c. 2500 BC and peaked around 1500 BC, using irrigation canals, counting/measuring/weighing/writing systems, copper/bronze tools, and trade with Mesopotamia. Ancient Indian society was divided into four hierarchical groups (Figure 2.3): Brahmins (priests/scholars), Kshatriyas (rulers/warriors), Vaishyas (artisans/farmers/merchants), and Shudras (manual laborers). Hinduism grew from early Indo-Aryan beliefs; Buddhism emerged from it as a reform movement spreading to SE Asia, China, and Japan.",
              "variant": "example",
              "textbookPage": "pp. 27–28",
              "tipFromPip": "Know the 4 social tiers in order from top to bottom: Brahmins → Kshatriyas → Vaishyas → Shudras.",
              "workedSteps": [
                "Brahmins — priestly, academic class",
                "Kshatriyas — rulers, administrators, warriors",
                "Vaishyas — artisans, tradesmen, farmers, merchants",
                "Shudras — manual laborers"
              ]
            },
            {
              "id": "h9-2-2c-q1",
              "type": "true-false",
              "statement": "Hinduism developed from the beliefs of the early Chinese.",
              "correctAnswer": false,
              "explanation": "Hinduism developed from the beliefs of the early Indo-Aryans in India, NOT China."
            }
          ]
        },
        {
          "id": "g9-hist-u2-s6",
          "title": "2.2.4 Ancient China",
          "shortLabel": "2.2.4 China",
          "xp": 30,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-2-2d-c1",
              "type": "concept",
              "kicker": "Section 2.2.4 · Yellow River",
              "title": "Shang & Zhou Dynasties, Confucius & Great Wall",
              "body": "Ancient Chinese civilization developed in the Yellow River (Hwang Ho) Valley of northern China (3rd millennium BC, height ~3000 BC). The first dynasty was Shang (c. 1700–1122 BC: bronze vessels, war chariots, writing), overthrown by Zhou ('Chon' in textbook, 1122–256 BC: literary classics & philosophy). Confucius (551–479 BC) taught ordered society and harmony (Confucianism). China built the ~7,400 km Great Wall against Central Asian invaders and used logographic (pictorial word-symbol) writing.",
              "variant": "definition",
              "textbookPage": "pp. 28–29",
              "tipFromPip": "Trap check: The Great Wall was built to stop invaders, NOT during the Shang dynasty.",
              "callout": "Confucius (551–479 BC) · Logographic writing · Great Wall (~7,400 km)."
            },
            {
              "id": "h9-2-2d-q1",
              "type": "mcq",
              "prompt": "What is the Chinese writing system using pictorial symbols to represent words called?",
              "options": [
                "Cuneiform",
                "Hieroglyphics",
                "Logographic",
                "Pictographic alphabet"
              ],
              "correctIndex": 2,
              "explanation": "Ancient China developed logographic writing using pictorial symbols for whole words."
            }
          ]
        },
        {
          "id": "g9-hist-u2-s7",
          "title": "2.3.1 Maya Civilization",
          "shortLabel": "2.3.1 Maya",
          "xp": 25,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-2-3a-c1",
              "type": "concept",
              "kicker": "Section 2.3.1 · Mesoamerica",
              "title": "Maya Science, Calendar & Pyramids",
              "body": "The Maya built a brilliant Native American civilization peaking c. 250–900 AD. They excelled in architecture, painting, pottery, sculpture, astronomy, and mathematics, producing an accurate yearly calendar, advanced writing, and tall limestone pyramids topped with small temples. Spanish forces captured the southern region in the 16th century and completed domination in the late 17th century.",
              "variant": "definition",
              "textbookPage": "pp. 29–30",
              "tipFromPip": "Peak era: 250–900 AD | Signature: accurate calendar + limestone temple-pyramids."
            },
            {
              "id": "h9-2-3a-q1",
              "type": "mcq",
              "prompt": "When did Maya civilization reach its peak?",
              "options": [
                "250–900 AD",
                "1438–1532 AD",
                "3000–2500 BC",
                "500–1000 BC"
              ],
              "correctIndex": 0,
              "explanation": "The Maya civilization peaked between about 250 and 900 AD."
            }
          ]
        },
        {
          "id": "g9-hist-u2-s8",
          "title": "2.3.2 Inca & 2.3.3 Aztecs",
          "shortLabel": "2.3.2–3 Inca/Aztec",
          "xp": 30,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-2-3b-c1",
              "type": "concept",
              "kicker": "Section 2.3.2–3 · Andes & Mexico",
              "title": "Inca Empire & Aztec Empire",
              "body": "The Inca of South America expanded from c. 1438 with capital Cusco (southern Peru), stretching across Colombia, Ecuador, Peru, Bolivia, Chile, and Argentina. Known for road engineering, fine gold/silver craft, and cotton/wool textiles, they fell to Spain after 1532. The Aztecs ruled central Mexico (15th–16th C.) from capital Tenochtitlan (present-day Mexico City), relying on agriculture, polytheism, and pictographic writing until destroyed by Spaniards in 1521.",
              "variant": "formula",
              "textbookPage": "p. 30",
              "tipFromPip": "Match capitals: Inca = Cusco (fell 1532) | Aztecs = Tenochtitlan (fell 1521).",
              "formula": "Inca (Cusco, roads, 1532)  |  Aztecs (Tenochtitlan, pictographs, 1521)"
            },
            {
              "id": "h9-2-3b-q1",
              "type": "mcq",
              "prompt": "Which empire had its capital at Tenochtitlan (present-day Mexico City)?",
              "options": [
                "Maya",
                "Inca",
                "Aztecs",
                "Persia"
              ],
              "correctIndex": 2,
              "explanation": "The Aztec Empire's largest city and capital was Tenochtitlan, destroyed by Spain in 1521."
            }
          ]
        },
        {
          "id": "g9-hist-u2-s9",
          "title": "2.4.1 Ancient Greek Civilization",
          "shortLabel": "2.4.1 Greece",
          "xp": 30,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-2-4a-c1",
              "type": "concept",
              "kicker": "Section 2.4.1 · Birthplace of West",
              "title": "Polis, Culture, Science & Philosophy",
              "body": "Emerging ~2,500 years ago, Greece (Hellas, people: Hellens) was organized into independent city-states called Polis—most famously Athens and Sparta—united by shared language, religion, and culture. Key legacies: Parthenon architecture, drama/theatre, marble/bronze sculpture, historians Herodotus & Thucydides (unbiased Peloponnesian War account), Hippocrates (modern medicine), philosophers Plato & Aristotle, and concepts/words like Democracy, Psychology, Olympic, and Marathon.",
              "variant": "definition",
              "textbookPage": "p. 31",
              "tipFromPip": "Remember 'Polis' = city-state (town + surrounding villages/farmland).",
              "callout": "Key Greeks: Hippocrates (medicine) · Plato & Aristotle (philosophy) · Herodotus & Thucydides (history)."
            },
            {
              "id": "h9-2-4a-q1",
              "type": "mcq",
              "prompt": "Who began the tradition of modern medicine in Europe by classifying diseases and suggesting diet/fresh air?",
              "options": [
                "Aristotle",
                "Hippocrates",
                "Thucydides",
                "Plato"
              ],
              "correctIndex": 1,
              "explanation": "Hippocrates is credited with founding the tradition of modern European medicine."
            }
          ]
        },
        {
          "id": "g9-hist-u2-s10",
          "title": "2.4.2 Ancient Roman Civilization",
          "shortLabel": "2.4.2 Rome",
          "xp": 35,
          "durationMin": 6,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-2-4b-c1",
              "type": "concept",
              "kicker": "Section 2.4.2 · Republic & Empire",
              "title": "From Monarchy to Republic (509 BC) to Empire (27 BC)",
              "body": "Rome began c. 753 BC on hills above the River Tiber. After overthrowing kings in 509 BC, nobles created the Roman Republic: headed by 2 elected Consuls (1-year term) and a powerful Senate (senators served for life). Rome fought the bloody Punic Wars against Carthage (264–146 BC). After 20 years of civil war, the Roman Empire began in 27 BC (ruled by one emperor; first 200 yrs peaceful) and fell in 476 AD.",
              "variant": "formula",
              "textbookPage": "pp. 32–33",
              "tipFromPip": "Republic = democratic elements, constant wars | Empire = one-man rule, first 200 yrs peaceful.",
              "formula": "753 BC Founding → 509 BC Republic (Consuls/Senate) → 27 BC Empire → 476 AD Fall"
            },
            {
              "id": "h9-2-4b-c2",
              "type": "concept",
              "kicker": "Section 2.4.2 · Legacy",
              "title": "Engineering, Law, Latin & Julian Calendar",
              "body": "Roman engineering created roads, bridges, aqueducts, public baths, and the Coliseum amphitheatre. Enduring legacies include the Latin language (root of Romance languages), literature (Cicero, Caesar, Vergil, Horace), Roman law (foundation for Western European & Latin American legal systems), and Julius Caesar's Julian calendar (base of today's Gregorian calendar).",
              "variant": "definition",
              "textbookPage": "pp. 32–33",
              "tipFromPip": "Note how Roman law later influenced constitutional limits on leaders (cross-linked in Unit 9!)."
            },
            {
              "id": "h9-2-4b-q1",
              "type": "mcq",
              "prompt": "Against which rival power did Rome fight the Punic Wars (264–146 BC)?",
              "options": [
                "Athens",
                "Carthage",
                "Persia",
                "Egypt"
              ],
              "correctIndex": 1,
              "explanation": "Rome fought the repetitive and bloody Punic Wars against Carthage."
            }
          ]
        },
        {
          "id": "g9-hist-u2-s11",
          "title": "2.5 Rise and Spread of Christianity",
          "shortLabel": "2.5 Christianity",
          "xp": 30,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-2-5-c1",
              "type": "concept",
              "kicker": "Section 2.5 · Roman Era",
              "title": "Origin, Persecution, Toleration & Official Status",
              "body": "Christianity arose in Palestine in the 1st century AD from the teachings of Jesus Christ (born in Bethlehem, Judea). Seen as a threat to Roman imperial unity, Christians were persecuted beginning under Emperor Nero (54–68 AD). In 312 AD Emperor Constantine converted; his Edict of Milan (313 AD) granted religious toleration. Under Theodosius the Great, Rome made Christianity its official state religion in 392 AD.",
              "variant": "formula",
              "textbookPage": "p. 34",
              "tipFromPip": "Don't confuse Constantine (313 AD toleration) with Theodosius (392 AD official religion)!",
              "formula": "54–68 AD Nero persecutes → 313 AD Edict of Milan (Constantine) → 392 AD Official (Theodosius)"
            },
            {
              "id": "h9-2-5-c2",
              "type": "concept",
              "kicker": "Section 2.5 · Divisions",
              "title": "The 1054 Split & 1517 Reformation",
              "body": "Competing authority between Rome and Constantinople, plus differences in language and rituals, split the Church in 1054 AD into the Roman Catholic Church (Rome) and the Eastern Orthodox Church (Constantinople). Later in 1517, the Reformation divided Western Christianity into Catholicism and Protestantism.",
              "variant": "definition",
              "textbookPage": "p. 35",
              "tipFromPip": "1054 AD = 11th century (opening of the 2nd millennium), NOT 10th century!"
            },
            {
              "id": "h9-2-5-q1",
              "type": "mcq",
              "prompt": "Which Roman Emperor issued the Edict of Milan in 313 AD granting religious toleration to Christians?",
              "options": [
                "Nero",
                "Constantine",
                "Theodosius",
                "Justinian"
              ],
              "correctIndex": 1,
              "explanation": "Emperor Constantine ordered religious toleration in the Edict of Milan (313 AD)."
            }
          ]
        },
        {
          "id": "g9-hist-u2-rev",
          "title": "Unit 2 Review Questions (Textbook)",
          "shortLabel": "U2 Review",
          "xp": 55,
          "durationMin": 7,
          "kind": "boss",
          "steps": [
            {
              "id": "h9-2-r-1",
              "type": "true-false",
              "statement": "Ancient Egyptians believed in life after death.",
              "correctAnswer": true,
              "explanation": "Textbook Unit 2 Review Part I #1: True (hence mummification and tombs)."
            },
            {
              "id": "h9-2-r-2",
              "type": "true-false",
              "statement": "The Roman Republic was established in 509 BC after the king overthrew nobles.",
              "correctAnswer": false,
              "explanation": "Textbook Unit 2 Review Part I #4: False — nobles overthrew the king."
            },
            {
              "id": "h9-2-r-3",
              "type": "match-pairs",
              "prompt": "Match each ancient civilization achievement with its people (Unit 2 Review Part II):",
              "pairs": [
                {
                  "id": "h9-2-r-3-p1",
                  "left": "Iron tools & flourishing metal industry",
                  "right": "Nubia"
                },
                {
                  "id": "h9-2-r-3-p2",
                  "left": "Cuneiform writing system",
                  "right": "Sumerians"
                },
                {
                  "id": "h9-2-r-3-p3",
                  "left": "First efficient postal service",
                  "right": "Persians"
                },
                {
                  "id": "h9-2-r-3-p4",
                  "left": "Declared Christianity state religion",
                  "right": "Romans"
                },
                {
                  "id": "h9-2-r-3-p5",
                  "left": "Birthplace of Western civilization",
                  "right": "Greece"
                }
              ],
              "explanation": "All five matches come directly from Unit 2 Review Part II (p. 37)."
            },
            {
              "id": "h9-2-r-4",
              "type": "mcq",
              "prompt": "Mesopotamia used sun-baked clay to write whereas Egyptians used:",
              "options": [
                "Paper",
                "Papyrus",
                "Wall of caves",
                "Stone"
              ],
              "correctIndex": 1,
              "explanation": "Textbook Unit 2 Review Part III #1: Papyrus."
            },
            {
              "id": "h9-2-r-5",
              "type": "mcq",
              "prompt": "Identify the WRONG statement about the year 1054 AD:",
              "options": [
                "When the church split into two",
                "Found in the 10th century",
                "Opening of second millennium",
                "Found in the 11th century"
              ],
              "correctIndex": 1,
              "explanation": "Textbook Unit 2 Review Part III #4: 1054 AD is in the 11th century, NOT the 10th."
            },
            {
              "id": "h9-2-r-6",
              "type": "mcq",
              "prompt": "Which government officials headed the Roman Republic for a one-year term?",
              "options": [
                "Senators",
                "Consuls",
                "Senate",
                "Noble"
              ],
              "correctIndex": 1,
              "explanation": "Textbook Unit 2 Review Part III #6: Two elected Consuls served one-year terms."
            }
          ]
        }
      ]
    },
    {
      "id": "g9-hist-u3",
      "unitNumber": 3,
      "title": "Peoples and States in Ethiopia and the Horn to the 13th C.",
      "subtitle": "Sections 3.1–3.5: Languages, religions, Punt, Aksum, Zagwe & Shewa (pp. 39–63)",
      "color": "teal",
      "guideSummary": "Ethiopia and the Horn are home to over 80 languages belonging to the Afro-Asiatic (Cushitic, Semitic, Omotic) and Nilo-Saharan (Chari-Nile, Koman) superfamilies. Indigenous religions, Judaism (Bete-Israel), Christianity (c. 330 AD), and Islam (615 AD Hijra & peaceful trade routes) shaped diverse communities. Early centralized polities progressed from Punt, Yeha, Hawlti-Melazo, and Damat to the Aksumite Kingdom, Zagwe Dynasty (1150–1270), and Muslim Sultanate of Shewa (896 AD).",
      "guideNotes": [
        {
          "term": "Two Language Superfamilies",
          "detail": "Afro-Asiatic (Cushitic, Semitic, Omotic — largest) & Nilo-Saharan (Chari-Nile, Koman — western borderlands). Gafat is extinct."
        },
        {
          "term": "Major Religions",
          "detail": "Indigenous (e.g., Oromo Waqeffanna/Waqa/Ayyana/Qallu), Judaism (Bete-Israel), Christianity (330 AD Ezana/Frumentius, Nine Saints), Islam (615 AD Hijra to Aksum, 3 trade gateways)."
        },
        {
          "term": "Pre-Aksumite States",
          "detail": "Punt (3rd millennium BC), Yeha (1000 BC temple), Hawlti-Melazo (stone tablets), Damat (title Mukarib, Adulis port)."
        },
        {
          "term": "Aksumite Kingdom (1st C. AD+)",
          "detail": "Adulis trade, bronze/silver/gold coins, Ge'ez/Greek, obelisks. Decline: Arab Red Sea control, Adulis destroyed 702 AD, loss of S. Arabia 580–90, Beja rebellions."
        },
        {
          "term": "Zagwe Dynasty (~1150–1270)",
          "detail": "Founded by Mera Tekle Haymanot (Agaw), capital Adefa/Roha (Lalibela), 11 rock-hewn churches; overthrown by Yekuno Amlak (1270)."
        },
        {
          "term": "Sultanate of Shewa (896 AD)",
          "detail": "Earliest Muslim sultanate along Zeila route (Makhzumite dynasty); succeeded by Ifat/Walasma dynasty in 1285 AD."
        }
      ],
      "lessons": [
        {
          "id": "g9-hist-u3-s1",
          "title": "3.1.1 Afro-Asiatic Language Super-Family",
          "shortLabel": "3.1.1 Afro-Asiatic",
          "xp": 35,
          "durationMin": 6,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-3-1a-c1",
              "type": "concept",
              "kicker": "Section 3.1.1 · Cushitic",
              "title": "Cushitic Language Sub-Divisions",
              "body": "Ethiopia and the Horn have over 80 languages in two superfamilies: Afro-Asiatic (largest) and Nilo-Saharan. Cushitic has the widest coverage and speakers: North Cushitic (Beja, NW Eritrea); Central Cushitic (Bilen, Agaw: Qimant, Himitagna, Awign); East Lowland Cushitic (Oromo, Afar, Somali, Konso, Gidole, Erbore, Dassenech, Saho); East Highland Cushitic (Hadiya, Kambata, Tambaro, Halaba, Sidama, Gedeo, Burji); Southern Cushitic (Dhalo in Kenya, Nbugua in Tanzania).",
              "variant": "definition",
              "textbookPage": "pp. 40–41",
              "tipFromPip": "Exam trap: Agaw is CENTRAL Cushitic (not East Highland Cushitic!).",
              "formula": "Afro-Asiatic = Cushitic  +  Semitic  +  Omotic"
            },
            {
              "id": "h9-3-1a-c2",
              "type": "concept",
              "kicker": "Section 3.1.1 · Semitic & Omotic",
              "title": "Semitic & Omotic Families",
              "body": "Semitic splits into North Semitic (Ge'ez—now church liturgical, Tigre, Tigrigna) and South Semitic (Amharic, Argobba, Gafat [extinct], Guraghigna, Siltie, Harari, Zay). Omotic speakers live mostly in the Omo River basin (plus Shinasha in Benishangul-Gumuz and Anfillo in Wallaga). Two key groups: Ometo (Wolaita, Gamo) and Gonga (Keficho).",
              "variant": "trick",
              "textbookPage": "p. 42",
              "tipFromPip": "Remember Gafat = an extinct South Semitic language.",
              "callout": "Extinct language example: Gafat  |  Church liturgical language: Ge'ez."
            },
            {
              "id": "h9-3-1a-q1",
              "type": "mcq",
              "prompt": "Which of the following is NOT an East Highland Cushitic language spoken in southern Ethiopia?",
              "options": [
                "Sidama",
                "Hadiya",
                "Agaw",
                "Burji"
              ],
              "correctIndex": 2,
              "explanation": "Agaw belongs to Central Cushitic, not Eastern Highland Cushitic."
            }
          ]
        },
        {
          "id": "g9-hist-u3-s2",
          "title": "3.1.1 Nilo-Saharan Super-Family",
          "shortLabel": "3.1.1 Nilo-Saharan",
          "xp": 25,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-3-1b-c1",
              "type": "concept",
              "kicker": "Section 3.1.1 · Western Border",
              "title": "Chari-Nile & Koman Families",
              "body": "Nilo-Saharan speakers live mostly along the Ethio-Sudanese border (plus Abay gorge and tributaries in Wallaga). Its two Ethiopian families are Chari-Nile (Anuak, Nuer, Mi'en, Majang, Benishangul, Kunama, Mursi, Surma, Tirma) and Koman (Gumuz, Koma, Sese, Ma'o, Komo). Decreasing speakers place some Ethiopian languages in danger of extinction (e.g., Gafat disappeared).",
              "variant": "formula",
              "textbookPage": "pp. 42–43",
              "tipFromPip": "Link Chari-Nile & Koman to Ethiopia's western borderlands!",
              "formula": "Nilo-Saharan = Chari-Nile (Mursi, Anuak, Nuer...) + Koman (Gumuz, Ma'o, Komo...)"
            },
            {
              "id": "h9-3-1b-q1",
              "type": "mcq",
              "prompt": "The peoples living along Ethiopia's western border mainly speak languages in:",
              "options": [
                "Chari-Nile and Koman",
                "Cushitic and Semitic",
                "Omotic and Cushitic",
                "Indo-European"
              ],
              "correctIndex": 0,
              "explanation": "Chari-Nile and Koman are the two Ethiopian branches of the Nilo-Saharan superfamily."
            }
          ]
        },
        {
          "id": "g9-hist-u3-s3",
          "title": "3.1.2 Indigenous Religions & Judaism",
          "shortLabel": "3.1.2 Indigenous/Jews",
          "xp": 25,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-3-1c-c1",
              "type": "concept",
              "kicker": "Section 3.1.2 · Native & Ancient",
              "title": "Waqeffanna & Bete-Israel",
              "body": "Indigenous religions believe in one Supreme Being while attributing sacred power to nature and revering ancestors. In Oromo Waqeffanna, the Supreme Being is Waqa, manifested through spirits called Ayyana; spiritual intermediaries are Qallu (male) and Qallitti (female). Mixing indigenous and introduced faiths is syncretism. Judaism has ancient roots among the Bete-Israel ('House of Israel') of NW Ethiopia, sharing Old Testament teachings and Ge'ez liturgy with Ethiopian Orthodoxy; most migrated to Israel in the 1980s–90s.",
              "variant": "definition",
              "textbookPage": "pp. 43–45",
              "tipFromPip": "Define syncretism: blending of indigenous beliefs with Christianity or Islam.",
              "callout": "Waqa (Supreme Being) → Ayyana (spirits) → Qallu/Qallitti (intermediaries)."
            },
            {
              "id": "h9-3-1c-q1",
              "type": "mcq",
              "prompt": "What term describes the mixing of indigenous religious practices with Christianity or Islam?",
              "options": [
                "Monotheism",
                "Syncretism",
                "Periodisation",
                "Reformation"
              ],
              "correctIndex": 1,
              "explanation": "Textbook p. 44 defines syncretism as the phenomenon of mixing religions."
            }
          ]
        },
        {
          "id": "g9-hist-u3-s4",
          "title": "3.1.2 Christianity in Ethiopia",
          "shortLabel": "3.1.2 Christianity",
          "xp": 35,
          "durationMin": 6,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-3-1d-c1",
              "type": "concept",
              "kicker": "Section 3.1.2 · Introduction & Expansion",
              "title": "Frumentius, Nine Saints & Medieval Monasteries",
              "body": "Christianity arrived in Aksum c. 330 AD when Frumentius (Abuna Salam) converted King Ezana (r. 320–350 AD). Consecrated by Patriarch Atnatewos of Alexandria, Egyptian bishops led the Ethiopian Orthodox Church until 1959, when Abune Basilios became the first Ethiopian Patriarch. Late 5th C. monks called the 'Nine Saints' spread the faith, founded Debre-Damo, and translated the Bible into Ge'ez. Medieval leaders Abba Iyesus Moa, Abba Giyorgis Zegasicha, and Abune Tekle-Haymanot expanded monasteries south as far as Gamo.",
              "variant": "formula",
              "textbookPage": "pp. 45–47",
              "tipFromPip": "Key year: 1959 — Abune Basilios became Ethiopia's first Ethiopian Patriarch.",
              "formula": "330 AD Ezana/Frumentius → 5th C. Nine Saints → 1959 Abune Basilios"
            },
            {
              "id": "h9-3-1d-c2",
              "type": "concept",
              "kicker": "Section 3.1.2 · Missions",
              "title": "Jesuits (17th C.) & Modern Missionaries (19th–20th C.)",
              "body": "Portuguese Jesuits tried converting Orthodox Christians; in 1622 Emperor Susneyos declared Catholicism and Jesuit Afonso Mendes imposed changes, sparking civil war. In 1636, Emperor Fasilidas expelled the Jesuits, closing Ethiopia to Europe until the 19th century. In the 1800s–1900s, Catholic (Sapeto, De Jacobis, Massaja) and Protestant (CMS, LMS, Wesleyan Methodist, Sudan Interior Mission) missionaries translated scriptures, built schools/clinics, and spread across Ethiopia.",
              "variant": "definition",
              "textbookPage": "p. 48",
              "tipFromPip": "Cause-effect chain: Susneyos (1622) → unrest → Fasilidas expels Jesuits (1636)."
            },
            {
              "id": "h9-3-1d-q1",
              "type": "mcq",
              "prompt": "Who became the first Ethiopian Patriarch of the Ethiopian Orthodox Tewahedo Church in 1959?",
              "options": [
                "Abuna Salam",
                "Abune Basilios",
                "Abune Tekle-Haymanot",
                "Abba Iyesus Moa"
              ],
              "correctIndex": 1,
              "explanation": "Until 1959, the head of the Church was appointed from Egypt; Abune Basilios became the first Ethiopian Patriarch."
            }
          ]
        },
        {
          "id": "g9-hist-u3-s5",
          "title": "3.1.2 Islam in Ethiopia",
          "shortLabel": "3.1.2 Islam",
          "xp": 30,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-3-1e-c1",
              "type": "concept",
              "kicker": "Section 3.1.2 · Hijra to Aksum",
              "title": "Refugees in 615 AD & Three Peaceful Gateways",
              "body": "To escape Quraysh persecution in Mecca, Prophet Mohammed sent followers (led by Jafar Abu Talib) to Aksum in 615 AD. King Armah Ella Seham (al-Nejash) sheltered them until ~628 AD, leading the Prophet to exempt Aksum from jihad. Islam later spread peacefully along trade routes through three gateways: (1) Red Sea (Dahlak Islands after Adulis fell in 702 AD), (2) Gulf of Aden (Port of Zeila → Harar, Shewa, Wollo, Bale, Arsi, Hadiya), and (3) Indian Ocean (Mogadishu, Brava, Merca → Somali region).",
              "variant": "example",
              "textbookPage": "pp. 48–50",
              "tipFromPip": "Zeila was the most influential gateway into the interior highlands!",
              "workedSteps": [
                "Red Sea (North) → Dahlak Islands (10th C. sultanate).",
                "Gulf of Aden (East) → Zeila port into Harar, Shewa, Wollo, Bale, Arsi, Hadiya.",
                "Indian Ocean (SE) → Mogadishu, Brava & Merca into Somali areas."
              ]
            },
            {
              "id": "h9-3-1e-q1",
              "type": "mcq",
              "prompt": "Which port became the main gateway for Islam into the interior of Ethiopia after Adulis declined?",
              "options": [
                "Massawa",
                "Zeila",
                "Adulis",
                "Alexandria"
              ],
              "correctIndex": 1,
              "explanation": "After Adulis's destruction (702 AD), Zeila on the Gulf of Aden grew as the key interior gateway."
            }
          ]
        },
        {
          "id": "g9-hist-u3-s6",
          "title": "3.1.3 Settlement Patterns",
          "shortLabel": "3.1.3 Settlement",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-3-1f-c1",
              "type": "concept",
              "kicker": "Section 3.1.3 · Distribution",
              "title": "Peopling & Environmental Factors",
              "body": "Settlement patterns show how populations distribute across landscapes—shaped by pull factors (resource availability) and push factors (shortages), plus environmental, socioeconomic, and political forces. Cushitic speakers are the largest group, followed by Semitic speakers; Omotic peoples mostly inhabit the Omo River valley (SW Ethiopia), and Nilotic groups live primarily along the western Ethio-Sudanese border.",
              "variant": "definition",
              "textbookPage": "pp. 50–51",
              "tipFromPip": "Push = shortages pushing people away; Pull = resources attracting them."
            },
            {
              "id": "h9-3-1f-q1",
              "type": "true-false",
              "statement": "Push factors refer to resource abundance attracting people to settle in a place.",
              "correctAnswer": false,
              "explanation": "Shortage of resources pushes people away; availability pulls them in."
            }
          ]
        },
        {
          "id": "g9-hist-u3-s7",
          "title": "3.2 Pre-Aksumite States",
          "shortLabel": "3.2 Pre-Aksum",
          "xp": 25,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-3-2-c1",
              "type": "concept",
              "kicker": "Section 3.2 · Earliest Polities",
              "title": "Punt, Yeha, Hawlti-Melazo & Damat",
              "body": "Aksum was NOT Ethiopia's first state. Punt (3rd millennium BC) traded gold, ivory, panther skins, myrrh, and ostrich feathers with Egypt for hatchets, daggers, and necklaces. Yeha (30 km NE of Aksum, c. 1000 BC; peak 750–500 BC) preserves monumental stone temple walls. Hawlti-Melazo (SE of Aksum) yielded inscribed stone tablets. Damat (south of Aksum, 5th C. BC inscriptions) used the South Arabian title Mukarib and traded via Adulis.",
              "variant": "formula",
              "textbookPage": "p. 52",
              "tipFromPip": "Chronology clue: Punt was the earliest recorded state in the Horn!",
              "formula": "Punt (3rd mill. BC) → Yeha (~1000 BC) → Hawlti-Melazo & Damat (5th C. BC)"
            },
            {
              "id": "h9-3-2-q1",
              "type": "mcq",
              "prompt": "Which pre-Aksumite state's rulers adopted the South Arabian title 'Mukarib'?",
              "options": [
                "Punt",
                "Damat",
                "Yeha",
                "Zagwe"
              ],
              "correctIndex": 1,
              "explanation": "Local inscriptions show Damat's rulers used the political-religious title Mukarib."
            }
          ]
        },
        {
          "id": "g9-hist-u3-s8",
          "title": "3.3 Aksumite Kingdom",
          "shortLabel": "3.3 Aksum",
          "xp": 35,
          "durationMin": 6,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-3-3-c1",
              "type": "concept",
              "kicker": "Section 3.3 · Rise & Glory",
              "title": "Economy, Coinage, Writing & Monuments",
              "body": "Emerging in the 1st century AD, Aksum combined plough agriculture, tribute, and profitable Red Sea trade through Adulis. Between the 4th and 6th centuries, Aksum expanded from northern Eritrea to north Shewa, the Abay River, and across the Red Sea to South Arabia. It minted bronze, silver, and gold coins, evolved Ge'ez script (alongside Sabean and Greek for trade), built ships, and erected monumental stone obelisks/steles.",
              "variant": "definition",
              "textbookPage": "pp. 53–54",
              "tipFromPip": "Aksum was among the few ancient African kingdoms minting its own gold, silver, and bronze coins!"
            },
            {
              "id": "h9-3-3-c2",
              "type": "concept",
              "kicker": "Section 3.3 · Decline",
              "title": "Internal & External Factors of Decline",
              "body": "Aksum's decline accelerated when Muslim Arabs took control of the Red Sea and destroyed Adulis (702 AD), cutting vital trade revenue. Internally, rebellion hit King Kaleb (r. 500–535 AD); Aksum lost South Arabia (580–590 AD); and Beja rebellions in the north pushed the center south to Kubar (southern Tigray) and by the late 9th century into Agaw territory.",
              "variant": "definition",
              "textbookPage": "pp. 54–55",
              "tipFromPip": "Key turning point: 702 AD destruction of Adulis severed Aksum's trade wealth."
            },
            {
              "id": "h9-3-3-q1",
              "type": "mcq",
              "prompt": "Which major Red Sea port served as Aksum's main commercial outlet?",
              "options": [
                "Zeila",
                "Adulis",
                "Mombasa",
                "Sofala"
              ],
              "correctIndex": 1,
              "explanation": "Adulis was Aksum's main port until its destruction in 702 AD."
            }
          ]
        },
        {
          "id": "g9-hist-u3-s9",
          "title": "3.4 Zagwe Dynasty & 3.5 Sultanate of Shewa",
          "shortLabel": "3.4–5 Zagwe/Shewa",
          "xp": 35,
          "durationMin": 6,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-3-4-c1",
              "type": "concept",
              "kicker": "Section 3.4 · Zagwe (~1150–1270)",
              "title": "Lalibela Rock-Hewn Churches & Downfall",
              "body": "Founded ~1150 AD by Mera Tekle Haymanot from the Agaw ruling class in Lasta, Zagwe marked a political power shift (Semitic → Cushitic-speaking Agaw), NOT a brand-new kingdom. Capital: Adefa/Roha (renamed Lalibela). Outlets: Zeila and Dahlak. Famous achievement: 11 monolithic rock-hewn churches built under Emperor Lalibela. Downfall: violent succession struggles among princes + anti-Zagwe propaganda (Queen of Sheba/Solomon legend). In 1270 AD, Yekuno Amlak defeated the last king, Yetbarek.",
              "variant": "definition",
              "textbookPage": "pp. 55–58",
              "tipFromPip": "Exam favorite: Zagwe is remembered most for monolithic rock-hewn churches!"
            },
            {
              "id": "h9-3-5-c1",
              "type": "concept",
              "kicker": "Section 3.5 · Shewa (896 AD)",
              "title": "Earliest Muslim Sultanate & Rise of Ifat",
              "body": "Following the decline of northern trade, Zeila became the gateway for Muslim sultanates. The earliest was the Sultanate of Shewa (896 AD), founded on the left of the Awash River by the Makhzumite dynasty (claiming South Arabian descent). Internal power struggles weakened it, and in 1285 AD Umar Walasma founded the rival Walasma dynasty of Ifat, which absorbed Shewa and became the strongest rival to the Christian highland kingdom.",
              "variant": "definition",
              "textbookPage": "pp. 58–59",
              "tipFromPip": "Remember the handoff: Makhzumite (Shewa, 896 AD) → Walasma (Ifat, 1285 AD)."
            },
            {
              "id": "h9-3-4-q1",
              "type": "mcq",
              "prompt": "Who overthrew the last Zagwe king Yetbarek in 1270 AD?",
              "options": [
                "Mera Tekle Haymanot",
                "Yekuno Amlak",
                "Umar Walasma",
                "King Ezana"
              ],
              "correctIndex": 1,
              "explanation": "Yekuno Amlak defeated Yetbarek in 1270 AD and claimed to restore the 'Solomonic' line."
            }
          ]
        },
        {
          "id": "g9-hist-u3-rev",
          "title": "Unit 3 Review Questions (Textbook)",
          "shortLabel": "U3 Review",
          "xp": 50,
          "durationMin": 6,
          "kind": "boss",
          "steps": [
            {
              "id": "h9-3-r-1",
              "type": "match-pairs",
              "prompt": "Match each Ethiopian language family with its speaker (Unit 3 Review Part I):",
              "pairs": [
                {
                  "id": "h9-3-r-1-p1",
                  "left": "Chari-Nile",
                  "right": "Mursi"
                },
                {
                  "id": "h9-3-r-1-p2",
                  "left": "Semitic",
                  "right": "Argobba"
                },
                {
                  "id": "h9-3-r-1-p3",
                  "left": "Koman",
                  "right": "Ma'o"
                },
                {
                  "id": "h9-3-r-1-p4",
                  "left": "Omotic",
                  "right": "Konta"
                },
                {
                  "id": "h9-3-r-1-p5",
                  "left": "Cushitic",
                  "right": "Erob"
                }
              ],
              "explanation": "Directly from Unit 3 Review Part I (p. 62)."
            },
            {
              "id": "h9-3-r-2",
              "type": "mcq",
              "prompt": "Which state was formed FIRST in Ethiopia and the Horn?",
              "options": [
                "Punt",
                "Aksumite",
                "Damat",
                "Yeha"
              ],
              "correctIndex": 0,
              "explanation": "Textbook Unit 3 Review Part II #1: Punt."
            },
            {
              "id": "h9-3-r-3",
              "type": "mcq",
              "prompt": "Which language family is NOT predominantly spoken in Ethiopia and the Horn?",
              "options": [
                "Semitic",
                "Omotic",
                "Koman",
                "Cushitic"
              ],
              "correctIndex": 2,
              "explanation": "Textbook Unit 3 Review Part II #4: Koman has relatively smaller border populations."
            },
            {
              "id": "h9-3-r-4",
              "type": "mcq",
              "prompt": "The Zagwe dynasty is best known in Ethiopian history for its:",
              "options": [
                "Large-scale territorial expansion",
                "Monolithic churches",
                "Monopoly over Red Sea trade",
                "Rivalry with Muslim Arabs"
              ],
              "correctIndex": 1,
              "explanation": "Textbook Unit 3 Review Part II #5: Monolithic rock-hewn churches at Lalibela."
            }
          ]
        }
      ]
    },
    {
      "id": "g9-hist-u4",
      "unitNumber": 4,
      "title": "The Middle Ages and Early Modern World, c. 500 to 1750s",
      "subtitle": "Sections 4.1–4.7: Feudalism, Byzantine, Islam, Ottomans, Renaissance & Industry (pp. 64–82)",
      "color": "purple",
      "guideSummary": "After Western Rome fell (476 AD), Europe entered the Dark Ages (500–1000 AD) and feudalism, while the Byzantine Empire continued in the east. In Asia, Islam arose (610 AD), the Ottoman Empire rose (capturing Constantinople in 1453), and China followed the dynastic cycle under the Mandate of Heaven. Early capitalism, the Age of Explorations (Columbus, da Gama, Magellan), the Renaissance, Reformation, and early Industrial Revolution transformed the world into the modern era.",
      "guideNotes": [
        {
          "term": "Dark Age & Feudalism",
          "detail": "Dark Age (500–1000 AD) followed Western Rome's fall. Feudalism (500–1500): land (fief) traded for military service; Manor was basic unit."
        },
        {
          "term": "Byzantine Empire",
          "detail": "East Roman Empire; capital Constantinople; Justinian I (527–565); Orthodox Church split 1054; defeated at Manzikert 1071."
        },
        {
          "term": "Islam & Ottomans",
          "detail": "Islam (610 AD Mecca, Hijra 622). Ottomans conquered Constantinople 1453 (Istanbul), Syria 1516, Egypt 1517; janissaries infantry; stopped at Lepanto 1571."
        },
        {
          "term": "Chinese Dynastic Cycle",
          "detail": "Mandate of Heaven legitimized dynasties from Qin to Qing (ended 1911/12)."
        },
        {
          "term": "Explorations & Capitalism",
          "detail": "Da Gama (India 1498), Columbus (America 1492), Magellan (circumnavigation 1519–22); early capitalism reinvested profit into production."
        },
        {
          "term": "Renaissance & Reformation",
          "detail": "Renaissance (14th–17th C. Italy: humanism, da Vinci, Copernicus). Reformation (Martin Luther 1517, Huguenots, Anglican, Jesuits 1534, Peace of Westphalia 1648)."
        },
        {
          "term": "Industrial Revolution",
          "detail": "Began in Great Britain (1780s): Savery/Newcomen/James Watt steam engine, 1804 railway locomotive, spread to Europe & US (1800)."
        }
      ],
      "lessons": [
        {
          "id": "g9-hist-u4-s1",
          "title": "4.1.1 The Dark Age in Europe",
          "shortLabel": "4.1.1 Dark Age",
          "xp": 25,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-4-1a-c1",
              "type": "concept",
              "kicker": "Section 4.1.1 · 500–1000 AD",
              "title": "Collapse of Western Rome & Rural Life",
              "body": "The 'Dark Age' spanned Western Europe from 500 to 1000 AD after the Western Roman Empire collapsed from internal decay and external invasions (Anglo-Saxons & Franks, Huns, Magyars). Cities shrank, Greco-Roman civilization declined, societies became rural, knights practiced chivalry, and bishops/monks preserved records. Stability gradually returned around 1000 AD.",
              "variant": "definition",
              "textbookPage": "p. 65",
              "tipFromPip": "Remember the span: Dark Age = 500 AD to 1000 AD!"
            },
            {
              "id": "h9-4-1a-q1",
              "type": "fill-blank",
              "promptBefore": "The 'Dark Age' was a period of Western European history from 500 AD to ",
              "promptAfter": ".",
              "wordBank": [
                "1000 AD",
                "1453 AD",
                "1789 AD",
                "1500 BC"
              ],
              "correctAnswer": "1000 AD",
              "explanation": "Textbook Unit 4 Review Part IV #2: 500 to 1000 AD."
            }
          ]
        },
        {
          "id": "g9-hist-u4-s2",
          "title": "4.1.2 Feudal Society",
          "shortLabel": "4.1.2 Feudalism",
          "xp": 25,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-4-1b-c1",
              "type": "concept",
              "kicker": "Section 4.1.2 · 500–1500 AD",
              "title": "Fiefs, Vassalage, Manors & the Church",
              "body": "Feudalism organized Western Europe around holding land in exchange for service. A higher lord granted a piece of land (fief/feud) to a lower lord, who became his vassal. Ruling class: kings, nobles, knights, and higher clergy. The Manor (village) was the basic unit where lords held political, judicial, and military power over exploited peasants/serfs. The Roman Catholic Church owned vast land and dominated religion, education, and culture.",
              "variant": "definition",
              "textbookPage": "pp. 65–66",
              "tipFromPip": "Figure 4.1 pyramid: King → Lords → Knights → Peasants (serfs)."
            },
            {
              "id": "h9-4-1b-q1",
              "type": "mcq",
              "prompt": "In European feudalism, what was a piece of land granted to a vassal called?",
              "options": [
                "Manor",
                "Fief (feud)",
                "Polis",
                "Gult"
              ],
              "correctIndex": 1,
              "explanation": "A fief or feud was the land granted by a higher lord in exchange for loyalty and military service."
            }
          ]
        },
        {
          "id": "g9-hist-u4-s3",
          "title": "4.1.3 Byzantine Empire",
          "shortLabel": "4.1.3 Byzantine",
          "xp": 30,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-4-1c-c1",
              "type": "concept",
              "kicker": "Section 4.1.3 · East Roman Empire",
              "title": "Justinian, Crusades & Manzikert",
              "body": "The Byzantine Empire continued the East Roman Empire after Western Rome fell, with capital Constantinople (modern Istanbul) and Greek as official language. It reached its height under Emperor Justinian I (r. 527–565). The Orthodox Church formally split from Rome in 1054. After Seljuk Turks invaded Asia Minor (1040), Byzantium suffered a disastrous defeat at the Battle of Manzikert (1071). Christian Europe launched 8 major Crusades (starting 1096) against Seljuk Turks.",
              "variant": "definition",
              "textbookPage": "p. 67",
              "tipFromPip": "Textbook Unit 4 Review classifies Byzantine governance as an autocracy."
            },
            {
              "id": "h9-4-1c-q1",
              "type": "mcq",
              "prompt": "At which 1071 battle did the Seljuk Turks inflict a disastrous defeat on the Byzantine Empire?",
              "options": [
                "Lepanto",
                "Manzikert",
                "Waterloo",
                "Tondibi"
              ],
              "correctIndex": 1,
              "explanation": "At the Battle of Manzikert (1071), Byzantium lost most of Asia Minor to the Seljuk Turks."
            }
          ]
        },
        {
          "id": "g9-hist-u4-s4",
          "title": "4.2.1 The Rise and Expansion of Islam",
          "shortLabel": "4.2.1 Islam",
          "xp": 25,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-4-2a-c1",
              "type": "concept",
              "kicker": "Section 4.2.1 · Arabia to Empire",
              "title": "Hijra (622 AD) & Caliphates",
              "body": "Islam began in Mecca around 610 AD with Prophet Mohammed ('Islam' = submission to the will of Allah). Persecuted by the Quraysh tribe, Mohammed and his followers migrated to Medina in 622 AD (the Hijra, Year 1 of the Islamic calendar). After his death, the Umayyad and Abbasid Arab Caliphates expanded Islam from North Africa and Spain to Central Asia; later, Seljuk and Ottoman Turks extended it further.",
              "variant": "definition",
              "textbookPage": "pp. 68–69",
              "tipFromPip": "Remember: Umayyad first, then Abbasid Caliphates."
            },
            {
              "id": "h9-4-2a-q1",
              "type": "mcq",
              "prompt": "Which two Arab Caliphates succeeded Prophet Mohammed in ruling the medieval Muslim empire?",
              "options": [
                "Mamluk and Funj",
                "Umayyad and Abbasid",
                "Safavid and Mughal",
                "Walasma and Makhzumite"
              ],
              "correctIndex": 1,
              "explanation": "The Umayyad and Abbasid dynasties led the major medieval Arab Caliphates."
            }
          ]
        },
        {
          "id": "g9-hist-u4-s5",
          "title": "4.2.2 Expansion of the Ottoman Empire",
          "shortLabel": "4.2.2 Ottomans",
          "xp": 30,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-4-2b-c1",
              "type": "concept",
              "kicker": "Section 4.2.2 · Rise & Limits",
              "title": "Istanbul (1453), Janissaries & Trade Blockade",
              "body": "Named after chief Osman (Othman), Ottoman Turks replaced the Seljuks in the late 13th C. They took Anatolia (1336), Adrianople (1356), conquered Constantinople (1453, renamed Istanbul), Syria (1516), and Egypt (1517). Europe halted them at Vienna (1529) and defeated their fleet at Lepanto (1571). Elite infantry soldiers were called janissaries. Four social groups: Sultan, grand viziers, janissaries, occupational groups. Ottomans blocked Europeans from land routes to the Far East.",
              "variant": "definition",
              "textbookPage": "pp. 69–70",
              "tipFromPip": "Key date: 1453 = fall of Constantinople → sparks European sea exploration!"
            },
            {
              "id": "h9-4-2b-q1",
              "type": "fill-blank",
              "promptBefore": "The elite trained infantry of the Ottoman Turkish army were the ",
              "promptAfter": ".",
              "wordBank": [
                "janissaries",
                "viziers",
                "knights",
                "consuls"
              ],
              "correctAnswer": "janissaries",
              "explanation": "Textbook Unit 4 Review Part IV #1: janissaries."
            }
          ]
        },
        {
          "id": "g9-hist-u4-s6",
          "title": "4.2.3 Chinese Dynastic Cycle & 4.3 Early Capitalism",
          "shortLabel": "4.2.3–4.3 China/Cap",
          "xp": 30,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-4-2c-c1",
              "type": "concept",
              "kicker": "Section 4.2.3 · Imperial China",
              "title": "Dynastic Cycle & Mandate of Heaven",
              "body": "Imperial China ruled from the Qin to the Qing dynasty (ended by revolution in 1911/1912) through educated Confucian scholar-officials. Under the 'dynastic cycle,' a new strong dynasty ruled well with the 'Mandate of Heaven' (legitimacy), but when corruption and weakness caused it to lose popular support, rebels replaced it and the cycle repeated.",
              "variant": "definition",
              "textbookPage": "p. 71",
              "tipFromPip": "Link: losing the Mandate of Heaven justified replacing a corrupt dynasty."
            },
            {
              "id": "h9-4-3-c1",
              "type": "concept",
              "kicker": "Section 4.3 · Early Capitalism",
              "title": "Reinvesting Capital for Production",
              "body": "Unlike earlier systems that spent wealth on pyramids or cathedrals, capitalism used accumulated capital to enlarge productive capacity. As old Roman towns revived, merchants bought raw materials, paid workers to manufacture goods, and sold finished products for profit—despite transport dangers and heavy tolls.",
              "variant": "definition",
              "textbookPage": "pp. 71–72",
              "tipFromPip": "Key difference: capital reinvested into production instead of non-productive monuments."
            },
            {
              "id": "h9-4-2c-q1",
              "type": "mcq",
              "prompt": "Under the Chinese emperor, imperial China was administered mainly by:",
              "options": [
                "Confucian scholars/officials",
                "Elected councils",
                "Feudal lords",
                "Janissaries"
              ],
              "correctIndex": 0,
              "explanation": "Unit 4 Summary (p. 80) notes imperial China was administered by highly educated Confucian officials."
            }
          ]
        },
        {
          "id": "g9-hist-u4-s7",
          "title": "4.4 Age of Explorations and Discoveries",
          "shortLabel": "4.4 Explorations",
          "xp": 30,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-4-4-c1",
              "type": "concept",
              "kicker": "Section 4.4 · 15th–16th C.",
              "title": "Motives & Major Voyages",
              "body": "Triggered partly by the Ottoman blockade of eastern trade routes, Spain and Portugal led oceanic exploration—aided by the compass, better maps/ships, and sponsors like Prince Henry the Navigator (Portugal) and Queen Isabella (Spain). Key voyages: Vasco da Gama reached India (1498), Christopher Columbus reached America for Spain (1492; named after Amerigo Vespucci), and Ferdinand Magellan's crew circumnavigated the globe (1519–1522).",
              "variant": "formula",
              "textbookPage": "pp. 72–74",
              "tipFromPip": "Don't mix up 1492 (Columbus/America) and 1498 (da Gama/India)!",
              "formula": "1492 Columbus (America)  |  1498 da Gama (India)  |  1519–22 Magellan (World)"
            },
            {
              "id": "h9-4-4-q1",
              "type": "mcq",
              "prompt": "Which explorer reached America in 1492 in the service of Spain?",
              "options": [
                "Vasco da Gama",
                "Christopher Columbus",
                "Ferdinand Magellan",
                "Henry the Navigator"
              ],
              "correctIndex": 1,
              "explanation": "Textbook Unit 4 Review Part III #6: Christopher Columbus (1492)."
            }
          ]
        },
        {
          "id": "g9-hist-u4-s8",
          "title": "4.5 The Renaissance",
          "shortLabel": "4.5 Renaissance",
          "xp": 30,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-4-5-c1",
              "type": "concept",
              "kicker": "Section 4.5 · 14th–17th C.",
              "title": "Humanism, Arts, Literature & Science",
              "body": "Renaissance means 'rebirth' of learning. Starting in urban Italy and spreading across Europe, it emphasized ancient Greek/Roman classics, humanism, secularism, linear perspective, naturalism, questioning minds, and writing in vernacular (national) languages instead of Latin. Literature: Dante (Divine Comedy), Thomas More (Utopia), Cervantes (Don Quixote), Shakespeare. Art: Leonardo da Vinci (Mona Lisa, Last Supper), Michelangelo (Creation of Adam, David). Science: Vesalius (anatomy) and Nicholas Copernicus (Earth orbits the Sun).",
              "variant": "definition",
              "textbookPage": "pp. 74–76",
              "tipFromPip": "Memorize the breakthrough: Copernicus challenged Earth-centered astronomy!"
            },
            {
              "id": "h9-4-5-q1",
              "type": "mcq",
              "prompt": "Which Renaissance scientist declared that the Earth revolves around the Sun?",
              "options": [
                "Vesalius",
                "Nicholas Copernicus",
                "Leonardo da Vinci",
                "Martin Luther"
              ],
              "correctIndex": 1,
              "explanation": "Polish scientist Nicholas Copernicus overturned the geocentric view with heliocentrism."
            }
          ]
        },
        {
          "id": "g9-hist-u4-s9",
          "title": "4.6 The Reformation & 4.7 Industrial Revolution",
          "shortLabel": "4.6–7 Reform/Ind.",
          "xp": 35,
          "durationMin": 6,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-4-6-c1",
              "type": "concept",
              "kicker": "Section 4.6 · Reformation (1517)",
              "title": "Protestant Split & Counter-Reformation",
              "body": "In 1517, Martin Luther sparked the Reformation in Germany over social, political, economic, and religious causes (including corruption and selling indulgences). Branches formed: Calvinists (Huguenots in France), Presbyterians (John Knox, Scotland 1560), and Anglican Church (Henry VIII/Elizabeth I, England). The Catholic Counter-Reformation founded the Jesuits (Ignatius Loyola, 1534). Conflicts peaked in the Thirty Years' War (1618–1648), ended by the Peace of Westphalia (1648).",
              "variant": "definition",
              "textbookPage": "pp. 76–77",
              "tipFromPip": "Exam trap: French Calvinists = HUGUENOTS (NOT Presbyterians — that's Scotland!)."
            },
            {
              "id": "h9-4-7-c1",
              "type": "concept",
              "kicker": "Section 4.7 · Industrial Revolution",
              "title": "Machines, Steam Power & Global Spread",
              "body": "Beginning in Great Britain in the 1780s, machines replaced hand labor in factories. Steam engines pioneered by Savery (1698) and Newcomen (c. 1705–1711) were improved by James Watt (1782–84) for factories, steamships, and railways (first steam locomotive: 1804). By 1850, Britain's cotton industry equaled all of continental Europe combined. Industrialization spread to Belgium, France, Germany, and the United States (1800).",
              "variant": "definition",
              "textbookPage": "pp. 78–79",
              "tipFromPip": "Remember: Britain 1780s → James Watt steam → 1804 locomotive → US 1800."
            },
            {
              "id": "h9-4-6-q1",
              "type": "true-false",
              "statement": "Calvinist followers in France were called Presbyterians.",
              "correctAnswer": false,
              "explanation": "Textbook Unit 4 Review Part I #1: False — French Calvinists were called Huguenots (Scottish Calvinists were Presbyterians)."
            }
          ]
        },
        {
          "id": "g9-hist-u4-rev",
          "title": "Unit 4 Review Questions (Textbook)",
          "shortLabel": "U4 Review",
          "xp": 55,
          "durationMin": 7,
          "kind": "boss",
          "steps": [
            {
              "id": "h9-4-r-1",
              "type": "true-false",
              "statement": "The Ottomans conquered Constantinople in 1453 and renamed it Istanbul.",
              "correctAnswer": true,
              "explanation": "Unit 4 Review Part I #2: True."
            },
            {
              "id": "h9-4-r-2",
              "type": "true-false",
              "statement": "The Byzantine Empire was the East Roman Empire that survived the fall of the West.",
              "correctAnswer": true,
              "explanation": "Unit 4 Review Part I #3: True."
            },
            {
              "id": "h9-4-r-3",
              "type": "match-pairs",
              "prompt": "Match the medieval/early modern term (Unit 4 Review Part II):",
              "pairs": [
                {
                  "id": "h9-4-r-3-p1",
                  "left": "Qin",
                  "right": "First Chinese imperial dynasty"
                },
                {
                  "id": "h9-4-r-3-p2",
                  "left": "Leonardo da Vinci",
                  "right": "Mona Lisa"
                },
                {
                  "id": "h9-4-r-3-p3",
                  "left": "Knights",
                  "right": "Medieval European soldiers"
                },
                {
                  "id": "h9-4-r-3-p4",
                  "left": "Constantinople",
                  "right": "Istanbul"
                },
                {
                  "id": "h9-4-r-3-p5",
                  "left": "Polytheism",
                  "right": "Arabia before Islam"
                }
              ],
              "explanation": "Directly from Unit 4 Review Part II (p. 81)."
            },
            {
              "id": "h9-4-r-4",
              "type": "mcq",
              "prompt": "In Britain, Protestants established the church known as:",
              "options": [
                "Lutherans",
                "Jesuits",
                "Presbyterian",
                "Anglican"
              ],
              "correctIndex": 3,
              "explanation": "Unit 4 Review Part III #4: Anglican Church."
            },
            {
              "id": "h9-4-r-5",
              "type": "fill-blank",
              "promptBefore": "The two leading European nations in exploration in the 15th–16th centuries were Spain and ",
              "promptAfter": ".",
              "wordBank": [
                "Portugal",
                "Russia",
                "Austria",
                "Germany"
              ],
              "correctAnswer": "Portugal",
              "explanation": "Unit 4 Review Part IV #3: Spain and Portugal."
            }
          ]
        }
      ]
    },
    {
      "id": "g9-hist-u5",
      "unitNumber": 5,
      "title": "Peoples and States of Africa to 1500",
      "subtitle": "Sections 5.1–5.9: African languages, empires, trade & early contacts (pp. 83–102)",
      "color": "orange",
      "guideSummary": "Africa speaks over 1,000 languages in four superfamilies (Niger-Congo, Afro-Asiatic, Nilo-Saharan, Khoisan) plus non-native tongues like Arabic. Before 1500, major states thrived in North Africa (Mamluk Egypt, Funj), West Africa (Ghana, Mali, Songhai, Kanem-Bornu, Hausa city-states), Central/East Africa (Kongo, Swahili city-states), and Southern Africa (Great Zimbabwe, Mwene Mutapa, Khoi-Khoi, San), linked by Trans-Saharan gold-salt trade and early outside contacts.",
      "guideNotes": [
        {
          "term": "4 African Superfamilies",
          "detail": "Niger-Congo (largest; 450+ Bantu incl. Kiswahili), Afro-Asiatic (6 subgroups), Nilo-Saharan (6 subgroups), Khoisan (Khoikhoi & San)."
        },
        {
          "term": "North Africa",
          "detail": "Fatimids (969–1171); Mamluks (1250–1517, fell to Ottomans); Funj Sultanate (1504 Sennar, Sudan, fell to Egypt 1820s)."
        },
        {
          "term": "West African Empires",
          "detail": "Ghana (Kumbi Saleh, fell 1076); Mali (Sundiata, Mansa Musa 1312–37, Timbuktu); Songhai (Gao, fell 1591 Tondibi); Kanem-Bornu & Hausa (Kano)."
        },
        {
          "term": "Central/East/South Africa",
          "detail": "Kongo (Portugal 1482); Swahili ('coasters', Kilwa, Mombasa, Mogadishu); Great Zimbabwe → Mwene Mutapa (1450); Khoi-Khoi & San."
        },
        {
          "term": "Trans-Saharan Trade",
          "detail": "Regular from 4th C. via camels: West African gold ↔ NW African salt (+ enslaved people); drove empire power & Islamization."
        }
      ],
      "lessons": [
        {
          "id": "g9-hist-u5-s1",
          "title": "5.1 Languages and Peoples of Africa",
          "shortLabel": "5.1 Languages",
          "xp": 30,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-5-1-c1",
              "type": "concept",
              "kicker": "Section 5.1 · Four Superfamilies",
              "title": "African Language Classification",
              "body": "Linguists group Africa's 1,000+ languages into four superfamilies: (1) Niger-Congo / Congo-Kordofanian — largest speaker base (includes 450+ Bantu languages such as Kiswahili); (2) Afro-Asiatic — 6 subgroups (Berber, Chadic, Coptic, Cushitic, Omotic [Ethiopia only], Semitic); (3) Nilo-Saharan — 6 subgroups (Chari-Nile, Songhay, Saharan, Meban, Koman, Fur); (4) Khoisan — Khoikhoi & San (Kalahari Desert). Not all African languages are native (e.g., Arabic arrived 7th–11th C.; European colonial languages came later).",
              "variant": "formula",
              "textbookPage": "pp. 84–87",
              "tipFromPip": "Case study (p. 87): Neima in Moyale speaks Oromo & Somali (Cushitic), Amharic (Semitic), Swahili (Bantu), and English (non-native).",
              "formula": "Niger-Congo (largest)  ·  Afro-Asiatic  ·  Nilo-Saharan  ·  Khoisan"
            },
            {
              "id": "h9-5-1-q1",
              "type": "true-false",
              "statement": "All languages currently spoken in Africa are native to the continent.",
              "correctAnswer": false,
              "explanation": "Unit 5 Review Part I #1: False — Arabic, English, French, Spanish, and Portuguese were introduced from outside."
            }
          ]
        },
        {
          "id": "g9-hist-u5-s2",
          "title": "5.2 States in North Africa",
          "shortLabel": "5.2 North Africa",
          "xp": 25,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-5-2-c1",
              "type": "concept",
              "kicker": "Section 5.2 · Egypt & Sudan",
              "title": "Mamluk Egypt & the Funj Sultanate",
              "body": "Fatimid rulers governed Egypt from 969 to 1171 using Turkish soldiers called Mamluks, who later seized power and ruled Egypt (1250–1517). Despite Emperor Zara Yacob's efforts (1434–68), Ethio-Mamluk relations stayed tense; Ottoman firearms defeated the Mamluks in 1517. In northeast Africa (Sudan), cattle nomads founded the Funj Sultanate at Sennar in 1504; it clashed with Ethiopia (defeated by Susenyos c. 1620) and survived until conquered by Muhammad Ali of Egypt in the 1820s.",
              "variant": "definition",
              "textbookPage": "pp. 87–88",
              "tipFromPip": "Don't mix Fatimids (969–1171) with Mamluks (1250–1517)!"
            },
            {
              "id": "h9-5-2-q1",
              "type": "mcq",
              "prompt": "Who ruled Egypt between 969 and 1171 AD?",
              "options": [
                "Fatimids",
                "Ottoman Turks",
                "Mamluks",
                "The British"
              ],
              "correctIndex": 0,
              "explanation": "Textbook Unit 5 Review Part III #2: Fatimids."
            }
          ]
        },
        {
          "id": "g9-hist-u5-s3",
          "title": "5.3 Spread of Islam in West Africa",
          "shortLabel": "5.3 West Islam",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-5-3-c1",
              "type": "concept",
              "kicker": "Section 5.3 · Trade & Unity",
              "title": "Impact of Islam on West African Empires",
              "body": "Muslim Arabs conquered Egypt (642 AD), then North Africa, Morocco, and southern Spain. After an 11th-century revival, Islam expanded Trans-Saharan caravan trade with the Mediterranean, enriched West African and Muslim traders, strengthened cultural unity, and appealed to kings by combining political power with religious authority.",
              "variant": "definition",
              "textbookPage": "pp. 88–89",
              "tipFromPip": "Main driver: Islam boosted trade wealth and administrative literacy across West Africa."
            },
            {
              "id": "h9-5-3-q1",
              "type": "true-false",
              "statement": "Islam weakened Trans-Saharan trade between West Africa and the Mediterranean.",
              "correctAnswer": false,
              "explanation": "Islam significantly widened and enriched the Trans-Saharan caravan trade."
            }
          ]
        },
        {
          "id": "g9-hist-u5-s4",
          "title": "5.4 West African Empires: Ghana, Mali & Songhai",
          "shortLabel": "5.4 Ghana/Mali",
          "xp": 35,
          "durationMin": 6,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-5-4a-c1",
              "type": "concept",
              "kicker": "Section 5.4 · A–C",
              "title": "The Three Great Sudanic Empires",
              "body": "Ancient Ghana (Soninke people, 4th C., peak ~1000 AD, capital Kumbi Saleh) grew rich taxing Trans-Saharan trade until Almoravids captured it in 1076. Mali (Mandinka, founded by Sundiata Keita) peaked under Mansa Musa (1312–1337), famous for his Mecca pilgrimage; Timbuktu became a renowned center of Islamic learning. Songhai (capital Gao) broke free from Mali in the late 14th C., thrived on gold and Berber trade, and fell to Morocco at the Battle of Tondibi in 1591.",
              "variant": "formula",
              "textbookPage": "pp. 90–92",
              "tipFromPip": "Memorize sequence & capitals: Ghana (Kumbi Saleh) → Mali (Timbuktu) → Songhai (Gao).",
              "formula": "Ghana (1076)  →  Mali / Mansa Musa (1312–37)  →  Songhai / Tondibi (1591)"
            },
            {
              "id": "h9-5-4a-q1",
              "type": "mcq",
              "prompt": "Which empire became famous for Timbuktu's Islamic scholarship under Mansa Musa?",
              "options": [
                "Ghana",
                "Mali",
                "Songhai",
                "Kongo"
              ],
              "correctIndex": 1,
              "explanation": "Mansa Musa (1312–1337) ruled the Mali Empire and elevated Timbuktu into a major Islamic learning center."
            }
          ]
        },
        {
          "id": "g9-hist-u5-s5",
          "title": "5.4 Kanem-Bornu & the Hausa States",
          "shortLabel": "5.4 Hausa/Kanem",
          "xp": 25,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-5-4b-c1",
              "type": "concept",
              "kicker": "Section 5.4 · D–E",
              "title": "Central Sudanic Kingdoms & Walled City-States",
              "body": "Kanem-Bornu (Muslim dynasty in the grassland around Lake Chad) protected trade routes and collected taxes until trade shifted toward the Atlantic coast. The Hausa city-states emerged in Nigeria (1000–1200 AD): Kano, Katsina, Zazzau (Zaria), Gobir, Kebbi, Rano, and Zamfara. Famous for leather goods, crafts, and textiles—especially walled Kano—they received Islam from Kanem-Bornu.",
              "variant": "definition",
              "textbookPage": "p. 92",
              "tipFromPip": "Unit 5 Review matches Kano directly to 'Hausa city-state'!"
            },
            {
              "id": "h9-5-4b-q1",
              "type": "mcq",
              "prompt": "Which walled Hausa city-state was the most famous for leather goods and textiles?",
              "options": [
                "Gao",
                "Kano",
                "Kilwa",
                "Sennar"
              ],
              "correctIndex": 1,
              "explanation": "Kano was the most famous of the seven Hausa city-states."
            }
          ]
        },
        {
          "id": "g9-hist-u5-s6",
          "title": "5.5 Equatorial, Central & Eastern Africa",
          "shortLabel": "5.5 Kongo/Swahili",
          "xp": 30,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-5-5-c1",
              "type": "concept",
              "kicker": "Section 5.5 · A–B",
              "title": "Kingdom of Kongo & Swahili City-States",
              "body": "Bantu farmers migrated slowly east and south from the 1st millennium BC. In the late 14th C., Bantu peoples founded the Kingdom of Kongo (lower Zaire River); Portuguese explorers arrived in 1482 and 1491, followed by missionaries and colonization. On the Indian Ocean coast, Bantu–Arab–Persian fusion produced the Swahili ('coasters') city-states: Mogadishu, Malindi, Mombasa, Zanzibar, Kilwa (gold/ivory hub), Brava, Pate, Pemba, and Sofala (where Portugal built a fort in 1505).",
              "variant": "definition",
              "textbookPage": "pp. 92–93",
              "tipFromPip": "Swahili is a classic textbook example of cultural diffusion (Bantu + Arab + Persian)!"
            },
            {
              "id": "h9-5-5-q1",
              "type": "mcq",
              "prompt": "Which European country reached the Kingdom of Kongo first (1482)?",
              "options": [
                "Belgium",
                "Spain",
                "Portugal",
                "Germany"
              ],
              "correctIndex": 2,
              "explanation": "Textbook Unit 5 Review Part III #3: Portugal."
            }
          ]
        },
        {
          "id": "g9-hist-u5-s7",
          "title": "5.6 Southern Africa",
          "shortLabel": "5.6 Zimbabwe",
          "xp": 30,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-5-6-c1",
              "type": "concept",
              "kicker": "Section 5.6 · A–C",
              "title": "Great Zimbabwe, Khoi-Khoi & San",
              "body": "The Shona built Great Zimbabwe (11th–15th C.; name means 'stone houses') with massive circular stone walls, cattle husbandry, and gold trade with Swahili ports. After 1450 AD, the Rozwi clan founded Mwene Mutapa (conquered by Portugal in late 16th C.). Khoi-Khoi shifted from hunting to sheep/cattle herding after 1000 AD, later driven into the Kalahari by Dutch settlers. The San lived as hunter-gatherers using poison-tipped arrows and speaking click Khoisan languages.",
              "variant": "definition",
              "textbookPage": "pp. 94–95",
              "tipFromPip": "Distinguish: Khoi-Khoi = cattle breeders (since 1000 AD); San = hunter-gatherers."
            },
            {
              "id": "h9-5-6-q1",
              "type": "mcq",
              "prompt": "Since 1000 AD, the Khoi-Khoi mainly practiced:",
              "options": [
                "Hunting and gathering only",
                "Cattle and sheep breeding",
                "Urban ironworking",
                "Fishing"
              ],
              "correctIndex": 1,
              "explanation": "Textbook Unit 5 Review Part III #4: cattle breeding."
            }
          ]
        },
        {
          "id": "g9-hist-u5-s8",
          "title": "5.7–5.8 Intra-/Inter-continental & Trans-Saharan Trade",
          "shortLabel": "5.7–8 Trade",
          "xp": 25,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-5-7-c1",
              "type": "concept",
              "kicker": "Section 5.7–5.8 · Networks",
              "title": "Caravan Routes & Core Commodities",
              "body": "Intra-continental relations occur inside one continent; inter-continental between two or more. After camels were introduced, regular Trans-Saharan caravan routes operated from the 4th century AD—linking West Africa, Kanem, North Africa, and Egypt. Key traded items: gold (from West Africa), salt (mined in NW Africa), and enslaved people (expanding after 7th C. Arab emergence). Control of these routes built Ghana, Mali, and Songhai.",
              "variant": "definition",
              "textbookPage": "pp. 96–98",
              "tipFromPip": "Gold south → north; Salt north → south across the Sahara!"
            },
            {
              "id": "h9-5-7-q1",
              "type": "mcq",
              "prompt": "What was the main factor that contributed to the greatness of Ancient Ghana?",
              "options": [
                "The Trans-Saharan trade",
                "Trans-Atlantic trade",
                "Plantation sugar",
                "Industrial factories"
              ],
              "correctIndex": 0,
              "explanation": "Textbook Unit 5 Review Part III #1: The Trans-Saharan trade."
            }
          ]
        },
        {
          "id": "g9-hist-u5-s9",
          "title": "5.9 Early Contacts with the Outside World",
          "shortLabel": "5.9 Contacts",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-5-9-c1",
              "type": "concept",
              "kicker": "Section 5.9 · Global Turning Point",
              "title": "Coastal Exchanges & European Perceptions",
              "body": "East Africa's accessible coast connected early to Arabs, Greeks, Persians, Romans, Chinese, Indians, Spain, and Portugal. From the mid-15th century, Portugal and Spain sought global trade dominance, creating biased negative images of Africa to justify superiority. The tragic outcome of Afro-European exploration-era contact was the opening of the Trans-Atlantic Slave Trade.",
              "variant": "definition",
              "textbookPage": "pp. 98–99",
              "tipFromPip": "Unit 5 Review trap: Portugal & Spain (NOT Britain & France) were the FIRST European powers seeking to dominate Africa."
            },
            {
              "id": "h9-5-9-q1",
              "type": "true-false",
              "statement": "Britain and France were the first European countries determined to dominate Africa.",
              "correctAnswer": false,
              "explanation": "Unit 5 Review Part I #4: False — Portugal and Spain were the first."
            }
          ]
        },
        {
          "id": "g9-hist-u5-rev",
          "title": "Unit 5 Review Questions (Textbook)",
          "shortLabel": "U5 Review",
          "xp": 45,
          "durationMin": 6,
          "kind": "boss",
          "steps": [
            {
              "id": "h9-5-r-1",
              "type": "match-pairs",
              "prompt": "Match each African history term (Unit 5 Review Part II):",
              "pairs": [
                {
                  "id": "h9-5-r-1-p1",
                  "left": "Mansa Musa",
                  "right": "King of Mali Empire"
                },
                {
                  "id": "h9-5-r-1-p2",
                  "left": "Kano",
                  "right": "Hausa city-state"
                },
                {
                  "id": "h9-5-r-1-p3",
                  "left": "Mwene Mutapa",
                  "right": "Successor empire to Great Zimbabwe"
                },
                {
                  "id": "h9-5-r-1-p4",
                  "left": "Khoisan",
                  "right": "Language of Khoi-Khoi and San"
                }
              ],
              "explanation": "Directly from Unit 5 Review Part II (p. 101)."
            },
            {
              "id": "h9-5-r-2",
              "type": "true-false",
              "statement": "Egypt grew powerful under Turkish Mamluk rule from 1250 to 1517.",
              "correctAnswer": true,
              "explanation": "Unit 5 Review Part I #2: True."
            },
            {
              "id": "h9-5-r-3",
              "type": "true-false",
              "statement": "Controlling Trans-Saharan trade turned small Saharan states into powerful empires.",
              "correctAnswer": true,
              "explanation": "Unit 5 Review Part I #3: True."
            }
          ]
        }
      ]
    },
    {
      "id": "g9-hist-u6",
      "unitNumber": 6,
      "title": "Africa and the Outside World 1500–1880s",
      "subtitle": "Sections 6.1–6.5: Coastal contact, slave trade, legitimate trade, SA & missions (pp. 103–118)",
      "color": "green",
      "guideSummary": "Portugal pioneered coastal contact with West Africa in the 15th century, building Elmina (1482). Following Europe's colonization of the Americas, the devastating Trans-Atlantic ('Triangular') Slave Trade deported over 12 million Africans across three phases. After abolition, 'legitimate trade' in raw cash crops deepened economic dependence and spurred colonialism. Meanwhile, Dutch and British settlers reshaped South Africa (Great Trek, 1835), and European explorers and missionaries opened Africa's interior.",
      "guideNotes": [
        {
          "term": "Early Portuguese Posts",
          "detail": "Ceuta (1415), Cape Bojador (1432), Senegambia (1460), Elmina/Gold Coast (1482; lost to Dutch 1642). Introduced maize & cassava."
        },
        {
          "term": "Triangular Slave Trade",
          "detail": "Europe (cloth/guns/metal) → Africa (12M+ captives) → Americas (sugar/tobacco/coffee) → Europe. 3 phases: Piratic, Monopolistic, Free Trade."
        },
        {
          "term": "'Legitimate' Trade",
          "detail": "Raw materials post-abolition: palm oil, gum Arabic (Senegal), groundnuts (Guinea), rubber, cotton, cocoa → fueled colonialism."
        },
        {
          "term": "South Africa Settlers",
          "detail": "Dutch (1652), Boers (1657), Khoi-Dutch Wars, 9 Xhosa frontier wars, British take Cape (1795), Great Trek (1835)."
        },
        {
          "term": "Explorers & Missionaries",
          "detail": "1780s–1870s explorers mapped interior for commerce/colonialism; early Catholic expelled in Ethiopia/Benin; 19th C. CMS/LMS/Methodist."
        }
      ],
      "lessons": [
        {
          "id": "g9-hist-u6-s1",
          "title": "6.1 Contact with the Outside World",
          "shortLabel": "6.1 Contact",
          "xp": 25,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-6-1-c1",
              "type": "concept",
              "kicker": "Section 6.1 · Portuguese Coast",
              "title": "Henry the Navigator, Elmina & New Crops",
              "body": "Portugal led early Atlantic voyages along West Africa to bypass Muslim North Africa, reach West African gold, spread Christianity, and find India. Prince Henry the Navigator sponsored expeditions: Ceuta (1415–1769), Cape Bojador (1432), Cape Blanc (1441), Senegambia (1460), and the Castle of Elmina on the Gold Coast (1482 — lost to the Dutch in 1642). Contact introduced American crops like maize and cassava, boosting West/Central African populations.",
              "variant": "definition",
              "textbookPage": "pp. 104–106",
              "tipFromPip": "Key fortress: Elmina (1482, present-day Ghana)."
            },
            {
              "id": "h9-6-1-q1",
              "type": "mcq",
              "prompt": "Which American crops spread to West and Central Africa through coastal contact?",
              "options": [
                "Teff and enset",
                "Maize and cassava",
                "Wheat and barley",
                "Tea and silk"
              ],
              "correctIndex": 1,
              "explanation": "Maize and cassava spread through contact and contributed to 16th–17th C. population growth."
            }
          ]
        },
        {
          "id": "g9-hist-u6-s2",
          "title": "6.2 Slavery Before Trans-Atlantic Trade",
          "shortLabel": "6.2 Early Slavery",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-6-2a-c1",
              "type": "concept",
              "kicker": "Section 6.2 · Context",
              "title": "Earlier Markets vs. Trans-Atlantic Scale",
              "body": "Slavery existed in Africa, Europe, and Asia before the 15th century—used for domestic service and agriculture (e.g., Benin, Mali, Songhai) and moved down the Nile, across the Sahara, and to SW Asia/Indian states. However, the textbook notes all earlier numbers were small compared with the massive Trans-Atlantic Slave Trade.",
              "variant": "definition",
              "textbookPage": "pp. 106–107",
              "tipFromPip": "Understand the crucial difference in scale and race-based plantation chattel labor."
            },
            {
              "id": "h9-6-2a-q1",
              "type": "true-false",
              "statement": "Enslaved Africans were transported across the Sahara only after the Trans-Atlantic trade ended.",
              "correctAnswer": false,
              "explanation": "Trans-Saharan trade moved captives north long before the Trans-Atlantic trade began."
            }
          ]
        },
        {
          "id": "g9-hist-u6-s3",
          "title": "6.2 Trans-Atlantic (Triangular) Slave Trade",
          "shortLabel": "6.2 Triangular",
          "xp": 35,
          "durationMin": 6,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-6-2b-c1",
              "type": "concept",
              "kicker": "Section 6.2 · Triangular Routes",
              "title": "Origins, Legs & Three West African Conditions",
              "body": "After 1492, European plantations/mines in America needed labor after Native Americans died of disease/abuse and white laborers struggled in tropical climates. Triangular Trade connected 3 continents: Europe sent cotton, alcohol, firearms, and metal goods to Africa → enslaved Africans crossed to America/Caribbean to grow sugar, tobacco, and coffee → raw materials shipped back to Europe. Three West African circumstances enabled it: fragmentation of large states (Ghana, Mali, Songhai), existing slave supply, and conflicts among coastal states trading captives for guns.",
              "variant": "definition",
              "textbookPage": "pp. 108–110",
              "tipFromPip": "Map 6.3 shows the three legs clearly forming a triangle!"
            },
            {
              "id": "h9-6-2b-c2",
              "type": "concept",
              "kicker": "Section 6.2 · Phases & Impact",
              "title": "Three Phases & Devastation (12M+ People)",
              "body": "Three phases: (1) Piratic (15th C.–1580s: individual raiders/merchants), (2) Monopolistic (1580s+: government-backed companies; peak triangular volume), (3) Free Trade (1690s+: fierce competition by individual traders). Impacts: economically wrecked African agriculture/crafts while fueling European industrialization; politically spread war & insecurity; socially depopulated Africa of >12 million productive young people.",
              "variant": "formula",
              "textbookPage": "pp. 110–111",
              "tipFromPip": "Memorize the 3 phases in order: Piratic → Monopolistic → Free Trade.",
              "formula": "1. Piratic (to 1580s)  →  2. Monopolistic (1580s+)  →  3. Free Trade (1690s+)"
            },
            {
              "id": "h9-6-2b-q1",
              "type": "mcq",
              "prompt": "Approximately how many native Africans were enslaved and deported during the Trans-Atlantic Slave Trade?",
              "options": [
                "Around 500,000",
                "Around 2 million",
                "More than 12 million",
                "Around 50 million"
              ],
              "correctIndex": 2,
              "explanation": "Textbook p. 111: Historical records indicate more than 12 million native Africans were deported."
            }
          ]
        },
        {
          "id": "g9-hist-u6-s4",
          "title": "6.3 The 'Legitimate' Trade",
          "shortLabel": "6.3 Legit Trade",
          "xp": 25,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-6-3-c1",
              "type": "concept",
              "kicker": "Section 6.3 · Post-Abolition",
              "title": "Cash Crops & Path to Colonialism",
              "body": "As Europe gradually outlawed the slave trade in the 19th C., it promoted 'legitimate commerce': exchanging European manufactured goods for African raw materials and cash crops—palm oil (forest zones), gum Arabic (Senegal), groundnuts (Guinea), rubber, cotton, skins, and cocoa. Consequences: intensive resource exploitation, unequal trading terms without independent African industrialization, and direct stimulus for European colonialism.",
              "variant": "definition",
              "textbookPage": "pp. 111–112",
              "tipFromPip": "Remember why 'legitimate' is in quotation marks: it remained deeply unequal!"
            },
            {
              "id": "h9-6-3-q1",
              "type": "mcq",
              "prompt": "Which export commodity came mainly from Senegal during 'legitimate' trade?",
              "options": [
                "Gum Arabic",
                "Coffee",
                "Gold coins",
                "Teff"
              ],
              "correctIndex": 0,
              "explanation": "Textbook p. 112: gum Arabic from Senegal, groundnuts from Guinea, palm oil from coastal forests."
            }
          ]
        },
        {
          "id": "g9-hist-u6-s5",
          "title": "6.4 White Settlement in South Africa",
          "shortLabel": "6.4 South Africa",
          "xp": 30,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-6-4-c1",
              "type": "concept",
              "kicker": "Section 6.4 · Cape to Great Trek",
              "title": "Boers, Khoisan, Xhosa & the British",
              "body": "In 1652, a Dutch trading company founded a station in South Africa; in 1657 soldiers became farmers (Boers). Encroachment on grazing land sparked Khoi-Dutch Wars (1659 & 1673–77). Trek Boers later clashed with the Xhosa along the Zuurveld (from 1779, nine frontier wars over a century). Britain seized Cape Colony in 1795 and abolished slavery. Opposing Black freedom and equality, Boers migrated north starting in 1835 in the Great Trek.",
              "variant": "definition",
              "textbookPage": "pp. 112–114",
              "tipFromPip": "Great Trek (1835) = Boer reaction AGAINST British abolition of slavery & equality laws!"
            },
            {
              "id": "h9-6-4-q1",
              "type": "mcq",
              "prompt": "Why did the Boers launch the Great Trek northward in 1835?",
              "options": [
                "To flee drought only",
                "To oppose British laws abolishing slavery and promoting equality",
                "To fight Portugal",
                "To trade with Ethiopia"
              ],
              "correctIndex": 1,
              "explanation": "Textbook p. 114: Boers left in opposition to emancipation and equality between blacks and whites."
            }
          ]
        },
        {
          "id": "g9-hist-u6-s6",
          "title": "6.5 European Explorers and Missionaries",
          "shortLabel": "6.5 Missionaries",
          "xp": 25,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-6-5-c1",
              "type": "concept",
              "kicker": "Section 6.5 · Opening the Interior",
              "title": "Explorers & Missionary Societies",
              "body": "Between the 1780s and 1870s, European explorers mapped Africa's interior—often financed for future trade profits, acting directly as agents of colonialism. Early Portuguese Catholic missions (15th–16th C.) failed or were expelled in Benin and Ethiopia (17th C.) due to political interference, though a Christian convert ruled Kongo (1506). In the 19th C., British Anglican CMS, Wesleyan Methodist, and London Missionary Society (LMS) built schools and bases in Sierra Leone, West Africa, and South Africa.",
              "variant": "definition",
              "textbookPage": "pp. 115–116",
              "tipFromPip": "Early missions had little lasting impact until the 19th C. wave."
            },
            {
              "id": "h9-6-5-q1",
              "type": "true-false",
              "statement": "19th-century European explorers acted as completely neutral scientists with zero commercial or colonial links.",
              "correctAnswer": false,
              "explanation": "Financiers backed explorers mainly for future trading profits; they served as agents of colonial expansion."
            }
          ]
        },
        {
          "id": "g9-hist-u6-rev",
          "title": "Unit 6 Review Questions (Textbook)",
          "shortLabel": "U6 Review",
          "xp": 45,
          "durationMin": 6,
          "kind": "boss",
          "steps": [
            {
              "id": "h9-6-r-1",
              "type": "mcq",
              "prompt": "What was the Triangular Trade?",
              "options": [
                "Journey made by one ship",
                "Slave trade connecting three continents (Europe, Africa, Americas)",
                "Importing goods only from Britain",
                "Trade across the Sahara"
              ],
              "correctIndex": 1,
              "explanation": "Unit 6 Review Part I #1."
            },
            {
              "id": "h9-6-r-2",
              "type": "mcq",
              "prompt": "What goods did slave ships carry from Europe TO Africa?",
              "options": [
                "Raw sugar",
                "Cloth and guns",
                "Tobacco",
                "Coffee"
              ],
              "correctIndex": 1,
              "explanation": "Unit 6 Review Part I #2: Cloth, guns, alcohol, and metal goods."
            },
            {
              "id": "h9-6-r-3",
              "type": "mcq",
              "prompt": "What goods did slave ships carry from America TO Britain/Europe?",
              "options": [
                "Weapons",
                "Cloth",
                "Sugar",
                "Enslaved Africans"
              ],
              "correctIndex": 2,
              "explanation": "Unit 6 Review Part I #3: Sugar (plus tobacco and coffee)."
            },
            {
              "id": "h9-6-r-4",
              "type": "mcq",
              "prompt": "Where was the 'Slave Coast' located?",
              "options": [
                "North Africa",
                "West Africa",
                "East Africa",
                "The Caribbean"
              ],
              "correctIndex": 1,
              "explanation": "Unit 6 Review Part I #6: West Africa."
            }
          ]
        }
      ]
    },
    {
      "id": "g9-hist-u7",
      "unitNumber": 7,
      "title": "States, Principalities & Population Movements in Ethiopia (13th–Mid-16th C.)",
      "subtitle": "Sections 7.1–7.8: Solomonic, Adal, Oromo movement, Gadaa & egalitarian states (pp. 119–152)",
      "color": "blue",
      "guideSummary": "From 1270 to the mid-16th century, Ethiopia saw expansion under the 'Solomonic' Christian Kingdom (mobile capitals, Amba-Gishen, gult/rist) and rival Muslim sultanates along the Zeila route (Ifat, Adal). Trade rivalry exploded in the 1529–1543 war between Imam Ahmed and Christian kings, pulling in Ottoman Turkey and Portugal. Exhaustion aided massive 16th-century population movements—especially the Oromo, governed by the democratic Gadaa system and Moggasa/Guddifacha adoption. Sidama, Gedeo, Konso, and Burji practiced their own egalitarian governance.",
      "guideNotes": [
        {
          "term": "Solomonic Kingdom (1270+)",
          "detail": "Yekuno Amlak, Kibre Negest legend, Amde-Tsion (1314–44), Amba-Gishen prison (1300), mobile capitals, gult (non-hereditary tribute right) vs. rist (hereditary communal land)."
        },
        {
          "term": "Ifat & Adal Wars",
          "detail": "Amde Seyon beat Ifat (1332). Adal moved to Dakar (1367)/Harar (1520). Shimbra Kure (1529), Ottoman musketeers (1540), Ofla (1542), Woyna-Dega (1543)."
        },
        {
          "term": "Oromo Movement & Butta Wars",
          "detail": "Homeland Madda Walabu; Borana & Barentu confederacies; 12 Butta wars (1522–1618); Abba Muda at Madda Walabu; Harar built Jegol wall."
        },
        {
          "term": "Gadaa System",
          "detail": "10 age grades, 5 classes (Melba, Mudena, Kilole, Bifole, Michille), 8-year terms, Gumi-Gayo/Chaffe, Abba Gadaa, Sinqe women's institution, buqqisu impeachment."
        },
        {
          "term": "Moggasa & Guddifacha",
          "detail": "Guddifacha = adopting a child; Moggasa = adopting non-Oromo individuals/clans (Oromsu) with equal rights."
        },
        {
          "term": "Egalitarian Systems",
          "detail": "Sidama (Mote, Songo, Woma, Luwa 5 classes, halale), Gedeo (ballee, yaa), Konso (terraces, poqalla, hayyota, tselta), Burji (basha)."
        }
      ],
      "lessons": [
        {
          "id": "g9-hist-u7-s1",
          "title": "7.1 The 'Solomonic' Dynasty & Christian Kingdom",
          "shortLabel": "7.1 Solomonic",
          "xp": 35,
          "durationMin": 6,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-7-1-c1",
              "type": "concept",
              "kicker": "Section 7.1 · Restoration & Expansion",
              "title": "Kibre Negest, Amba-Gishen & Mobile Capitals",
              "body": "Yekuno Amlak (1270) founded the 'Solomonic' dynasty—using quotation marks because descent from King Solomon and Queen of Sheba (elaborated in the 14th C. Kibre Negest) is legendary. Amde-Tsion (r. 1314–44) expanded rapidly to control trade routes. To end succession wars, Widim-Ra'ad created the royal prison at Amba-Gishen (1300, destroyed 1540 by Imam Ahmed). From 1270 to Gondar (1636), monarchs ruled via mobile camps (Lake Haiq → Menz/Tegulet/Bulga → eastern Shewa) for food and firewood—causing local deforestation.",
              "variant": "definition",
              "textbookPage": "pp. 120–122",
              "tipFromPip": "Note why 'Solomonic' is in quotation marks: the Solomonic descent claim is legendary!"
            },
            {
              "id": "h9-7-1-c2",
              "type": "concept",
              "kicker": "Section 7.1 · Feudal Land",
              "title": "Gult vs. Rist Rights",
              "body": "Gult right was granted by the state to an official (bale-gult) to collect peasant tribute (in place of salary), mobilize labor, and raise troops—NOT hereditary. Rist right was a communal, hereditary birthright to land owned by peasants, who paid tribute (gibber) to the state for security.",
              "variant": "formula",
              "textbookPage": "pp. 122–123",
              "tipFromPip": "Exam classic: Rist = hereditary birthright | Gult = non-hereditary official right!",
              "formula": "Rist = hereditary communal land  |  Gult = non-hereditary tribute right (salary)"
            },
            {
              "id": "h9-7-1-q1",
              "type": "true-false",
              "statement": "Gult right was a hereditary communal birthright owned by peasants.",
              "correctAnswer": false,
              "explanation": "That defines RIST. Gult was non-hereditary, granted to loyal state officials in place of salary."
            }
          ]
        },
        {
          "id": "g9-hist-u7-s2",
          "title": "7.2 The Muslim Principalities",
          "shortLabel": "7.2 Sultanates",
          "xp": 25,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-7-2-c1",
              "type": "concept",
              "kicker": "Section 7.2 · Zeila Trade States",
              "title": "Ifat, Adal & Neighboring Sultanates",
              "body": "Along the profitable Zeila route rose Muslim sultanates: Ifat (1285, Umar Walasma), Fatagar, Dawaro, Bali, Dara, Arababini, Hadiya, and Sharka. Trade conflict pushed Amde Seyon to defeat Ifat in 1332. A Walasma branch withdrew southeast to form the vigorous Sultanate of Adal—centered at Dakar (near Harar, 1367), shifted to Harar (1520), and later to Awsa in Afar (1576/7).",
              "variant": "definition",
              "textbookPage": "pp. 123–125",
              "tipFromPip": "Trace Adal's three capitals: Dakar (1367) → Harar (1520) → Awsa (1576/7)."
            },
            {
              "id": "h9-7-2-q1",
              "type": "mcq",
              "prompt": "Which Muslim state reorganized resistance against the Christian kingdom after Ifat's 1332 defeat?",
              "options": [
                "Ifat",
                "Shewa",
                "Adal",
                "Bali"
              ],
              "correctIndex": 2,
              "explanation": "Textbook Unit 7 Review Part II #1: Adal."
            }
          ]
        },
        {
          "id": "g9-hist-u7-s3",
          "title": "7.3 Christian Kingdom vs. Sultanate of Adal",
          "shortLabel": "7.3 Adal War",
          "xp": 35,
          "durationMin": 6,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-7-3-c1",
              "type": "concept",
              "kicker": "Section 7.3 · 1520s–1559",
              "title": "Trade Roots, Battles & Foreign Powers",
              "body": "Driven chiefly by rivalry to monopolize the Zeila trade route (height: 1529–1543), Imam Ahmed ibn Ibrahim al-Ghazi (backed by his wife Bati Del Wanbara) united Afar, Argoba, Somali, and Harari forces. He defeated Lebne Dengel at Shimbra Kure (March 1529). International powers entered: Ottomans sent musketeers to Imam Ahmed (1540); Portugal sent soldiers under Christopher da Gama to Ethiopia (1541, killed at Ofla 1542). On Feb 25, 1543, Emperor Gelawdewos + Portuguese defeated and killed Imam Ahmed at Woyna-Dega. Later in 1559, Emir Nur killed Gelawdewos.",
              "variant": "formula",
              "textbookPage": "pp. 126–129",
              "tipFromPip": "Primary cause = LONG-DISTANCE TRADE control (NOT purely religion!).",
              "formula": "1529 Shimbra Kure (Ahmed wins) → 1542 Ofla (da Gama killed) → 1543 Woyna-Dega (Ahmed killed) → 1559 Nur"
            },
            {
              "id": "h9-7-3-q1",
              "type": "mcq",
              "prompt": "At which battle did Imam Ahmed achieve a decisive victory over Christian forces in March 1529?",
              "options": [
                "Lake Tana",
                "Woyna-Dega",
                "Ofla",
                "Shimbra Kure"
              ],
              "correctIndex": 3,
              "explanation": "Unit 7 Review Part II #2: Shimbra Kure."
            }
          ]
        },
        {
          "id": "g9-hist-u7-s4",
          "title": "7.4 Southern and Central States",
          "shortLabel": "7.4 S/C States",
          "xp": 25,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-7-4-c1",
              "type": "concept",
              "kicker": "Section 7.4 · Early States",
              "title": "Damot, Kafa, Wolaita, Gojjam & Frontier Societies",
              "body": "Central/southern states included Damot (earliest; king Motalami converted by Abune Tekle Haymanot; annexed by Amde Seyon 1316), Bizamo, Enareya, Kafa (independent from late 14th C.), Wolaita (Wolaita-Malla dynasty), Kambata, Gurage chiefdoms (Azmach, Abegaz, Nigus), and the Agaw Kingdom of Gojjam (king Zhan Chuhay vs. preacher Abba Za Yohannes; annexed by Amde Seyon). Trade and agriculture drove their economies. Along the western border lived less-centralized Nilo-Saharan communities led by elders and chiefs.",
              "variant": "definition",
              "textbookPage": "pp. 130–132",
              "tipFromPip": "Damot's king Motalami connects both Unit 7 and Unit 8 (Wolaita)!"
            },
            {
              "id": "h9-7-4-q1",
              "type": "mcq",
              "prompt": "Which famous southern state was ruled by Motalami before Amde Seyon annexed it in 1316?",
              "options": [
                "Kafa",
                "Damot",
                "Ifat",
                "Aksum"
              ],
              "correctIndex": 1,
              "explanation": "Damot was annexed into the Christian state in 1316."
            }
          ]
        },
        {
          "id": "g9-hist-u7-s5",
          "title": "7.5 Population Movements: Argoba, Afar, Somali & Oromo Causes",
          "shortLabel": "7.5 Causes",
          "xp": 25,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-7-5a-c1",
              "type": "concept",
              "kicker": "Section 7.5 · 16th Century",
              "title": "Who Moved and Why?",
              "body": "Christian–Adal wars displaced the Argoba (Zeila caravan merchants), Afar (drought + trade-route conflict toward middle Awash), and Somali (demographic pressure; returned after 1543). The largest movement was the Oromo (indigenous Cushitic people). Oral tradition places their homeland at Madda Walabu (Bale–Sidama borderlands). Two main causes: (1) demographic pressure (need for land/pasture for people & cattle), and (2) wars between Christian kingdoms and Muslim sultanates.",
              "variant": "definition",
              "textbookPage": "pp. 133–134",
              "tipFromPip": "Pinpoint the Oromo political-religious center: Madda Walabu!"
            },
            {
              "id": "h9-7-5a-q1",
              "type": "mcq",
              "prompt": "Where was Madda Walabu, the traditional Oromo political and religious center?",
              "options": [
                "Lake Tana shore",
                "Bale–Sidama borderlands",
                "Afar lowlands",
                "Northern Tigray"
              ],
              "correctIndex": 1,
              "explanation": "Textbook p. 134 locates Madda Walabu on the Bale–Sidama borderlands."
            }
          ]
        },
        {
          "id": "g9-hist-u7-s6",
          "title": "7.5 Oromo Confederacies, Butta Wars & Consequences",
          "shortLabel": "7.5 Expansion",
          "xp": 30,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-7-5b-c1",
              "type": "concept",
              "kicker": "Section 7.5 · Movement & Impacts",
              "title": "Borana/Barentu, 12 Butta Wars & Outcomes",
              "body": "Two confederacies led the expansion: Borana (NW direction: Mecha, Tulama, S. Borana, Guji) and Barentu (NE: Karayu, Marawa, Ittu, Humbana, Akachu, Wollo, Arsi). Between 1522 and 1618 they fought 12 Butta wars (Melba through Mudena), aided by Gadaa military organization, horses, and exhaustion of Christian/Adal states. Regional Gadaa centers included Oda Nabee, Oda Roba, Oda Bultum, Oda Bisil, and Oda Bulluq, linked by Abba Muda at Madda Walabu. Consequences: cultural integration, weakened old states (Damot/Bizamo/Ennarya), Christian capital shifted north to Lake Tana/Gondar, Adal shrunk inside Harar's Jegol wall, and Oromo adopted agriculture, Christianity, and Islam.",
              "variant": "definition",
              "textbookPage": "pp. 135–138",
              "tipFromPip": "Direction trick: BoRana → West/NW | BaRentu → East/NE (Hararghe/Wollo/Arsi)!"
            },
            {
              "id": "h9-7-5b-q1",
              "type": "mcq",
              "prompt": "What defensive wall did Emir Nur build around Harar during the Oromo expansion?",
              "options": [
                "Amado Kella",
                "Jegol Gimb",
                "Kati Halala Kella",
                "Kuripo"
              ],
              "correctIndex": 1,
              "explanation": "Emir Nur built the Jegol wall around Harar to defend the town (p. 138)."
            }
          ]
        },
        {
          "id": "g9-hist-u7-s7",
          "title": "7.6 The Gadaa System of the Oromo",
          "shortLabel": "7.6 Gadaa",
          "xp": 35,
          "durationMin": 6,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-7-6-c1",
              "type": "concept",
              "kicker": "Section 7.6 · Democracy",
              "title": "Age Grades, 5 Classes & Officials",
              "body": "Gadaa is an egalitarian democratic system combining 10 age grades (8 yrs each: Dabale, Game, Folle, Qondala, Raba-Dori, Gadaa [41–48 yrs], Yuba...) and 5 cyclical generation classes (Melba, Mudena, Kilole, Bifole, Michille). Power transferred peacefully every 8 years. Supreme lawmaking assembly: Gumi-Gayo / Chaffe (under Odaa sycamore tree). Elected officials: Abba Gadaa/Bokku (president/scepter), Abba Chaffe (assembly head), Abba Dula (war leader), Abba Sera (law), Abba Alanga (judge), Abba Sa'a (treasury). Core principles: rule of law, checks & balances, accountability, and impeachment (buqqisu). Women protected their rights through the Sinqe institution.",
              "variant": "trick",
              "textbookPage": "pp. 138–142",
              "tipFromPip": "Power transfer = EVERY 8 YEARS (non-hereditary, NO absolute ruler!).",
              "callout": "Key fact: Abba Bokku/Gadaa did NOT have absolute power — supreme authority rested on the Chaffe!"
            },
            {
              "id": "h9-7-6-q1",
              "type": "match-pairs",
              "prompt": "Match each Gadaa official title (Unit 7 Review Part II):",
              "pairs": [
                {
                  "id": "h9-7-6-q1-p1",
                  "left": "Abba Dula",
                  "right": "War leader"
                },
                {
                  "id": "h9-7-6-q1-p2",
                  "left": "Abba Bokku",
                  "right": "Father of scepter"
                },
                {
                  "id": "h9-7-6-q1-p3",
                  "left": "Abba Sa'a",
                  "right": "Father of treasury"
                },
                {
                  "id": "h9-7-6-q1-p4",
                  "left": "Abba Sera",
                  "right": "Father of law"
                },
                {
                  "id": "h9-7-6-q1-p5",
                  "left": "Abba Alanga",
                  "right": "Judge"
                },
                {
                  "id": "h9-7-6-q1-p6",
                  "left": "Abba Chaffe",
                  "right": "Head of the assembly"
                }
              ],
              "explanation": "Directly from Unit 7 Review Part II (p. 151)."
            }
          ]
        },
        {
          "id": "g9-hist-u7-s8",
          "title": "7.7 Moggasa and Guddifacha",
          "shortLabel": "7.7 Adoption",
          "xp": 20,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-7-7-c1",
              "type": "concept",
              "kicker": "Section 7.7 · Integration",
              "title": "Oromo Adoption Institutions",
              "body": "The Oromo peacefully integrated non-Oromo peoples through two adoption systems. Guddifacha is a parent adopting a child with full rights equal to a biological child. Moggasa (Oromsu) adopts non-Oromo individuals or entire clans into an Oromo clan by oath of allegiance (performed by the Abba Gadaa), granting equal protection, rights, and obligations—promoting national cohesion and cultural exchange.",
              "variant": "definition",
              "textbookPage": "pp. 142–143",
              "tipFromPip": "Memory hook: Guddifacha = kid/child | Moggasa = mass/clan group!"
            },
            {
              "id": "h9-7-7-q1",
              "type": "mcq",
              "prompt": "Which system incorporated non-Oromo individuals or whole groups into an Oromo clan with equal rights?",
              "options": [
                "Gult",
                "Moggasa",
                "Buqqisu",
                "Songo"
              ],
              "correctIndex": 1,
              "explanation": "Moggasa (Oromsu) integrated non-Oromo individuals or groups into a clan through an oath of allegiance."
            }
          ]
        },
        {
          "id": "g9-hist-u7-s9",
          "title": "7.8 Egalitarian Systems: Sidama, Gedeo, Konso & Burji",
          "shortLabel": "7.8 Egalitarian",
          "xp": 35,
          "durationMin": 6,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-7-8-c1",
              "type": "concept",
              "kicker": "Section 7.8 · Indigenous Democracies",
              "title": "Sidama & Gedeo",
              "body": "Sidama: led by Mote (king) with Songo elder council and Woma (peacemaker/ritual leader). Five rotating 8-year Luwa generations: Fulasa, Wawasa, Darara, Hirbora, Mogisa. Governed by moral truth (halale) and unwritten cultural code (sera). Gedeo (east of Lake Abaya, 7 clans): traditional governance called ballee, with elected leaders under the supreme Yaa council, Abba Gadaa, and 3 territorial roga officials.",
              "variant": "definition",
              "textbookPage": "pp. 143–148",
              "tipFromPip": "Match system to people: Sidama = Luwa | Gedeo = Ballee | Oromo = Gadaa!"
            },
            {
              "id": "h9-7-8-c2",
              "type": "concept",
              "kicker": "Section 7.8 · Indigenous Democracies",
              "title": "Konso & Burji",
              "body": "Konso (SW Ethiopia, 9 clans): famous for sustainable stone-terraced hills, sorghum/millet, and shelgeda (moringa). Decentralized walled villages (paletas) were governed by rotating elder councils (hayyota), priests (poqalla), and generation sets (tselta). Burji (two moieties: Dashcha & Jiremalecha): elective basha (shumet) system with two woma types (elective political elite & hereditary spiritual gan).",
              "variant": "definition",
              "textbookPage": "pp. 148–149",
              "tipFromPip": "Watch the Unit 7 Review trap: Burji's system is BASHA (NOT Luwa!)."
            },
            {
              "id": "h9-7-8-q1",
              "type": "true-false",
              "statement": "Traditional Burji administration had an elective system known as Luwa.",
              "correctAnswer": false,
              "explanation": "Unit 7 Review Part I #4: False — Burji used basha (shumet); Luwa belongs to Sidama."
            }
          ]
        },
        {
          "id": "g9-hist-u7-rev",
          "title": "Unit 7 Review Questions (Textbook)",
          "shortLabel": "U7 Review",
          "xp": 45,
          "durationMin": 6,
          "kind": "boss",
          "steps": [
            {
              "id": "h9-7-r-1",
              "type": "true-false",
              "statement": "The name 'Solomonic' is placed in quotation marks because descent from King Solomon is legendary.",
              "correctAnswer": true,
              "explanation": "Unit 7 Review Part I #1."
            },
            {
              "id": "h9-7-r-2",
              "type": "true-false",
              "statement": "Political organization among the Konso society was highly centralized.",
              "correctAnswer": false,
              "explanation": "Unit 7 Review Part I #6: False — Konso was decentralized across walled villages."
            },
            {
              "id": "h9-7-r-3",
              "type": "true-false",
              "statement": "The Gedeo traditional governance system is known as ballee.",
              "correctAnswer": true,
              "explanation": "Unit 7 Review Part I #7."
            },
            {
              "id": "h9-7-r-4",
              "type": "mcq",
              "prompt": "What were the Qallus in traditional Oromo society?",
              "options": [
                "War leaders",
                "Intermediaries between Oromo people and Waqa",
                "Tax collectors",
                "Foreign merchants"
              ],
              "correctIndex": 1,
              "explanation": "Unit 7 Review Part II #6: Intermediaries between Oromo people and Waqa."
            }
          ]
        }
      ]
    },
    {
      "id": "g9-hist-u8",
      "unitNumber": 8,
      "title": "Political, Social & Economic Processes in Ethiopia (Mid-16th–Mid-19th C.)",
      "subtitle": "Sections 8.1–8.5: Regional states, Gondar, Zemene-Mesafint, Yejju & Shewa (pp. 153–187)",
      "color": "purple",
      "guideSummary": "Between the mid-16th and mid-19th centuries, autonomous polities thrived across southern, western, and eastern Ethiopia (Tato, Kawo/Kati, Sera-Woma, Gibe & Leqa Oromo monarchies, Beni-Shangul sheikhdoms, Gambella, Harar, Afar, Somali). Meanwhile, the highland Christian kingdom established a permanent capital at Gondar (1636), prosperity peaked under three kings, and then decentralized into the Zemene-Mesafint (1769–1855), dominated by Yejju/Warra Sheh lords while isolated Shewa prospered.",
      "guideNotes": [
        {
          "term": "Omotic Title Systems",
          "detail": "Tato: Kafa (Mikkerecho, Kuripo) & Yem (Mowa). Kawo/Kati: Wolaita (Amado Kella), Dawuro (Kati Halala Kella), Gamo (dere/duletha/halaka)."
        },
        {
          "term": "Sera-Woma & Enset",
          "detail": "Hadiya, Kambata (Mt. Hambaricho), Halaba, Sidama, Gurage (Yajoka/Ye Gordana Sera), Siltie (YeSiltie Sera, Mule Gerad, Raga); enset staple."
        },
        {
          "term": "Western & Eastern States",
          "detail": "5 Gibe Oromo states (Limmu-Ennarya, Jimma, Gumma, Gomma, Gera) & Leqa states; Benishangul sheikhdoms; Gambella; Harar (Jegol, Ali ibn Dawd), Afar (amole), Somali (Guurti)."
        },
        {
          "term": "Gondarine Period (1636+)",
          "detail": "Founded by Fasilidas; prosperous under Fasilidas, Yohanes I, Iyasu I; ~70,000 pop., Jeberti traders & Bete-Israel artisans; Itege Mentewab."
        },
        {
          "term": "Zemene-Mesafint & Yejju",
          "detail": "1769 (Ras Mikael kills Iyoas) to 1855 (Tewodros II); Yejju/Warra Sheh (Ali I 1786, Ras Gugsa); Shewa stayed isolated & stable (Negasi → Sahle Sellase)."
        }
      ],
      "lessons": [
        {
          "id": "g9-hist-u8-s1",
          "title": "8.1.1 Omotic States: Tato System (Kafa & Yem)",
          "shortLabel": "8.1.1 Tato",
          "xp": 25,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-8-1a-c1",
              "type": "concept",
              "kicker": "Section 8.1.1 · Kafa & Yem",
              "title": "Highly Organized Tato Monarchies",
              "body": "Kafa (south of Gojeb River, capital Bonga) was ruled by a hereditary king titled Tato, assisted by a council of nobles (Mikkerecho) that chose successors. Economy: coffee (originated here), enset, ivory, honey, gold. Kafa built deep defensive trenches (Kuripo) and stayed independent until the late 19th C. Yem (capital Angari, Mowa dynasty) was also led by a Tato (or amno), advised by 12 councilors (astessors) led by waso.",
              "variant": "definition",
              "textbookPage": "pp. 154–157",
              "tipFromPip": "Remember: Kafa trenches = Kuripo  |  Kafa council = Mikkerecho!"
            },
            {
              "id": "h9-8-1a-q1",
              "type": "mcq",
              "prompt": "What was the title of the king in the kingdoms of Kafa and Yem?",
              "options": [
                "Kawo",
                "Tato",
                "Woma",
                "Moti"
              ],
              "correctIndex": 1,
              "explanation": "Both Kafa and Yem used the royal title Tato."
            }
          ]
        },
        {
          "id": "g9-hist-u8-s2",
          "title": "8.1.1 Omotic States: Kawo / Kati System",
          "shortLabel": "8.1.1 Kawo/Kati",
          "xp": 30,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-8-1b-c1",
              "type": "concept",
              "kicker": "Section 8.1.1 · Omo River States",
              "title": "Wolaita, Dawuro, Konta, Gamo & Defensive Kella Walls",
              "body": "Wolaita, Gamo, and Gofa called their king Kawo; Dawuro and Konta used Kati. Wolaita was ruled by Wolaita-Malla and Tigre-Mala dynasties (famous stone wall: Amado Kella). Dawuro's Kawuka dynasty (Kati Erashu, Kati Halala) built Kati Halala Kella. Gamo organized 40–55 autonomous units (dere), governed by the duletha assembly of elected halaka. Basketo, Maleh, Kara, Zayise, and Oyda used khati; Kore used elective khate. Staple crop: enset.",
              "variant": "definition",
              "textbookPage": "pp. 157–160",
              "tipFromPip": "Unit 8 Review asks: official title of Wolaita's king = Kawo!"
            },
            {
              "id": "h9-8-1b-q1",
              "type": "mcq",
              "prompt": "The official title of the king of Wolaita was:",
              "options": [
                "Moti",
                "Kawo",
                "Tato",
                "Nigus"
              ],
              "correctIndex": 1,
              "explanation": "Textbook Unit 8 Review Part I #3: Kawo."
            }
          ]
        },
        {
          "id": "g9-hist-u8-s3",
          "title": "8.1.1 Cushitic & Semitic Sera-Woma States",
          "shortLabel": "8.1.1 Sera-Woma",
          "xp": 30,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-8-1c-c1",
              "type": "concept",
              "kicker": "Section 8.1.1 · Highland States",
              "title": "Sera, Woma, Enset Culture, Gurage & Siltie",
              "body": "Highland East Cushitic peoples (Hadiya, Kambata, Tambaro, Halaba, Sidama, Qabena) used unwritten communal law (sera) and kings titled woma (garad among Hadiya). Kambata centered on Mount Hambaricho (Oyata clan). Most shared the 'enset-culture complex' (Enset edulis), enabling dense populations (Konso farmed terraced sorghum/millet instead). Semitic Gurage chiefdoms used Azmach/Abegaz/Nigus and Yajoka Sera (Sebat Bet) / Ye Gordana Sera (Kistane); Siltie used YeSiltie Sera (leader Mule Gerad, assembly YeMule Siltie Melcho, court Raga).",
              "variant": "definition",
              "textbookPage": "pp. 160–167",
              "tipFromPip": "Mount Hambaricho = sacred ritual & political center of Kambata!"
            },
            {
              "id": "h9-8-1c-q1",
              "type": "mcq",
              "prompt": "What staple plant supported high population density across most southern Ethiopian states (except Konso)?",
              "options": [
                "Enset (Enset edulis)",
                "Maize only",
                "Coffee",
                "Cotton"
              ],
              "correctIndex": 0,
              "explanation": "Textbook pp. 163–164 describe the 'enset-culture complex' as the dietary backbone of dense southern populations."
            }
          ]
        },
        {
          "id": "g9-hist-u8-s4",
          "title": "8.1.2 Western States: Gibe & Leqa Monarchies",
          "shortLabel": "8.1.2 Gibe/Leqa",
          "xp": 30,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-8-2a-c1",
              "type": "concept",
              "kicker": "Section 8.1.2 · A–B",
              "title": "From Gadaa to Moti: 5 Gibe & 2 Leqa States",
              "body": "In the early 19th C., settled farming and continuous wars empowered Abba Dula war leaders over Abba Boku—transforming Gadaa into monarchies titled moti. Five Gibe Oromo states emerged (all converted to Islam): Limmu-Ennarya (earliest, center Saqqa, peak Abba Bagibo), Jimma (strongest mid-19th C., Abba Jifar I, coffee trade), Gumma (Oncho Jilcha), Gomma (first to accept Islam), and Gera (Tullu Gunji). In Wallaga rose Leqa Naqamte (Bakare Godana, Moroda, Kumsa Moroda) and Leqa Qellem (Tullu, Jote), linked to Ethio-Sudanese trade.",
              "variant": "definition",
              "textbookPage": "pp. 167–170",
              "tipFromPip": "Unit 8 Review trap: Komosha is a Beni-Shangul sheikhdom, NOT a Gibe Oromo state!"
            },
            {
              "id": "h9-8-2a-q1",
              "type": "mcq",
              "prompt": "Which of the following was NOT an Oromo state?",
              "options": [
                "Jimma",
                "Komosha",
                "Limmu-Ennarya",
                "Gera"
              ],
              "correctIndex": 1,
              "explanation": "Unit 8 Review Part I #4: Komosha was one of the Beni-Shangul Gumuz sheikhdoms."
            }
          ]
        },
        {
          "id": "g9-hist-u8-s5",
          "title": "8.1.2 Beni-Shangul Gumuz & Gambella Peoples",
          "shortLabel": "8.1.2 West Border",
          "xp": 25,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-8-2b-c1",
              "type": "concept",
              "kicker": "Section 8.1.2 · C–D",
              "title": "Shifting Cultivation, Sheikhdoms & River Communities",
              "body": "Along the Ethio-Sudanese gold frontier ('Silent Commerce'), Nilo-Saharan Gumuz and Omotic Shinasha practiced sustainable shifting cultivation (3 rounds, then fallow for forest regrowth), honoring nature (Gumuz: Yama; Shinasha: Dawa Nasho leader) and playing the Zumbara instrument. Muslim sheikhdoms: Asosa, Benishangul, Khomosha (defended independence against Egyptians/Mahdists). In Gambella (Anywaa, Nuer, Majang, Komo, Opuo), villages were decentralized—Anywaa led by nyieye/kuaari; Majang by ritual tapad.",
              "variant": "definition",
              "textbookPage": "pp. 171–174",
              "tipFromPip": "Remember the 3 sheikhdoms: Asosa, Benishangul, Khomosha."
            },
            {
              "id": "h9-8-2b-q1",
              "type": "mcq",
              "prompt": "What unique musical instrument is associated with the people of Benishangul-Gumuz in Figure 8.8?",
              "options": [
                "Masinqo",
                "Zumbara",
                "Krar",
                "Washint"
              ],
              "correctIndex": 1,
              "explanation": "Textbook p. 172 highlights the Zumbara musical instrument."
            }
          ]
        },
        {
          "id": "g9-hist-u8-s6",
          "title": "8.1.3 Eastern States: Harar, Afar & Somali",
          "shortLabel": "8.1.3 East States",
          "xp": 30,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-8-3-c1",
              "type": "concept",
              "kicker": "Section 8.1.3 · Trade & Councils",
              "title": "Harar, Afar Sultanates & Somali Guurti",
              "body": "Harar ('fourth holy city' of Islam, Jegol wall) became an independent Emirate under Ali Ibn Dawd (r. 1647–1662), occupied by Egypt (1875), revived by Emir Abdullahi, and incorporated into Menelik's Empire after Chelanqo (1887). Afar ('Afar Triangle') supplied rock salt (amole, used as currency) across 5 sultanates: Aussa (Mudaito dynasty, 1734), Bidu, Gobaad, Tadjoura, and Rahayito (defeating Werner Munzinger's Egyptian force in 1875). Somali clans governed democratically via the Guurti council of elders.",
              "variant": "definition",
              "textbookPage": "pp. 174–178",
              "tipFromPip": "Note: Afar rock salt = amole (Ethiopia's historic salt currency)!"
            },
            {
              "id": "h9-8-3-q1",
              "type": "mcq",
              "prompt": "The independent Emirate of Harar was established in the mid-17th century by:",
              "options": [
                "Afar chief",
                "Nur Mujahid",
                "Ali Ibn Dawd",
                "Emir Abdullahi"
              ],
              "correctIndex": 2,
              "explanation": "Unit 8 Review Part I #5: Emir Ali Ibn Dawd (1647–1662)."
            }
          ]
        },
        {
          "id": "g9-hist-u8-s7",
          "title": "8.2 Gondarine Period",
          "shortLabel": "8.2 Gondar",
          "xp": 30,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-8-2c-c1",
              "type": "concept",
              "kicker": "Section 8.2 · Permanent Capital (1636)",
              "title": "Architecture, Commerce & Mentewab",
              "body": "Emperor Fasilidas founded Gondar (~1636) along the trade route linking SW Ethiopia, Massawa, and Mettema—ending centuries of mobile camps. Glory peaked under Fasilidas (1632–67), Yohanes I (1667–82), and Iyasu I (1682–1706): castles, bridges, swimming pools, ~70,000 inhabitants, daily markets, cash payment for labor, Jeberti (Muslim merchants), and Bete-Israel artisans. After Iyasu I's assassination (1706), intrigue grew; Quara-born Itege Mentewab dominated as regent (with brother Welde Leul as Ras Bitweded) until Ras Mikael Sehul killed Iyoas (1769).",
              "variant": "definition",
              "textbookPage": "pp. 178–180",
              "tipFromPip": "Key urban milestone: Gondar ended mobile camps and introduced cash payment for labor!"
            },
            {
              "id": "h9-8-2c-q1",
              "type": "mcq",
              "prompt": "Who were the prominent Ethiopian Muslim merchants active in Gondar's markets?",
              "options": [
                "Jeberti",
                "Bete-Israel",
                "Kati",
                "Mura"
              ],
              "correctIndex": 0,
              "explanation": "Textbook p. 179 & Unit 8 Review Part II: Jeberti."
            }
          ]
        },
        {
          "id": "g9-hist-u8-s8",
          "title": "8.3 Zemene-Mesafint, 8.4 Yejju & 8.5 Kingdom of Shewa",
          "shortLabel": "8.3–5 Warlords",
          "xp": 35,
          "durationMin": 6,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-8-3b-c1",
              "type": "concept",
              "kicker": "Section 8.3–8.4 · 1769–1855",
              "title": "Era of Warlords & Yejju (Warra Sheh) Dynasty",
              "body": "Rivalry between Quara (Mentewab) and Wollo (Wubit) led Mentewab to invite Ras Mikael Sehul of Tigrai; when he assassinated King Iyoas (1769), the Zemene-Mesafint (1769–1855) began—regional warlords fought over territory, tribute, and the title Ras Bitweded while Orthodox doctrinal splits deepened chaos, devastating peasants and trade. In 1786, Ali Gwangul (Ali I) founded the Yejju/Warra Sheh dynasty (center Debre-Tabor), dominating northern politics via puppet kings under Ras Gugsa (1803–25) through Ras Ali II (Battle of May-Aslamay, 1831) until Kasa Hailu was crowned Tewodros II (1855).",
              "variant": "definition",
              "textbookPage": "pp. 181–184",
              "tipFromPip": "Exact span of Zemene-Mesafint: 1769 (Iyoas killed) → 1855 (Tewodros II)!"
            },
            {
              "id": "h9-8-5-c1",
              "type": "concept",
              "kicker": "Section 8.5 · Isolated Stability",
              "title": "Kingdom of Shewa (Manz & Ankober)",
              "body": "Founded around Manz in the late 17th/early 18th C. by local chief Negasi, Shewa stayed safely isolated from northern Zemene-Mesafint wars. Centered at Ankober, Shewa reached its heyday under Nigus Sahle Sellase (r. 1813–47), who maintained order and signed independent foreign relations with Britain and France.",
              "variant": "definition",
              "textbookPage": "p. 185",
              "tipFromPip": "Exam favorite: SHEWA did NOT engage in the Zemene-Mesafint wars!"
            },
            {
              "id": "h9-8-5-q1",
              "type": "mcq",
              "prompt": "Which region stayed isolated and did NOT engage in the wars of the Zemene-Mesafint?",
              "options": [
                "Shewa",
                "Gondar",
                "Tigrai",
                "Gojjam"
              ],
              "correctIndex": 0,
              "explanation": "Unit 8 Review Part I #2: Shewa."
            }
          ]
        },
        {
          "id": "g9-hist-u8-rev",
          "title": "Unit 8 Review Questions (Textbook)",
          "shortLabel": "U8 Review",
          "xp": 45,
          "durationMin": 6,
          "kind": "boss",
          "steps": [
            {
              "id": "h9-8-r-1",
              "type": "mcq",
              "prompt": "Which Ethiopian king declared Catholicism the official religion in 1622?",
              "options": [
                "Fasilidas",
                "Susenyos",
                "Gelawdewos",
                "Lebne Dengel"
              ],
              "correctIndex": 1,
              "explanation": "Unit 8 Review Part I #1: Susenyos."
            },
            {
              "id": "h9-8-r-2",
              "type": "match-pairs",
              "prompt": "Match the historical title or group (Unit 8 Review Part II):",
              "pairs": [
                {
                  "id": "h9-8-r-2-p1",
                  "left": "Title of Oromo kings",
                  "right": "Moti"
                },
                {
                  "id": "h9-8-r-2-p2",
                  "left": "Kings of Kambata & Halaba",
                  "right": "Woma"
                },
                {
                  "id": "h9-8-r-2-p3",
                  "left": "Ruler of Leqa Naqamte",
                  "right": "Kumsa Moroda"
                },
                {
                  "id": "h9-8-r-2-p4",
                  "left": "Ethiopian Muslim merchants",
                  "right": "Jeberti"
                },
                {
                  "id": "h9-8-r-2-p5",
                  "left": "Catholic missionaries",
                  "right": "Jesuits"
                }
              ],
              "explanation": "Directly from Unit 8 Review Part II (p. 187)."
            }
          ]
        }
      ]
    },
    {
      "id": "g9-hist-u9",
      "unitNumber": 9,
      "title": "The Age of Revolutions, 1750s to 1815",
      "subtitle": "Sections 9.1–9.5: Industrial capitalism, France, Napoleon, USA & Vienna (pp. 188–210)",
      "color": "teal",
      "guideSummary": "From the 1750s to 1815, economic and political revolutions reshaped the modern world. Industrial capitalism rose in Great Britain with machines, factories, railways, and two new classes (bourgeoisie and proletariat). The American War of Independence (1775–83) inspired the French Revolution (1789–99), which overthrew feudalism but led to the Reign of Terror and Napoleon Bonaparte's empire (1799–1815). After Waterloo, the Congress of Vienna (1814–15) restored conservative balance of power while ignoring nationalism.",
      "guideNotes": [
        {
          "term": "Industrial Capitalism",
          "detail": "Late 1700s Britain; coal/iron/steam/railways; laissez-faire; bourgeoisie vs. proletariat; pros (goods/wealth) vs. cons (pollution/child labor/poor sanitation)."
        },
        {
          "term": "French Revolution (1789–99)",
          "detail": "3 Estates (1st clergy, 2nd nobles tax-free, 3rd taxed masses). Bastille (July 14, 1789), Republic (1792), Jacobins/Robespierre Reign of Terror, Directory (1794)."
        },
        {
          "term": "Napoleonic Era (1799–1815)",
          "detail": "Coup 1799, Emperor 1804, Napoleonic Code (1804), Bank of France (1800), Trafalgar (1805), Russia disaster (1812), Leipzig (1813), Waterloo (June 18, 1815)."
        },
        {
          "term": "American War (1775–83)",
          "detail": "13 colonies vs. Britain; Declaration of Independence (Jefferson, 1776), US Constitution (1787, 3 branches); did NOT abolish slavery."
        },
        {
          "term": "Congress of Vienna (1814–15)",
          "detail": "Big Four (Austria, Prussia, Russia, Britain) + France; balance of power, 40-year peace, but ignored rising nationalism."
        }
      ],
      "lessons": [
        {
          "id": "g9-hist-u9-s1",
          "title": "9.1 Industrial Capitalism in Europe",
          "shortLabel": "9.1 Capitalism",
          "xp": 30,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-9-1-c1",
              "type": "concept",
              "kicker": "Section 9.1.1 · Effects of Industry",
              "title": "Factories, Railways, Classes & Problems",
              "body": "Industrial capitalism consolidated in Great Britain (late 1700s) using abundant coal and iron, factory machines, private property, free markets (laissez-faire), telephone/typewriter/electricity, and railways (India 1850s, US transcontinental 1869). Two new classes emerged: bourgeoisie (factory owners) and proletariat (wage workers). Positive effects: greater wealth, cheaper goods, better diets/housing/education. Negative effects: environmental degradation, pollution, poor sanitation, disease, low wages, poor working conditions, and child labor.",
              "variant": "definition",
              "textbookPage": "pp. 189–191",
              "tipFromPip": "Be ready to contrast bourgeoisie (owners) vs. proletariat (workers)!"
            },
            {
              "id": "h9-9-1-q1",
              "type": "mcq",
              "prompt": "In industrial capitalist society, who owned the factories, machines, and raw materials?",
              "options": [
                "Proletariat",
                "Bourgeoisie",
                "Serfs",
                "Clergy"
              ],
              "correctIndex": 1,
              "explanation": "The bourgeoisie owned factories and raw materials; the proletariat sold their labor for wages."
            }
          ]
        },
        {
          "id": "g9-hist-u9-s2",
          "title": "9.2 French Revolution: Causes & Outbreak",
          "shortLabel": "9.2 Causes",
          "xp": 30,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-9-2a-c1",
              "type": "concept",
              "kicker": "Section 9.2 · Three Estates & 1789",
              "title": "Bankruptcy, Bastille & Reforms (1789–1791)",
              "body": "Fundamental cause: deep injustices of the old feudal order. France had Three Estates: 1st (royal family & clergy), 2nd (nobility) — BOTH tax-free landowners — and 3rd (peasants & bourgeoisie, largest, heavily taxed with no rights). Add bankruptcy, Enlightenment philosophers, and the American Revolution. Louis XVI called the Estates-General (May 5, 1789); on June 17 the 3rd Estate formed the National Assembly; on July 14, 1789 the poor of Paris stormed the Bastille! Reforms: August Days abolished feudal privileges, Declaration of the Rights of Man, 1791 Constitution (limited monarchy), church lands confiscated; Louis XVI caught fleeing at Varennes (June 1791).",
              "variant": "definition",
              "textbookPage": "pp. 191–194",
              "tipFromPip": "Exam favorite: July 14, 1789 = Storming of the Bastille by the poor people of Paris!"
            },
            {
              "id": "h9-9-2a-q1",
              "type": "mcq",
              "prompt": "What were the two privileged, tax-exempt classes in France before the 1789 revolution?",
              "options": [
                "Nobility and peasants",
                "Nobility and bourgeoisie",
                "Nobility and clergy",
                "Clergy and bourgeoisie"
              ],
              "correctIndex": 2,
              "explanation": "Unit 9 Review Part I #1: Nobility (2nd Estate) and clergy (1st Estate)."
            }
          ]
        },
        {
          "id": "g9-hist-u9-s3",
          "title": "9.2 French Revolution: Republic & Reign of Terror",
          "shortLabel": "9.2 Terror",
          "xp": 30,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-9-2b-c1",
              "type": "concept",
              "kicker": "Section 9.2 · 1792–1799",
              "title": "Jacobins, Robespierre & Results",
              "body": "Facing Austria and Prussia (1792), France won at Valmy (Sept 20, 1792), declared a Republic (Sept 22), and executed Louis XVI (Jan 21, 1793). Moderate right-wing Girondists clashed with radical left-wing Jacobins (led by Robespierre). After defeating Girondists (June 1793), Jacobins instituted the Reign of Terror using the guillotine until Robespierre himself was guillotined (July 1794), passing power to the 5-man Directory (ended by Napoleon, 1799). Results: ended French feudalism, accelerated capitalism, spread nationalism & liberalism (though workers still lacked full voting rights).",
              "variant": "definition",
              "textbookPage": "pp. 194–195",
              "tipFromPip": "Radical left = Jacobins (Robespierre) | Moderate right = Girondists."
            },
            {
              "id": "h9-9-2b-q1",
              "type": "mcq",
              "prompt": "Which radical leader headed the Jacobin Reign of Terror in 1793–1794?",
              "options": [
                "Louis XVI",
                "Robespierre",
                "Metternich",
                "Talleyrand"
              ],
              "correctIndex": 1,
              "explanation": "Robespierre led the Jacobin dictatorship and the Reign of Terror until July 1794."
            }
          ]
        },
        {
          "id": "g9-hist-u9-s4",
          "title": "9.3 Napoleonic Era: Rise & Domestic Reforms",
          "shortLabel": "9.3 Reforms",
          "xp": 30,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-9-3a-c1",
              "type": "concept",
              "kicker": "Section 9.3 · 1799–1804",
              "title": "Military Dictator & Constructive Reforms",
              "body": "Born in Corsica (1769), Napoleon seized power in a 1799 coup d'état (First Consul → Consul for Life 1802 → Emperor Dec 2, 1804). He combined censorship/police dictatorship with lasting reforms: Napoleonic Code (1804, uniform laws & civil equality regardless of birth), merit-based jobs, Legion of Honour (1802), National Bank of France (1800), Concordat with the Pope (1801), state secondary schools/universities, and public works. Abroad, he sold Louisiana to the USA for $11M (1803).",
              "variant": "definition",
              "textbookPage": "pp. 196–198",
              "tipFromPip": "Key date: 1804 = BOTH Emperor coronation AND the Napoleonic Code!"
            },
            {
              "id": "h9-9-3a-q1",
              "type": "mcq",
              "prompt": "Which 1804 reform by Napoleon established uniform laws guaranteeing civil equality?",
              "options": [
                "Continental System",
                "Napoleonic Code",
                "Edict of Milan",
                "Final Act"
              ],
              "correctIndex": 1,
              "explanation": "The Napoleonic Code of Laws (1804) drew on Roman legal unity to guarantee civil equality."
            }
          ]
        },
        {
          "id": "g9-hist-u9-s5",
          "title": "9.3 Napoleonic Empire & Downfall",
          "shortLabel": "9.3 Waterloo",
          "xp": 30,
          "durationMin": 5,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-9-3b-c1",
              "type": "concept",
              "kicker": "Section 9.3 · 1805–1821",
              "title": "Trafalgar, Russia, Leipzig & Waterloo",
              "body": "With a 600,000-troop Grand Army, Napoleon conquered most of Europe by 1808, spreading civil equality and abolishing serfdom—yet provoking fierce nationalism. Key setbacks: Admiral Nelson crushed the French-Spanish fleet at Trafalgar (1805); the Continental System blockade (1806–10) failed; Spain revolted (1808–12); Russia (1812) destroyed the Grand Army via scorched-earth retreat & brutal winter; Coalition forces won at Leipzig (Battle of the Nations, 1813). Exiled to Elba (1814), he returned for 100 days before final defeat at Waterloo (June 18, 1815, Wellington & Blucher). Exiled to St. Helena; died 1821.",
              "variant": "definition",
              "textbookPage": "pp. 198–201",
              "tipFromPip": "Contrast: strongest resistance = RUSSIA (1812) | final defeat = WATERLOO (1815)!"
            },
            {
              "id": "h9-9-3b-q1",
              "type": "mcq",
              "prompt": "The battle that marked Napoleon's FINAL defeat on June 18, 1815 was:",
              "options": [
                "Leipzig",
                "Jena",
                "Waterloo",
                "Trafalgar"
              ],
              "correctIndex": 2,
              "explanation": "Unit 9 Review Part I #3: Waterloo (Belgium)."
            }
          ]
        },
        {
          "id": "g9-hist-u9-s6",
          "title": "9.4 American War & 9.5 Congress of Vienna",
          "shortLabel": "9.4–5 USA/Vienna",
          "xp": 35,
          "durationMin": 6,
          "kind": "lesson",
          "steps": [
            {
              "id": "h9-9-4-c1",
              "type": "concept",
              "kicker": "Section 9.4 · USA (1775–1783)",
              "title": "Independence, Constitution & Limits",
              "body": "Thirteen British North American colonies protested heavy taxes via Continental Congresses in Philadelphia, naming George Washington commander (1775). Thomas Jefferson drafted the Declaration of Independence (1776). After Britain conceded (1783), delegates signed the US Constitution (Sept 17, 1787 — supreme law of the land, balanced 3 branches; Washington elected first president). It inspired France (1789) and Latin America—yet did NOT abolish slavery or recognize Native Americans as citizens.",
              "variant": "definition",
              "textbookPage": "pp. 201–203",
              "tipFromPip": "Unit 9 Review trap: American independence did NOT abolish slavery!"
            },
            {
              "id": "h9-9-5-c1",
              "type": "concept",
              "kicker": "Section 9.5 · Vienna (1814–1815)",
              "title": "Balance of Power & Ignoring Nationalism",
              "body": "After Napoleon's first abdication, the Congress of Vienna (Sept 1814–June 1815) sought long-term peace via 'balance of power.' Key figures: Metternich (Austria), Tsar Alexander I (Russia), Hardenberg (Prussia), Castlereagh/Wellington (Britain), Talleyrand (France). The Final Act (June 9, 1815) redrew Europe (e.g., Russia got Congress Poland, Prussia got Rhineland/part of Saxony, Austria got Lombardy/Venice, Netherlands absorbed Belgium)—keeping peace for ~40 years, but ignoring rising nationalism.",
              "variant": "definition",
              "textbookPage": "pp. 203–206",
              "tipFromPip": "Big Four decision makers: Austria, Prussia, Russia, and Great Britain."
            },
            {
              "id": "h9-9-4-q1",
              "type": "mcq",
              "prompt": "Which of the following was NOT an effect of the American War of Independence?",
              "options": [
                "Liberated 13 colonies from British rule",
                "Influenced French and Latin Americans",
                "Abolished slavery",
                "Created the USA"
              ],
              "correctIndex": 2,
              "explanation": "Unit 9 Review Part I #4: It did NOT abolish slavery."
            }
          ]
        },
        {
          "id": "g9-hist-u9-rev",
          "title": "Unit 9 Review Questions (Textbook)",
          "shortLabel": "U9 Review",
          "xp": 45,
          "durationMin": 6,
          "kind": "boss",
          "steps": [
            {
              "id": "h9-9-r-1",
              "type": "mcq",
              "prompt": "What was the fundamental cause of the French Revolution of 1789?",
              "options": [
                "American War of Independence",
                "Food shortage only",
                "The Enlightenment",
                "Injustices under the old feudal order"
              ],
              "correctIndex": 3,
              "explanation": "Unit 9 Review Part I #2: Injustices under the old feudal order."
            },
            {
              "id": "h9-9-r-2",
              "type": "mcq",
              "prompt": "The action marking the outbreak of the French Revolution (July 14, 1789) was started by:",
              "options": [
                "French bourgeoisie",
                "Poor people in Paris",
                "Peasantry",
                "Merchants of Paris"
              ],
              "correctIndex": 1,
              "explanation": "Unit 9 Review Part I #5: Poor people in Paris storming the Bastille."
            },
            {
              "id": "h9-9-r-3",
              "type": "mcq",
              "prompt": "Napoleon Bonaparte met his strongest and most challenging resistance in:",
              "options": [
                "Prussia",
                "Austria",
                "Russia",
                "Egypt"
              ],
              "correctIndex": 2,
              "explanation": "Unit 9 Review Part I #6: Russia (1812 scorched-earth campaign & winter)."
            }
          ]
        }
      ]
    }
  ]
};
