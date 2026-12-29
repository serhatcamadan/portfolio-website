import { useScrollReveal } from '../hooks/useScrollReveal'
import fotoSrc from '../assets/foto.webp'

const DEV = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons'

const SI = 'https://cdn.simpleicons.org'

const skillGroups = [
  {
    label: 'AI / LLM ENGINEERING',
    skills: [
      { name: 'AI Agents' },
      { name: 'Multi-Agent Systems' },
      { name: 'Tool Calling' },
      { name: 'RAG' },
      { name: 'Hybrid Search (BM25 + Vector)' },
      { name: 'Reranking' },
      { name: 'LLM Evaluation' },
      { name: 'Fine-Tuning (LoRA/QLoRA)' },
      { name: 'Prompt Engineering' },
      { name: 'Context Engineering' },
      { name: 'Structured Outputs' },
      { name: 'Prompt-Injection Defense' },
    ],
  },
  {
    label: 'AI TOOLING',
    skills: [
      { name: 'LangGraph',             icon: `${SI}/langgraph/ffffff` },
      { name: 'LangChain',             icon: `${SI}/langchain/ffffff` },
      { name: 'MCP',                   icon: `${SI}/modelcontextprotocol/ffffff` },
      { name: 'Hugging Face',          icon: `${DEV}/huggingface/huggingface-original.svg` },
      { name: 'PyTorch',               icon: `${DEV}/pytorch/pytorch-original.svg` },
      { name: 'llama.cpp' },
      { name: 'Ollama',                icon: `${SI}/ollama/ffffff` },
      { name: 'sentence-transformers' },
      { name: 'PostgreSQL + pgvector', icon: `${DEV}/postgresql/postgresql-original.svg` },
      { name: 'FastAPI',               icon: `${DEV}/fastapi/fastapi-original.svg` },
    ],
  },
  {
    label: 'LANGUAGES',
    skills: [
      { name: 'Python',     icon: `${DEV}/python/python-original.svg` },
      { name: 'TypeScript', icon: `${DEV}/typescript/typescript-original.svg` },
      { name: 'JavaScript', icon: `${DEV}/javascript/javascript-original.svg` },
      { name: 'SQL',        icon: `${DEV}/mysql/mysql-original.svg` },
    ],
  },
  {
    label: 'WEB (FULL-STACK)',
    skills: [
      { name: 'React.js',     icon: `${DEV}/react/react-original.svg` },
      { name: 'Next.js',      icon: `${DEV}/nextjs/nextjs-original.svg` },
      { name: 'Tailwind CSS', icon: `${DEV}/tailwindcss/tailwindcss-original.svg` },
      { name: 'Socket.IO',    icon: `${SI}/socketdotio/ffffff` },
      { name: 'REST APIs' },
    ],
  },
  {
    label: 'DEVOPS & TOOLS',
    skills: [
      { name: 'Docker',         icon: `${DEV}/docker/docker-original.svg` },
      { name: 'Docker Compose', icon: `${DEV}/docker/docker-original.svg` },
      { name: 'Linux VPS',      icon: `${DEV}/linux/linux-original.svg` },
      { name: 'Git',            icon: `${DEV}/git/git-original.svg` },
      { name: 'GitHub Actions', icon: `${SI}/githubactions/2088FF` },
      { name: 'Railway',        icon: `${SI}/railway/ffffff` },
      { name: 'n8n',            icon: `${SI}/n8n/EA4B71` },
    ],
  },
]

export default function About() {
  const { ref, visible } = useScrollReveal()

  return (
    <section
      ref={ref}
      id="about"
      className={`py-section-padding-mobile md:py-section-padding-desktop px-gutter max-w-container-max mx-auto border-t border-outline-variant/20 transition-all duration-1000 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-stack-lg items-center">
        {/* Photo */}
        <div className="md:col-span-5 relative group">
          <div className="aspect-[3/4] sm:aspect-[4/5] overflow-hidden border border-outline-variant/30 rounded-lg">
            <img
              alt="Serhat Camadan"
              loading="lazy"
              width={600}
              height={750}
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
              src={fotoSrc}
            />
          </div>
          <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-secondary-container rounded-full -z-10 opacity-50 blur-2xl hidden sm:block" />
        </div>

        {/* Content */}
        <div className="md:col-span-6 md:col-start-7">
          <h2 className="font-headline-md text-headline-md text-primary mb-stack-md">
            About Me
          </h2>

          <div className="space-y-stack-sm font-body-md text-body-md text-on-surface-variant">
            <p>
              I'm Serhat, an AI Engineer and Computer Engineering graduate from
              Alanya Alaaddin Keykubat University (June 2026). I build LLM systems
              whose outputs can be verified: retrieval and extraction pipelines,
              fine-tuned local models, evidence gates and pre-registered
              evaluations, shipped as live demos on self-hosted infrastructure.
            </p>
            <p>
              A full-stack web background (React, Next.js, TypeScript) lets me
              deliver complete products, not just models.
            </p>
            <p>
              For my graduation project I co-developed SignaTurk, a real-time
              bidirectional translator between Turkish Sign Language and Turkish.
            </p>
          </div>

          <div className="mt-stack-lg space-y-stack-md">
            {skillGroups.map(({ label, skills }) => (
              <div key={label}>
                <span className="font-label-caps text-label-caps text-secondary block mb-2">
                  {label}
                </span>
                <ul className="flex flex-wrap gap-2 font-body-md text-sm text-on-surface">
                  {skills.map(({ name, icon }) => (
                    <li key={name} className="flex items-center gap-1.5 border border-outline-variant/30 rounded-lg px-2.5 py-1">
                      {icon && <img src={icon} alt="" className="w-4 h-4 shrink-0" />}
                      {name}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
