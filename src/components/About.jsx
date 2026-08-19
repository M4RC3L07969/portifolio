const items = [
  {
    label: 'Building',
    text: 'uma API que coleta diários oficiais do governo, extrai dados estruturados do texto bruto e responde perguntas sobre eles através de um LLM.',
  },
  {
    label: 'Learning',
    text: 'async, injeção de dependência e testes em FastAPI.',
  },
  {
    label: 'Exploring',
    text: 'LLMs, RAG e bancos de dados vetoriais.',
  },
  {
    label: 'Goal',
    text: 'minha primeira oportunidade em IA aplicada ou backend orientado a dados.',
  },
]

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-8">
      <h2 className="font-mono text-sm text-accent">01. Sobre mim</h2>
      <p className="mt-4 max-w-3xl text-lg text-text-muted">
        Sou estudante de Sistemas de Informação no Rio de Janeiro. Trabalho principalmente no
        backend: Python, APIs e bancos de dados. Ultimamente venho construindo coisas com LLMs
        em cima de dados reais — dado público costuma ser bagunçado, então a maior parte do
        trabalho acontece antes do modelo entrar em cena. Aprendo construindo projetos e
        descobrindo o que quebra.
      </p>

      <dl className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
        {items.map((item) => (
          <div
            key={item.label}
            className="rounded-lg border border-border bg-surface p-5"
          >
            <dt className="font-mono text-sm font-semibold text-accent">{item.label}</dt>
            <dd className="mt-2 text-sm text-text-muted">{item.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
