from pydantic import BaseModel
from typing import List, Literal, Optional

class PrivacyModel(BaseModel):
    payments: Literal["shielded_only", "mixed"]
    identity: Literal["none", "minimal", "full"]
    metadata_leakage: Literal["blocked", "allowed"]

class ZcashConfig(BaseModel):
    network: Literal["testnet", "mainnet"]
    wallet_mode: Literal["light_client", "full_node"]

class ZAppIR(BaseModel):
    app_name: str
    type: str
    features: List[str]
    privacy_model: PrivacyModel
    zcash: ZcashConfig