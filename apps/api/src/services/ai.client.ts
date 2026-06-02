export async function buildZappFromPrompt(prompt: string) {
  const lower = prompt.toLowerCase();

  let zappIR = {
    app_name: "Generic ZApp",
    type: "unknown",
    features: [""],
    privacy_model: {
      payments: "shielded_only",
      identity: "minimal",
      metadata_leakage: "blocked"
    },
    zcash: {
      network: "testnet",
      wallet_mode: "light_client"
    }
  };

  if (lower.includes("subscription")) {
    zappIR = {
      app_name: "Private Subscription App",
      type: "subscription",
      features: ["recurring_payments", "memo_receipts", "dashboard"],
      privacy_model: {
        payments: "shielded_only",
        identity: "minimal",
        metadata_leakage: "blocked"
      },
      zcash: {
        network: "testnet",
        wallet_mode: "light_client"
      }
    };
  }

  if (lower.includes("donation")) {
    zappIR = {
      app_name: "Private Donation App",
      type: "donation",
      features: ["one_time_payments", "memo_notes"],
      privacy_model: {
        payments: "shielded_only",
        identity: "none",
        metadata_leakage: "blocked"
      },
      zcash: {
        network: "testnet",
        wallet_mode: "light_client"
      }
    };
  }

  return zappIR;
}