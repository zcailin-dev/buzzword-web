// 黑话生成器 —— 纯前端，无依赖
// 逻辑与桌面版一致：模板 + 词库 + 随机填充

const AI = [
  "大模型", "多模态", "生成式", "千亿参数", "智能体", "群体智能",
  "深度学习", "强化学习", "联邦学习", "知识图谱", "数字孪生",
  "具身智能", "涌现能力", "端到端", "预训练", "微调", "对齐",
  "蒸馏", "量化", "向量化", "思维链", "自监督", "迁移学习",
  "模型压缩", "边缘推理", "时空智能", "AIGC", "AGI", "LLM",
  "RAG", "Multi-Agent", "MoE", "LoRA", "RLHF", "CoT",
  "Transformer", "Diffusion", "Embedding", "World Model",
];

const CS = [
  "分布式", "微服务", "云原生", "服务网格", "中间件", "消息队列",
  "容器编排", "边缘计算", "高并发", "低延迟", "异构计算", "无锁",
  "零拷贝", "内存池", "异步", "熔断", "限流", "背压",
  "幂等", "分片", "共识", "最终一致性", "可观测性", "混沌工程",
  "零信任", "沙箱", "异地多活", "冷启动", "内存屏障", "缓存行",
  "WASM", "eBPF", "DPDK", "RDMA", "NUMA", "SIMD", "MVCC", "Raft",
  "K8s", "Serverless",
];

const TEMPLATES = {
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
};

const TRANSLATIONS = [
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
];

const STYLES = [
  { key: "pitch", label: "融资 PPT" },
  { key: "review", label: "架构评审" },
  { key: "jd", label: "招聘 JD" },
  { key: "plain", label: "黑话 → 人话" },
];

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

function fill(template, pool) {
  return template.replace(/\{(\d)\}/g, () => pick(pool));
}

function generate(styleKey) {
  if (styleKey === "plain") {
    const a = pick(TRANSLATIONS);
    const b = pick(TRANSLATIONS);
    return [
      `原文：${a[0]}`,
      `人话：${a[1]}`,
      "",
      `原文：${b[0]}`,
      `人话：${b[1]}`,
    ].join("\n");
  }

  const pool = styleKey === "review" ? CS : AI;
  const lines = [];
  for (let i = 0; i < 3; i++) {
    lines.push("· " + fill(pick(TEMPLATES[styleKey]), pool));
  }
  return lines.join("\n");
}

// ---- 只在浏览器里跑的部分 ----
if (typeof document !== "undefined") {
  const stylesEl = document.getElementById("styles");
  const outEl = document.getElementById("out");
  const hintEl = document.getElementById("hint");
  let current = "pitch";

  STYLES.forEach((s) => {
    const btn = document.createElement("button");
    btn.textContent = s.label;
    btn.className = s.key === current ? "on" : "";
    btn.onclick = () => {
      current = s.key;
      [...stylesEl.children].forEach((b) => b.classList.remove("on"));
      btn.classList.add("on");
      render();
    };
    stylesEl.appendChild(btn);
  });

  function render() {
    outEl.textContent = generate(current);
    hintEl.textContent = "";
  }

  document.getElementById("gen").onclick = render;

  document.getElementById("copy").onclick = async () => {
    try {
      await navigator.clipboard.writeText(outEl.textContent);
      hintEl.textContent = "已复制到剪贴板";
    } catch {
      hintEl.textContent = "复制失败，请手动选择文本";
    }
  };

  render();
}

// 供 Node 测试用（浏览器里 module 不存在，不会执行）
if (typeof module !== "undefined" && module.exports) {
  module.exports = { generate, STYLES };
}
