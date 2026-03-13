# End User Guide — Supplier Self-Service Application

## Applications

| App | URL Path | Who uses it | Role required |
|---|---|---|---|
| Supplier AI Agent | `/agent-ui/index.html` | Suppliers | `Supplier Self Service` |
| Admin — User Mappings | `/admin-ui/index.html` | IT / Procurement admins | `Supplier Agent Admin` |

---

## Supplier AI Agent

### Page Layout

```
┌─────────────────────────────────────────────────────┐
│  Supplier AI Agent                       [New Chat]  │
├─────────────────────────────────────────────────────┤
│                                                      │
│  (conversation thread)                               │
│                                                      │
│  [You]   Ask about your POs, GRs, or send an ...    │
│  [Agent] Here are your uninvoiced PO items...       │
│                                                      │
├─────────────────────────────────────────────────────┤
│  [📎]  [ Type your message...              ] [Send] │
└─────────────────────────────────────────────────────┘
```

### Header Actions

| Button | What it does |
|---|---|
| **New Chat** | Starts a fresh conversation; clears message history and generates a new session ID |

### Footer Toolbar

| Control | What it does |
|---|---|
| **Attachment icon (📎)** | Toggles the invoice upload panel open/closed |
| **Message input** | Free-text field for questions; press Enter or click Send |
| **Send button** | Submits the message to the AI agent |

### Invoice Upload Panel

Appears when the attachment icon is clicked.

| Control | What it does |
|---|---|
| **File picker** | Select a PDF invoice from your computer (PDF only) |
| **Upload** | Sends the selected PDF to the agent for processing |
| **Cancel** | Hides the upload panel without uploading |

---

## What You Can Ask the Agent

The agent understands natural language. Example questions:

### Purchase Orders — Uninvoiced Items

> "Show me my POs that haven't been invoiced yet."
> "Which purchase order items are pending invoice?"

Returns a list of your open PO items where a goods receipt has been posted but no invoice has been submitted.

### Purchase Orders — Pending Goods Receipt

> "Which of my POs haven't received goods yet this month?"
> "Show PO items not yet goods-receipted in the last week."

Returns open PO items where delivery is expected but goods receipt (GR) has not yet been posted.

### Goods Receipts

> "Show my goods receipts from last month."
> "List all GR documents for the past 7 days."

Returns material document headers and items for goods receipts (movement type 101) posted against your supplier code in the requested period.

### Invoice Submission

1. Click **📎** to open the upload panel.
2. Select your invoice PDF and click **Upload**.
3. Once the agent confirms receipt, type something like:
   > "Send the invoice for PO 4500001234 and 4500001235 to the buyer."
4. The agent will compose and send the email with the PDF attachment.

---

## Admin App — User Supplier Mappings

Used to control which BTP user can access which supplier's data in the agent app.

### List Page

```
┌──────────────────────────────────────────────────────────────┐
│  User Supplier Mappings                           [Create]   │
├──────────────────────────────────────────────────────────────┤
│  [Search by User ID or Supplier Code...    ]                 │
├────────────────┬───────────────┬──────────────────┬──────────┤
│  User ID       │ Supplier Code │ Contact Email    │ Actions  │
├────────────────┼───────────────┼──────────────────┼──────────┤
│  john.doe      │ SUP0001234    │ jdoe@example.com │ [Delete] │
│  jane.smith    │ SUP0005678    │ j.smith@...      │ [Delete] │
└────────────────┴───────────────┴──────────────────┴──────────┘
```

| Control | What it does |
|---|---|
| **Create** | Opens the detail form to add a new user-to-supplier mapping |
| **Search** | Filters the table by User ID or Supplier Code |
| **Row click** | Opens the detail form to edit the selected mapping |
| **Delete (🗑)** | Deletes the mapping after confirmation; the user will lose agent access |

### Detail / Create Form

Fields:

| Field | Description | Required |
|---|---|---|
| **User ID** | SAP BTP / IAS login name of the supplier user | Yes |
| **Supplier Code** | 10-character SAP supplier number (e.g. `SUP0001234`) | Yes |
| **Contact Email** | Email address that receives invoice submissions from the agent | Yes |

| Button | What it does |
|---|---|
| **← (back arrow)** | Returns to the list without saving |
| **Save** | Persists the new or updated mapping (enabled only when there are unsaved changes) |

---

## Access & Roles

| Role Collection | Assigned to | Grants access to |
|---|---|---|
| `Supplier Self Service` | Supplier company users | Supplier AI Agent app (`/agent-ui/`) |
| `Supplier Agent Admin` | IT / procurement admins | Admin app (`/admin-ui/`) |

Role collections are assigned in **SAP BTP Cockpit → Security → Role Collections**.
A user must have exactly one supplier code mapped in the Admin app before the agent app will work for them.
