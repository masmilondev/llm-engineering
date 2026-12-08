# Phase 0: প্রস্তুতি (সপ্তাহ ১)

### L01: বড় ছবি: AI engineer আসলে কী করে (ধারণা)
- **শিখবেন:** AI solution-এর পুরো মানচিত্র (model, prompt, RAG, agent, harness, eval, customization, optimization, deploy); কোন সমস্যায় কোনটা লাগে; AI engineer আর forward deployed engineer-এর কাজ; Claude Code দিয়ে কাজ করলে আপনার ভূমিকা (চাওয়া, যাচাই, সিদ্ধান্ত); ২৮ সপ্তাহের পথ: শেখা, দেখানো, নিজের business।
- **Visual:** একটা company-র সমস্যা থেকে চালু solution পর্যন্ত পুরো মানচিত্র; "আপনি বনাম Claude Code" কাজ ভাগের ছক।
- **Lab:** Claude Code-কে দিয়ে নিজের চেনা একটা app-এর (যেমন e-commerce) কোথায় কোন AI অংশ বসতে পারে তার মানচিত্র আঁকানো; প্রতিটা অংশ course-এর কোন phase-এ শিখবেন তা মিলিয়ে দেখা।
- **বাদ:** ML-এর ইতিহাস, AI-এর শ্রেণীবিভাগ, career পরামর্শ।

### L02: কাজের পরিবেশ ও প্রথম API call (গভীর)
- **শিখবেন:** `uv` দিয়ে Python environment; API key নিরাপদে রাখা (`.env`, কখনো commit নয়); প্রথম Claude API call; response-এর গঠন (content, usage, stop reason); error পড়া।
- **Visual:** Request থেকে response-এর যাত্রাপথ; একটা আসল response JSON-এর অংশ ধরে ধরে চিহ্নিত ছবি।
- **Lab:** Claude Code দিয়ে project folder আর environment বানিয়ে প্রথম API call; response-এর প্রতিটা অংশ print করে দেখা; ইচ্ছা করে ভুল key দিয়ে error পড়া; এক call-এর token আর খরচ হিসাব করা।
- **বাদ:** Docker, cloud setup, একাধিক provider-এর SDK তুলনা।

### L03: AI-এর লেখা Python পড়তে শেখা (ধারণা)
- **শিখবেন:** পড়ে বোঝার মতো Python (function, list ও dict, class, `async/await`, type hint, `try/except`, import); diff পড়া; Claude-কে দিয়ে code ব্যাখ্যা করানো। Python জানা থাকলে এই ধাপ বাদ দিন।
- **Visual:** একটা ছোট LLM script-এর লাইন ধরে ধরে টীকা; diff-এর যোগ-বিয়োগ পড়ার নমুনা।
- **Lab:** L02-এর script Claude-কে দিয়ে লাইন ধরে ব্যাখ্যা করানো; একটা ছোট বদল চেয়ে diff পড়ে আগে অনুমান করা কী বদলাবে, তারপর চালিয়ে মিলিয়ে দেখা।
- **বাদ:** নিজে Python লিখতে শেখা, OOP-র তত্ত্ব, decorator ও generator-এর ভেতরের কাজ, packaging।

### L04: Claude Code দিয়ে কাজের পদ্ধতি: plan, যাচাই, review (গভীর)
- **শিখবেন:** কাজ বুঝিয়ে দেওয়া (লক্ষ্য, সীমা, "শেষ" মানে কী); আগে plan, পরে code; Claude-এর দাবি যাচাই (test, চালিয়ে দেখা, diff পড়া); কখন থামিয়ে নতুন করে শুরু করবেন; কাজ ভাগ করে একসাথে একাধিক session; কোন কাজ agent-কে দেবেন না। এই পদ্ধতিই পুরো course-এর হাতে-কলমে অংশে চলবে।
- **Visual:** অস্পষ্ট আর পরিষ্কার brief-এর ফলের তুলনা; plan, implement, verify, review-এর চক্র; "এই দাবিটা কীভাবে যাচাই করব" ছক।
- **Lab:** একই ছোট feature দুইভাবে বানানো: এক লাইনের অস্পষ্ট অনুরোধে, আর plan সহ পরিষ্কার brief-এ; দুই ফলের diff, test আর লাগা সময় তুলনা; Claude-এর একটা দাবি নিজে চালিয়ে যাচাই করা।
- **বাদ:** নির্দিষ্ট editor-এর shortcut, তৈরি prompt-এর সংগ্রহ, harness সাজানোর খুঁটিনাটি (সেটা L34-এ)।

### L05: শিখতে শিখতে দেখানো: personal brand-এর ভিত্তি (গভীর)
- **শিখবেন:** কেন শেখার সময় থেকেই দেখানো, শেষে নয়; নিজের পরিচয় এক লাইনে (কাকে, কোন সমস্যায় সাহায্য করেন); কোন platform-এ থাকবেন; চার রকম content (কী বানালাম, কী শিখলাম, আগে-পরে, ছোট demo); সপ্তাহে দুটো post-এর ছন্দ; Claude দিয়ে খসড়া করেও নিজের গলা রাখা; যা করেননি তা দাবি না করা।
- **Visual:** ২৮ সপ্তাহে content জমে পরিচয় তৈরি হওয়ার timeline; একটা ভালো post-এর অংশ চিহ্নিত ছবি; একই lab-এর ফল থেকে চার রকম content-এর নমুনা।
- **Lab:** এক লাইনের পরিচয় লেখা আর profile ঠিক করা; L02-এর প্রথম API call নিয়ে প্রথম post লিখে publish করা; content-এর একটা সরল তালিকা (কী, কবে, কোথায়) শুরু করা।
- **বাদ:** Algorithm ঠকানোর কৌশল, বিজ্ঞাপন চালানো, follower কেনা, viral হওয়ার সূত্র।
