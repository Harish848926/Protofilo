import {
  Brain,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Layers,
  MessageSquareCode,
  Network,
  Server,
  Sparkles,
  Terminal,
  Workflow,
} from 'lucide-react'

export function TechIcon({ id, className = 'h-5 w-5' }: { id: string; className?: string }) {
  switch (id) {
    case 'python':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M11.9 2C7.8 2 8.1 3.8 8.1 3.8v1.9h3.9v.6H6.5S3.8 6 3.8 10.1s2.4 4 2.4 4h1.4v-2s-.1-2.4 2.3-2.4h4s2.2.1 2.2-2.2V4.3S16.4 2 11.9 2Zm-2.2 1.3a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6Z"
            fill="currentColor"
            opacity="0.92"
          />
          <path
            d="M12.1 22c4.1 0 3.8-1.8 3.8-1.8v-1.9H12v-.6h5.5s2.7.3 2.7-3.8-2.4-4-2.4-4h-1.4v2s.1 2.4-2.3 2.4h-4s-2.2-.1-2.2 2.2v3.2S7.6 22 12.1 22Zm2.2-1.3a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6Z"
            fill="currentColor"
            opacity="0.65"
          />
        </svg>
      )
    case 'java':
      return <CoffeeCodeIcon className={className} />
    case 'c':
      return <Code2 className={className} />
    case 'cpp':
      return <FileCode2 className={className} />
    case 'javascript':
      return <Terminal className={className} />
    case 'ml':
      return <Brain className={className} />
    case 'dl':
      return <Network className={className} />
    case 'nlp':
      return <MessageSquareCode className={className} />
    case 'genai':
      return <Sparkles className={className} />
    case 'llms':
      return <Cpu className={className} />
    case 'rag':
      return <Workflow className={className} />
    case 'nodejs':
      return <Server className={className} />
    case 'expressjs':
      return <Layers className={className} />
    case 'mongodb':
    case 'mysql':
      return <Database className={className} />
    case 'git':
      return <GitBranch className={className} />
    case 'github':
      return <GithubIcon className={className} />
    case 'vscode':
      return <Code2 className={className} />
    case 'colab':
      return <Sparkles className={className} />
    case 'aws':
      return <Cloud className={className} />
    case 'nvidia':
      return <Cpu className={className} />
    default:
      return <Code2 className={className} />
  }
}

function CoffeeCodeIcon({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
      <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
      <path d="M6 2v3M10 2v3M14 2v3" />
    </svg>
  )
}

export function GithubIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  )
}

export function LinkedinIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  )
}
