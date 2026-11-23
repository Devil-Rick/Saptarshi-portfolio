// Optional maintainer command: node scripts/generate-social-preview.mjs
// Uses the existing Playwright dependency; the generated PNG is committed.
import { chromium } from '@playwright/test';
import { fileURLToPath } from 'node:url';

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await page.setContent(`<!doctype html><html><head><style>
    *{box-sizing:border-box}body{margin:0;width:1200px;height:630px;background:#06100b;color:#ecf5ee;font-family:Arial,sans-serif}
    main{height:100%;padding:66px 74px;position:relative;overflow:hidden;background:radial-gradient(ellipse at 95% 25%,#153c28,transparent 58%)}
    main:after{content:'';position:absolute;inset:0;border:1px solid #193327;pointer-events:none}
    .brand{display:flex;align-items:center;gap:16px;color:#92ab9b;font-size:19px;letter-spacing:3px}
    .badge{display:grid;place-items:center;width:48px;height:48px;border-radius:12px;background:linear-gradient(120deg,#2fd48a,#e8bc4a);color:#06100b;font-weight:bold;letter-spacing:0}
    h1{font-size:72px;letter-spacing:-3px;margin:48px 0 16px;line-height:1.05}
    h2{font-size:34px;font-weight:500;color:#2fd48a;margin:0 0 32px}
    p{font-size:24px;line-height:1.6;color:#b9cec1;margin:0;max-width:800px}
    footer{position:absolute;bottom:55px;left:74px;right:74px;border-top:1px solid #254232;padding-top:24px;display:flex;justify-content:space-between;font-size:18px;color:#92ab9b}
    .gold{color:#e8bc4a}.ring{position:absolute;width:340px;height:340px;right:-140px;top:80px;border:1px solid #2b5b3b;border-radius:50%}.ring.two{width:440px;height:440px;right:-190px;top:30px}
  </style></head><body><main>
    <div class="ring"></div><div class="ring two"></div>
    <div class="brand"><span class="badge">SD</span>ENGINEERING PORTFOLIO</div>
    <h1>Saptarshi Dhibar</h1><h2>AI Engineer &amp; Python Developer</h2>
    <p>Building reliable AI systems with engineering rigour.<br>LLM gateways · RAG pipelines · Test automation</p>
    <footer><span class="gold">Python / FastAPI / GenAI</span><span>Pune, India</span></footer>
  </main></body></html>`);
  await page.screenshot({ path: fileURLToPath(new URL('../public/portfolio-preview-v1.png', import.meta.url)) });
} finally {
  await browser.close();
}
