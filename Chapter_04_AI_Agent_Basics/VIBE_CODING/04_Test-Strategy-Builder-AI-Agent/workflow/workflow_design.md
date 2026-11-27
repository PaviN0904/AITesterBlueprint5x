# Workflow Design — Test Strategy Builder AI Agent (n8n)

## 1. Flow Overview

```
┌──────────────┐    ┌──────────────────────────┐    ┌───────────────────────────┐    ┌──────────────────┐
│ Chat Trigger │ ─▶ │ AI Agent 1               │ ─▶ │ AI Agent 2                │ ─▶ │ Respond to Chat  │
│ (requirements│    │ Strategy Builder         │    │ Strategy Reviewer         │    │ (final Markdown) │
│  input)      │    │ + Groq Chat Model        │    │ + Groq Chat Model         │    │                  │
│              │    │ + Simple Memory          │    │                           │    │                  │
└──────────────┘    └──────────────────────────┘    └───────────────────────────┘    └──────────────────┘
```

## 2. Nodes

| # | Node | Type | Purpose |
|---|---|---|---|
| 1 | When chat message received | `@n8n/n8n-nodes-langchain.chatTrigger` | Receives project requirements from the user |
| 2 | Strategy Builder | `@n8n/n8n-nodes-langchain.agent` | Drafts the test strategy using the system prompt |
| 2a | Groq Chat Model (Builder) | `@n8n/n8n-nodes-langchain.lmChatGroq` | LLM for the builder agent |
| 2b | Simple Memory | `@n8n/n8n-nodes-langchain.memoryBufferWindow` | Keeps chat context so follow-up prompts work |
| 3 | Strategy Reviewer | `@n8n/n8n-nodes-langchain.agent` | Reviews and corrects the draft |
| 3a | Groq Chat Model (Reviewer) | `@n8n/n8n-nodes-langchain.lmChatGroq` | LLM for the reviewer agent |
| 4 | Respond to Chat | Chat response (agent output) | Returns the final strategy |

## 3. Node Configuration

### Node 1 — Chat Trigger
- **Mode:** Hosted chat (or Embedded chat for a web page)
- **Output field:** `chatInput`

### Node 2 — Strategy Builder (AI Agent 1)
- **Prompt source:** Define below
- **User message:** `{{ $json.chatInput }}`
- **System message:** the system prompt from [../prompts/system_prompt.md](../prompts/system_prompt.md)
- **Model (2a):** Groq — a large instruction model (e.g. a Llama 70B-class model)
- **Temperature:** `0.3` — structured, consistent output
- **Max tokens:** `4096`
- **Memory (2b):** Window buffer, context length `10`, session key from chat trigger

### Node 3 — Strategy Reviewer (AI Agent 2)
- **User message:**
  ```text
  Original requirements:
  {{ $('When chat message received').item.json.chatInput }}

  Draft test strategy:
  {{ $json.output }}
  ```
- **System message:**
  ```text
  You are a Senior QA Manager reviewing a test strategy draft.
  Check the draft against the original requirements and fix it:
    1. Every feature in the requirements is in scope, out of scope, or an open question.
    2. Remove any tool, date, team size, environment, or SLA not stated in the
       requirements; replace it with "TBD" and add an open question.
    3. Exit criteria must be measurable.
    4. Every risk has likelihood, impact, and mitigation; add obvious missing risks.
    5. Keep the original 12-section structure and Markdown format.
  Return ONLY the corrected final strategy, followed by a short
  "Reviewer Notes" section (max 5 bullets) listing what you changed.
  ```
- **Model (3a):** Groq, same model, **Temperature:** `0.1`

### Node 4 — Respond to Chat
- Returns `{{ $json.output }}` from the Reviewer.

## 4. Credentials & Security
- Create a **Groq API** credential in n8n (Credentials → New → Groq).
- Never paste API keys into prompts, node parameters, or exported workflow JSON.
- Before committing an exported workflow, check it contains only credential **references** (id/name), not secret values.

## 5. Error Handling
- Enable **Retry On Fail** (2 retries, 2s wait) on both agent nodes for transient Groq rate limits.
- If the Builder returns the "please provide requirements" message, the Reviewer should pass it through unchanged (covered by step 1 of the system prompt).

## 6. Testing the Workflow

| # | Input | Expected |
|---|---|---|
| 1 | [sample_input/project_requirements.md](../sample_input/project_requirements.md) | 12-section strategy similar to [sample_output/test_strategy.md](../sample_output/test_strategy.md) |
| 2 | Empty message / "hi" | Request for project requirements, no strategy |
| 3 | Requirements without timeline or team | Those fields shown as TBD and listed in Open Questions |
| 4 | Follow-up: "Add accessibility testing" | Updated strategy using memory context |
