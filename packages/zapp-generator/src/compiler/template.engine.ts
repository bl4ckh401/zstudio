import fs from "fs-extra";
import path from "path";

export function cloneBaseTemplate(targetPath: string) {
  const templatePath = path.join(
    process.cwd(),
    "packages/templates/nextjs-shadcn-base"
  );

  fs.copySync(templatePath, targetPath);
}