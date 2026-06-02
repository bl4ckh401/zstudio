import { mapFeatures } from "./feature.map";


function buildConfig(ir: any) {
  return {
    privacyMode: ir.privacy_model?.payments,
    zcashNetwork: ir.zcash?.network || "testnet",
    walletMode: ir.zcash?.wallet_mode || "light_client"
  };
}

function buildPages(ir: any) {
  const pages = ["index", "dashboard"];

  if (ir.type === "subscription") {
    pages.push("billing");
  }

  if (ir.features.includes("content management")) {
    pages.push("content");
  }

  return pages;
}

export function compileZApp(ir: any) {

  const featureMap = mapFeatures(ir);

  return {
    appName: ir.app_name,
    stack: "nextjs",

    output: {
      pages: buildPages(ir),
      modules: featureMap,
      config: buildConfig(ir)
    }
  };
}