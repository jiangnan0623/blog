/**
 * about.js - About page logic: skill bars, timeline, etc.
 */

// ===== Skill Data =====
const SKILLS = {
  frontend: [
    { name: 'TypeScript / JavaScript', percent: 92 },
    { name: 'React / Next.js', percent: 88 },
    { name: 'CSS / TailwindCSS', percent: 85 },
    { name: 'WebAssembly', percent: 65 },
  ],
  backend: [
    { name: 'Rust', percent: 80 },
    { name: 'Go', percent: 78 },
    { name: 'Node.js / Python', percent: 88 },
    { name: 'PostgreSQL / Redis', percent: 82 },
  ],
  devops: [
    { name: 'Linux / Shell', percent: 90 },
    { name: 'Docker / Kubernetes', percent: 82 },
    { name: 'Git / CI/CD', percent: 92 },
    { name: 'AWS / GCP', percent: 72 },
  ]
};

// ===== Timeline Data =====
const TIMELINE = [
  {
    date: '2024 — 至今',
    title: '高级全栈工程师',
    company: '某科技独角兽公司',
    desc: '负责核心基础设施的 Rust 重写工作，将 API 延迟降低 60%。主导微服务拆分架构设计，管理 Kubernetes 集群上的 200+ 服务。'
  },
  {
    date: '2022 — 2024',
    title: '后端工程师',
    company: '某云计算公司',
    desc: '使用 Go 构建高并发分布式任务调度系统，支撑每天 10M+ 任务执行。设计并落地 gRPC 微服务框架，提升团队研发效率 40%。'
  },
  {
    date: '2021 — 2022',
    title: '前端工程师',
    company: '某 SaaS 创业公司',
    desc: '独立负责核心产品前端架构，从零搭建基于 React + TypeScript 的设计系统，覆盖 50+ 组件。主导性能优化，Lighthouse 评分从 45 提升到 96。'
  },
  {
    date: '2020 — 2021',
    title: '实习工程师',
    company: '某大型互联网公司',
    desc: '参与广告投放系统的 Node.js 后端开发，学习分布式系统设计与大规模数据处理。完成两个独立模块的设计与实现。'
  }
];

// ===== Render Skills =====
function renderSkills() {
  const groups = [
    { id: 'skills-frontend', data: SKILLS.frontend },
    { id: 'skills-backend', data: SKILLS.backend },
    { id: 'skills-devops', data: SKILLS.devops },
  ];

  groups.forEach(({ id, data }) => {
    const container = document.getElementById(id);
    if (!container) return;

    container.innerHTML = data.map(skill => `
      <div class="skill-item">
        <div class="skill-header">
          <span class="skill-name">${skill.name}</span>
          <span class="skill-percent">${skill.percent}%</span>
        </div>
        <div class="skill-bar">
          <div class="skill-fill" data-percent="${skill.percent}" style="width:0%"></div>
        </div>
      </div>
    `).join('');
  });
}

// ===== Animate Skill Bars =====
function initSkillBars() {
  const bars = document.querySelectorAll('.skill-fill');
  if (!bars.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const percent = bar.dataset.percent;
        setTimeout(() => {
          bar.style.width = `${percent}%`;
        }, 100);
        observer.unobserve(bar);
      }
    });
  }, { threshold: 0.3 });

  bars.forEach(bar => observer.observe(bar));
}

// ===== Render Timeline =====
function renderTimeline() {
  const container = document.getElementById('timeline');
  if (!container) return;

  container.innerHTML = TIMELINE.map(item => `
    <div class="timeline-item reveal">
      <div class="timeline-date">${item.date}</div>
      <div class="timeline-title">${item.title}</div>
      <div class="timeline-company">@ ${item.company}</div>
      <div class="timeline-desc">${item.desc}</div>
    </div>
  `).join('');
}

// ===== Init =====
document.addEventListener('DOMContentLoaded', () => {
  renderSkills();
  renderTimeline();

  // Skills animate after skills rendered
  setTimeout(() => {
    initSkillBars();
  }, 100);
});
