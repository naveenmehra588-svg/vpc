export function buildPendingCloudinaryUpload(input: { originalName?: string; folder: string }) {
  const safeName = input.originalName?.replace(/[^a-zA-Z0-9._-]/g, "-") ?? "record";

  return {
    url: `cloudinary://pending/${input.folder}/${safeName}`,
    provider: "cloudinary",
    status: "PENDING_DIRECT_UPLOAD",
  };
}
