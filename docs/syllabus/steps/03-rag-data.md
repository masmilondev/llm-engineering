# Phase 3: RAG ও company-র data (সপ্তাহ ৬–৯)

### L20: RAG কী ও কখন লাগে (গভীর)
- **শিখবেন:** সমস্যা: model আপনার data জানে না; RAG-এর দুই ভাগ (আগে indexing, প্রশ্নের সময় retrieve করে generate); RAG, পুরো document context-এ দেওয়া, নাকি fine-tuning: কখন কোনটা।
- **Visual:** পুরো RAG pipeline-এ একটা প্রশ্ন ধাপে ধাপে অনুসরণ; তিন পথের decision tree।
- **Lab:** ৩০ লাইনে সবচেয়ে সরল RAG (৫টা document, খোঁজা, উত্তর) বানিয়ে একই প্রশ্ন RAG সহ আর ছাড়া করা; কোন chunk model-এর কাছে গেল তা print করে দেখা।
- **বাদ:** RAG-এর গবেষণা-ইতিহাস, framework তুলনা।

### L21: Document প্রস্তুতি ও chunking (গভীর)
- **শিখবেন:** PDF আর HTML থেকে পরিষ্কার text বের করা আর তার ফাঁদ (table, scan); chunk-এর আকার আর overlap-এর প্রভাব; chunking কৌশল (fixed, recursive, গঠন অনুযায়ী); metadata রাখা।
- **Visual:** একই document-এ chunk size আর overlap slider নাড়ালে ভাগ কীভাবে বদলায়; মাঝখানে কাটা chunk-এ উত্তর নষ্ট হওয়ার উদাহরণ।
- **Lab:** নিজের একটা লম্বা document তিন রকম chunk size আর overlap-এ ভেঙে chunk-গুলো চোখে দেখা; একই ৫টা প্রশ্নে কোন ভাগে ঠিক chunk পাওয়া যায় তার ছক; একটা PDF-এর table কীভাবে ভাঙে দেখা।
- **বাদ:** OCR engine-এর ভেতরের কাজ, semantic chunking-এর algorithm।

### L22: Embedding model ও vector database (গভীর)
- **শিখবেন:** Embedding model বাছা (বাংলার জন্য multilingual); vector database কী করে; কাছাকাছি খোঁজার ধারণা; metadata filter; কোনটা কখন (pgvector, Qdrant, Chroma)।
- **Visual:** Vector জগতে প্রশ্নের বিন্দু আর কাছের k-টা chunk; filter-এর আগে আর পরে।
- **Lab:** নিজের ২০০টা chunk একটা vector database-এ রেখে প্রশ্ন করা; দুটো embedding model-এ বাংলা প্রশ্নের ফল তুলনা; metadata filter দিয়ে ফল সরু করা।
- **বাদ:** HNSW ও IVF-এর algorithm, database tuning, sharding।

### L23: ভালো retrieval: hybrid search ও reranking (গভীর)
- **শিখবেন:** শুধু vector search কোথায় ব্যর্থ (নাম, code, সংখ্যা); keyword search (BM25) মেলানো; দুই ফল একত্র করা; reranker কী করে; top-k কত রাখবেন।
- **Visual:** একই প্রশ্নে vector, keyword, hybrid আর rerank-এর পরের ফলের তালিকা পাশাপাশি; দুই ধাপের funnel (১০০ থেকে ৫)।
- **Lab:** একই ১০টা প্রশ্নে (কয়েকটায় পণ্যের code বা নাম) vector, keyword, hybrid আর rerank-এর পরের সেরা ৫ ফল পাশাপাশি ছকে; কোন প্রশ্নে কোনটা জেতে তা চিহ্নিত করা।
- **বাদ:** BM25-এর সূত্র, cross-encoder-এর architecture, নিজে reranker train করা।

### L24: প্রশ্ন ঠিক করা ও উত্তর তৈরি (গভীর)
- **শিখবেন:** Query rewriting; কথোপকথনের প্রশ্নকে স্বয়ংসম্পূর্ণ করা; contextual retrieval; উত্তরের prompt (শুধু দেওয়া তথ্য থেকে বলা, citation দেওয়া, না পেলে "জানি না"); GraphRAG আর agentic RAG-এর শুধু পরিচয়।
- **Visual:** অস্পষ্ট প্রশ্ন rewrite-এর আগে আর পরে কী ফল আনে; citation সহ উত্তরের অংশ চিহ্নিত ছবি।
- **Lab:** কথোপকথনের পরের প্রশ্ন ("ওটার দাম কত?") rewrite ছাড়া আর সহ খুঁজে ফল তুলনা; উত্তরে citation যোগ করা; document-এ নেই এমন ৫টা প্রশ্নে "জানি না" বলছে কি না দেখা।
- **বাদ:** HyDE ও multi-query-র বিস্তারিত, GraphRAG বানানো।

### L25: RAG মাপা ও debug করা (গভীর)
- **শিখবেন:** ভুল দুই জায়গায় হয়: retrieval অথবা generation; retrieval মাপা (recall, precision); উত্তর মাপা (faithfulness, relevance); debug-এর নিয়ম: আগে retrieved chunk দেখুন; ছোট test set বানানো।
- **Visual:** "ভুল কোথায়" খোঁজার flowchart; ছবি দিয়ে recall আর precision।
- **Lab:** নিজের RAG-এর জন্য ১৫ প্রশ্নের test set (প্রশ্ন আর ঠিক document) বানিয়ে recall মাপা; ব্যর্থ প্রতিটা প্রশ্ন retrieval-এর ভুল নাকি generation-এর তা ভাগ করা; একটা বদল করে আবার মাপা।
- **বাদ:** RAGAS-এর সব metric, MRR ও nDCG-এর সূত্র।

### L26: Data pipeline: ingestion, sync ও permission (গভীর)
- **শিখবেন:** Company-র data কোথায় থাকে (Drive, wiki, database, ticket, email) আর সেখান থেকে আনা; নতুন, বদলানো আর মুছে ফেলা document-এর সাথে index মিলিয়ে রাখা; কে কোন document দেখতে পারে তা retrieval-এ মানা; একাধিক customer-এর data আলাদা রাখা; pipeline ভাঙলে টের পাওয়া।
- **Visual:** উৎস থেকে index পর্যন্ত pipeline-এর diagram; একটা document বদলালে কী কী নতুন করে হয় তার step-through; দুই ব্যবহারকারীর একই প্রশ্নে ভিন্ন ফল (permission filter)।
- **Lab:** একটা folder-কে উৎস ধরে sync script: নতুন, বদলানো আর মোছা ফাইল ধরে index মিলিয়ে রাখা; প্রতিটা document-এ "কে দেখতে পারে" বসিয়ে দুই ব্যবহারকারীর একই প্রশ্নে ভিন্ন ফল দেখা।
- **বাদ:** নির্দিষ্ট connector product-এর তুলনা, data warehouse design, streaming infrastructure।

### L27: Structured data: database-কে প্রশ্ন করা (text-to-SQL) (গভীর)
- **শিখবেন:** ছকের data-য় RAG কেন খাটে না; প্রশ্ন থেকে SQL বানানো; schema আর column-এর অর্থ model-কে জানানো; ভুল SQL ধরা আর আবার চেষ্টা; নিরাপত্তা (শুধু পড়ার অনুমতি, সীমা, যাচাই); কখন তৈরি query-কে tool বানানো ভালো।
- **Visual:** প্রশ্ন থেকে SQL হয়ে উত্তরের step-through; schema-র বর্ণনা থাকা আর না থাকায় ফলের তুলনা; "RAG, SQL, নাকি দুটোই" decision tree।
- **Lab:** একটা নমুনা দোকানের database-এ (order, পণ্য, customer) ১৫টা প্রশ্ন করা; schema-র বর্ণনা ছাড়া আর সহ কতগুলো ঠিক তা গোনা; শুধু পড়ার অনুমতি দিয়ে একটা ক্ষতিকর query আটকে যাচ্ছে দেখা।
- **বাদ:** SQL ভাষা শেখানো, database tuning, BI tool বানানো।

### P2: Project: নিজের document-এর সাথে chat (গভীর)
- **বানাবেন:** নিজের ২০–৫০টা document-এর উপর RAG: hybrid search, reranking, citation সহ উত্তর; ৩০ প্রশ্নের test set-এ retrieval আর উত্তর মাপা।
- **Visual:** Architecture diagram; ধাপের checklist; ফল লেখার ছক।
- **বাদ:** LangChain বা LlamaIndex দিয়ে শুরু করা, multi-user, deploy।
