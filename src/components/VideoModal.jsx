import { useEffect, useRef } from 'react'

// Portrait (9:16) video player in a modal. The <video> element is only mounted
// while the modal is open, and uses preload="none", so the video file is not
// downloaded until the visitor presses play. No autoplay.
export default function VideoModal({ video, title, onClose }) {
  const dialogRef = useRef(null)
  const closeRef = useRef(null)

  useEffect(() => {
    const previouslyFocused = document.activeElement
    closeRef.current?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab') {
        // Keep focus inside the dialog.
        const focusables = dialogRef.current.querySelectorAll('button, video, a[href]')
        if (!focusables.length) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.body.classList.add('modal-open')
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      document.body.classList.remove('modal-open')
      if (previouslyFocused && previouslyFocused.focus) previouslyFocused.focus()
    }
  }, [onClose])

  return (
    <div className="video-modal" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div
        ref={dialogRef}
        className="video-dialog"
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        <button ref={closeRef} type="button" className="video-close" onClick={onClose}>
          <span aria-hidden="true">×</span>
          <span className="sr-only">Close video</span>
        </button>
        <video
          className="video-player"
          controls
          playsInline
          preload="none"
          poster={video.poster}
          width={video.width}
          height={video.height}
          aria-label={video.label}
        >
          <source src={video.src} type="video/mp4" />
          Your browser does not support embedded video.
        </video>
      </div>
    </div>
  )
}
