# Phase 4: Agent ও tool use (সপ্তাহ ১০–১১)

### L28: Tool use (function calling) (গভীর)
- **শিখবেন:** Model নিজে কিছু চালায় না, tool চায়; request, tool call, result আর উত্তরের চক্র; tool-এর schema আর বর্ণনা ভালো লেখা; একসাথে একাধিক tool; tool-এর error model-কে ফেরত দেওয়া।
- **Visual:** Tool call-এর চক্রের step-through (কে কাকে কী পাঠায়); ভালো আর খারাপ tool description-এর তুলনা।
- **Lab:** দুটো tool (order খোঁজা, হিসাব করা) দিয়ে tool call-এর পুরো চক্র চালানো, প্রতি ধাপের message print করে দেখা; tool-এর বর্ণনা খারাপ করে দিয়ে model কখন ভুল tool ডাকে দেখা।
- **বাদ:** প্রতিটা provider-এর tool format-এর পার্থক্য।

### L29: Agent কী, আর কখন agent নয় (গভীর)
- **শিখবেন:** Agent মানে model, tool আর loop; workflow বনাম agent; পাঁচটা pattern (chaining, routing, parallelization, orchestrator-worker, evaluator-optimizer); নিয়ম: সবচেয়ে সরল সমাধান দিয়ে শুরু।
- **Visual:** Agent loop-এর animation; পাঁচ pattern-এর diagram; "workflow নাকি agent" decision tree।
- **Lab:** ৪০ লাইনের নিজের agent loop; একই কাজ বাঁধা workflow আর agent দিয়ে করে ধাপ, খরচ আর ফল তুলনা; প্রতি ধাপে model কী ভাবল আর কী ডাকল তার log পড়া।
- **বাদ:** ReAct paper-এর বিস্তারিত, planning algorithm-এর গবেষণা।

### L30: Context engineering ও memory (গভীর)
- **শিখবেন:** Context একটা সীমিত বাজেট: কী ঢুকবে, কী বাদ যাবে; compaction; নোট বা ফাইলে স্মৃতি রাখা; দরকারের সময় তথ্য আনা; sub-agent দিয়ে context আলাদা রাখা।
- **Visual:** লম্বা কাজে context ভরার timeline আর compaction-এর আগে-পরে; main agent আর sub-agent-এর context।
- **Lab:** একটা লম্বা agent কাজে প্রতি ধাপে context-এর আকার মেপে রেখা আঁকা; বড় tool result ছেঁটে দেওয়া আর নোট ফাইলে লেখা যোগ করে আবার মাপা; Claude Code-এ নিজের session-এর context কী দিয়ে ভরছে তা দেখা।
- **বাদ:** Vector-memory product-এর তুলনা, memory নিয়ে গবেষণা-পত্র।

### L31: MCP (Model Context Protocol) (গভীর)
- **শিখবেন:** MCP কোন সমস্যা মেটায়; client আর server; tool, resource, prompt; একটা ছোট MCP server বানিয়ে Claude Code-এ যুক্ত করা; অচেনা MCP server-এ ভরসার ঝুঁকি।
- **Visual:** MCP ছাড়া (প্রতি app-এ আলাদা সংযোগ) বনাম MCP সহ; একটা tool call MCP দিয়ে যাওয়ার sequence diagram।
- **Lab:** নিজের একটা ছোট MCP server (যেমন নমুনা order database খোঁজা) বানিয়ে Claude Code-এ যুক্ত করা আর তা দিয়ে প্রশ্ন করা; server-এর log-এ কোন call এল তা দেখা।
- **বাদ:** Transport-এর খুঁটিনাটি, OAuth flow-এর বিস্তারিত।

### L32: Agent-এর ব্যর্থতা ও লাগাম (গভীর)
- **শিখবেন:** কোথায় ভাঙে (loop, ভুল tool, খরচ বেড়ে যাওয়া, ভুল জমতে থাকা); লাগাম (ধাপের সীমা, বাজেট, মানুষের অনুমোদন, sandbox, ন্যূনতম অনুমতি); agent-এর trace পড়ে debug করা।
- **Visual:** একটা ব্যর্থ agent run-এর trace-এ ভুলের জায়গা চিহ্নিত; ধাপ বাড়লে সাফল্যের হার পড়ার রেখা।
- **Lab:** নিজের agent-কে ইচ্ছা করে ভাঙা: একটা tool সব সময় error দেয়, একটা কাজ অসম্ভব; ধাপের সীমা আর বাজেট ছাড়া আর সহ কী হয় দেখা; ব্যর্থ run-এর trace পড়ে ভুলের জায়গা চিহ্নিত করা।
- **বাদ:** Sandbox-এর infrastructure বানানো।
