import fs from "fs-extra";
import path from "path";

function fileExists(filePath: string): boolean {
  try {
    const stat = fs.statSync(filePath);
    return stat.isFile(); // ONLY count real files
  } catch {
    return false;
  }
}

type WriteResult = {
  path: string;
  created: boolean;
  updated: boolean;
  unchanged: boolean;
};

export function writeFile(appPath: string, file: any): WriteResult {
  const fullPath = path.join(appPath, file.path);

  let existedBefore = false;
  let previousContent: string | null = null;

  try {
    previousContent = fs.readFileSync(fullPath, "utf-8");
    existedBefore = true;
  } catch {
    existedBefore = false;
  }

  const isSame = existedBefore && previousContent === file.content;

  fs.ensureDirSync(path.dirname(fullPath));
  fs.writeFileSync(fullPath, file.content, "utf-8");

  return {
    path: file.path,
    created: !existedBefore,
    updated: existedBefore && !isSame,
    unchanged: existedBefore && isSame
  };
}