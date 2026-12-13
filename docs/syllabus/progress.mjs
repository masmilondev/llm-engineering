// Course progress: the single source of truth for which steps are written.
// Scope of each step lives in docs/syllabus/steps/. tracker.html is generated from this file.
//
// To mark a step written, change only its `status` to "written" and set `file`
// to the lesson path (for example "lessons/L05-token.html").
// Then run: node scripts/build-tracker.mjs
//
// A pending step has `slug`: its page will be lessons/<ID>-<slug>.html, or -1.html and -2.html for a two-page step.
// depth: "deep" (গভীর) | "concept" (ধারণা).  status: "pending" | "written".

export default {
  totalWeeks: 40,
  phases: [
    { id: 0, title: "প্রস্তুতি", weeks: [1, 1] },
    { id: 1, title: "LLM ভেতরে কীভাবে কাজ করে", weeks: [2, 3] },
    { id: 2, title: "Prompt ও API", weeks: [4, 5] },
    { id: 3, title: "RAG ও company-র data", weeks: [6, 9] },
    { id: 4, title: "Agent ও tool use", weeks: [10, 11] },
    { id: 5, title: "Harness engineering", weeks: [11, 13] },
    { id: 6, title: "Evaluation ও observability", weeks: [13, 15] },
    { id: 7, title: "Security ও safety", weeks: [15, 16] },
    { id: 8, title: "Production ও LLMOps", weeks: [16, 17] },
    { id: 9, title: "Forward deployed engineering", weeks: [17, 19] },
    { id: 10, title: "Model customization ও training", weeks: [20, 22] },
    { id: 11, title: "Optimization ও serving", weeks: [22, 24] },
    { id: 12, title: "Capstone", weeks: [25, 26] },
    { id: 13, title: "নিজের brand ও business", weeks: [27, 28] },
    { id: 14, title: "বিশেষ track: Multimodal (ছবি, audio, video)", weeks: [29, 32] },
    { id: 15, title: "বিশেষ track: কারখানা আর SME-র জন্য local AI", weeks: [33, 36] },
    { id: 16, title: "বিশেষ track: Physical AI আর edge (ESP32, Raspberry Pi)", weeks: [37, 40] },
  ],
  lessons: [
    { id: "L01", phase: 0, week: 1, depth: "concept", status: "written", file: "lessons/L01-big-picture.html", title: "বড় ছবি: AI engineer আসলে কী করে" },
    { id: "L02", phase: 0, week: 1, depth: "deep", status: "written", file: "lessons/L02-first-api-call-1.html", title: "কাজের পরিবেশ ও প্রথম API call" },
    { id: "L03", phase: 0, week: 1, depth: "concept", status: "written", file: "lessons/L03-reading-python.html", title: "AI-এর লেখা Python পড়তে শেখা" },
    { id: "L04", phase: 0, week: 1, depth: "deep", status: "written", file: "lessons/L04-claude-code-method-1.html", title: "Claude Code দিয়ে কাজের পদ্ধতি: plan, যাচাই, review" },
    { id: "L05", phase: 0, week: 1, depth: "deep", status: "written", file: "lessons/L05-learning-in-public-1.html", title: "শিখতে শিখতে দেখানো: personal brand-এর ভিত্তি" },

    { id: "L06", phase: 1, week: 2, depth: "concept", status: "written", file: "lessons/L06-next-token.html", title: "LLM মানে পরের token অনুমান করার যন্ত্র" },
    { id: "L07", phase: 1, week: 2, depth: "deep", status: "written", file: "lessons/L07-tokens-1.html", title: "Token ও tokenization" },
    { id: "L08", phase: 1, week: 2, depth: "deep", status: "written", file: "lessons/L08-embeddings-1.html", title: "Embedding: অর্থকে সংখ্যায় রূপ দেওয়া" },
    { id: "L09", phase: 1, week: 2, depth: "concept", status: "written", file: "lessons/L09-attention.html", title: "Attention ও Transformer, অঙ্ক ছাড়া" },
    { id: "L10", phase: 1, week: 3, depth: "deep", status: "written", file: "lessons/L10-context-window-1.html", title: "Context window ও model-এর স্মৃতি" },
    { id: "L11", phase: 1, week: 3, depth: "deep", status: "written", file: "lessons/L11-sampling-1.html", title: "Sampling: temperature ও top-p" },
    { id: "L12", phase: 1, week: 3, depth: "deep", status: "written", file: "lessons/L12-hallucination-1.html", title: "Hallucination ও model-এর সীমা" },
    { id: "L13", phase: 1, week: 3, depth: "concept", status: "written", file: "lessons/L13-choosing-a-model.html", title: "Model বাছাই: কোনটা কখন" },

    { id: "L14", phase: 2, week: 4, depth: "deep", status: "written", file: "lessons/L14-messages-api-1.html", slug: "messages-api", title: "Messages API-র গঠন" },
    { id: "L15", phase: 2, week: 4, depth: "deep", status: "written", file: "lessons/L15-prompting-clear-instructions-1.html", slug: "prompting-clear-instructions", title: "Prompt লেখা ১: স্পষ্ট নির্দেশ ও উদাহরণ" },
    { id: "L16", phase: 2, week: 4, depth: "deep", status: "written", file: "lessons/L16-prompting-hard-tasks-1.html", slug: "prompting-hard-tasks", title: "Prompt লেখা ২: কঠিন কাজ ভাগ করা ও ভাবতে দেওয়া" },
    { id: "L17", phase: 2, week: 5, depth: "deep", status: "written", file: "lessons/L17-structured-output-1.html", slug: "structured-output", title: "Structured output" },
    { id: "L18", phase: 2, week: 5, depth: "deep", status: "written", file: "lessons/L18-api-in-production-1.html", slug: "api-in-production", title: "Production-এ API: খরচ, গতি, ভরসা" },
    { id: "L19", phase: 2, week: 5, depth: "concept", status: "written", file: "lessons/L19-image-and-pdf-input.html", slug: "image-and-pdf-input", title: "ছবি ও PDF input" },
    { id: "P1", phase: 2, week: 5, depth: "deep", status: "written", file: "lessons/P1-project-extraction-tool.html", slug: "project-extraction-tool", title: "Project: লেখা থেকে তথ্য বের করার tool" },

    { id: "L20", phase: 3, week: 6, depth: "deep", status: "written", file: "lessons/L20-what-is-rag-1.html", slug: "what-is-rag", title: "RAG কী ও কখন লাগে" },
    { id: "L21", phase: 3, week: 6, depth: "deep", status: "written", file: "lessons/L21-documents-and-chunking-1.html", slug: "documents-and-chunking", title: "Document প্রস্তুতি ও chunking" },
    { id: "L22", phase: 3, week: 6, depth: "deep", status: "written", file: "lessons/L22-embedding-models-and-vector-db-1.html", slug: "embedding-models-and-vector-db", title: "Embedding model ও vector database" },
    { id: "L23", phase: 3, week: 7, depth: "deep", status: "written", file: "lessons/L23-hybrid-search-and-reranking-1.html", slug: "hybrid-search-and-reranking", title: "ভালো retrieval: hybrid search ও reranking" },
    { id: "L24", phase: 3, week: 7, depth: "deep", status: "pending", file: "", slug: "query-and-answer", title: "প্রশ্ন ঠিক করা ও উত্তর তৈরি" },
    { id: "L25", phase: 3, week: 7, depth: "deep", status: "pending", file: "", slug: "measuring-rag", title: "RAG মাপা ও debug করা" },
    { id: "L26", phase: 3, week: 8, depth: "deep", status: "pending", file: "", slug: "data-pipeline", title: "Data pipeline: ingestion, sync ও permission" },
    { id: "L27", phase: 3, week: 8, depth: "deep", status: "pending", file: "", slug: "text-to-sql", title: "Structured data: database-কে প্রশ্ন করা (text-to-SQL)" },
    { id: "P2", phase: 3, week: 8, depth: "deep", status: "pending", file: "", slug: "project-chat-with-documents", title: "Project: নিজের document-এর সাথে chat" },

    { id: "L28", phase: 4, week: 10, depth: "deep", status: "pending", file: "", slug: "tool-use", title: "Tool use (function calling)" },
    { id: "L29", phase: 4, week: 10, depth: "deep", status: "pending", file: "", slug: "agents", title: "Agent কী, আর কখন agent নয়" },
    { id: "L30", phase: 4, week: 10, depth: "deep", status: "pending", file: "", slug: "context-engineering", title: "Context engineering ও memory" },
    { id: "L31", phase: 4, week: 11, depth: "deep", status: "pending", file: "", slug: "mcp", title: "MCP (Model Context Protocol)" },
    { id: "L32", phase: 4, week: 11, depth: "deep", status: "pending", file: "", slug: "agent-failures", title: "Agent-এর ব্যর্থতা ও লাগাম" },

    { id: "L33", phase: 5, week: 11, depth: "deep", status: "pending", file: "", slug: "what-is-a-harness", title: "Harness কী: model-এর চারপাশের যন্ত্র" },
    { id: "L34", phase: 5, week: 12, depth: "deep", status: "pending", file: "", slug: "configuring-a-harness", title: "Harness সাজানো: নির্দেশনা, skill, hook, permission" },
    { id: "L35", phase: 5, week: 12, depth: "deep", status: "pending", file: "", slug: "building-a-harness", title: "নিজে harness বানানো: Agent SDK" },
    { id: "L36", phase: 5, week: 12, depth: "deep", status: "pending", file: "", slug: "long-tasks-and-multi-agent", title: "লম্বা কাজ, sub-agent ও multi-agent" },
    { id: "P3", phase: 5, week: 13, depth: "deep", status: "pending", file: "", slug: "project-support-agent", title: "Project: নিজের harness-এ চলা support agent" },

    { id: "L37", phase: 6, week: 13, depth: "deep", status: "pending", file: "", slug: "eval-mindset", title: "Eval-এর মানসিকতা: ভালো মানে কী" },
    { id: "L38", phase: 6, week: 14, depth: "deep", status: "pending", file: "", slug: "graders", title: "Grader: code, মানুষ, LLM-as-judge" },
    { id: "L39", phase: 6, week: 14, depth: "deep", status: "pending", file: "", slug: "eval-pipeline", title: "Eval pipeline ও regression test" },
    { id: "L40", phase: 6, week: 14, depth: "deep", status: "pending", file: "", slug: "measuring-agents", title: "Agent ও harness মাপা" },
    { id: "L41", phase: 6, week: 15, depth: "deep", status: "pending", file: "", slug: "observability", title: "Observability: trace, খরচ, latency" },
    { id: "P4", phase: 6, week: 15, depth: "deep", status: "pending", file: "", slug: "project-eval-and-tracing", title: "Project: নিজের app-এ eval ও tracing যোগ" },

    { id: "L42", phase: 7, week: 15, depth: "deep", status: "pending", file: "", slug: "prompt-injection", title: "Prompt injection ও jailbreak" },
    { id: "L43", phase: 7, week: 16, depth: "deep", status: "pending", file: "", slug: "data-privacy-guardrails", title: "Data, privacy ও guardrail" },

    { id: "L44", phase: 8, week: 16, depth: "deep", status: "pending", file: "", slug: "production-architecture", title: "Production architecture" },
    { id: "L45", phase: 8, week: 16, depth: "deep", status: "pending", file: "", slug: "deploy-and-operate", title: "Deploy ও চালু রাখা: container, CI-তে eval, release" },
    { id: "L46", phase: 8, week: 17, depth: "deep", status: "pending", file: "", slug: "customer-environment", title: "Customer-এর environment: cloud platform, VPC, on-prem" },

    { id: "L47", phase: 9, week: 17, depth: "deep", status: "pending", file: "", slug: "industry-use-cases", title: "Industry-র use case মানচিত্র" },
    { id: "L48", phase: 9, week: 17, depth: "deep", status: "pending", file: "", slug: "finding-ideas", title: "নিজে idea বের করা ও বাছাই করা" },
    { id: "L49", phase: 9, week: 18, depth: "deep", status: "pending", file: "", slug: "discovery", title: "Discovery: সমস্যা, data ও system বোঝা" },
    { id: "L50", phase: 9, week: 18, depth: "deep", status: "pending", file: "", slug: "solution-design", title: "Solution design: কোন ছাঁচ, কোন পথ, কত খরচ" },
    { id: "L51", phase: 9, week: 18, depth: "deep", status: "pending", file: "", slug: "integration", title: "Company-র system-এ জোড়া লাগানো: API, database, SSO, permission" },
    { id: "L52", phase: 9, week: 19, depth: "deep", status: "pending", file: "", slug: "pilot-to-handover", title: "Pilot থেকে production ও handover" },
    { id: "L53", phase: 9, week: 19, depth: "deep", status: "pending", file: "", slug: "client-codebase", title: "Client-এর codebase-এ Claude Code দিয়ে কাজ" },
    { id: "P5", phase: 9, week: 19, depth: "deep", status: "pending", file: "", slug: "project-proposal", title: "Project: একটা company-র সমস্যার proposal ও solution design" },

    { id: "L54", phase: 10, week: 20, depth: "deep", status: "pending", file: "", slug: "customization-ladder", title: "Customization-এর সিঁড়ি: কখন fine-tune, কখন নয়" },
    { id: "L55", phase: 10, week: 20, depth: "deep", status: "pending", file: "", slug: "open-models", title: "Open model-এর জগৎ: Hugging Face, license, GPU" },
    { id: "L56", phase: 10, week: 20, depth: "deep", status: "pending", file: "", slug: "how-training-works", title: "Training কীভাবে কাজ করে, অঙ্ক ছাড়া" },
    { id: "L57", phase: 10, week: 21, depth: "deep", status: "pending", file: "", slug: "building-a-dataset", title: "Dataset বানানো: সংগ্রহ, পরিষ্কার, synthetic data" },
    { id: "L58", phase: 10, week: 21, depth: "deep", status: "pending", file: "", slug: "lora-fine-tuning", title: "LoRA ও QLoRA দিয়ে fine-tune চালানো" },
    { id: "L59", phase: 10, week: 21, depth: "deep", status: "pending", file: "", slug: "evaluating-a-fine-tune", title: "Fine-tuned model মাপা ও ভুল ধরা" },
    { id: "L60", phase: 10, week: 22, depth: "deep", status: "pending", file: "", slug: "distillation", title: "Distillation ও ছোট model" },
    { id: "L61", phase: 10, week: 22, depth: "concept", status: "pending", file: "", slug: "more-customization", title: "আরও customization: embedding fine-tune, DPO ও RL" },

    { id: "L62", phase: 11, week: 22, depth: "deep", status: "pending", file: "", slug: "inference-cost", title: "Inference-এ সময় আর টাকা কোথায় যায়" },
    { id: "L63", phase: 11, week: 23, depth: "deep", status: "pending", file: "", slug: "quantization", title: "Quantization ও model format" },
    { id: "L64", phase: 11, week: 23, depth: "deep", status: "pending", file: "", slug: "serving-open-models", title: "Open model serve করা: Ollama থেকে vLLM" },
    { id: "L65", phase: 11, week: 23, depth: "deep", status: "pending", file: "", slug: "cost-and-latency-playbook", title: "খরচ আর latency কমানোর playbook" },
    { id: "P6", phase: 11, week: 24, depth: "deep", status: "pending", file: "", slug: "project-fine-tune-and-serve", title: "Project: নিজের data-য় model fine-tune করে serve করা" },

    { id: "P7", phase: 12, week: 25, depth: "deep", status: "pending", file: "", slug: "capstone", title: "Capstone: একটা company-র জন্য custom AI solution" },

    { id: "L66", phase: 13, week: 27, depth: "deep", status: "pending", file: "", slug: "positioning-and-offer", title: "Positioning ও offer: কাকে কী সেবা দেবেন" },
    { id: "L67", phase: 13, week: 27, depth: "deep", status: "pending", file: "", slug: "portfolio-and-case-studies", title: "Portfolio ও case study: কাজের প্রমাণ সাজানো" },
    { id: "L68", phase: 13, week: 27, depth: "deep", status: "pending", file: "", slug: "finding-clients", title: "Client পাওয়া: content, outreach, referral" },
    { id: "L69", phase: 13, week: 28, depth: "deep", status: "pending", file: "", slug: "pricing-and-proposals", title: "দাম, proposal ও চুক্তির ভিত্তি" },
    { id: "P8", phase: 13, week: 28, depth: "deep", status: "pending", file: "", slug: "project-business-kit", title: "Project: নিজের business চালুর kit" },

    { id: "L70", phase: 14, week: 29, depth: "deep", status: "pending", file: "", slug: "vision-models", title: "Vision model দিয়ে ছবি বোঝা" },
    { id: "L71", phase: 14, week: 29, depth: "deep", status: "pending", file: "", slug: "object-detection", title: "Object detection: ছোট model-এ দ্রুত চোখ" },
    { id: "L72", phase: 14, week: 30, depth: "deep", status: "pending", file: "", slug: "documents-and-ocr", title: "Document আর OCR pipeline" },
    { id: "L73", phase: 14, week: 30, depth: "deep", status: "pending", file: "", slug: "speech-to-text", title: "Speech-to-text: কথা থেকে লেখা" },
    { id: "L74", phase: 14, week: 31, depth: "deep", status: "pending", file: "", slug: "voice-agents", title: "Text-to-speech আর voice agent" },
    { id: "L75", phase: 14, week: 31, depth: "deep", status: "pending", file: "", slug: "video-understanding", title: "Video বোঝা" },
    { id: "L76", phase: 14, week: 32, depth: "concept", status: "pending", file: "", slug: "generating-media", title: "ছবি, কণ্ঠ আর video তৈরি: কখন কাজে লাগে" },
    { id: "P9", phase: 14, week: 32, depth: "deep", status: "pending", file: "", slug: "project-voice-and-photo-log", title: "Project: কথা আর ছবি দিয়ে মান যাচাইয়ের খাতা" },

    { id: "L77", phase: 15, week: 33, depth: "deep", status: "pending", file: "", slug: "how-businesses-run", title: "কারখানা আর ছোট ব্যবসা কীভাবে চলে" },
    { id: "L78", phase: 15, week: 33, depth: "deep", status: "pending", file: "", slug: "large-industry-use-cases", title: "বড় শিল্পের use case: steel, plastic, garments, খাদ্য" },
    { id: "L79", phase: 15, week: 33, depth: "deep", status: "pending", file: "", slug: "small-business-use-cases", title: "ছোট ব্যবসা আর workshop-এর use case" },
    { id: "L80", phase: 15, week: 34, depth: "deep", status: "pending", file: "", slug: "why-local-ai", title: "কেন local AI: data, খরচ, সংযোগ, নিয়ন্ত্রণ" },
    { id: "L81", phase: 15, week: 34, depth: "deep", status: "pending", file: "", slug: "local-ai-box", title: "Local AI box: hardware বাছা আর বসানো" },
    { id: "L82", phase: 15, week: 35, depth: "deep", status: "pending", file: "", slug: "local-stack", title: "Local stack: model, RAG, অনুমতি আর দেখাশোনা" },
    { id: "L83", phase: 15, week: 35, depth: "deep", status: "pending", file: "", slug: "use-case-workshop", title: "Use case workshop চালানো: client-কে ভাবতে শেখানো" },
    { id: "L84", phase: 15, week: 36, depth: "deep", status: "pending", file: "", slug: "erp-excel-machine-data", title: "ERP, Excel আর machine-এর data-র সাথে জোড়া" },
    { id: "P10", phase: 15, week: 36, depth: "deep", status: "pending", file: "", slug: "project-local-ai-pilot", title: "Project: একটা কারখানা বা ছোট ব্যবসার local AI pilot" },

    { id: "L85", phase: 16, week: 37, depth: "concept", status: "pending", file: "", slug: "physical-ai-map", title: "Physical AI-র মানচিত্র: sensor, edge, model, actuator" },
    { id: "L86", phase: 16, week: 37, depth: "deep", status: "pending", file: "", slug: "esp32-sensors", title: "ESP32 দিয়ে শুরু: sensor পড়া আর data পাঠানো" },
    { id: "L87", phase: 16, week: 38, depth: "deep", status: "pending", file: "", slug: "raspberry-pi-vision", title: "Raspberry Pi: camera আর edge-এ model চালানো" },
    { id: "L88", phase: 16, week: 38, depth: "deep", status: "pending", file: "", slug: "tinyml", title: "TinyML: microcontroller-এ ছোট model" },
    { id: "L89", phase: 16, week: 39, depth: "deep", status: "pending", file: "", slug: "sensor-data-decisions", title: "Sensor-এর data থেকে সিদ্ধান্ত: নষ্ট হওয়ার আগে টের পাওয়া" },
    { id: "L90", phase: 16, week: 39, depth: "deep", status: "pending", file: "", slug: "agents-and-devices", title: "LLM agent-কে যন্ত্রের সাথে জোড়া" },
    { id: "L91", phase: 16, week: 40, depth: "concept", status: "pending", file: "", slug: "robots-today", title: "Robot আর দেখে-বুঝে-কাজ-করা model: এখন কোথায় দাঁড়িয়ে" },
    { id: "L92", phase: 16, week: 40, depth: "deep", status: "pending", file: "", slug: "field-reality", title: "মাঠের বাস্তবতা: নিরাপত্তা, ভরসা, দেখাশোনা" },
    { id: "P11", phase: 16, week: 40, depth: "deep", status: "pending", file: "", slug: "project-machine-monitor", title: "Project: একটা machine monitor station" },
  ],
};
