import { requestUpload } from "@/app/admin/actions/upload"
import { validateUpload, type UploadKind } from "@/lib/upload-rules"

/**
 * 1. Ask the server for a presigned URL (auth + type/size checked there)
 * 2. PUT the file straight to R2 with progress reporting
 * Returns the public URL to store in the database.
 */
export async function uploadFile(
  kind: UploadKind,
  file: File,
  onProgress: (pct: number) => void,
): Promise<string> {
  const localProblem = validateUpload(kind, file.type, file.size)
  if (localProblem) throw new Error(localProblem)

  const ticket = await requestUpload({ kind, contentType: file.type, size: file.size })
  if (!ticket.ok) throw new Error(ticket.error)

  await new Promise<void>((resolve, reject) => {
    const xhr = new XMLHttpRequest()
    xhr.open("PUT", ticket.uploadUrl)
    xhr.setRequestHeader("Content-Type", file.type)
    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) onProgress(Math.round((e.loaded / e.total) * 100))
    }
    xhr.onload = () =>
      xhr.status >= 200 && xhr.status < 300
        ? resolve()
        : reject(new Error(`Upload failed (${xhr.status})`))
    xhr.onerror = () => reject(new Error("Upload blocked — check storage CORS settings"))
    xhr.send(file)
  })

  return ticket.publicUrl
}
