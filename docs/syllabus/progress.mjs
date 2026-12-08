// Course progress: the single source of truth for which steps are written.
// Scope of each step lives in docs/syllabus/steps/. tracker.html is generated from this file.
//
// To mark a step written, change only its `status` to "written" and set `file`
// to the lesson path (for example "lessons/L05-token.html").
// Then run: node scripts/build-tracker.mjs
//
// depth: "deep" (গভীর) | "concept" (ধারণা).  status: "pending" | "written".

export default {
  totalWeeks: 28,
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

    { id: "L14", phase: 2, week: 4, depth: "deep", status: "pending", file: "", title: "Messages API-র গঠন" },
    { id: "L15", phase: 2, week: 4, depth: "deep", status: "pending", file: "", title: "Prompt লেখা ১: স্পষ্ট নির্দেশ ও উদাহরণ" },
    { id: "L16", phase: 2, week: 4, depth: "deep", status: "pending", file: "", title: "Prompt লেখা ২: কঠিন কাজ ভাগ করা ও ভাবতে দেওয়া" },
    { id: "L17", phase: 2, week: 5, depth: "deep", status: "pending", file: "", title: "Structured output" },
    { id: "L18", phase: 2, week: 5, depth: "deep", status: "pending", file: "", title: "Production-এ API: খরচ, গতি, ভরসা" },
    { id: "L19", phase: 2, week: 5, depth: "concept", status: "pending", file: "", title: "ছবি ও PDF input" },
    { id: "P1", phase: 2, week: 5, depth: "deep", status: "pending", file: "", title: "Project: লেখা থেকে তথ্য বের করার tool" },

    { id: "L20", phase: 3, week: 6, depth: "deep", status: "pending", file: "", title: "RAG কী ও কখন লাগে" },
    { id: "L21", phase: 3, week: 6, depth: "deep", status: "pending", file: "", title: "Document প্রস্তুতি ও chunking" },
    { id: "L22", phase: 3, week: 6, depth: "deep", status: "pending", file: "", title: "Embedding model ও vector database" },
    { id: "L23", phase: 3, week: 7, depth: "deep", status: "pending", file: "", title: "ভালো retrieval: hybrid search ও reranking" },
    { id: "L24", phase: 3, week: 7, depth: "deep", status: "pending", file: "", title: "প্রশ্ন ঠিক করা ও উত্তর তৈরি" },
    { id: "L25", phase: 3, week: 7, depth: "deep", status: "pending", file: "", title: "RAG মাপা ও debug করা" },
    { id: "L26", phase: 3, week: 8, depth: "deep", status: "pending", file: "", title: "Data pipeline: ingestion, sync ও permission" },
    { id: "L27", phase: 3, week: 8, depth: "deep", status: "pending", file: "", title: "Structured data: database-কে প্রশ্ন করা (text-to-SQL)" },
    { id: "P2", phase: 3, week: 8, depth: "deep", status: "pending", file: "", title: "Project: নিজের document-এর সাথে chat" },

    { id: "L28", phase: 4, week: 10, depth: "deep", status: "pending", file: "", title: "Tool use (function calling)" },
    { id: "L29", phase: 4, week: 10, depth: "deep", status: "pending", file: "", title: "Agent কী, আর কখন agent নয়" },
    { id: "L30", phase: 4, week: 10, depth: "deep", status: "pending", file: "", title: "Context engineering ও memory" },
    { id: "L31", phase: 4, week: 11, depth: "deep", status: "pending", file: "", title: "MCP (Model Context Protocol)" },
    { id: "L32", phase: 4, week: 11, depth: "deep", status: "pending", file: "", title: "Agent-এর ব্যর্থতা ও লাগাম" },

    { id: "L33", phase: 5, week: 11, depth: "deep", status: "pending", file: "", title: "Harness কী: model-এর চারপাশের যন্ত্র" },
    { id: "L34", phase: 5, week: 12, depth: "deep", status: "pending", file: "", title: "Harness সাজানো: নির্দেশনা, skill, hook, permission" },
    { id: "L35", phase: 5, week: 12, depth: "deep", status: "pending", file: "", title: "নিজে harness বানানো: Agent SDK" },
    { id: "L36", phase: 5, week: 12, depth: "deep", status: "pending", file: "", title: "লম্বা কাজ, sub-agent ও multi-agent" },
    { id: "P3", phase: 5, week: 13, depth: "deep", status: "pending", file: "", title: "Project: নিজের harness-এ চলা support agent" },

    { id: "L37", phase: 6, week: 13, depth: "deep", status: "pending", file: "", title: "Eval-এর মানসিকতা: ভালো মানে কী" },
    { id: "L38", phase: 6, week: 14, depth: "deep", status: "pending", file: "", title: "Grader: code, মানুষ, LLM-as-judge" },
    { id: "L39", phase: 6, week: 14, depth: "deep", status: "pending", file: "", title: "Eval pipeline ও regression test" },
    { id: "L40", phase: 6, week: 14, depth: "deep", status: "pending", file: "", title: "Agent ও harness মাপা" },
    { id: "L41", phase: 6, week: 15, depth: "deep", status: "pending", file: "", title: "Observability: trace, খরচ, latency" },
    { id: "P4", phase: 6, week: 15, depth: "deep", status: "pending", file: "", title: "Project: নিজের app-এ eval ও tracing যোগ" },

    { id: "L42", phase: 7, week: 15, depth: "deep", status: "pending", file: "", title: "Prompt injection ও jailbreak" },
    { id: "L43", phase: 7, week: 16, depth: "deep", status: "pending", file: "", title: "Data, privacy ও guardrail" },

    { id: "L44", phase: 8, week: 16, depth: "deep", status: "pending", file: "", title: "Production architecture" },
    { id: "L45", phase: 8, week: 16, depth: "deep", status: "pending", file: "", title: "Deploy ও চালু রাখা: container, CI-তে eval, release" },
    { id: "L46", phase: 8, week: 17, depth: "deep", status: "pending", file: "", title: "Customer-এর environment: cloud platform, VPC, on-prem" },

    { id: "L47", phase: 9, week: 17, depth: "deep", status: "pending", file: "", title: "Industry-র use case মানচিত্র" },
    { id: "L48", phase: 9, week: 17, depth: "deep", status: "pending", file: "", title: "নিজে idea বের করা ও বাছাই করা" },
    { id: "L49", phase: 9, week: 18, depth: "deep", status: "pending", file: "", title: "Discovery: সমস্যা, data ও system বোঝা" },
    { id: "L50", phase: 9, week: 18, depth: "deep", status: "pending", file: "", title: "Solution design: কোন ছাঁচ, কোন পথ, কত খরচ" },
    { id: "L51", phase: 9, week: 18, depth: "deep", status: "pending", file: "", title: "Company-র system-এ জোড়া লাগানো: API, database, SSO, permission" },
    { id: "L52", phase: 9, week: 19, depth: "deep", status: "pending", file: "", title: "Pilot থেকে production ও handover" },
    { id: "L53", phase: 9, week: 19, depth: "deep", status: "pending", file: "", title: "Client-এর codebase-এ Claude Code দিয়ে কাজ" },
    { id: "P5", phase: 9, week: 19, depth: "deep", status: "pending", file: "", title: "Project: একটা company-র সমস্যার proposal ও solution design" },

    { id: "L54", phase: 10, week: 20, depth: "deep", status: "pending", file: "", title: "Customization-এর সিঁড়ি: কখন fine-tune, কখন নয়" },
    { id: "L55", phase: 10, week: 20, depth: "deep", status: "pending", file: "", title: "Open model-এর জগৎ: Hugging Face, license, GPU" },
    { id: "L56", phase: 10, week: 20, depth: "deep", status: "pending", file: "", title: "Training কীভাবে কাজ করে, অঙ্ক ছাড়া" },
    { id: "L57", phase: 10, week: 21, depth: "deep", status: "pending", file: "", title: "Dataset বানানো: সংগ্রহ, পরিষ্কার, synthetic data" },
    { id: "L58", phase: 10, week: 21, depth: "deep", status: "pending", file: "", title: "LoRA ও QLoRA দিয়ে fine-tune চালানো" },
    { id: "L59", phase: 10, week: 21, depth: "deep", status: "pending", file: "", title: "Fine-tuned model মাপা ও ভুল ধরা" },
    { id: "L60", phase: 10, week: 22, depth: "deep", status: "pending", file: "", title: "Distillation ও ছোট model" },
    { id: "L61", phase: 10, week: 22, depth: "concept", status: "pending", file: "", title: "আরও customization: embedding fine-tune, DPO ও RL" },

    { id: "L62", phase: 11, week: 22, depth: "deep", status: "pending", file: "", title: "Inference-এ সময় আর টাকা কোথায় যায়" },
    { id: "L63", phase: 11, week: 23, depth: "deep", status: "pending", file: "", title: "Quantization ও model format" },
    { id: "L64", phase: 11, week: 23, depth: "deep", status: "pending", file: "", title: "Open model serve করা: Ollama থেকে vLLM" },
    { id: "L65", phase: 11, week: 23, depth: "deep", status: "pending", file: "", title: "খরচ আর latency কমানোর playbook" },
    { id: "P6", phase: 11, week: 24, depth: "deep", status: "pending", file: "", title: "Project: নিজের data-য় model fine-tune করে serve করা" },

    { id: "P7", phase: 12, week: 25, depth: "deep", status: "pending", file: "", title: "Capstone: একটা company-র জন্য custom AI solution" },

    { id: "L66", phase: 13, week: 27, depth: "deep", status: "pending", file: "", title: "Positioning ও offer: কাকে কী সেবা দেবেন" },
    { id: "L67", phase: 13, week: 27, depth: "deep", status: "pending", file: "", title: "Portfolio ও case study: কাজের প্রমাণ সাজানো" },
    { id: "L68", phase: 13, week: 27, depth: "deep", status: "pending", file: "", title: "Client পাওয়া: content, outreach, referral" },
    { id: "L69", phase: 13, week: 28, depth: "deep", status: "pending", file: "", title: "দাম, proposal ও চুক্তির ভিত্তি" },
    { id: "P8", phase: 13, week: 28, depth: "deep", status: "pending", file: "", title: "Project: নিজের business চালুর kit" },
  ],
};
