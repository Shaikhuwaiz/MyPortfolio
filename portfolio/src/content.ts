export const PROFILE = {
  name: 'Owaiz Shaikh',
  role: 'Backend Developer',
  email: 'sheikhuwai@gmail.com',
  github: 'https://github.com/Shaikhuwaiz',
} as const

export const NAV_DESTS = [
  { key: 'home', label: 'Home', index: '01' },
  { key: 'about', label: 'About', index: '02' },
  { key: 'projects', label: 'Projects', index: '03' },
  { key: 'contact', label: 'Contact', index: '04' },
] as const

export type DestKey = (typeof NAV_DESTS)[number]['key']

export const ABOUT_LINES = [
  "I'm a backend-focused developer working primarily with Python. I build scalable APIs, design clean system architectures, and focus on performance and reliability.",
  'My work revolves around Django, PostgreSQL, and building systems that are simple, efficient, and maintainable.',
] as const

export const FOCUS_AREAS = [
  'Python',
  'Django',
  'PostgreSQL',
  'REST APIs',
  'System Design',
  'Reliability',
] as const

export const HUGGINGFACE_PROJECTS = [
  {
    title: 'Qwen2.5-VL-3B-UI-Grounding-SFT',
    kind: 'Hugging Face Model',
    type: 'Fine-tuned Image-Text-to-Text vision-language model for UI grounding',
    url: 'https://huggingface.co/OwaizShaikh/Qwen2.5-VL-3B-UI-Grounding-SFT',
    points: [
      'Fine-tuned Qwen2.5-VL-3B-Instruct with 4-bit QLoRA SFT to return strict UI bounding-box JSON (`bbox` + `label`).',
      'Achieved 100% valid JSON and schema compliance, with 95.11% mean IoU on the held-out synthetic UI set.',
      'Cut output tokens by 26.8% (41 → 30 per query) and improved average inference latency by 14.1% over the base model.',
    ],
  },
  {
    title: 'Florence2 UI Grounding',
    kind: 'Hugging Face Space',
    type: 'Interactive vision app for object detection and bounding-box grounding',
    url: 'https://huggingface.co/spaces/OwaizShaikh/florence2-ui-grounding',
    points: [
      'Built an interactive Gradio app around Microsoft Florence-2-base on Hugging Face ZeroGPU for UI and image grounding.',
      'Implemented two grounding modes—object detection and dense region captioning—to locate elements in uploaded screenshots.',
      'Generated annotated bounding-box overlays alongside raw coordinate JSON for instant visual inspection.',
    ],
  },
] as const

export const OTHER_PROJECTS = [
  { title: 'OpenClaw Gateway', desc: 'Terminal-based system with real-time logs.' },
  { title: 'Django API', desc: 'Scalable backend APIs with auth.' },
  { title: 'Automation Tool', desc: 'Python scripts to reduce manual work.' },
] as const