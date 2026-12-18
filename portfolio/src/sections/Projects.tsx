import MagicBento, { type MagicBentoItem } from '../components/MagicBento'
import { HUGGINGFACE_PROJECTS } from '../content'

const [QWEN_PROJECT, FLORENCE_PROJECT] = HUGGINGFACE_PROJECTS

function HuggingFaceCollaboration() {
  return (
    <div className="projects-collab magic-bento__well">
      <a
        className="projects-collab__card magic-bento__tile"
        href={FLORENCE_PROJECT.url}
        target="_blank"
        rel="noopener noreferrer"
      >
        <span className="projects-collab__head">
          <span className="projects-collab__kind">
            <span className="projects-collab__dot" aria-hidden="true" />
            Hugging Face Space
          </span>
          <span className="projects-collab__arrow" aria-hidden="true">
            ↗
          </span>
        </span>
        <span className="projects-collab__metric">
          <span className="projects-collab__metric-value">ZeroGPU</span>
          <span className="projects-collab__metric-note">Gradio</span>
        </span>
        <span className="projects-collab__copy">
          <span className="projects-collab__title">Florence2 UI Grounding</span>
          <span className="projects-collab__desc">Interactive Gradio app for object detection</span>
        </span>
        <span className="projects-collab__tags">
          <span className="projects-collab__tag">Object Detection</span>
          <span className="projects-collab__tag">BBoxes</span>
        </span>
      </a>

      <a
        className="projects-collab__card magic-bento__tile"
        href={QWEN_PROJECT.url}
        target="_blank"
        rel="noopener noreferrer"
      >
        <span className="projects-collab__head">
          <span className="projects-collab__kind">
            <span className="projects-collab__dot" aria-hidden="true" />
            Hugging Face Model
          </span>
          <span className="projects-collab__arrow" aria-hidden="true">
            ↗
          </span>
        </span>
        <span className="projects-collab__metric">
          <span className="projects-collab__metric-value">95.11%</span>
          <span className="projects-collab__metric-note">IoU</span>
        </span>
        <span className="projects-collab__copy">
          <span className="projects-collab__title">Qwen2.5-VL SFT</span>
          <span className="projects-collab__desc">UI grounding adapter · 100% valid JSON</span>
        </span>
        <span className="projects-collab__tags">
          <span className="projects-collab__tag">QLoRA</span>
          <span className="projects-collab__tag">JSON</span>
        </span>
      </a>
    </div>
  )
}

const PROJECT_ITEMS: MagicBentoItem[] = [
  {
    id: 'qwen-sft',
    title: 'Qwen2.5-VL SFT',
    description: 'UI grounding adapter · 100% valid JSON',
    visual: 'analytics',
    visualProps: { value: '95.11%', note: 'IoU', interactive: false },
    href: QWEN_PROJECT.url,
    target: '_blank',
    rel: 'noopener noreferrer',
  },
  {
    id: 'model-efficiency',
    title: 'Model Efficiency',
    description: '41 → 30 tokens · 14.1% faster',
    visual: 'dashboard',
    visualProps: { value: '-26.8%', note: 'Tokens' },
  },
  {
    id: 'hf-collaboration',
    title: 'Collaboration',
    description: 'Florence2 & Qwen2.5-VL on Hugging Face',
    visual: <HuggingFaceCollaboration />,
    visualIsInteractive: true,
    colSpan: 2,
    rowSpan: 2,
  },
  {
    id: 'automation-tool',
    title: 'Automation Tool',
    description: 'Python workflows for AI & backend ops',
    visual: 'automation',
    visualProps: {
      trigger: 'Run pipeline',
      hash: 'qwen-sft',
      steps: [
        { label: 'Validate', time: 'Pydantic' },
        { label: 'Fine-Tune', time: 'QLoRA' },
        { label: 'Quantize', time: '4-bit' },
        { label: 'Deploy', time: 'FastAPI' },
      ],
    },
    colSpan: 2,
    rowSpan: 2,
  },
  {
    id: 'openclaw',
    title: 'OpenClaw Gateway',
    description: 'Terminal gateway with real-time logs',
    visual: 'integration',
  },
  {
    id: 'django-api',
    title: 'Django API',
    description: 'PostgreSQL REST APIs with auth',
    visual: 'security',
    visualProps: { labels: ['JWT Auth', 'Rate Limit'] },
  },
]

export function Projects() {
  return (
    <section className="destination" data-dest="projects" aria-labelledby="projects-title">
      <span className="sector-tag reveal">03 · PROJECTS</span>
      <div className="dest-inner">
        <h2 id="projects-title" className="section-title reveal">
          Systems built
        </h2>

        <MagicBento
          items={PROJECT_ITEMS}
          columns={4}
          rowHeight={200}
          gap={12}
          radius={20}
          enableBorderGlow={false}
          enableSpotlight
          spotlightRadius={300}
          clickEffect={false}
          enableStars={false}
          particleCount={24}
          enableTilt={false}
          enableMagnetism={false}
          textAutoHide
          intro
          className="projects-bento"
        />
      </div>
    </section>
  )
}
