/** Shared (client + server) upload limits. Server re-validates everything. */

export type UploadKind = "image" | "audio" | "video"

interface UploadRule {
  folder: string
  maxBytes: number
  types: Record<string, string> // mime → extension
  accept: string
  label: string
}

export const UPLOAD_RULES: Record<UploadKind, UploadRule> = {
  image: {
    folder: "images",
    maxBytes: 8 * 1024 * 1024,
    types: {
      "image/jpeg": "jpg",
      "image/png": "png",
      "image/webp": "webp",
      "image/avif": "avif",
    },
    accept: "image/jpeg,image/png,image/webp,image/avif",
    label: "JPG, PNG, WebP or AVIF — max 8 MB",
  },
  audio: {
    folder: "music",
    maxBytes: 40 * 1024 * 1024,
    types: {
      "audio/mpeg": "mp3",
      "audio/mp4": "m4a",
      "audio/x-m4a": "m4a",
      "audio/wav": "wav",
      "audio/x-wav": "wav",
    },
    accept: "audio/mpeg,audio/mp4,audio/x-m4a,audio/wav,audio/x-wav",
    label: "MP3, M4A or WAV — max 40 MB",
  },
  video: {
    folder: "videos",
    maxBytes: 300 * 1024 * 1024,
    types: {
      "video/mp4": "mp4",
      "video/webm": "webm",
      "video/quicktime": "mov",
    },
    accept: "video/mp4,video/webm,video/quicktime",
    label: "MP4, WebM or MOV — max 300 MB",
  },
}

export function validateUpload(kind: UploadKind, type: string, size: number): string | null {
  const rule = UPLOAD_RULES[kind]
  if (!rule.types[type]) return `Unsupported file type. Allowed: ${rule.label}`
  if (size <= 0 || size > rule.maxBytes) return `File too large. Allowed: ${rule.label}`
  return null
}
