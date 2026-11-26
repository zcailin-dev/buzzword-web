// 黑话生成器 / Buzzword Generator
// 纯前端，零依赖，中英双语

const DATA = {
  zh: {
    AI: [
      "大模型", "多模态", "生成式", "千亿参数", "智能体", "群体智能",
      "深度学习", "强化学习", "联邦学习", "知识图谱", "数字孪生",
      "具身智能", "涌现能力", "端到端", "预训练", "微调", "对齐",
      "蒸馏", "量化", "向量化", "思维链", "自监督", "迁移学习",
      "模型压缩", "边缘推理", "时空智能", "AIGC", "AGI", "LLM",
      "RAG", "Multi-Agent", "MoE", "LoRA", "RLHF", "CoT",
      "Transformer", "Diffusion", "Embedding", "World Model",
    ],
    CS: [
      "分布式", "微服务", "云原生", "服务网格", "中间件", "消息队列",
      "容器编排", "边缘计算", "高并发", "低延迟", "异构计算", "无锁",
      "零拷贝", "内存池", "异步", "熔断", "限流", "背压",
      "幂等", "分片", "共识", "最终一致性", "可观测性", "混沌工程",
      "零信任", "沙箱", "异地多活", "冷启动", "内存屏障", "缓存行",
      "WASM", "eBPF", "DPDK", "RDMA", "NUMA", "SIMD", "MVCC", "Raft",
      "K8s", "Serverless",
    ],
    TEMPLATES: {
      pitch: [
        "基于{0}的{1}架构",
        "以{0}为核心的{1}解决方案",
        "{0}驱动：从{1}到{2}的演进路径",
        "面向{0}的{1}中台",
        "{0} + {1}，重新定义行业标准",
      ],
      review: [
        "采用{0}承载{1}，消除长尾抖动",
        "{0} + {1}，把{2}的成本压到可接受区间",
        "在{0}下引入{1}，解决{2}带来的一致性问题",
        "以{0}替换{1}，换取{2}的可预期性",
      ],
      jd: [
        "熟悉{0}，有{1}的落地经验",
        "负责{0}方向的{1}建设",
        "加分项：了解{0}，做过{1}",
        "能在{0}与{1}之间做出取舍",
      ],
    },
    TRANSLATIONS: [
      ["IaaS 通用算力私有云，产品利率 9.75%，30 天到期交割",
       "你把钱给我，30 天后我还你 9.75%；至于钱从哪来，是下一个进来的人。"],
      ["清洁能源算力云组，可购等级 S1–S8",
       "买得越多、拉得越多，等级越高；本质是拉人头，不是算力。"],
      ["Hyper 全栈混合云，收益产出周期 30 日",
       "钱进他们账户 30 天，到期能不能拿回来，看后面还有没有人进。"],
      ["AI 智能体赋能千行百业，降本增效 300%",
       "接了个模型 API，做了个对话框。"],
      ["多模态大模型 + 知识图谱，构建行业大脑",
       "把文档塞进向量库，再让模型照着回答。"],
      ["基于云原生的分布式高可用架构",
       "部署在云上，挂了会自动重启。"],
    ],
    LABELS: {
      pitch: "融资 PPT",
      review: "架构评审",
      jd: "招聘 JD",
      plain: "黑话 → 人话",
    },
    UI: {
      title: "黑话生成器",
      sub: "选一种风格，点生成，再点复制。全部在浏览器里跑，不联网、不上传。",
      gen: "生成",
      copy: "复制",
      copied: "已复制到剪贴板",
      copyFail: "复制失败，请手动选择文本",
      start: "点「生成」开始。",
      original: "原文",
      plain: "人话",
      sep: "：",
    },
  },

  en: {
    AI: [
      "foundation model", "multimodal", "generative", "agentic", "swarm intelligence",
      "deep learning", "reinforcement learning", "federated learning", "knowledge graph",
      "digital twin", "embodied AI", "emergent capability", "end-to-end", "pre-training",
      "fine-tuning", "alignment", "distillation", "quantization", "vectorization",
      "chain-of-thought", "self-supervised", "transfer learning", "model compression",
      "edge inference", "AIGC", "AGI", "LLM", "RAG", "multi-agent", "MoE", "LoRA",
      "RLHF", "DPO", "transformer", "diffusion", "embedding", "world model",
    ],
    CS: [
      "distributed systems", "microservices", "cloud-native", "service mesh", "middleware",
      "message queue", "container orchestration", "edge computing", "high concurrency",
      "low latency", "heterogeneous compute", "lock-free", "zero-copy", "memory pool",
      "async I/O", "circuit breaker", "rate limiting", "backpressure", "idempotency",
      "sharding", "consensus", "eventual consistency", "observability", "chaos engineering",
      "zero trust", "sandboxing", "multi-region", "cold start", "memory barrier",
      "cache line", "WASM", "eBPF", "DPDK", "RDMA", "NUMA", "SIMD", "MVCC", "Raft",
      "Kubernetes", "serverless",
    ],
    TEMPLATES: {
      pitch: [
        "A {0}-based {1} architecture",
        "{1} powered by {0}",
        "From {0} to {1}: an evolution path",
        "{0} platform for {1}",
        "{0} plus {1}: redefining the category",
      ],
      review: [
        "Use {0} to carry {1} and remove tail latency",
        "{0} + {1}, pushing the cost of {2} into an acceptable range",
        "Introduce {1} under {0} to fix the inconsistency caused by {2}",
        "Replace {1} with {0} to make {2} predictable",
      ],
      jd: [
        "Familiar with {0}, hands-on with {1}",
        "Own the {1} workstream within {0}",
        "Bonus: exposure to {0} and {1}",
        "Can trade off between {0} and {1}",
      ],
    },
    TRANSLATIONS: [
      ["IaaS private cloud for general-purpose compute, 9.75% product yield, 30-day maturity",
       "You give us money and get 9.75% back in 30 days. The yield comes from whoever joins next."],
      ["Clean-energy compute cloud group, tiers S1–S8",
       "Buy more, recruit more, unlock a higher tier. It's recruitment, not compute."],
      ["Hyper full-stack hybrid cloud, 30-day yield cycle",
       "Your money sits with them for 30 days. Getting it back depends on who joins after you."],
      ["AI agents empowering every industry, 300% cost reduction",
       "They wrapped a model API in a chat box."],
      ["Multimodal LLM plus knowledge graph: an industry brain",
       "Documents in a vector store, with a model answering from them."],
      ["Cloud-native distributed high-availability architecture",
       "Deployed on a cloud. If it crashes, it restarts."],
    ],
    LABELS: {
      pitch: "Pitch deck",
      review: "Architecture review",
      jd: "Job post",
      plain: "Buzzword → plain English",
    },
    UI: {
      title: "Buzzword Generator",
      sub: "Pick a style, hit generate, then copy. Runs entirely in your browser — no network, no upload.",
      gen: "Generate",
      copy: "Copy",
      copied: "Copied to clipboard",
      copyFail: "Copy failed — please select the text manually",
      start: "Hit Generate to start.",
      original: "Buzzword",
      plain: "Plain",
      sep: ": ",
    },
  },
};

const STYLE_KEYS = ["pitch", "review", "jd", "plain"];

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

/** 从数组里不重复地取 n 个 */
const pickDistinct = (arr, n) => {
  const idx = new Set();
  while (idx.size < Math.min(n, arr.length)) {
    idx.add(Math.floor(Math.random() * arr.length));
  }
  return [...idx].map((i) => arr[i]);
};

/** 填充模板：{0} {1} {2} 各自取不同的词，避免 "cache line 换成 cache line" */
const fill = (template, pool) => {
  const words = pickDistinct(pool, 3);
  let i = 0;
  return template.replace(/\{(\d)\}/g, () => words[i++] ?? pick(pool));
};

/**
 * 生成一段黑话
 * @param {"zh"|"en"} lang
 * @param {"pitch"|"review"|"jd"|"plain"} style
 */
function generate(lang, style) {
  const d = DATA[lang] || DATA.zh;
  const ui = d.UI;

  if (style === "plain") {
    const [a, b] = pickDistinct(d.TRANSLATIONS, 2);
    return [
      `${ui.original}${ui.sep}${a[0]}`,
      `${ui.plain}${ui.sep}${a[1]}`,
      "",
      `${ui.original}${ui.sep}${b[0]}`,
      `${ui.plain}${ui.sep}${b[1]}`,
    ].join("\n");
  }

  const pool = style === "review" ? d.CS : d.AI;
  const lines = [];
  for (let i = 0; i < 3; i++) {
    lines.push("· " + fill(pick(d.TEMPLATES[style]), pool));
  }
  return lines.join("\n");
}

// ---------- 浏览器端 ----------
if (typeof document !== "undefined") {
  const $ = (id) => document.getElementById(id);
  const titleEl = $("title");
  const subEl = $("sub");
  const langEl = $("lang");
  const stylesEl = $("styles");
  const outEl = $("out");
  const genEl = $("gen");
  const copyEl = $("copy");
  const hintEl = $("hint");

  const detectLang = () => {
    const saved = localStorage.getItem("buzz-lang");
    if (saved === "zh" || saved === "en") return saved;
    return (navigator.language || "en").toLowerCase().startsWith("zh") ? "zh" : "en";
  };

  let lang = detectLang();
  let style = "pitch";

  function applyLanguage() {
    const ui = DATA[lang].UI;
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = lang === "zh"
      ? "黑话生成器 · Buzzword Generator"
      : "Buzzword Generator · 黑话生成器";
    titleEl.textContent = ui.title;
    subEl.textContent = ui.sub;
    genEl.textContent = ui.gen;
    copyEl.textContent = ui.copy;

    // 语言开关
    langEl.innerHTML = "";
    [["zh", "中文"], ["en", "EN"]].forEach(([code, label]) => {
      const b = document.createElement("button");
      b.textContent = label;
      b.className = code === lang ? "on" : "";
      b.onclick = () => {
        lang = code;
        localStorage.setItem("buzz-lang", lang);
        applyLanguage();
        render();
      };
      langEl.appendChild(b);
    });

    // 风格按钮
    stylesEl.innerHTML = "";
    STYLE_KEYS.forEach((key) => {
      const b = document.createElement("button");
      b.textContent = DATA[lang].LABELS[key];
      b.className = key === style ? "on" : "";
      b.onclick = () => {
        style = key;
        [...stylesEl.children].forEach((c) => c.classList.remove("on"));
        b.classList.add("on");
        render();
      };
      stylesEl.appendChild(b);
    });

    render();
  }

  function render() {
    outEl.textContent = generate(lang, style);
    hintEl.textContent = "";
  }

  genEl.onclick = render;

  copyEl.onclick = async () => {
    try {
      await navigator.clipboard.writeText(outEl.textContent);
      hintEl.textContent = DATA[lang].UI.copied;
    } catch {
      hintEl.textContent = DATA[lang].UI.copyFail;
    }
  };

  applyLanguage();
}

// 供 Node 测试
if (typeof module !== "undefined" && module.exports) {
  module.exports = { generate, STYLE_KEYS };
}
