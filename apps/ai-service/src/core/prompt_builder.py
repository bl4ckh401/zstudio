def build_schema_hint():
    return """
{
  "app_name": "string",
  "type": "string",
  "features": ["string"],
  "privacy_model": {
    "payments": "shielded_only | mixed",
    "identity": "none | minimal | full",
    "metadata_leakage": "blocked | allowed"
  },
  "zcash": {
    "network": "testnet | mainnet",
    "wallet_mode": "light_client | full_node"
  }
}
"""