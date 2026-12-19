import "server-only"
import { randomUUID } from "node:crypto"
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3"
import { getSignedUrl } from "@aws-sdk/s3-request-presigner"
import { UPLOAD_RULES, type UploadKind } from "@/lib/upload-rules"

function env(name: string) {
  const v = process.env[name]?.trim()
  if (!v) throw new Error(`${name} is not configured`)
  return v
}

let client: S3Client | null = null
function r2() {
  client ??= new S3Client({
    region: "auto",
    endpoint: env("R2_ENDPOINT"),
    credentials: {
      accessKeyId: env("R2_ACCESS_KEY_ID"),
      secretAccessKey: env("R2_SECRET_ACCESS_KEY"),
    },
    requestChecksumCalculation: "WHEN_REQUIRED",
    responseChecksumValidation: "WHEN_REQUIRED",
  })
  return client
}

/**
 * Creates a short-lived presigned PUT URL. The object key is generated
 * server-side (never trusted from the client) and the content type is
 * locked into the signature, so the browser can only upload that type.
 */
export async function createPresignedUpload(kind: UploadKind, contentType: string) {
  const rule = UPLOAD_RULES[kind]
  const ext = rule.types[contentType]
  if (!ext) throw new Error("Unsupported file type")

  const now = new Date()
  const key = `uploads/${rule.folder}/${now.getUTCFullYear()}/${randomUUID()}.${ext}`

  const uploadUrl = await getSignedUrl(
    r2(),
    new PutObjectCommand({ Bucket: env("R2_BUCKET_NAME"), Key: key, ContentType: contentType }),
    { expiresIn: 300 },
  )

  return { uploadUrl, publicUrl: `${env("R2_PUBLIC_URL")}/${key}` }
}
