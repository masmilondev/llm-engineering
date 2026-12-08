# Phase 7: Security ও safety (সপ্তাহ ১৫–১৬)

### L42: Prompt injection ও jailbreak (গভীর)
- **শিখবেন:** Model নির্দেশ আর data আলাদা করতে পারে না; direct আর indirect injection; বিপজ্জনক ত্রয়ী (গোপন data, অবিশ্বস্ত content, বাইরে পাঠানোর পথ); প্রতিরক্ষা (ন্যূনতম অনুমতি, অনুমোদন, অবিশ্বস্ত content আলাদা রাখা); কেন পুরো সমাধান নেই।
- **Visual:** একটা webpage-এ লুকানো নির্দেশ agent-কে দিয়ে data পাচার করানোর step-through; ত্রয়ীর Venn diagram।
- **Lab:** নিজের RAG বা agent-কে আক্রমণ করা: document-এ লুকানো নির্দেশ বসিয়ে দেখা model তা মানে কি না; তিনটা প্রতিরক্ষা (অনুমতি কমানো, অনুমোদন, content আলাদা করা) একে একে যোগ করে আবার আক্রমণ।
- **বাদ:** Jailbreak prompt-এর সংগ্রহ, adversarial attack-এর গবেষণা।

### L43: Data, privacy ও guardrail (গভীর)
- **শিখবেন:** API key আর গোপন তথ্য সামলানো; ব্যক্তিগত তথ্য আর provider-এর কাছে কী যায়; input ও output guardrail; OWASP LLM Top 10 checklist হিসেবে; Claude-এর লেখা LLM code review করার তালিকা।
- **Visual:** Request-এর পথে guardrail-এর স্তর; নিজের app যাচাইয়ের checklist।
- **Lab:** নিজের একটা project-এর security review: আগে Claude Code দিয়ে, তারপর OWASP-এর তালিকা ধরে নিজে; key ফাঁস, log-এ ব্যক্তিগত তথ্য আর অতিরিক্ত অনুমতি খোঁজা; পাওয়া সমস্যা ঠিক করে আবার যাচাই।
- **বাদ:** আইন ও compliance-এর বিস্তারিত, guardrail library-র তুলনা।
