import { Maximize2, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { Locale, ProjectMedia } from '../data/projects'
import { copy } from '../i18n/copy'

type MediaViewerProps = {
  media: ProjectMedia
  locale: Locale
  variant: 'card' | 'gallery'
}

export default function MediaViewer({ media, locale, variant }: MediaViewerProps) {
  const [isOpen, setIsOpen] = useState(false)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const labels = copy[locale].projectDetail

  useEffect(() => {
    const dialog = dialogRef.current
    if (isOpen && dialog && !dialog.open) {
      dialog.showModal()
    }
  }, [isOpen])

  function closeDialog() {
    if (dialogRef.current?.open) {
      dialogRef.current.close()
    }
    setIsOpen(false)
  }

  return (
    <>
      <figure className={`project-media project-media-${variant}`}>
        <button
          className="media-trigger"
          type="button"
          aria-label={`${labels.enlarge}: ${media.caption[locale]}`}
          onClick={() => setIsOpen(true)}
        >
          <img src={media.src} alt={media.alt[locale]} loading="lazy" />
          <span className="media-zoom-icon" aria-hidden="true">
            <Maximize2 size={16} />
          </span>
        </button>
        <figcaption>{media.caption[locale]}</figcaption>
      </figure>

      <dialog
        ref={dialogRef}
        className="media-lightbox"
        aria-label={media.caption[locale]}
        onClose={() => setIsOpen(false)}
        onCancel={(event) => {
          event.preventDefault()
          closeDialog()
        }}
        onKeyDown={(event) => {
          if (event.key === 'Escape') {
            event.preventDefault()
            closeDialog()
          }
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeDialog()
        }}
      >
        <div className="media-lightbox-content">
          <button
            className="media-lightbox-close"
            type="button"
            aria-label={labels.closeMedia}
            onClick={closeDialog}
          >
            <X size={20} aria-hidden="true" />
          </button>
          <img src={media.src} alt={media.alt[locale]} />
          <p>{media.caption[locale]}</p>
        </div>
      </dialog>
    </>
  )
}