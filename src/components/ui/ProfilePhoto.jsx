import { useTranslation } from 'react-i18next'
import { FiUser } from 'react-icons/fi'

const PHOTO_SRC = null

export default function ProfilePhoto() {
  const { t } = useTranslation()

  if (!PHOTO_SRC) {
    return (
      <div
        aria-hidden="true"
        className="flex aspect-square w-full items-center justify-center rounded-2xl border-2 border-dashed border-neutral-600 bg-neutral-800 text-neutral-500"
      >
        <FiUser className="size-1/4" />
      </div>
    )
  }

  return (
    <img
      src={PHOTO_SRC}
      alt={t('hero.photoAlt')}
      width={512}
      height={512}
      className="border-border aspect-square w-full rounded-2xl border object-cover"
    />
  )
}
