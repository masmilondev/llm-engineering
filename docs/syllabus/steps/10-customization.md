# Phase 10: Model customization ও training (সপ্তাহ ২০–২২)

### L54: Customization-এর সিঁড়ি: কখন fine-tune, কখন নয় (গভীর)
- **শিখবেন:** সিঁড়ি: prompt, তারপর RAG, তারপর fine-tuning, তারপর distillation; fine-tuning কী দেয় (ধরন, format, বিশেষ কাজে দক্ষতা, ছোট model-এ বড়র কাজ, কম খরচ) আর কী দেয় না (নতুন তথ্য মনে রাখা); provider-এর managed fine-tuning বনাম নিজে open model fine-tune; কত data, কত খরচ, কী ঝুঁকি; customer-কে "না" বলার যুক্তি।
- **Visual:** সিদ্ধান্তের সিঁড়ি; একই কাজে prompt, RAG আর fine-tune-এর ফল আর খরচের তুলনা; managed বনাম নিজের পথের ছক।
- **Lab:** একটা সরু কাজ (যেমন বাংলা ticket-এর শ্রেণী ঠিক করা) প্রথমে prompt, তারপর few-shot, তারপর RAG দিয়ে করে একই test set-এ মাপা; কোথায় আর উন্নতি হচ্ছে না তা দেখে fine-tune লাগবে কি না সিদ্ধান্ত লেখা।
- **বাদ:** Training-এর অঙ্ক, গবেষণার fine-tuning পদ্ধতির তালিকা।

### L55: Open model-এর জগৎ: Hugging Face, license, GPU (গভীর)
- **শিখবেন:** Hugging Face-এ model খোঁজা আর model card পড়া; model-এর আকার (parameter) থেকে কত GPU memory লাগবে তার হিসাব; license (ব্যবসায় ব্যবহার করা যাবে কি না); chat template কী আর ভুল হলে কী হয়; কোন কাজে কোন base model; নিজের 16 GB GPU-তে কত বড় model ধরে আর কখন বড় GPU ভাড়া লাগে।
- **Visual:** একটা model card-এর অংশ চিহ্নিত ছবি; model-এর আকার থেকে memory-র ছক; chat template ঠিক আর ভুল হলে model কী দেখে তার তুলনা।
- **Lab:** Hugging Face থেকে তিনটা ছোট model বেছে model card পড়ে license, আকার আর memory-র ছক; একটা নামিয়ে চালানো; chat template ঠিক আর ভুল দিয়ে output তুলনা; নিজের GPU-তে সবচেয়ে বড় কোন model ধরে তা বের করা।
- **বাদ:** Model architecture-এর পার্থক্য, leaderboard-এর খুঁটিনাটি, নিজের GPU কেনা আর বসানো।

### L56: Training কীভাবে কাজ করে, অঙ্ক ছাড়া (গভীর)
- **শিখবেন:** Training মানে ভুল মেপে (loss) একটু একটু করে ঠিক করা; learning rate, epoch আর batch কী বদলায়; overfitting আর underfitting; train আর validation data আলাদা রাখা কেন; loss-এর রেখা পড়ে বোঝা কী হচ্ছে; কখন থামাবেন।
- **Visual:** Learning rate slider নাড়ালে loss-এর রেখা কীভাবে বদলায় (খুব কম, ঠিক, খুব বেশি); train আর validation রেখা দিয়ে overfitting; পাহাড় বেয়ে নামার ছবিতে gradient descent।
- **Lab:** একটা খুব ছোট model নিজের মেশিনে কয়েক মিনিট train করা; learning rate তিন রকম করে loss-এর রেখা পাশাপাশি দেখা; অল্প data-য় বেশি epoch চালিয়ে overfitting নিজের চোখে দেখা।
- **বাদ:** Backpropagation-এর অঙ্ক, optimizer-এর সূত্র, নিজে training loop লেখা, PyTorch শেখানো।

### L57: Dataset বানানো: সংগ্রহ, পরিষ্কার, synthetic data (গভীর)
- **শিখবেন:** ভালো training উদাহরণ দেখতে কেমন; company-র log, ticket বা document থেকে data তোলা; পরিষ্কার করা আর ব্যক্তিগত তথ্য সরানো; বড় model দিয়ে synthetic data বানানো আর তার ফাঁদ; chat format-এ সাজানো; train, validation আর test ভাগ; কত উদাহরণ যথেষ্ট; data-র মান যাচাই।
- **Visual:** কাঁচা log থেকে training উদাহরণ হওয়ার pipeline; ভালো আর খারাপ উদাহরণ পাশাপাশি; data-র বৈচিত্র্য আর ভারসাম্যের ছবি।
- **Lab:** নিজের কাজের জন্য ২০০ উদাহরণের dataset: কিছু আসল লেখা থেকে, কিছু বড় model দিয়ে বানানো; ৩০টা হাতে পড়ে খারাপগুলো বাদ দেওয়া; chat format-এ সাজিয়ে train, validation আর test ভাগ।
- **বাদ:** Data labeling platform-এর তুলনা, crowdsourcing চালানো।

### L58: LoRA ও QLoRA দিয়ে fine-tune চালানো (গভীর)
- **শিখবেন:** LoRA: পুরো model না বদলে ছোট adapter শেখানো; QLoRA কেন কম GPU-তে চলে; Claude Code দিয়ে training script বানানো আর তা পড়ে যাচাই করা; জরুরি setting (rank, learning rate, epoch) কী ধরবেন; নিজের GPU-তে চালানো; চলার সময় নজর রাখা; adapter রাখা, মেশানো আর আবার ব্যবহার।
- **Visual:** বড় model-এর পাশে ছোট adapter; পুরো run-এর ধাপ (data, train, checkpoint, adapter); একটা আসল run-এর loss-এর রেখা টীকা সহ।
- **Lab:** L57-এর dataset দিয়ে একটা ছোট open model LoRA-য় fine-tune (নিজের 16 GB GPU-তে); Claude-এর লেখা script-এর প্রতিটা setting নিজে ব্যাখ্যা করা; loss-এর রেখা দেখা; adapter রেখে model-কে প্রশ্ন করা।
- **বাদ:** LoRA-র matrix অঙ্ক, full fine-tuning-এর infrastructure, অনেক GPU-তে training।

### L59: Fine-tuned model মাপা ও ভুল ধরা (গভীর)
- **শিখবেন:** Base model, fine-tuned model আর prompt দেওয়া বড় model-এর তুলনা একই test set-এ; overfitting ধরা (মুখস্থ করেছে নাকি শিখেছে); আগের দক্ষতা নষ্ট হওয়া; চেনা ব্যর্থতা (ভুল template, data ফাঁস, খুব কম data) আর প্রতিকার; আবার train করবেন, data ঠিক করবেন, নাকি থামবেন।
- **Visual:** তিন model-এর ফলের তুলনার ছক; ভালো run আর overfit run-এর output পাশাপাশি; "ফল খারাপ, কারণ কী" flowchart।
- **Lab:** Base, fine-tuned আর prompt দেওয়া বড় model একই test set-এ মেপে ছক; ইচ্ছা করে বেশি epoch-এ train করে overfit model-এর output দেখা; সাধারণ প্রশ্নে আগের দক্ষতা কমেছে কি না দেখা।
- **বাদ:** Academic benchmark চালানো, পরিসংখ্যানের তত্ত্ব।

### L60: Distillation ও ছোট model (গভীর)
- **শিখবেন:** বড় model-এর উত্তর দিয়ে ছোট model শেখানো; কখন লাভ (বেশি পরিমাণ, সরু কাজ, কম খরচ বা গতি, নিজের server-এ রাখার দরকার); বড় model দিয়ে শুরু করে পরে ছোটতে নামার পথ; শ্রেণী ভাগের মতো সরল কাজে ছোট model; লাভ হয়েছে কি না মাপা।
- **Visual:** Teacher থেকে student-এ শেখার diagram; বড় আর distilled model-এর মান, খরচ আর গতির তুলনা; "distill করব কি না" decision tree।
- **Lab:** বড় model দিয়ে ৩০০ উত্তর বানিয়ে ছোট model-কে শেখানো; বড়, ছোট আর distilled model-এর মান, গতি আর প্রতি হাজার request-এর খরচের ছক।
- **বাদ:** Distillation-এর গবেষণা-পদ্ধতি, loss-এর সূত্র।

### L61: আরও customization: embedding fine-tune, DPO ও RL (ধারণা)
- **শিখবেন:** নিজের বিষয়ের জন্য embedding বা reranker fine-tune কখন retrieval ভালো করে; পছন্দ থেকে শেখানো (DPO) কী; পুরস্কার দিয়ে শেখানো (RL) কী আর reasoning model-এ তার ভূমিকা; এগুলো কখন ভাববেন, কখন নয়।
- **Visual:** Fine-tune-এর আগে আর পরে embedding-এর মানচিত্রে নিজের বিষয়ের বিন্দু; তিন পদ্ধতিতে model কী থেকে শেখে তার তুলনার ছবি।
- **Lab:** নিজের RAG-এর ২০টা প্রশ্নে সাধারণ embedding model কোথায় ভুল chunk আনে তা বের করা; তা থেকে embedding fine-tune লাভ দিত কি না নিজের যুক্তি লেখা (fine-tune চালানো নয়)।
- **বাদ:** এগুলো নিজে চালানো, algorithm-এর অঙ্ক, RLHF-এর ইতিহাস।
