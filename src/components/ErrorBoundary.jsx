import { Component } from 'react'

const messages = {
  en: { title: 'Something went wrong on this page.', action: 'Reload' },
  'pt-BR': { title: 'Alguma coisa quebrou nesta página.', action: 'Recarregar' },
}

export default class ErrorBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error) {
    console.error(error)
  }

  render() {
    if (!this.state.failed) return this.props.children

    const copy = messages[document.documentElement.lang] ?? messages.en

    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center">
        <p className="text-text-muted font-mono text-sm">{copy.title}</p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="bg-accent text-bg rounded-md px-6 py-3 font-mono text-sm font-medium"
        >
          {copy.action}
        </button>
      </div>
    )
  }
}
