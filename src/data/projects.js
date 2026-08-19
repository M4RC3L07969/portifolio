export const projects = [
  {
    name: 'diario-oficial-rag',
    status: 'Em andamento',
    description:
      'Question answering sobre diários oficiais do governo brasileiro. O pipeline coleta as publicações, extrai campos estruturados do texto bruto, indexa o conteúdo em um banco vetorial e responde perguntas através de um LLM, citando a publicação de origem.',
    tags: ['Python', 'FastAPI', 'Qdrant', 'Docker'],
    url: 'https://github.com/M4RC3L07969/diario-oficial-rag',
  },
  {
    name: 'Campo Minado',
    status: null,
    description:
      'Implementação completa do Campo Minado em Java com interface Swing, múltiplos níveis de dificuldade, histórico de partidas e sistema de ranking.',
    tags: ['Java', 'Swing', 'OOP'],
    url: 'https://github.com/M4RC3L07969/Campo-minado',
  },
]
