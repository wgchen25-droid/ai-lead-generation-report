// ===== REFERENCES DATA =====
const REFS = [
  { num: 1, text: 'The relevance of lead prioritization: a B2B lead scoring model based on machine learning', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11925937/' },
  { num: 2, text: 'The state of lead scoring models and their impact on sales performance', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9890437/' },
  { num: 3, text: 'AI Lead Generation: The Complete Guide to Scaling Growth in 2026', url: 'https://improvado.io/blog/ai-lead-generation-tools-best-practices' },
  { num: 4, text: 'A review of AI-based business lead generation: Scrapus as a case study', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12648044/' },
  { num: 5, text: 'B2B Lead Scoring: Build a Model Sales Trusts (2026)', url: 'https://prospeo.io/s/b2b-lead-scoring' },
  { num: 6, text: 'B2B Lead Scoring Best Practices: Identify Most Sales-Ready Leads', url: 'https://www.only-b2b.com/blog/b2b-lead-scoring/' },
  { num: 7, text: '35+ Proven Sales & Marketing AI Prompts You Can Use Today [2026]', url: 'https://goconsensus.com/blog/35-proven-ai-sales-marketing-prompts' },
  { num: 8, text: 'Predictive lead scoring: How AI evaluates buy-ready B2B leads', url: 'https://www.bakedwith.com/en/blog/predictive-lead-scoring' },
  { num: 9, text: 'Best Practice Guide to B2B Lead Scoring', url: 'https://www.genroe.com/blog/lead-scoring/11895' },
  { num: 10, text: 'Beyond the Hype: 5 AI-Powered Plays to Supercharge Your B2B Sales Engine', url: 'https://dev.to/michaelaiglobal/beyond-the-hype-5-ai-powered-plays-to-supercharge-your-b2b-sales-engine-51oo' },
  { num: 11, text: '18 ChatGPT Use Cases for B2B Sales Teams', url: 'https://medium.com/@philip.wels1/18-chatgpt-use-cases-for-b2b-sales-teams-update-99bd118241ca' },
  { num: 12, text: 'Lead Scoring Rules: Prioritize Leads & Boost Sales In 2026', url: 'https://monday.com/blog/crm-and-sales/lead-scoring-rules/' },
  { num: 13, text: 'AI lead scoring made simple: a practical guide for 2026', url: 'https://monday.com/blog/crm-and-sales/ai-lead-scoring/' },
  { num: 14, text: '企业工商信息数据API接口-企查查开放平台', url: 'https://openapi.qcc.com/' },
  { num: 15, text: 'What is Lead Scoring? A 5-Step Model to Score Leads', url: 'https://www.default.com/post/lead-scoring-model' },
  { num: 16, text: '预录入系统数据交换接口申请 - 电子口岸', url: 'https://www.chinaport.gov.cn/pages/service/service.html' },
  { num: 17, text: '中国电子口岸-接入指引', url: 'https://www.chinaport.gov.cn/pages/service/service.html?service=442' },
  { num: 18, text: '海关预录入系统数据交换接口申请指南（2023年版）', url: 'http://changchun.customs.gov.cn/changchun_customs/465866/465868/4051618/5001892/index.html' },
  { num: 19, text: 'TradeData API', url: 'https://www.tradedata.cn/api/index.html' },
  { num: 20, text: '拉取天眼查企业知识产权信息 - ETLCloud', url: 'https://www.etlcloud.cn/cp/643fb2189e21fb5971ac9e2b.html' },
  { num: 21, text: 'Lead Generation Agent | Laiye', url: 'https://laiye.com/en/product/lead-generation-agent' },
  { num: 22, text: '网络爬虫无处不在，侵权边界在哪 - 北京朝阳', url: 'http://www.bjchy.gov.cn/xychy/xxgs/xyfxts/8a24fe837cd85e0c017cdae40c2b065c.html' },
  { num: 23, text: '企业合规风险预警信息（一百四十一）- 龙华政府在线', url: 'https://www.szlhq.gov.cn/bmxxgk/sfj/fzzl/qyhg/content/post_12173236.html' },
  { num: 24, text: '厘定边界合理规制网络爬虫行为 - 人民检察院', url: 'https://www.spp.gov.cn/spp/llyj/202511/t20251129_712355.shtml' },
  { num: 25, text: '数字经济下的企业合规：2025年《反不正当竞争法》修订要点解析', url: 'https://www.dehenglaw.com/cn/newscontent/0008/034864/2.aspx?MID=0902' },
  { num: 26, text: 'Automated Scoring Logic for B2B Lead Generation', url: 'https://www.cnabke.com/en/blogs/automated-scoring-logic-b2b-lead-generation.html' },
  { num: 27, text: 'Prompt Engineering for Claude Mythos: 15 Patterns', url: 'https://www.blockchain-council.org/claude-ai/prompt-engineering-for-claude-mythos-15-high-impact-prompt-patterns-business-teams/' },
  { num: 28, text: 'Best ChatGPT Prompts to Build a Smart Lead Scoring Model', url: 'https://www.docket.io/chat-gpt-prompts-for-sales/lead-scoring-model' },
  { num: 29, text: 'Prompt engineering 101 for sales & marketing teams', url: 'https://www.regie.ai/blog/prompt-engineering-101-for-sales-marketing' },
  { num: 30, text: 'Best AI sales prompts and role-specific workflows', url: 'https://www.heyreach.io/blog/ai-sales-prompts' },
  { num: 31, text: 'B2B Lead Scoring Explained: Models, Examples, and Automation', url: 'https://www.cleverly.co/blog/b2b-lead-scoring' },
  { num: 32, text: "Belkins' B2B Lead Scoring System with Criteria and Examples", url: 'https://belkins.io/blog/lead-scoring' },
  { num: 33, text: 'B2B Lead Scoring: Definition & How To Do It Right', url: 'https://salesbread.com/b2b-lead-scoring/' },
  { num: 34, text: 'Predictive Lead Scoring + AI is a Game Changer - Salesforce', url: 'https://www.salesforce.com/eu/blog/predictive-lead-scoring-ai-sales-marketing/' },
  { num: 35, text: 'B2B销售数据指标有哪些？-纷享销客CRM', url: 'https://www.fxiaoke.com/crm/information-38481.html' },
  { num: 36, text: '25 ChatGPT Prompts for Sales Prospecting', url: 'https://fundraiseinsider.com/blog/chatgpt-prompts-for-sales-prospecting/' },
  { num: 37, text: 'The only list of ChatGPT sales prompts you\'ll ever need', url: 'https://www.reddit.com/r/ChatGPTPromptGenius/comments/1na3vyn/' },
  { num: 38, text: 'B2B Account Scoring Guide: Models, Process & Best Practices', url: 'https://www.factors.ai/blog/account-scoring-guide' },
  { num: 39, text: 'Building Better LLMs: A Guide to Feedback-Driven Optimisation', url: 'https://medium.com/@aartijha96/feedback-driven-ai-the-key-to-building-better-llms-627518e364cc' },
  { num: 40, text: 'Feedback Loops With Language Models Drive In-Context Reward Hacking', url: 'https://arxiv.org/html/2402.06627v3' },
  { num: 41, text: 'Lead Scoring using Machine Learning', url: 'https://medium.com/@baabak/lead-scoring-using-machine-learning-28e635bd5b1' },
  { num: 42, text: 'Understanding AI lead scoring: Definition, benefits, and how to get started', url: 'https://www.demandbase.com/blog/ai-lead-scoring/' },
  { num: 43, text: 'From MQL to Revenue: Rethinking the Role of Lead Scoring in B2B Funnels', url: 'https://www.bol-agency.com/blog/from-mql-to-revenue-rethinking-the-role-of-lead-scoring-in-b2b-funnels' },
  { num: 44, text: '在B2B销售中应该跟踪哪些关键指标- Zoho CRM', url: 'https://www.zoho.com.cn/crm/articles/b2b-sales16.html' },
];

document.addEventListener('DOMContentLoaded', () => {
  // ===== LOADER =====
  setTimeout(() => document.getElementById('loader').classList.add('hidden'), 1200);

  // ===== HERO PARTICLES =====
  const pCont = document.getElementById('particles');
  for (let i = 0; i < 30; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 6 + 2;
    p.style.cssText = `width:${size}px;height:${size}px;left:${Math.random()*100}%;top:${Math.random()*100}%;animation-delay:${Math.random()*5}s;animation-duration:${6+Math.random()*6}s;opacity:${.05+Math.random()*.15}`;
    pCont.appendChild(p);
  }

  // ===== STAT COUNT-UP =====
  const countUp = () => {
    document.querySelectorAll('.stat-num[data-count]').forEach(el => {
      const target = +el.dataset.count;
      let current = 0;
      const step = Math.ceil(target / 60);
      const timer = setInterval(() => {
        current += step;
        if (current >= target) { current = target; clearInterval(timer); }
        el.textContent = current;
      }, 25);
    });
  };
  setTimeout(countUp, 1400);

  // ===== NAV LINKS =====
  const sections = document.querySelectorAll('.content-section[data-title]');
  const navLinks = document.getElementById('navLinks');
  sections.forEach((sec, i) => {
    const btn = document.createElement('button');
    btn.className = 'nav-link';
    btn.textContent = sec.dataset.title;
    btn.addEventListener('click', () => {
      sec.scrollIntoView({ behavior: 'smooth' });
      navLinks.classList.remove('open');
    });
    navLinks.appendChild(btn);
  });

  // Nav toggle
  document.getElementById('navToggle').addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  // ===== SCROLL: SECTION REVEAL & ACTIVE NAV =====
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add('in-view');
    });
  }, { threshold: 0.08 });
  sections.forEach(s => obs.observe(s));

  // Active nav highlight
  const navBtns = navLinks.querySelectorAll('.nav-link');
  const secArr = Array.from(sections);
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + 200;
    let activeIdx = 0;
    secArr.forEach((s, i) => { if (scrollY >= s.offsetTop) activeIdx = i; });
    navBtns.forEach((b, i) => b.classList.toggle('active', i === activeIdx));

    // Back to top
    document.getElementById('backToTop').classList.toggle('visible', window.scrollY > 600);
  });

  document.getElementById('backToTop').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ===== PAIN CARDS EXPAND =====
  document.querySelectorAll('.pain-card[data-expand]').forEach(card => {
    card.addEventListener('click', () => {
      card.classList.toggle('expanded');
    });
  });

  // ===== TABS =====
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const parent = btn.closest('.tabs-container');
      parent.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      parent.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(btn.dataset.tab).classList.add('active');
    });
  });

  // ===== ACCORDIONS =====
  document.querySelectorAll('.accordion-header').forEach(header => {
    header.addEventListener('click', () => {
      const isActive = header.classList.contains('active');
      // Close all in group
      const group = header.closest('.accordion-group');
      group.querySelectorAll('.accordion-header').forEach(h => h.classList.remove('active'));
      group.querySelectorAll('.accordion-body').forEach(b => b.classList.remove('open'));
      if (!isActive) {
        header.classList.add('active');
        header.nextElementSibling.classList.add('open');
      }
    });
  });

  // ===== TIMELINE REVEAL =====
  const tlObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add('visible');
    });
  }, { threshold: 0.2 });
  document.querySelectorAll('.tl-item').forEach(item => tlObs.observe(item));

  // ===== REFERENCES =====
  const refsList = document.getElementById('refsList');
  REFS.forEach(r => {
    const div = document.createElement('div');
    div.className = 'ref-item';
    div.innerHTML = `<span class="ref-num">${r.num}.</span><span>${r.text} — <a href="${r.url}" target="_blank" rel="noopener">${r.url}</a></span>`;
    refsList.appendChild(div);
  });

  document.getElementById('refsToggle').addEventListener('click', function() {
    const list = document.getElementById('refsList');
    list.classList.toggle('open');
    this.textContent = list.classList.contains('open') ? '收起参考文献 ▴' : '展开全部 44 篇参考文献 ▾';
  });
});
