import { cloneBaseTemplate } from "./template.engine";
import { injectFilesFromBlueprint } from "./file.injector";
import path from "path";

export async function generateCode(blueprint: any) {
  try {
    const appName = blueprint.appName;
const appPath = path.resolve(process.cwd(), "generated-apps", appName);
    // 🧱 1. Clone base template
    const cloneResult = cloneBaseTemplate(appPath);

    // ❌ safety check
    if (!cloneResult.success) {
      return cloneResult; 
    }

    // 🧠 2. AI FILE INJECTOR (THIS IS THE REAL BRAIN)
    const injectResult = await injectFilesFromBlueprint({
      appPath,
      blueprint
    });

    return {
      success: true,
      path: appPath,

      template: cloneResult.filesCopied,

      // 🔥 REAL VALUE HERE
      filesCreated: injectResult.createdFiles,
      filesUpdated: injectResult.updatedFiles,
      aiGenerated: injectResult.aiGenerated
    };

  } catch (err: any) {
    console.error("❌ Code generation failed:", err.message);

    return {
      success: false,
      error: err.message
    };
  }
}