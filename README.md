# 🔐 ZStudio — AI Native Privacy App Builder for Zcash

ZStudio is an open-source platform that turns natural language into **privacy-first Zcash applications**.

Instead of writing complex cryptographic and wallet logic, developers describe what they want:

> “Build a private subscription app”

And ZStudio generates a structured **ZApp IR (Intermediate Representation)** that can be compiled into real applications.

---

# ⚙️ Current Status (MVP)

This repository currently includes:

### ✅ Working API Layer
- Fastify-based backend
- `/api/zapp/generate` endpoint
- Natural language → ZApp IR compiler (rule-based MVP)

### 🧠 ZApp IR System
A structured representation of privacy-first applications:

- app type
- privacy model
- feature set
- Zcash configuration

---

# 🚀 Architecture

ZStudio is built in layers:
