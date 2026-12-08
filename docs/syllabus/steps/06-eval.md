# Phase 6: Evaluation ও observability (সপ্তাহ ১৩–১৫)

### L37: Eval-এর মানসিকতা: ভালো মানে কী (গভীর)
- **শিখবেন:** "দেখে ভালো লাগছে" কেন যথেষ্ট নয়; সাফল্যের মাপকাঠি লেখা; আগে data দেখা আর ভুলের শ্রেণী করা (error analysis); test set বানানো (আসল উদাহরণ, কঠিন case)।
- **Visual:** Prompt বদলে এক জায়গা ঠিক হয়ে তিন জায়গা ভাঙার উদাহরণ; ভুলের শ্রেণীর গণনা-ছক।
- **Lab:** নিজের P1 বা P2-এর ৩০টা আসল output পড়ে ভুলগুলো শ্রেণীতে ভাগ করে গোনা; সাফল্যের মাপকাঠি এক পাতায় লেখা; ২০ case-এর প্রথম test set বানানো।
- **বাদ:** পরিসংখ্যানের তত্ত্ব, academic benchmark।

### L38: Grader: code, মানুষ, LLM-as-judge (গভীর)
- **শিখবেন:** তিন ধরনের grader আর কোনটা কখন; judge-এর জন্য rubric লেখা; judge-এর পক্ষপাত; judge-কে মানুষের রায়ের সাথে মিলিয়ে যাচাই।
- **Visual:** তিন grader-এর তুলনার ছক (খরচ, গতি, ভরসা); একটা উত্তর rubric ধরে নম্বর পাওয়ার উদাহরণ; judge বনাম মানুষের মিলের ছক।
- **Lab:** একই ২০টা output তিনভাবে মাপা: code দিয়ে, নিজে হাতে, আর LLM judge দিয়ে; judge আর নিজের রায় কতগুলোতে মেলে তা গোনা; rubric ভালো করে আবার মিলানো।
- **বাদ:** BLEU ও ROUGE-এর সূত্র, annotator agreement-এর পরিসংখ্যান।

### L39: Eval pipeline ও regression test (গভীর)
- **শিখবেন:** প্রতি prompt বা model বদলে eval চালানো; দুই version তুলনা; CI-তে eval; tool-এর পরিচয় আর বাছাই (promptfoo, Braintrust, Langfuse)।
- **Visual:** বদল, eval, তুলনা আর ship-এর চক্র; দুই version-এর ফল পাশাপাশি।
- **Lab:** এক command-এ চলা eval বানানো; prompt-এ একটা বদল করে আগে-পরের ফল পাশাপাশি দেখা; কোন case ভালো হল আর কোনটা ভাঙল তার তালিকা।
- **বাদ:** প্রতিটা eval tool-এর বিস্তারিত, নিজে eval platform বানানো।

### L40: Agent ও harness মাপা (গভীর)
- **শিখবেন:** এক ধাপের উত্তর নয়, পুরো কাজ মাপা; ফল মাপা বনাম পথ (trajectory) মাপা; একই কাজ একাধিক বার চালানো, কারণ ফল প্রতি বার এক হয় না; সাফল্যের হার, ধাপ, খরচ, সময়; harness-এর একটা বদল (prompt, tool, skill) আগে-পরে তুলনা করা।
- **Visual:** একটা agent task-এর eval-এর গঠন (শুরুর অবস্থা, কাজ, যাচাই); পাঁচ বার চালানোর ফলের ছক; বদলের আগে আর পরের তুলনা।
- **Lab:** নিজের agent-এর জন্য ৫টা কাজের eval (শুরুর অবস্থা, কাজ, যাচাই); প্রতিটা ৫ বার চালিয়ে সাফল্যের হার, ধাপ আর খরচের ছক; একটা tool-এর বর্ণনা বদলে আবার মাপা।
- **বাদ:** Academic agent benchmark-এর বিস্তারিত, simulation environment বানানো।

### L41: Observability: trace, খরচ, latency (গভীর)
- **শিখবেন:** Trace আর span; কী log করবেন (prompt, output, token, সময়, খরচ) আর কী করবেন না (গোপন তথ্য); production-এর ভুল থেকে test case বানানো; ব্যবহারকারীর feedback; A/B test-এর মূল ধারণা।
- **Visual:** একটা agent request-এর trace waterfall; production থেকে eval set-এ ফেরার চক্র।
- **Lab:** নিজের app-এ tracing যোগ করে একটা agent request-এর trace খুলে দেখা (কোন ধাপে কত সময় আর token); সবচেয়ে ধীর আর সবচেয়ে দামি ধাপ বের করা; একটা খারাপ উত্তরকে test case বানানো।
- **বাদ:** OpenTelemetry-র খুঁটিনাটি, monitoring infrastructure বানানো।

### P4: Project: নিজের app-এ eval ও tracing যোগ (গভীর)
- **বানাবেন:** P2-তে ৫০ case-এর eval suite (code grader আর LLM judge) আর P3-তে ১০টা কাজের agent eval, এক command-এ চলে; tracing চালু; একটা বদলের আগে-পরের তুলনার report।
- **Visual:** ধাপের checklist; ফলের report-এর নমুনা ছক।
- **বাদ:** Dashboard বানানো।
