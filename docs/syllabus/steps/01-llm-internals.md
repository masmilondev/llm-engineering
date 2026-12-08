# Phase 1: LLM ভেতরে কীভাবে কাজ করে (সপ্তাহ ২–৩)

এই phase-এর lab-গুলো একটাই app-এ জমে: `lab/playground/`। প্রতিটা lesson একটা tab যোগ করে, তাই তৃতীয় সপ্তাহ শেষে নিজের বানানো LLM playground তৈরি থাকে।

### L06: LLM মানে পরের token অনুমান করার যন্ত্র (ধারণা)
- **শিখবেন:** Next-token prediction; একটা একটা token বানিয়ে উত্তর তৈরি; training বনাম inference; model তৈরির তিন ধাপ এক নজরে (pretraining, fine-tuning, chat model); parameter বলতে কী বোঝায়।
- **Visual:** একটা বাক্য ধাপে ধাপে তৈরি হওয়ার step-through, প্রতি ধাপে সম্ভাব্য পরের token-এর bar; training বনাম inference পাশাপাশি।
- **Lab:** নিজের মেশিনে একটা ছোট open model নামিয়ে playground-এর প্রথম tab: যেকোনো বাক্য দিলে পরের token-এর সেরা ১০ সম্ভাবনা bar chart-এ; এক token করে এগিয়ে বাক্য তৈরি হতে দেখা।
- **বাদ:** Backpropagation, gradient descent, loss function, RNN/LSTM, PyTorch।

### L07: Token ও tokenization (গভীর)
- **শিখবেন:** Token শব্দ নয়, টুকরো; বাংলা কেন ইংরেজির চেয়ে বেশি token খায়; token গোনা; token মানে খরচ, গতি আর context-এর সীমা; input বনাম output token-এর দাম।
- **Visual:** বাক্যের টুকরোগুলো রঙে আলাদা (পাতায় সাজানো নমুনা, আসল ভাগ lab-এ); একই বাক্য বাংলা বনাম ইংরেজিতে token সংখ্যা; খরচের calculator।
- **Lab:** Playground-এ token tab: লেখা দিলে আসল tokenizer-এর টুকরো রঙে দেখায় আর গোনে; নিজের ১০টা বাংলা আর ইংরেজি বাক্যে token আর খরচ তুলনা; নিজের একটা আসল prompt-এর খরচ বের করা।
- **বাদ:** BPE algorithm-এর ধাপ, নিজে tokenizer train করা।

### L08: Embedding: অর্থকে সংখ্যায় রূপ দেওয়া (গভীর)
- **শিখবেন:** Embedding মানে অর্থের ঠিকানা (vector); কাছাকাছি অর্থ মানে কাছাকাছি vector; cosine similarity-র ধারণা; embedding model বনাম chat model; কোথায় লাগে (search, RAG, clustering, classification)।
- **Visual:** দুই মাত্রার "অর্থের মানচিত্র", বিন্দুতে click করলে কাছের প্রতিবেশী দেখায়; দুই vector-এর কোণ দিয়ে similarity।
- **Lab:** Playground-এ embedding tab: নিজের ৫০টা বাক্য (পণ্যের নাম, customer-এর প্রশ্ন) embed করে দুই মাত্রার মানচিত্রে দেখা; একটা প্রশ্ন লিখে সবচেয়ে কাছের ৫টা বের করা; একই অর্থের বাংলা আর ইংরেজি বাক্য কাছে পড়ে কি না দেখা।
- **বাদ:** word2vec training, linear algebra-র সূত্র, dimension reduction-এর algorithm।

### L09: Attention ও Transformer, অঙ্ক ছাড়া (ধারণা)
- **শিখবেন:** Attention মানে প্রতিটা token অন্য কোন token-এর দিকে তাকাবে; layer-এর পর layer-এ অর্থ গভীর হওয়া; transformer block-এর মোটা দাগের গঠন; prompt-এর শব্দ আর ক্রম কেন output বদলায়।
- **Visual:** একটা বাক্যে attention-এর রেখা (কোন শব্দ কাকে দেখছে); token-এর layer বেয়ে ওঠার diagram।
- **Lab:** Playground-এ attention tab: ছোট model-এ একটা বাক্য দিয়ে কোন শব্দ কোন শব্দের দিকে তাকাচ্ছে তার heatmap; একটা শব্দ বদলে heatmap কীভাবে বদলায় দেখা।
- **বাদ:** Q/K/V-র অঙ্ক, multi-head-এর হিসাব, positional encoding-এর সূত্র, encoder ও decoder-এর বিস্তারিত, নিজে GPT বানানো।

### L10: Context window ও model-এর স্মৃতি (গভীর)
- **শিখবেন:** Context window-ই model-এর একমাত্র কাজের স্মৃতি; model কিছু মনে রাখে না, প্রতি বার পুরো কথোপকথন আবার যায়; লম্বা context-এ মান পড়ে যাওয়া; prompt caching কেন খরচ কমায়; context ভরে গেলে কী হয় (compaction)।
- **Visual:** Context window একটা ভরতে থাকা পাত্র (system prompt, history, tool result, output), slider দিয়ে turn বাড়ানো; cache hit বনাম miss-এর খরচ।
- **Lab:** Playground-এ context tab: একটা chat-এ প্রতি turn-এ input token গুনে রেখা আঁকা; লম্বা document-এর শুরু, মাঝ আর শেষে একটা তথ্য লুকিয়ে খুঁজতে বলা; prompt caching চালু আর বন্ধে খরচ তুলনা।
- **বাদ:** KV cache-এর implementation, attention-এর complexity-র অঙ্ক।

### L11: Sampling: temperature ও top-p (গভীর)
- **শিখবেন:** Model সম্ভাবনার তালিকা দেয়, sampling একটা বেছে নেয়; temperature, top-p, top-k কী বদলায়; একই prompt-এ ভিন্ন উত্তর কেন; কোন কাজে কোন setting; নির্ভরযোগ্য output পেতে কী করবেন।
- **Visual:** Temperature slider নাড়ালে সম্ভাবনার bar চ্যাপ্টা বা খাড়া হয় আর নমুনা output বদলায়; top-p কোথায় কাটে তার দাগ।
- **Lab:** Playground-এ sampling tab: temperature আর top-p slider নাড়ালে আসল model-এর সম্ভাবনার bar বদলায়; একই prompt ২০ বার তিন রকম temperature-এ চালিয়ে কতগুলো ভিন্ন উত্তর এল তা গুনে chart; কোন কাজে কোন setting তার নিজের ছক।
- **বাদ:** Softmax-এর সূত্র, beam search, logit-এর অঙ্ক।

### L12: Hallucination ও model-এর সীমা (গভীর)
- **শিখবেন:** Hallucination কেন হয় (model সত্য খোঁজে না, সম্ভাব্য লেখা বানায়); knowledge cutoff; model কোথায় দুর্বল (গোনা, নির্ভুল হিসাব, নতুন তথ্য, নিজের সম্পর্কে তথ্য); extended thinking কী দেয়; প্রতিকারের মানচিত্র (grounding, citation, tool, "জানি না" বলতে দেওয়া)।
- **Visual:** একই প্রশ্নে তথ্য দেওয়া বনাম না দেওয়া উত্তরের তুলনা; "কোন সমস্যায় কোন প্রতিকার" ছক; knowledge cutoff-এর timeline।
- **Lab:** Playground-এ ফাঁদ-প্রশ্নের tab: ১০টা প্রশ্ন (অস্তিত্বহীন পণ্য, cutoff-এর পরের ঘটনা, বড় গুণ, অক্ষর গোনা) চালিয়ে কোনটায় বানিয়ে বলে তার ছক; একই প্রশ্নে তথ্য জুড়ে দিয়ে আর "জানি না" বলার অনুমতি দিয়ে আবার চালিয়ে তুলনা।
- **বাদ:** Interpretability গবেষণা, calibration-এর পরিসংখ্যান।

### L13: Model বাছাই: কোনটা কখন (ধারণা)
- **শিখবেন:** Closed বনাম open model; ছোট-দ্রুত, বড়-বুদ্ধিমান আর reasoning model; দাম, গতি আর মানের টানাপোড়েন; benchmark সন্দেহ নিয়ে পড়া; নিয়ম: ছোট দিয়ে শুরু, eval দিয়ে প্রমাণ।
- **Visual:** দাম, মান আর গতির ছকে model-এর শ্রেণী; model বাছার decision tree।
- **Lab:** Playground-এ তুলনার tab: নিজের ৫টা আসল কাজ তিন আকারের model-এ চালিয়ে মান (নিজের দেওয়া নম্বর), সময় আর খরচের ছক; কোন কাজে ছোট model-ই যথেষ্ট তা বের করা।
- **বাদ:** নির্দিষ্ট model-এর version তালিকা, leaderboard-এর খুঁটিনাটি, architecture-এর পার্থক্য।
