import { useTypewriter } from '../hooks/useTypewriter'

const phrases = [
  'Information Systems student',
  'Backend & APIs with Python',
  'Learning by building, not by watching',
  'Currently exploring LLMs and RAG',
]

export default function Hero() {
  const typed = useTypewriter(phrases)

  return (
    <section className="mx-auto flex max-w-6xl flex-col items-start justify-center gap-6 px-4 py-28 sm:px-6 md:py-36 lg:px-8">
      <p className="font-mono text-sm text-accent">Olá, eu sou</p>
      <h1 className="text-4xl font-bold sm:text-5xl md:text-6xl">Marcelo Maia</h1>
      <p className="h-7 font-mono text-base text-text-muted sm:text-lg">
        {typed}
        <span className="animate-pulse text-accent">_</span>
      </p>
      <p className="max-w-2xl text-text-muted">
        Estudante de Sistemas de Informação no Rio de Janeiro. Trabalho principalmente com
        backend: Python, APIs e bancos de dados — e ultimamente venho construindo coisas com
        LLMs em cima de dados reais.
      </p>
      <div className="flex flex-wrap gap-4 pt-2">
        <a
          href="#projects"
          className="rounded-md bg-accent px-6 py-3 font-mono text-sm font-medium text-bg transition-opacity hover:opacity-90"
        >
          Ver projetos
        </a>
        <a
          href="#contact"
          className="rounded-md border border-border px-6 py-3 font-mono text-sm font-medium text-text transition-colors hover:border-accent hover:text-accent"
        >
          Contato
        </a>
      </div>
    </section>
  )
}
