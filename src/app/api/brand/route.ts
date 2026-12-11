import { GetObjectCommand, S3Client } from "@aws-sdk/client-s3";

export async function GET() {
  const { AWS_ENDPOINT_URL_S3: endpoint, AWS_REGION: region, AWS_ACCESS_KEY_ID: accessKeyId,
    AWS_SECRET_ACCESS_KEY: secretAccessKey } = process.env;
  if (!endpoint || !region || !accessKeyId || !secretAccessKey) return new Response(null, { status: 503 });

  const storage = new S3Client({
    endpoint, region, forcePathStyle: true, credentials: { accessKeyId, secretAccessKey },
  });
  try {
    const file = await storage.send(new GetObjectCommand({ Bucket: "uploads", Key: "brand/jconet-logos-v1.zip" }));
    if (!file.Body) return new Response(null, { status: 404 });
    return new Response(file.Body.transformToWebStream(), {
      headers: {
        "Content-Type": "application/zip",
        "Content-Disposition": 'attachment; filename="JCoNet-logos.zip"',
        "Cache-Control": "public, max-age=3600",
      },
    });
  } catch {
    return new Response("Logo pack unavailable", { status: 502 });
  }
}
