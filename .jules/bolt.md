## 2025-02-27 - [JSON Parsing in Streaming]
**Learning:** `JSON.parse` inside `try/catch` is a major bottleneck when called repeatedly on partial JSON chunks (e.g. LLM streaming). The overhead of throwing exceptions is significant.
**Action:** Always check basic structure (start/end chars) before attempting `JSON.parse` to fail fast.
