import fs from "fs";
import path from "path";

const IMAGE_EXTENSIONS = new Set([
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
  ".gif",
  ".avif",
]);

const FIRST_IMAGE = "cole_portrait.jpg";

export function getColePics(): string[] {
  const dir = path.join(process.cwd(), "public", "images", "cole-pics");

  if (!fs.existsSync(dir)) {
    return [];
  }

  const files = fs
    .readdirSync(dir)
    .filter((file) => IMAGE_EXTENSIONS.has(path.extname(file).toLowerCase()));

  files.sort((a, b) => {
    if (a === FIRST_IMAGE) return -1;
    if (b === FIRST_IMAGE) return 1;
    return a.localeCompare(b);
  });

  return files.map((file) => `/images/cole-pics/${file}`);
}
