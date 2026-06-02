export function mapFeatures(ir: any) {
  const features = ir.features || [];

  return {
    payments: features.includes("payments"),
    subscriptions: features.includes("subscriptions"),
    content: features.includes("content management"),
    privacy: ir.privacy_model?.payments === "shielded_only"
  };
}