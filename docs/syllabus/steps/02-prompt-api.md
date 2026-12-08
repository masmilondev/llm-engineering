# Phase 2: Prompt ও API (সপ্তাহ ৪–৫)

### L14: Messages API-র গঠন (গভীর)
- **শিখবেন:** System, user আর assistant role; multi-turn মানে পুরো history আবার পাঠানো; `max_tokens` আর stop reason; streaming কীভাবে কাজ করে; system prompt-এ কী রাখবেন, user message-এ কী।
- **Visual:** তিন turn-এ request কীভাবে বড় হয় তার step-through; streaming-এ token আসার animation।
- **Lab:** Terminal-এ নিজের ছোট chat: history নিজে জমানো, streaming চালু; প্রতি turn-এ কী পাঠানো হচ্ছে তা print করে দেখা; history না পাঠালে model কী ভুলে যায় দেখা; `max_tokens` কমিয়ে stop reason দেখা।
- **বাদ:** প্রতিটা provider-এর API-র পার্থক্য, SDK-র সব parameter।

### L15: Prompt লেখা ১: স্পষ্ট নির্দেশ ও উদাহরণ (গভীর)
- **শিখবেন:** Model-কে নতুন সহকর্মী ভাবা (প্রসঙ্গ, লক্ষ্য, কারণ জানানো); স্পষ্ট নির্দেশ; few-shot উদাহরণ; XML tag দিয়ে অংশ আলাদা করা; output-এর format চাওয়া; খারাপ prompt ধাপে ধাপে ভালো করা।
- **Visual:** একই কাজের খারাপ আর ভালো prompt পাশাপাশি, output সহ; একটা ভালো prompt-এর অংশগুলো চিহ্নিত ছবি।
- **Lab:** নিজের একটা আসল কাজের (যেমন পণ্যের বর্ণনা লেখা) prompt পাঁচ ধাপে ভালো করা: প্রতি ধাপে একটা বদল (প্রসঙ্গ, উদাহরণ, XML tag, format); একই ৫টা input-এ চালিয়ে আগে-পরের output পাশাপাশি রাখা।
- **বাদ:** "Magic word" তালিকা, পুরনো model-এর কৌশল (জোরে লেখা, হুমকি), prompt template library।

### L16: Prompt লেখা ২: কঠিন কাজ ভাগ করা ও ভাবতে দেওয়া (গভীর)
- **শিখবেন:** ধাপে ধাপে ভাবতে দেওয়া আর extended thinking কখন; বড় কাজ ছোট prompt-এ ভাগ (prompt chaining); লম্বা document নিয়ে কাজ; prompt-কে code-এর মতো version করা আর পরীক্ষা করা।
- **Visual:** এক prompt বনাম chain-এর flow, প্রতি ধাপের input আর output; thinking চালু আর বন্ধে উত্তরের তুলনা।
- **Lab:** একটা কঠিন কাজ (লম্বা review থেকে সারাংশ, সমস্যা আর উত্তরের খসড়া) এক prompt-এ আর তিন ধাপের chain-এ করে ফল তুলনা; thinking চালু আর বন্ধে একটা হিসাবের প্রশ্নের ফল দেখা।
- **বাদ:** Tree-of-thought-এর মতো গবেষণা-কৌশল, স্বয়ংক্রিয় prompt optimizer (DSPy)।

### L17: Structured output (গভীর)
- **শিখবেন:** Code-এর জন্য কেন JSON দরকার; JSON schema দিয়ে output বাঁধা; Pydantic দিয়ে যাচাই; ভুল output এলে retry; schema design (field-এর নাম আর বর্ণনাও prompt-এর অংশ)।
- **Visual:** অগোছালো লেখা থেকে schema হয়ে পরিষ্কার JSON-এর pipeline; valid আর invalid output কোথায় আটকায়।
- **Lab:** ২০টা অগোছালো লেখা থেকে schema ধরে JSON বের করা; কতগুলো প্রথম বারে valid তা গোনা; field-এর বর্ণনা ভালো করে আবার গোনা; invalid হলে retry যোগ করা।
- **বাদ:** Constrained decoding-এর ভেতরের কাজ, grammar-based sampling।

### L18: Production-এ API: খরচ, গতি, ভরসা (গভীর)
- **শিখবেন:** খরচের হিসাব (input, output, cache); prompt caching ব্যবহার; batch API কখন; rate limit, retry ও backoff, timeout; সময় কোথায় যায় (প্রথম token পর্যন্ত বনাম মোট); model fallback।
- **Visual:** খরচের calculator (request সংখ্যা, token, cache hit); একটা request-এর সময়ের timeline; retry ও backoff-এর ছবি।
- **Lab:** একটা script-এ ১০০ request-এর খরচ আর সময় মাপা; prompt caching যোগ করে আবার মাপা; ইচ্ছা করে rate limit-এ ধাক্কা খেয়ে retry আর backoff কাজ করছে দেখা; ফলের ছোট report।
- **বাদ:** নিজে load balancer বানানো, provider-এর billing-এর খুঁটিনাটি।

### L19: ছবি ও PDF input (ধারণা)
- **শিখবেন:** Model ছবি আর PDF কীভাবে দেখে; কোন কাজে ভালো (screenshot, chart, form), কোথায় ভুল করে; ছবির token খরচ; সরাসরি ছবি দেওয়া বনাম আগে text বের করে নেওয়া।
- **Visual:** একটা invoice-এর ছবি থেকে বের করা তথ্যের উদাহরণ; ছবি token-এ ভাগ হওয়ার ছবি।
- **Lab:** নিজের ৫টা ছবি (invoice, screenshot, পণ্যের ছবি) আর একটা PDF থেকে তথ্য বের করানো; কোথায় ঠিক আর কোথায় ভুল তার ছক; ছবির token খরচ দেখা।
- **বাদ:** Image generation, vision model-এর architecture, audio ও video।

### P1: Project: লেখা থেকে তথ্য বের করার tool (গভীর)
- **বানাবেন:** অগোছালো লেখা (review, ticket বা পণ্যের বর্ণনা) নিয়ে শ্রেণী ঠিক করে আর তথ্য বের করে valid JSON দেয় এমন একটা CLI; ২০টা নমুনায় হাতে যাচাই; খরচের হিসাব।
- **Visual:** Architecture diagram; ধাপের checklist।
- **বাদ:** UI, database, deploy।
