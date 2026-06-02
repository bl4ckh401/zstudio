import fs from "fs-extra";
import path from "path";

export function scaffoldProject(appName: string) {
  const basePath = path.join(process.cwd(), "generated-apps", appName);

  const templatePath = path.join(
    process.cwd(),
    "packages/templates/nextjs-shadcn-base"
  );

  fs.copySync(templatePath, basePath);

  return basePath;
}