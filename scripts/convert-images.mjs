import sharp from "sharp";
import fs from "fs";
import path from "path";

const root = path.resolve("public");
const dirs = [
  "tracks",
  "role-roadmaps",
  "internships",
];

const results = [];

for (const dir of dirs) {
  const fullDir = path.join(root, dir);
  for (const section of fs.readdirSync(fullDir, { withFileTypes: true })) {
    const files = section.isDirectory()
      ? fs.readdirSync(path.join(fullDir, section.name))
      : [section.name];
    for (const f of files) {
      if (!f.endsWith(".png")) continue;
      const inFile = path.join(fullDir, section.isDirectory() ? section.name : "", f);
      const outFile = inFile.replace(/\.png$/, ".webp");
      const meta = await sharp(inFile).metadata();
      await sharp(inFile)
        .webp({ quality: 75, effort: 4 })
        .toFile(outFile);
      const inSize = fs.statSync(inFile).size;
      const outSize = fs.statSync(outFile).size;
      results.push({
        file: path.relative(root, inFile),
        size: `${Math.round(inSize / 1024)}KB -> ${Math.round(outSize / 1024)}KB`,
        dims: `${meta.width}x${meta.height}`,
        saved: `${Math.round((1 - outSize / inSize) * 100)}%`,
      });
    }
  }
}

console.table(results);
