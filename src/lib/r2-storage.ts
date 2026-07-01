import {
  DeleteObjectCommand,
  GetObjectCommand,
  PutObjectCommand,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { getR2Client, R2_BUCKET } from "@/lib/r2";

export async function uploadObject(
  key: string,
  body: Buffer | Uint8Array | string,
  contentType?: string
) {
  const client = getR2Client();
  await client.send(
    new PutObjectCommand({
      Bucket: R2_BUCKET(),
      Key: key,
      Body: body,
      ContentType: contentType,
    })
  );
  return key;
}

export async function deleteObject(key: string) {
  const client = getR2Client();
  await client.send(
    new DeleteObjectCommand({ Bucket: R2_BUCKET(), Key: key })
  );
}

export async function getSignedDownloadUrl(key: string, expiresInSeconds = 3600) {
  const client = getR2Client();
  const command = new GetObjectCommand({ Bucket: R2_BUCKET(), Key: key });
  return getSignedUrl(client, command, { expiresIn: expiresInSeconds });
}
