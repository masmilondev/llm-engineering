# Phase 9: Forward deployed engineering (সপ্তাহ ১৭–১৯)

### L47: Industry-র use case মানচিত্র (গভীর)
- **শিখবেন:** কাজের ধরন ধরে AI কোথায় লাগে (customer support, sales, marketing, operations, finance, HR, legal, software); শিল্প ধরে চেনা use case (e-commerce, bank ও fintech, telecom, healthcare, education, garments ও manufacturing, logistics, agency); কোনটা প্রমাণিত আর কোনটা শুধু প্রচার; একটা use case-এর মূল্য মাপা (সময়, টাকা, ভুল কমা); নিজের বাজারে কোনগুলো আগে খাটবে।
- **Visual:** শিল্প আর কাজের ধরনের ছকে use case-এর মানচিত্র, প্রতিটায় কোন ছাঁচ লাগে তা চিহ্নিত; প্রমাণিত থেকে পরীক্ষামূলক পর্যন্ত সাজানো রেখা; একটা use case-এর আগে-পরের হিসাব।
- **Lab:** দুটো শিল্প বেছে প্রতিটার পাঁচটা আসল, প্রকাশিত use case খুঁজে উৎস সহ ছকে তোলা (সমস্যা, সমাধানের ছাঁচ, দাবি করা ফল, কতটা বিশ্বাসযোগ্য); Claude-এর দেওয়া প্রতিটা তথ্যের উৎস নিজে খুলে যাচাই।
- **বাদ:** বাজারের আকারের পূর্বাভাস, প্রতিটা শিল্পের নিয়ম-কানুনের বিস্তারিত, উৎসহীন সাফল্যের গল্প।

### L48: নিজে idea বের করা ও বাছাই করা (গভীর)
- **শিখবেন:** Idea আসে সমস্যা থেকে, প্রযুক্তি থেকে নয়; একটা ব্যবসার কাজের ধাপ এঁকে কোথায় সময় আর টাকা যায় তা খোঁজা; AI-এর উপযোগী কাজ চেনার লক্ষণ (বারবার হয়, ভাষা বা document নির্ভর, ভুলের মূল্য সহনীয়, data আছে); idea-কে মূল্য, সম্ভাব্যতা আর ঝুঁকিতে নম্বর দেওয়া; পাঁচটা কথোপকথন আর এক দিনের prototype দিয়ে যাচাই; নিজের idea-র খাতা রাখা।
- **Visual:** একটা ব্যবসার কাজের ধাপের ছবিতে সুযোগের জায়গা চিহ্নিত; মূল্য আর সম্ভাব্যতার ছকে idea বসানো; idea থেকে যাচাই পর্যন্ত funnel।
- **Lab:** নিজের চেনা একটা ব্যবসার কাজের ধাপ এঁকে ২০টা idea বের করা, নম্বর দিয়ে সেরা তিনটা বাছা; সেরাটার এক দিনের prototype Claude Code দিয়ে বানিয়ে একজন আসল মানুষকে দেখানো।
- **বাদ:** Startup তত্ত্ব, বিনিয়োগ তোলা, বাজার গবেষণার পরিসংখ্যান।

### L49: Discovery: সমস্যা, data ও system বোঝা (গভীর)
- **শিখবেন:** Forward deployed engineer-এর কাজ কী; customer-এর আসল সমস্যা খুঁজে বের করার প্রশ্ন; এখন কাজটা কীভাবে হয় তা দেখা; কী data আছে, কোথায়, কেমন মানের; কোন system-এর সাথে জুড়তে হবে; সাফল্য কী দিয়ে মাপা হবে তা আগেই ঠিক করা; কোন কাজ হাতে নেবেন না।
- **Visual:** Discovery-র প্রশ্নের মানচিত্র; একটা কাল্পনিক company-র "এখন যেভাবে চলে" process-এর ছবি, কোথায় AI বসতে পারে চিহ্নিত; data audit-এর ছক।
- **Lab:** Claude-কে একটা company-র কর্মকর্তা সাজিয়ে discovery interview করা (সে উত্তর দেবে, কিন্তু নিজে থেকে সমস্যা বলবে না); নোট থেকে সমস্যা, data আর সাফল্যের মাপ এক পাতায় লেখা; Claude দিয়ে ফাঁক ধরানো।
- **বাদ:** Sales কৌশল, চুক্তি আর দাম ঠিক করা, management তত্ত্ব।

### L50: Solution design: কোন ছাঁচ, কোন পথ, কত খরচ (গভীর)
- **শিখবেন:** চেনা সমাধানের ছাঁচ (knowledge assistant, support agent, document থেকে তথ্য বের করা, data-র প্রশ্নোত্তর, workflow automation, content তৈরি; voice agent-এর শুধু পরিচয়); কখন LLM লাগেই না (rule, search, সাধারণ code); prompt, RAG, agent, নাকি fine-tuning; ঝুঁকি চেনা; সময় আর চলার খরচের হিসাব; এক পাতার design document লেখা।
- **Visual:** ছাঁচগুলোর catalog, প্রতিটার ছোট architecture সহ; "সমস্যা থেকে পথ" decision tree; একটা নমুনা design document-এর অংশ চিহ্নিত ছবি; খরচের calculator।
- **Lab:** তিনটা ভিন্ন সমস্যার বর্ণনা থেকে প্রতিটার ছাঁচ, পথ আর মোটা খরচ ঠিক করা; প্রতিটায় দুটো বিকল্প তুলনা করে কেন একটা সেরা তা লেখা, Claude-কে দিয়ে যুক্তির দুর্বলতা ধরানো; একটার পূর্ণ এক পাতার design document।
- **বাদ:** প্রতিটা ছাঁচ বানানোর বিস্তারিত (আগের phase-গুলোতে আছে), voice agent বানানো।

### L51: Company-র system-এ জোড়া লাগানো: API, database, SSO, permission (গভীর)
- **শিখবেন:** Customer-এর system-এর সাথে কথা বলার পথ (API, database, webhook, file); login আর পরিচয় (SSO, OAuth) মোটা দাগে; agent যেন ব্যবহারকারীর অনুমতির বাইরে কিছু না করে; পুরনো বা document-হীন system সামলানো; integration-এর ভুল আর ধীরগতি সামলানো; MCP server দিয়ে company-র tool খুলে দেওয়া।
- **Visual:** AI solution আর company-র system-এর মাঝের সংযোগের diagram; একটা অনুরোধে ব্যবহারকারীর পরিচয় কীভাবে শেষ পর্যন্ত যায় তার step-through; integration-এর checklist।
- **Lab:** একটা নমুনা company system (login সহ REST API আর database) বানিয়ে নিজের agent-কে তার সাথে জোড়া; দুই ভিন্ন ব্যবহারকারী হয়ে ঢুকে দেখা agent শুধু তার নিজের অনুমতির data পায়।
- **বাদ:** OAuth protocol-এর খুঁটিনাটি, নির্দিষ্ট ERP বা CRM-এর API শেখানো।

### L52: Pilot থেকে production ও handover (গভীর)
- **শিখবেন:** ছোট pilot দিয়ে শুরু আর তার সাফল্য মাপা; ব্যবহারকারীর feedback থেকে উন্নতি; ধাপে ধাপে সবার কাছে চালু; customer-এর দলকে বুঝিয়ে দেওয়া (document, runbook, eval চালানোর নিয়ম); চালুর পর দেখাশোনা (model বদল, খরচ, মান পড়ে যাওয়া); কাজ শেষ বলার মাপকাঠি।
- **Visual:** Pilot থেকে handover-এর timeline, প্রতি ধাপে কী হলে পরের ধাপ; handover package-এর checklist; চালুর পরের নজরদারির ছক।
- **Lab:** নিজের P2 বা P3-এর handover package বানানো (চালানোর নিয়ম, runbook, eval চালানোর নির্দেশ); একটা নতুন Claude session-কে শুধু সেই package দিয়ে app চালাতে বলে দেখা কোথায় আটকায়।
- **বাদ:** Project management পদ্ধতির তত্ত্ব, চুক্তি আর SLA-র আইনি দিক।

### L53: Client-এর codebase-এ Claude Code দিয়ে কাজ (গভীর)
- **শিখবেন:** অচেনা codebase দ্রুত বোঝা (Claude-কে দিয়ে মানচিত্র বানানো, নিজে যাচাই); client-এর নিয়ম আর ধরন instruction file-এ তোলা; ছোট, review করা যায় এমন বদল; secret আর customer-এর data নিরাপদ রাখা (কী Claude-কে দেওয়া যাবে, কী নয়); permission আর sandbox ঠিক করা; নিজের কাজের security review।
- **Visual:** অচেনা repo-তে প্রথম দিনের ধাপ; "এই data কি model-এ পাঠানো যাবে" decision tree; এক বড় বদল বনাম ছোট ছোট বদলের review-এর তুলনা।
- **Lab:** একটা অচেনা open source project নামিয়ে Claude Code দিয়ে তার মানচিত্র বানানো আর দুটো দাবি নিজে যাচাই; instruction file লিখে একটা ছোট বদল করা; কোন ফাইল Claude-কে দেখানো যাবে না তার নিয়ম বসানো।
- **বাদ:** নির্দিষ্ট ভাষা বা framework শেখানো, git-এর ভিত্তি।

### P5: Project: একটা company-র সমস্যার proposal ও solution design (গভীর)
- **বানাবেন:** একটা আসল বা কাল্পনিক company বেছে discovery-র নোট, data audit, বাছাই করা use-case, architecture, সাফল্যের মাপ, ঝুঁকি আর খরচের হিসাব সহ এক পাতার design document। এটাই capstone-এর ভিত্তি।
- **Visual:** Design document-এর ছাঁচ; ধাপের checklist।
- **বাদ:** Code লেখা (সেটা capstone-এ), slide বানানো।
