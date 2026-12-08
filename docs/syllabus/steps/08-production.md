# Phase 8: Production ও LLMOps (সপ্তাহ ১৬–১৭)

### L44: Production architecture (গভীর)
- **শিখবেন:** একটা AI solution-এর অংশগুলো কীভাবে জোড়ে (app, LLM gateway, vector store, tool, queue, cache); gateway-র কাজ (routing, fallback, key আর খরচের নিয়ন্ত্রণ); লম্বা কাজের জন্য queue আর streaming; agent-এর code চালানোর sandbox; কোথায় ভাঙতে পারে আর তখন কী হবে।
- **Visual:** Production AI solution-এর পূর্ণ architecture; একটা request-এর পথ; একটা অংশ বন্ধ হলে কী হয় তার ছবি।
- **Lab:** নিজের P2 বা P3-এর সামনে একটা gateway বসানো; মূল model বন্ধ করে দিয়ে fallback কাজ করছে দেখা; একটা লম্বা কাজ queue-তে পাঠিয়ে অগ্রগতি stream করা।
- **বাদ:** নির্দিষ্ট cloud-এর setup, autoscaling tuning, Kubernetes।

### L45: Deploy ও চালু রাখা: container, CI-তে eval, release (গভীর)
- **শিখবেন:** Container কী আর কেন (Claude Dockerfile লিখবে, আপনি পড়ে বুঝবেন); environment আর secret সামলানো; prompt আর model-এর version রাখা; CI-তে test আর eval পাস না করলে release নয়; ধাপে ধাপে চালু আর rollback; চালুর পর কী নজরে রাখবেন।
- **Visual:** Code থেকে production পর্যন্ত pipeline, কোথায় eval বসে; একটা prompt বদল release হওয়ার step-through; rollback-এর আগে আর পরে।
- **Lab:** নিজের app container-এ ভরে চালানো; CI-তে test আর eval বসানো, তারপর ইচ্ছা করে একটা খারাপ prompt বদল দিয়ে CI আটকাচ্ছে দেখা; একটা release করে rollback করা।
- **বাদ:** Kubernetes, infrastructure-as-code-এর বিস্তারিত, নির্দিষ্ট CI product-এর সব feature।

### L46: Customer-এর environment: cloud platform, VPC, on-prem (গভীর)
- **শিখবেন:** Model কোথা থেকে নেবেন: সরাসরি provider API, cloud platform (Amazon Bedrock, Google Vertex AI, Microsoft Azure), নাকি নিজে host; data কোথায় যায় আর কোথায় থাকে (data residency, retention); customer-এর নিজের network-এর ভেতরে চালানো; নিয়ম-কানুনের দাবি থেকে architecture ঠিক করা।
- **Visual:** তিন deployment পথের পাশাপাশি diagram, data কোন সীমানা পেরোয়; "customer-এর দাবি থেকে কোন পথ" decision tree।
- **Lab:** একই app-এর model তিন পথে ডাকা: সরাসরি API, একটা cloud platform, আর নিজের মেশিনের open model; code-এ কী বদলাল, data কোথায় গেল আর খরচ কত তার ছক।
- **বাদ:** প্রতিটা cloud-এর console শেখানো, networking-এর গভীর বিষয়, আইনের বিস্তারিত ব্যাখ্যা।
