// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { unified } from '@astrojs/markdown-remark';
import remarkMermaid from './src/plugins/remark-mermaid.mjs';

// GitHub Pages project site: https://<user>.github.io/<repo>/
const GITHUB_USER = 'harijoshi07';
const REPO = 'platform-engineering';

const mermaidScript = `
import mermaid from 'https://cdn.jsdelivr.net/npm/mermaid@11.4.1/dist/mermaid.esm.min.mjs';
const render = async () => {
  const nodes = [...document.querySelectorAll('pre.mermaid')];
  if (!nodes.length) return;
  const dark = document.documentElement.dataset.theme === 'dark';
  const v = dark
    ? { darkMode: true, background: '#1b1512', primaryColor: '#3a2518', primaryBorderColor: '#f0a060', primaryTextColor: '#f5ede4', secondaryColor: '#2a211c', tertiaryColor: '#241c18', lineColor: '#a8968a', clusterBkg: '#211a16', clusterBorder: '#5a4334', noteBkgColor: '#3a2a1c', noteTextColor: '#f5ede4', actorBkg: '#3a2518', actorBorder: '#f0a060', actorTextColor: '#f5ede4', signalColor: '#e8d9cc', signalTextColor: '#f5ede4' }
    : { darkMode: false, background: '#fdfaf4', primaryColor: '#fbe6d9', primaryBorderColor: '#bf5130', primaryTextColor: '#2a1f18', secondaryColor: '#f5ecdf', tertiaryColor: '#faf3ea', lineColor: '#8a786b', clusterBkg: '#f8efe4', clusterBorder: '#dcc7b4', noteBkgColor: '#fff4d6', noteTextColor: '#2a1f18', actorBkg: '#fbe6d9', actorBorder: '#bf5130', actorTextColor: '#2a1f18', signalColor: '#3b2e25', signalTextColor: '#2a1f18' };
  mermaid.initialize({ startOnLoad: false, theme: 'base', themeVariables: { ...v, fontFamily: 'Inter Variable, system-ui, sans-serif', fontSize: '15px' } });
  for (const n of nodes) {
    if (n.dataset.src === undefined) n.dataset.src = n.textContent;
    else { n.removeAttribute('data-processed'); n.textContent = n.dataset.src; }
  }
  await mermaid.run({ nodes });
};
render();
new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
`;

export default defineConfig({
  site: `https://${GITHUB_USER}.github.io`,
  base: `/${REPO}`,
  markdown: { processor: unified({ remarkPlugins: [remarkMermaid] }) },
  integrations: [
    starlight({
      title: 'Platform Engineering from First Principles',
      description: 'Short, hands-on lessons that take a real app from your laptop to a live server on AWS, from first principles.',
      logo: { src: './src/assets/icon.svg', replacesTitle: false },
      favicon: '/favicon.svg',
      social: [{ icon: 'github', label: 'GitHub', href: `https://github.com/${GITHUB_USER}/${REPO}` }],
      customCss: [
        '@fontsource-variable/inter',
        '@fontsource-variable/fraunces',
        '@fontsource-variable/jetbrains-mono',
        './src/styles/custom.css',
      ],
      expressiveCode: {
        themes: ['vitesse-dark', 'rose-pine-dawn'],
        styleOverrides: {
          borderRadius: '0.6rem',
          codeFontFamily: "'JetBrains Mono Variable', ui-monospace, monospace",
          codeBackground: 'var(--pe-code-bg)',
          frames: { editorBackground: 'var(--pe-code-bg)', terminalBackground: 'var(--pe-code-bg)' },
        },
      },
      head: [
        // Apply the remembered sidebar state before first paint (no flash).
        {
          tag: 'script',
          content:
            "try{if(localStorage.getItem('pe-sidebar')==='collapsed')document.documentElement.dataset.sidebar='collapsed'}catch(e){}",
        },
        { tag: 'script', attrs: { type: 'module' }, content: mermaidScript },
      ],
      // No right-hand sidebar: an inline "On this page" list sits under each title instead.
      tableOfContents: false,
      components: { PageTitle: './src/components/PageTitle.astro' },
      lastUpdated: true,
      sidebar: [
        {
          label: 'Start here',
          items: [
            { label: 'How this course works', slug: 'start/overview' },
            { label: 'The map', slug: 'start/map' },
          ],
        },
        { label: 'Lessons', items: [{ autogenerate: { directory: 'lessons' } }] },
        { label: 'Reference', items: [{ autogenerate: { directory: 'reference' } }] },
        { label: 'Junior to senior', items: [{ autogenerate: { directory: 'road' } }] },
        { label: 'Phase 1 · Linux, properly', collapsed: true, items: [{ autogenerate: { directory: 'platform/p01-linux' } }] },
        // { label: 'Phase 2 · Networks for operators', collapsed: true, items: [{ autogenerate: { directory: 'platform/p02-networks' } }] },  // uncomment when its first session lands
        // { label: 'Phase 3 · Go for platform work', collapsed: true, items: [{ autogenerate: { directory: 'platform/p03-go' } }] },  // uncomment when its first session lands
        // { label: 'Phase 4 · Containers from scratch', collapsed: true, items: [{ autogenerate: { directory: 'platform/p04-containers' } }] },  // uncomment when its first session lands
        // { label: 'Phase 5 · Delivery pipelines', collapsed: true, items: [{ autogenerate: { directory: 'platform/p05-delivery' } }] },  // uncomment when its first session lands
        // { label: 'Phase 6 · Infrastructure as code', collapsed: true, items: [{ autogenerate: { directory: 'platform/p06-iac' } }] },  // uncomment when its first session lands
        // { label: 'Phase 7 · Kubernetes', collapsed: true, items: [{ autogenerate: { directory: 'platform/p07-kubernetes' } }] },  // uncomment when its first session lands
        // { label: 'Phase 8 · GitOps', collapsed: true, items: [{ autogenerate: { directory: 'platform/p08-gitops' } }] },  // uncomment when its first session lands
        // { label: 'Phase 9 · Observability', collapsed: true, items: [{ autogenerate: { directory: 'platform/p09-observability' } }] },  // uncomment when its first session lands
        // { label: 'Phase 10 · Reliability', collapsed: true, items: [{ autogenerate: { directory: 'platform/p10-reliability' } }] },  // uncomment when its first session lands
        // { label: 'Phase 11 · Security', collapsed: true, items: [{ autogenerate: { directory: 'platform/p11-security' } }] },  // uncomment when its first session lands
        // { label: 'Phase 12 · Platform as a product', collapsed: true, items: [{ autogenerate: { directory: 'platform/p12-product' } }] },  // uncomment when its first session lands
        // { label: 'Phase 13 · Cost and scale', collapsed: true, items: [{ autogenerate: { directory: 'platform/p13-cost' } }] },  // uncomment when its first session lands
        // { label: 'Phase 14 · Senior craft', collapsed: true, items: [{ autogenerate: { directory: 'platform/p14-craft' } }] },  // uncomment when its first session lands
      ],
    }),
  ],
});
