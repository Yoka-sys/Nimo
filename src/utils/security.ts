// Shared input validation, safe upload helpers, and client-side abuse guards.

export const ALLOWED_IMAGE_MIME = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'] as const;

export const ALLOWED_NOTE_FILE_EXTENSIONS = new Set([
  'pdf',
  'txt',
  'md',
  'csv',
  'doc',
  'docx',
  'png',
  'jpg',
  'jpeg',
  'webp',
]);

export const ALLOWED_NOTE_MIME_PREFIXES = [
  'data:image/jpeg;base64,',
  'data:image/jpg;base64,',
  'data:image/png;base64,',
  'data:image/webp;base64,',
  'data:application/pdf;base64,',
  'data:text/plain;base64,',
  'data:text/csv;base64,',
  'data:text/markdown;base64,',
  'data:application/msword;base64,',
  'data:application/vnd.openxmlformats-officedocument.wordprocessingml.document;base64,',
] as const;

// Keeps base64 payloads comfortably inside Firestore's 1 MB document limit.
export const MAX_IMAGE_DATA_URL_LEN = 360_000;
export const MAX_FILE_DATA_URL_LEN = 520_000;
export const MAX_RAW_FILE_BYTES = 370_000;

export function isSafeImageDataUrl(value: string | undefined | null): value is string {
  if (!value || typeof value !== 'string') return false;
  if (value.length > MAX_IMAGE_DATA_URL_LEN) return false;
  return (
    value.startsWith('data:image/jpeg;base64,') ||
    value.startsWith('data:image/jpg;base64,') ||
    value.startsWith('data:image/png;base64,') ||
    value.startsWith('data:image/webp;base64,')
  );
}

export function isSafeAttachmentDataUrl(value: string | undefined | null): value is string {
  if (!value || typeof value !== 'string') return false;
  if (value.length > MAX_FILE_DATA_URL_LEN) return false;
  return ALLOWED_NOTE_MIME_PREFIXES.some((prefix) => value.startsWith(prefix));
}

export function sanitizeFilename(name: string): string {
  const cleaned = name
    .replace(/[/\\:*?"<>|\u0000-\u001f]+/g, '_')
    .replace(/^\.+/, '')
    .trim()
    .slice(0, 90);
  return cleaned || 'study-file';
}

export function sanitizeExternalUrl(url: string | undefined | null): string | null {
  if (!url || typeof url !== 'string') return null;
  try {
    const parsed = new URL(url.trim());
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function validateUsernameFormat(raw: string): {valid: boolean; clean: string; error?: string} {
  const clean = raw
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_]/g, '');
  if (!clean) {
    return {valid: false, clean: '', error: 'Please choose a username.'};
  }
  if (clean.length < 3) {
    return {valid: false, clean, error: 'Username must be at least 3 letters or numbers.'};
  }
  if (clean.length > 24) {
    return {valid: false, clean: clean.slice(0, 24), error: 'Username must be 24 characters or fewer.'};
  }
  return {valid: true, clean};
}

/**
 * Compresses an uploaded image file to JPEG inside a safe data URL size for Firestore storage.
 */
export function compressImageFile(file: File, maxDim = 960, targetQuality = 0.78): Promise<string> {
  return new Promise((resolve, reject) => {
    const lowerType = (file.type || '').toLowerCase();
    if (!ALLOWED_IMAGE_MIME.includes(lowerType as (typeof ALLOWED_IMAGE_MIME)[number])) {
      reject(new Error('Please choose a JPG, PNG, or WebP photo.'));
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      reject(new Error('That photo is too large (max 10 MB before compression).'));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read the selected photo.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('That file does not appear to be a valid photo.'));
      img.onload = () => {
        let width = img.naturalWidth || img.width;
        let height = img.naturalHeight || img.height;
        if (width <= 0 || height <= 0) {
          reject(new Error('Could not read photo dimensions.'));
          return;
        }
        const scale = Math.min(1, maxDim / Math.max(width, height));
        width = Math.max(1, Math.round(width * scale));
        height = Math.max(1, Math.round(height * scale));

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Your browser could not process this photo.'));
          return;
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);

        let quality = targetQuality;
        let out = canvas.toDataURL('image/jpeg', quality);
        while (out.length > MAX_IMAGE_DATA_URL_LEN && quality > 0.35) {
          quality -= 0.1;
          out = canvas.toDataURL('image/jpeg', quality);
        }
        if (out.length > MAX_IMAGE_DATA_URL_LEN) {
          const smallCanvas = document.createElement('canvas');
          const s = 0.65;
          smallCanvas.width = Math.max(1, Math.round(width * s));
          smallCanvas.height = Math.max(1, Math.round(height * s));
          const sctx = smallCanvas.getContext('2d');
          if (sctx) {
            sctx.fillStyle = '#FFFFFF';
            sctx.fillRect(0, 0, smallCanvas.width, smallCanvas.height);
            sctx.drawImage(canvas, 0, 0, smallCanvas.width, smallCanvas.height);
            out = smallCanvas.toDataURL('image/jpeg', 0.62);
          }
        }
        if (!isSafeImageDataUrl(out)) {
          reject(new Error('Could not shrink that photo enough. Try a smaller photo.'));
          return;
        }
        resolve(out);
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

/**
 * Safely encodes an allowlisted document/file attachment (PDF, TXT, MD, CSV, DOC, DOCX, or image).
 * Explicitly blocks HTML, SVG, JS, and executable files to prevent script injection.
 */
export async function readSafeNoteAttachment(file: File): Promise<{
  attachmentName: string;
  attachmentMime: string;
  attachmentSize: number;
  attachmentDataUrl: string;
}> {
  const safeName = sanitizeFilename(file.name);
  const ext = (safeName.split('.').pop() || '').toLowerCase();
  if (!ALLOWED_NOTE_FILE_EXTENSIONS.has(ext)) {
    throw new Error(
      'Unsupported file type. Upload PDF, TXT, MD, CSV, DOC, DOCX, JPG, PNG, or WebP files only.',
    );
  }

  // Compress image attachments automatically so large phone photos work smoothly!
  if (ext === 'jpg' || ext === 'jpeg' || ext === 'png' || ext === 'webp') {
    const dataUrl = await compressImageFile(file, 960, 0.78);
    return {
      attachmentName: safeName,
      attachmentMime: 'image/jpeg',
      attachmentSize: Math.round((dataUrl.length * 3) / 4),
      attachmentDataUrl: dataUrl,
    };
  }

  if (file.size > MAX_RAW_FILE_BYTES) {
    throw new Error('File is too large (max 360 KB per study document). Try a smaller PDF or text file.');
  }

  const extMimeMap: Record<string, string> = {
    pdf: 'application/pdf',
    txt: 'text/plain',
    md: 'text/markdown',
    csv: 'text/csv',
    doc: 'application/msword',
    docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  };
  const safeMime = extMimeMap[ext] || 'text/plain';

  const base64 = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read the selected file.'));
    reader.onload = () => {
      const raw = String(reader.result || '');
      const comma = raw.indexOf(',');
      if (comma === -1) {
        reject(new Error('Invalid file data.'));
        return;
      }
      resolve(raw.slice(comma + 1));
    };
    reader.readAsDataURL(file);
  });

  const dataUrl = `data:${safeMime};base64,${base64}`;
  if (!isSafeAttachmentDataUrl(dataUrl)) {
    throw new Error('File could not be verified as a safe document type or exceeds size limits.');
  }

  return {
    attachmentName: safeName,
    attachmentMime: safeMime,
    attachmentSize: file.size,
    attachmentDataUrl: dataUrl,
  };
}

// Simple in-memory action rate limiter to reduce accidental spam or rapid abuse.
const actionTimestamps = new Map<string, number[]>();

export function checkClientRateLimit(
  bucket: string,
  maxActions: number,
  windowMs: number,
): boolean {
  const now = Date.now();
  const prev = actionTimestamps.get(bucket) ?? [];
  const fresh = prev.filter((t) => now - t < windowMs);
  if (fresh.length >= maxActions) {
    actionTimestamps.set(bucket, fresh);
    return false;
  }
  fresh.push(now);
  actionTimestamps.set(bucket, fresh);
  return true;
}

export function formatBytes(bytes: number): string {
  if (!bytes || bytes < 1024) return `${Math.max(1, bytes || 0)} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
