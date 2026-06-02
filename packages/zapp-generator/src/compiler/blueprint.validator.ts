export function validateBlueprint(blueprint: any) {
  const errors: string[] = [];

  // 1. App name check
  if (!blueprint.appName) {
    errors.push("Missing appName");
  }

  // 2. Pages check
  if (!blueprint.output?.pages?.length) {
    errors.push("No pages generated");
  }

  // 3. Privacy enforcement check
  if (!blueprint.output?.config?.privacyMode) {
    errors.push("Missing privacy mode");
  }

  // 4. Zcash safety check
  if (!blueprint.output?.config?.zcashNetwork) {
    errors.push("Missing Zcash network config");
  }

  return {
    valid: errors.length === 0,
    errors
  };
}