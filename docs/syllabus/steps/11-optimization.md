# Phase 11: Optimization ও serving (সপ্তাহ ২২–২৪)

### L62: Inference-এ সময় আর টাকা কোথায় যায় (গভীর)
- **শিখবেন:** একটা উত্তর তৈরির ধাপ আর কোথায় সময় লাগে; প্রথম token-এর সময় বনাম প্রতি সেকেন্ডে token; একসাথে অনেক অনুরোধ (batching) কীভাবে খরচ কমায়; input আর output-এর দৈর্ঘ্যের প্রভাব; ঠিকভাবে মাপা (benchmark) আর সংখ্যা পড়া।
- **Visual:** একটা request-এর সময়ের timeline; একসাথে অনুরোধ বাড়ালে গতি আর অপেক্ষার রেখা; একটা benchmark ফলের টীকা সহ ছবি।
- **Lab:** একটা model-এ প্রথম token-এর সময় আর প্রতি সেকেন্ডে token মাপার script; input আর output ছোট-বড় করে চারটা মাপ; একসাথে ১, ৪ আর ১৬ অনুরোধ পাঠিয়ে গতি আর অপেক্ষার রেখা।
- **বাদ:** Inference engine-এর ভেতরের কাজ, GPU programming, attention-এর optimization-এর অঙ্ক।

### L63: Quantization ও model format (গভীর)
- **শিখবেন:** Quantization: সংখ্যা কম bit-এ রাখা; কতটা ছোট করলে মান কতটা পড়ে; চেনা format (GGUF, AWQ) আর কোনটা কোথায় চলে; fine-tune করা model quantize করা; আগে আর পরে মান মেপে সিদ্ধান্ত নেওয়া।
- **Visual:** একই সংখ্যা ১৬, ৮ আর ৪ bit-এ রাখার ছবি; bit কমালে আকার, গতি আর মানের রেখা; format বাছার ছক।
- **Lab:** একই model তিন মাপে (১৬, ৮ আর ৪ bit) চালিয়ে আকার, গতি আর নিজের test set-এ মান মেপে ছক; নিজের fine-tune করা model quantize করা।
- **বাদ:** Quantization algorithm-এর ভেতরের ধাপ, নিজে নতুন format বানানো।

### L64: Open model serve করা: Ollama থেকে vLLM (গভীর)
- **শিখবেন:** নিজের মেশিনে Ollama দিয়ে চালানো; server-এ vLLM দিয়ে অনেক ব্যবহারকারীকে সেবা; OpenAI-ধাঁচের API দিয়ে নিজের app-এ জোড়া; কত ব্যবহারকারীর জন্য কত GPU লাগবে তার হিসাব; চালুর পর গতি আর ভুল নজরে রাখা।
- **Visual:** নিজের মেশিন আর GPU server-এ serving-এর গঠন; ব্যবহারকারী বাড়লে একটা GPU কত দূর টানে তার রেখা; GPU বাছার ছক।
- **Lab:** নিজের মেশিনে Ollama-য় model চালিয়ে নিজের app-এ জোড়া; ভাড়া করা GPU-তে vLLM চালু করে একই benchmark; একটা GPU একসাথে কতজনকে টানে তা মাপা।
- **বাদ:** Kubernetes, GPU cluster চালানো, serving engine-এর ভেতরের কৌশল।

### L65: খরচ আর latency কমানোর playbook (গভীর)
- **শিখবেন:** আগে মাপা, তারপর কমানো; উপায়গুলো ক্রম ধরে (prompt ছোট করা, caching, সহজ কাজ ছোট model-এ পাঠানো, batch, একসাথে চালানো, distilled model); প্রতিটায় মান পড়ছে কি না eval দিয়ে দেখা; API নাকি নিজে host: খরচের রেখা কোথায় কাটে; স্বয়ংক্রিয় prompt optimization-এর শুধু পরিচয়।
- **Visual:** একটা app-এর খরচ ধাপে ধাপে কমার waterfall; সহজ আর কঠিন প্রশ্ন ভিন্ন model-এ যাওয়ার diagram; API আর self-host-এর খরচের রেখা।
- **Lab:** নিজের P2 বা P3-এর খরচ আর সময় মেপে তিনটা উপায় একে একে লাগানো (prompt ছোট করা, caching, সহজ প্রশ্ন ছোট model-এ); প্রতি ধাপে খরচ, সময় আর eval-এর নম্বরের ছক।
- **বাদ:** DSPy-র বিস্তারিত, নিজে router model train করা।

### P6: Project: নিজের data-য় model fine-tune করে serve করা (গভীর)
- **বানাবেন:** একটা সরু কাজের জন্য (যেমন বাংলা ticket-এর শ্রেণী আর উত্তর) dataset বানিয়ে ছোট open model LoRA দিয়ে fine-tune; base আর বড় model-এর সাথে তুলনা; quantize করে serve; গতি আর খরচের benchmark সহ এক পাতার report।
- **Visual:** পুরো pipeline-এর diagram; ধাপের checklist; ফলের report-এর ছক।
- **বাদ:** বড় model fine-tune করা, অনেক GPU-তে training।
