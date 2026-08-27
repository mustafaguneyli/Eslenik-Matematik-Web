import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

import { toSlug } from "@/lib/utils";

export async function saveUploadedFile(file: File, folder: "pdfs" | "covers") {
  if (!file || file.size === 0) {
    return null;
  }

  const extension = path.extname(file.name) || (folder === "pdfs" ? ".pdf" : ".png");
  const safeName = `${toSlug(path.basename(file.name, extension)) || "dosya"}-${randomUUID()}${extension}`;
  const relativeDir = path.join("public", "uploads", folder);
  const targetPath = path.join(process.cwd(), relativeDir, safeName);

  await mkdir(path.dirname(targetPath), { recursive: true });
  const bytes = await file.arrayBuffer();
  await writeFile(targetPath, Buffer.from(bytes));

  return `/uploads/${folder}/${safeName}`;
}
