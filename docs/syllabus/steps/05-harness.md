# Phase 5: Harness engineering (সপ্তাহ ১১–১৩)

### L33: Harness কী: model-এর চারপাশের যন্ত্র (গভীর)
- **শিখবেন:** Model একা কিছু করে না, harness তাকে কাজ করায়; harness-এর অংশ (agent loop, system prompt, tool, context সামলানো, permission ও sandbox, memory, sub-agent); একই model ভিন্ন harness-এ কেন ভিন্ন ফল দেয়; চেনা harness-গুলো (Claude Code, Cursor, Codex CLI) একই ছাঁচে পড়া; কোন সমস্যা model-এর আর কোনটা harness-এর তা আলাদা করা।
- **Visual:** মাঝখানে model রেখে harness-এর অংশ-চিহ্নিত diagram; একটা অনুরোধ harness-এর ভেতর দিয়ে যাওয়ার step-through; "model-এর দোষ নাকি harness-এর" ছক।
- **Lab:** একই model-কে একই কাজ তিনভাবে দেওয়া: খালি API call, নিজের ৪০ লাইনের loop, আর Claude Code; ফল, ধাপ আর খরচ তুলনা করে harness কী যোগ করল তার তালিকা।
- **বাদ:** নির্দিষ্ট product-এর feature তুলনা, harness-এর source code পড়া।

### L34: Harness সাজানো: নির্দেশনা, skill, hook, permission (গভীর)
- **শিখবেন:** Claude Code দিয়ে হাতে-কলমে: instruction file (CLAUDE.md)-এ কী রাখবেন আর কী নয়; skill (দরকারের সময় লোড হওয়া নির্দেশনা); hook (যে নিয়ম model ভুলতে পারে না); subagent; MCP যুক্ত করা; permission mode; কোন নিয়ম কোথায় রাখবেন তা বাছা।
- **Visual:** কোনটা কখন context-এ ঢোকে তার timeline (instruction file সব সময়, skill ডাকলে, hook model-এর বাইরে); "নিয়মটা কোথায় রাখব" decision tree; সাজানোর আগে আর পরে একই কাজের ফল।
- **Lab:** একটা নমুনা project-এ instruction file, একটা skill, একটা hook আর একটা subagent বানানো; প্রতিটা যোগের আগে আর পরে একই কাজ দিয়ে আচরণ তুলনা; model ভুললেও hook নিয়মটা আটকায় কি না পরীক্ষা করা।
- **বাদ:** Plugin marketplace বানানো, প্রতিটা setting-এর তালিকা, IDE integration।

### L35: নিজে harness বানানো: Agent SDK (গভীর)
- **শিখবেন:** কখন নিজের harness দরকার (নিজের product-এ agent বসানো); Claude Agent SDK দিয়ে loop, নিজের tool, permission, session; agent-এর জন্য tool আর system prompt design; SDK, framework (LangGraph, OpenAI Agents SDK, Vercel AI SDK), নাকি নিজের loop: বাছার নিয়ম।
- **Visual:** নিজের app-এর ভেতরে harness কোথায় বসে তার architecture; ৩০ লাইনের loop-এর পাশে SDK কী কী জুড়ে দেয় তার তুলনা; বাছাইয়ের ছক।
- **Lab:** Agent SDK দিয়ে নিজের ছোট agent (নিজের দুটো tool, permission-এর নিয়ম) বানিয়ে চালানো; L29-এর নিজের loop-এর সাথে code-এর আকার আর সামর্থ্য তুলনা।
- **বাদ:** প্রতিটা framework-এর API শেখা, CrewAI ও AutoGen-এর বিস্তারিত।

### L36: লম্বা কাজ, sub-agent ও multi-agent (গভীর)
- **শিখবেন:** ঘণ্টাব্যাপী কাজ কেন ভাঙে; অবস্থা context-এর বাইরে রাখা (plan আর progress ফাইল); checkpoint থেকে আবার শুরু; agent-এর নিজের কাজ নিজে যাচাইয়ের loop (test, review); sub-agent আর multi-agent কখন লাভ দেয়, কখন শুধু খরচ বাড়ায়।
- **Visual:** লম্বা কাজের timeline-এ compaction, checkpoint আর যাচাইয়ের জায়গা; single বনাম multi-agent-এ গঠন আর token খরচ।
- **Lab:** একটা বহু-ধাপের কাজ plan আর progress ফাইল ছাড়া আর সহ চালানো, মাঝপথে থামিয়ে নতুন session-এ আবার শুরু করা; একই কাজ এক agent-এ আর sub-agent সহ চালিয়ে token খরচ তুলনা।
- **বাদ:** Durable workflow engine-এর ভেতরের কাজ, agent swarm নিয়ে গবেষণা।

### P3: Project: নিজের harness-এ চলা support agent (গভীর)
- **বানাবেন:** Agent SDK দিয়ে একটা support agent: order খোঁজা, FAQ (P2-এর RAG) আর ticket খোলার tool; একটা tool MCP server হিসেবে; একটা skill; ঝুঁকির কাজে অনুমোদনের hook; ধাপ আর খরচের সীমা।
- **Visual:** Architecture diagram; ধাপের checklist।
- **বাদ:** Multi-agent, voice, আসল payment বা CRM সংযোগ।
