import fs from "fs-extra";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export function cloneBaseTemplate(targetPath: string) {
  const templatePath = path.resolve(
    __dirname,
    "../../../../packages/zapp-generator/src/templates/nextjs-shadcn-base"
  );

  if (!fs.existsSync(templatePath)) {
    throw new Error(`Template missing: ${templatePath}`);
  }

  fs.ensureDirSync(targetPath);

  fs.copySync(templatePath, targetPath, {
    overwrite: true
  });

  return {
    success: true,
    path: targetPath,
    filesCopied: fs.readdirSync(targetPath).length
  };
}