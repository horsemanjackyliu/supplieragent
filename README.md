# Supplier Agent — SAP BTP Self-Service Application

An AI-powered supplier self-service portal built on **SAP BTP** using **SAP CAP (Node.js)**, **SAP UI5 / Fiori**, and a **LangGraph** agent backed by **SAP AI Core**.

---

## Overview

Two full-stack applications share a single CAP monorepo:

| App | Audience | Technology |
|---|---|---|
| **Supplier Agent** | External suppliers | UI5 chat interface + LangGraph AI agent |
| **Admin App** | Internal admins | Fiori List-Detail (user-to-supplier mapping) |

The AI agent answers natural-language questions about purchase orders and goods receipts, and handles invoice email sending — all scoped to the logged-in supplier's account.

---

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│                   BTP Application Router                │
│        /agent-ui  /admin-ui  /agent/*  /admin/*        │
└───────────────────────┬─────────────────────────────────┘
                        │
          ┌─────────────▼─────────────┐
          │    CAP Node.js Server     │
          │  ┌──────────────────────┐ │
          │  │   AdminService       │ │  ← OData CRUD (XSUAA: Admin)
          │  │   /admin/UserSupplier│ │
          │  └──────────────────────┘ │
          │  ┌──────────────────────┐ │
          │  │   AgentService       │ │  ← Actions: chat, uploadInvoice
          │  │   /agent/chat        │ │    (XSUAA: Supplier)
          │  │   /agent/uploadInvoice│ │
          │  └──────────┬───────────┘ │
          └─────────────┼─────────────┘
                        │
          ┌─────────────▼─────────────┐
          │   LangGraph StateGraph    │
          │   (MemorySaver per thread)│
          └─────────────┬─────────────┘
                        │ tool calls
          ┌─────────────▼─────────────┐
          │      4 Agent Tools        │
          │  1. PO items pending      │  ← CE_PURCHASEORDER_0001 (OData v4)
          │     invoice               │
          │  2. PO items not GR'd     │  ← CE_PURCHASEORDER_0001 (OData v4)
          │  3. GR material documents │  ← API_MATERIAL_DOCUMENT_SRV (OData v2)
          │  4. Upload invoice email  │  ← BTP MAIL Destination + nodemailer
          └───────────────────────────┘
                        │ LLM calls
          ┌─────────────▼─────────────┐
          │  SAP AI Core Orchestration│  ← via BTP Destination (never direct)
          │  Model: gpt-4o            │
          └───────────────────────────┘
```

**Key principle:** All LLM calls route through **SAP AI Core** via a BTP Destination (`aicore-destination`). S/4HANA OData APIs are accessed through a BTP Destination (`S4_PO_DEST`). No credentials are hardcoded.

---

## Project Structure

```
supplieragent/
├── server.ts                        # Entry point — xsenv.loadEnv() MUST be first
├── db/
│   └── schema.cds                   # UserSupplier entity (userId → supplierCode + email)
├── srv/
│   ├── admin-service.cds            # OData CRUD service @requires:'Admin'
│   ├── agent-service.cds            # chat + uploadInvoice actions @requires:'Supplier'
│   ├── agent-service.ts             # CAP handler: resolves supplier, invokes LangGraph
│   └── lib/
│       ├── auth/
│       │   └── middleware.ts        # XSUAA JWT verification (skipped locally)
│       ├── agent/
│       │   ├── graph.ts             # LangGraph graph + OrchestrationClient
│       │   ├── user-context.ts      # DB lookup: userId → supplierCode / contactEmail
│       │   └── tools/
│       │       ├── po-uninvoiced.ts # Tool 1: GR-done, not invoiced
│       │       ├── po-not-gr.ts     # Tool 2: Not goods-receipted
│       │       ├── gr-documents.ts  # Tool 3: GR material documents
│       │       ├── invoice-upload.ts# Tool 4: Send invoice email
│       │       └── index.ts         # allTools array
│       └── odata/
│           ├── po-client.ts         # OData v4 wrappers (CE_PURCHASEORDER_0001)
│           └── gr-client.ts         # OData v2 wrappers (API_MATERIAL_DOCUMENT_SRV)
│   └── services/                    # GENERATED — run `npm run gen:odata`
│       ├── CE_PURCHASEORDER_0001/
│       └── API_MATERIAL_DOCUMENT_SRV_0001/
├── app/
│   ├── agent-ui/webapp/             # UI5 chat interface
│   │   ├── view/Chat.view.xml
│   │   └── controller/Chat.controller.js
│   └── admin-ui/webapp/             # Fiori List-Detail (UserSupplier CRUD)
│       ├── view/List.view.xml, Detail.view.xml
│       └── controller/List.controller.js, Detail.controller.js
├── approuter/
│   └── xs-app.json                  # Routes to backend + frontends
├── metadata/
│   ├── CE_PURCHASEORDER_0001.edmx   # OData v4 metadata (Purchase Orders)
│   └── API_MATERIAL_DOCUMENT_SRV_0001.edmx  # OData v2 metadata (Goods Receipts)
├── xs-security.json                 # XSUAA scopes + role collections
├── mta.yaml                         # Preferred BTP deployment descriptor
├── manifest.yml                     # Alternative: direct cf push
└── .env                             # Local dev only — VCAP_SERVICES, destinations
```

---

## Agent Capabilities

The AI agent responds to natural language in the chat UI. It has four tools:

| Tool | Example trigger | Data source |
|---|---|---|
| `get_po_items_pending_invoice` | "Show me POs I haven't invoiced yet" | CE_PURCHASEORDER_0001 v4 |
| `get_po_items_not_goods_receipted` | "Which POs from last month were not delivered?" | CE_PURCHASEORDER_0001 v4 |
| `get_gr_material_documents` | "Show my goods receipts for last week" | API_MATERIAL_DOCUMENT_SRV v2 |
| `upload_invoice_and_send_email` | "Send the invoice to the contact" | BTP MAIL Destination |

**Data isolation is enforced:** every tool receives the `supplierCode` of the authenticated user — injected automatically by the CAP service handler. Suppliers cannot access each other's data.

**Invoice workflow:**
1. Supplier uploads a PDF via the attachment button in the chat UI
2. Agent stores the file in memory keyed by `threadId`
3. Supplier confirms the PO numbers in chat
4. Agent calls `upload_invoice_and_send_email` — email is sent with the PDF attached to the registered contact address

---

## Prerequisites

| Requirement | Details |
|---|---|
| Node.js | v18 or later |
| SAP BTP subaccount | With XSUAA, Destination Service, and HANA Cloud |
| SAP AI Core | Deployment of `gpt-4o` in a resource group |
| S/4HANA system | `CE_PURCHASEORDER_0001` and `API_MATERIAL_DOCUMENT_SRV` APIs enabled |
| BTP Destinations | `aicore-destination`, `S4_PO_DEST`, `MAIL_DEST` (see configuration below) |

---

## Local Development Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Generate typed OData clients

```bash
npm run gen:odata
```

Reads the EDMX files in `metadata/` and generates typed TypeScript clients into `srv/services/`.

### 3. Configure environment

Edit `.env` with your values:

```bash
# From: cf env <your-app-name>  (requires destination service bound)
VCAP_SERVICES={"destination":[...],"xsuaa":[...]}

# Destination names configured in BTP subaccount
S4_DESTINATION_NAME=S4_PO_DEST
AICORE_DESTINATION_NAME=aicore-destination
AICORE_RESOURCE_GROUP=default
MAIL_DESTINATION_NAME=MAIL_DEST
MAIL_FROM=supplier-agent@your-domain.com

# Local SMTP fallback — e.g. MailHog (brew install mailhog && mailhog)
SMTP_HOST=localhost
SMTP_PORT=1025
```

> When `VCAP_SERVICES` is absent, XSUAA token verification is skipped automatically — all endpoints are accessible without a JWT locally.

### 4. Start the server

```bash
npm start
```

The CAP server starts on **http://localhost:4004**. Key endpoints:

| Path | Description |
|---|---|
| `GET /admin/UserSupplier` | List user-supplier mappings |
| `POST /agent/chat` | Send a message to the AI agent |
| `POST /agent/uploadInvoice` | Store an uploaded invoice PDF |
| `GET /app/agent-ui/webapp/index.html` | Supplier chat UI |
| `GET /app/admin-ui/webapp/index.html` | Admin management UI |

---

## BTP Destinations Configuration

### `aicore-destination` — SAP AI Core

| Field | Value |
|---|---|
| URL | `AI_API_URL` from AI Core service key |
| Authentication | `OAuth2ClientCredentials` |
| Client ID / Secret | `clientid` / `clientsecret` from service key |
| Token Service URL | `url` from service key + `/oauth/token` |

### `S4_PO_DEST` — S/4HANA OData

| Field | Value |
|---|---|
| URL | `https://<your-s4-host>` — **host only, no OData path** |
| Authentication | OAuth2ClientCredentials or BasicAuthentication |

> The OData service paths are set in env vars (`S4_PO_SERVICE_PATH`, `S4_GR_SERVICE_PATH`) and appended at runtime via `.setBasePath()`.

### `MAIL_DEST` — Outbound Email

| Field | Value |
|---|---|
| Type | `MAIL` |
| `mail.host` | SMTP server hostname |
| `mail.port` | SMTP port (e.g. `587`) |
| `mail.user` / `mail.password` | SMTP credentials |

---

## Security Model

Two XSUAA scopes control access:

| Scope | Role Collection | Access |
|---|---|---|
| `Admin` | Supplier Agent Admin | Full CRUD on `UserSupplier` via `/admin/` |
| `Supplier` | Supplier Self Service | Chat + invoice upload via `/agent/` |

The `UserSupplier` entity maps a BTP user ID (`sub` claim) to a supplier code and contact email. On every `/agent/chat` request, the CAP handler resolves the caller's supplier code from the DB and injects it into every LangGraph tool call — ensuring strict data isolation between suppliers.

---

## Deployment to BTP (Cloud Foundry)

### Option A: MTA build (recommended — deploys HANA + XSUAA + apps in one shot)

```bash
# Install MTA build tool
npm install -g mbt

# Build
mbt build

# Deploy
cf deploy mta_archives/supplieragent_1.0.0.mtar
```

### Option B: Direct `cf push`

```bash
# Push backend
cf push supplier-agent-srv

# Push approuter
cd approuter && cf push supplier-agent-approuter
```

After deployment:
1. In BTP cockpit → Security → Role Collections: assign `Supplier Agent Admin` and `Supplier Self Service` to users
2. Open the Admin app and create `UserSupplier` entries to map BTP users to supplier codes
3. Verify the three BTP Destinations resolve correctly: `aicore-destination`, `S4_PO_DEST`, `MAIL_DEST`

---

## NPM Scripts

| Script | Description |
|---|---|
| `npm start` | Start server with `ts-node` |
| `npm run watch` | Start with CDS live reload |
| `npm run build` | Compile TypeScript + CDS build |
| `npm run gen:odata` | Regenerate typed OData clients from `metadata/` EDMX files |

---

## Technology Stack

| Layer | Technology |
|---|---|
| Backend framework | SAP CAP (Node.js) `@sap/cds` ^8 |
| AI agent framework | LangGraph `StateGraph` + `MemorySaver` |
| LLM access | `@sap-ai-sdk/langchain` `OrchestrationClient` → SAP AI Core |
| OData v4 client | `@sap-cloud-sdk/odata-v4` (typed, generated) |
| OData v2 client | `@sap-cloud-sdk/odata-v2` (typed, generated) |
| Destination / connectivity | `@sap-cloud-sdk/connectivity` |
| Authentication | `@sap/xssec` v4 + XSUAA JWT |
| Environment loading | `@sap/xsenv` |
| Email | `nodemailer` + BTP MAIL Destination |
| Tool schemas | `zod/v4` |
| Frontend | SAP UI5 1.120 / Fiori (Horizon theme) |
| Local database | `@cap-js/sqlite` (in-memory) |
| Production database | SAP HANA Cloud (HDI container) |
| Language | TypeScript 5 → CommonJS (Node.js) |
