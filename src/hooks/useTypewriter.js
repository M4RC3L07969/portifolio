import { useEffect, useMemo, useState } from 'react'

export function useTypewriter(
  phrases,
  { typingSpeed = 55, deletingSpeed = 30, pause = 1500 } = {},
) {
  const items = useMemo(() => (Array.isArray(phrases) ? phrases : []), [phrases])
  const itemsKey = items.join(' | ')

  const [renderedKey, setRenderedKey] = useState(itemsKey)
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [text, setText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  if (renderedKey !== itemsKey) {
    setRenderedKey(itemsKey)
    setPhraseIndex(0)
    setText('')
    setIsDeleting(false)
  }

  useEffect(() => {
    const current = items[phraseIndex]
    if (current === undefined) return

    if (!isDeleting) {
      if (text === current) {
        const timeout = setTimeout(() => setIsDeleting(true), pause)
        return () => clearTimeout(timeout)
      }

      const timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), typingSpeed)
      return () => clearTimeout(timeout)
    }

    const timeout = setTimeout(() => {
      if (text.length <= 1) {
        setText('')
        setIsDeleting(false)
        setPhraseIndex((index) => (index + 1) % items.length)
        return
      }

      setText(current.slice(0, text.length - 1))
    }, deletingSpeed)

    return () => clearTimeout(timeout)
  }, [text, isDeleting, phraseIndex, items, typingSpeed, deletingSpeed, pause])

  return text
}
