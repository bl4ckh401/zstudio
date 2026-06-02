import fs from "fs-extra";
import path from "path";
import { writeFile } from "./file.writer";

/* -------------------------------
   MAIN ENTRY
--------------------------------*/
export async function injectFilesFromBlueprint({
  appPath,
  blueprint
}: any) {

  // 🧠 normalize pages (remove index → handled as root page)
  const pages = (blueprint.output?.pages || [])
    .filter((p: string) => p !== "index");

  console.log("🧠 BLUEPRINT:", JSON.stringify(blueprint, null, 2));
  console.log("📄 PAGES:", pages);

  const createdFiles: string[] = [];
  const updatedFiles: string[] = [];
  const unchangedFiles: string[] = [];

  // 🧱 1. PAGE GENERATION LOOP
  for (const page of pages) {

    const file = await generatePageFile(page, blueprint);

    const result = writeFile(appPath, file);

    if (result.created) createdFiles.push(result.path);
    else if (result.updated) updatedFiles.push(result.path);
    else if (result.unchanged) unchangedFiles.push(result.path);
  }

  // 🧾 2. ROOT PAGE (index replacement)
  const rootFile = await generatePageFile("home", blueprint);

  const rootResult = writeFile(appPath, {
    path: "app/page.tsx",
    content: rootFile.content
  });

  if (rootResult.created) createdFiles.push(rootResult.path);
  else if (rootResult.updated) updatedFiles.push(rootResult.path);
  else if (rootResult.unchanged) unchangedFiles.push(rootResult.path);

  // 🧾 3. CONFIG FILE
  const configResult = writeFile(appPath, {
    path: "zapp.config.json",
    content: JSON.stringify(blueprint.output?.config || {}, null, 2)
  });

  if (configResult.created) createdFiles.push(configResult.path);
  else if (configResult.updated) updatedFiles.push(configResult.path);
  else if (configResult.unchanged) unchangedFiles.push(configResult.path);

  return {
    success: true,
    createdFiles,
    updatedFiles,
    unchangedFiles,
    aiGenerated: true
  };
}

/* -------------------------------
   PAGE GENERATOR
--------------------------------*/
async function generatePageFile(page: string, blueprint: any) {

  const modules = blueprint.output?.modules || {};
  const content = generateReactPage(page, modules);

  return {
    path: `app/${page}/page.tsx`,
    content
  };
}

/* -------------------------------
   DETEMINISTIC PAGE GENERATOR
--------------------------------*/
function generateReactPage(page: string, modules: any) {

  const hasPayments = modules?.payments;
  const isDashboardPage = page === "dashboard";

  return `
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function ${capitalize(page)}Page() {
  return (
    <div className="p-6 space-y-4">

      <Card>
        <CardHeader>${page}</CardHeader>
        <CardContent>
          Auto-generated from ZStudio Blueprint
        </CardContent>
      </Card>

      ${hasPayments ? `<Button>Pay (Shielded Zcash)</Button>` : ""}

      ${isDashboardPage ? `<div>Dashboard Module Active</div>` : ""}

    </div>
  );
}
`;
}

/* -------------------------------
   UTIL
--------------------------------*/
function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}