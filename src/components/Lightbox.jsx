import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Maximize2, Minimize2, X, ZoomIn, ZoomOut } from 'lucide-react'
import GlassModal from './GlassModal'
import { NO_MOTION } from '../lib/motionPrefs'

const ZOOMS = [1, 1.75, 2.75]

function CtrlButton({ label, onClick, children, disabled }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className="glass-dark grid size-11 place-items-center rounded-full text-white transition hover:bg-white/20 disabled:opacity-35"
    >
      {children}
    </button>
  )
}

/**
 * Full-screen image viewer.
 * items: [{ src, alt, caption?, w?, h? }]
 * Keyboard: ← → navigate, + − zoom, F fullscreen, Esc close.
 */
export default function Lightbox({ items, index, onClose, onIndexChange }) {
  const open = index !== null && index !== undefined && index >= 0
  const [zoom, setZoom] = useState(0)
  const [dir, setDir] = useState(0)
  const [isFs, setIsFs] = useState(false)
  const containerRef = useRef(null)
  const item = open ? items[index] : null
  const many = items.length > 1

  useEffect(() => setZoom(0), [index])

  useEffect(() => {
    const onFs = () => setIsFs(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', onFs)
    return () => document.removeEventListener('fullscreenchange', onFs)
  }, [])

  const close = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen?.()
    onClose()
  }, [onClose])

  const go = useCallback(
    (step) => {
      if (!many) return
      setDir(step)
      onIndexChange((index + step + items.length) % items.length)
    },
    [index, items.length, many, onIndexChange],
  )

  const toggleFs = () => {
    if (document.fullscreenElement) document.exitFullscreen?.()
    else containerRef.current?.requestFullscreen?.().catch(() => {})
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') go(1)
    else if (e.key === 'ArrowLeft') go(-1)
    else if (e.key === '+' || e.key === '=') setZoom((z) => Math.min(z + 1, ZOOMS.length - 1))
    else if (e.key === '-') setZoom((z) => Math.max(z - 1, 0))
    else if (e.key.toLowerCase() === 'f') toggleFs()
  }

  const zoomed = zoom > 0
  const canFs = typeof document !== 'undefined' && document.fullscreenEnabled

  return (
    <GlassModal open={open} onClose={close} label="Image viewer" onKeyDown={onKeyDown} containerRef={containerRef}>
      {item && (
        <div className="pointer-events-none relative flex h-full flex-col">
          {/* Top bar */}
          <div className="pointer-events-auto flex items-center justify-between gap-3 p-3 sm:p-5">
            <p className="glass-dark rounded-full px-4 py-2 text-xs font-semibold tracking-wide text-white/90" aria-live="polite">
              {index + 1} / {items.length}
            </p>
            <div className="flex items-center gap-2">
              <CtrlButton label="Zoom out" onClick={() => setZoom((z) => Math.max(z - 1, 0))} disabled={!zoomed}>
                <ZoomOut className="size-5" />
              </CtrlButton>
              <CtrlButton label="Zoom in" onClick={() => setZoom((z) => Math.min(z + 1, ZOOMS.length - 1))} disabled={zoom === ZOOMS.length - 1}>
                <ZoomIn className="size-5" />
              </CtrlButton>
              {canFs && (
                <CtrlButton label={isFs ? 'Exit fullscreen' : 'Fullscreen'} onClick={toggleFs}>
                  {isFs ? <Minimize2 className="size-5" /> : <Maximize2 className="size-5" />}
                </CtrlButton>
              )}
              <button
                type="button"
                data-autofocus
                onClick={close}
                aria-label="Close image viewer"
                className="grid size-11 place-items-center rounded-full bg-white text-navy shadow-lg transition hover:bg-mist"
              >
                <X className="size-5" />
              </button>
            </div>
          </div>

          {/* Stage */}
          <div className={`pointer-events-auto relative min-h-0 flex-1 ${zoomed ? 'overflow-auto' : 'overflow-hidden'}`}>
            <AnimatePresence initial={NO_MOTION ? false : (false)} custom={dir} mode="popLayout">
              <motion.div
                key={item.src}
                custom={dir}
                className={zoomed ? 'p-4' : 'flex h-full items-center justify-center px-3 sm:px-20'}
                initial={NO_MOTION ? false : ({ opacity: 0, x: dir * 60 })}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dir * -60 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                drag={!zoomed && many ? 'x' : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.25}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -70) go(1)
                  else if (info.offset.x > 70) go(-1)
                }}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  draggable={false}
                  onDoubleClick={() => setZoom((z) => (z ? 0 : 1))}
                  className={
                    zoomed
                      ? 'mx-auto block max-w-none rounded-xl bg-white'
                      : 'max-h-full max-w-full rounded-2xl object-contain shadow-2xl select-none'
                  }
                  style={zoomed ? { width: `${ZOOMS[zoom] * 100}%`, minWidth: `${ZOOMS[zoom] * 320}px` } : undefined}
                />
              </motion.div>
            </AnimatePresence>

            {many && !zoomed && (
              <>
                <div className="absolute left-3 top-1/2 hidden -translate-y-1/2 sm:block">
                  <CtrlButton label="Previous image" onClick={() => go(-1)}>
                    <ChevronLeft className="size-6" />
                  </CtrlButton>
                </div>
                <div className="absolute right-3 top-1/2 hidden -translate-y-1/2 sm:block">
                  <CtrlButton label="Next image" onClick={() => go(1)}>
                    <ChevronRight className="size-6" />
                  </CtrlButton>
                </div>
              </>
            )}
          </div>

          {/* Caption + mobile nav */}
          <div className="pointer-events-auto flex items-center justify-center gap-3 p-4 sm:p-6">
            {many && (
              <span className="sm:hidden">
                <CtrlButton label="Previous image" onClick={() => go(-1)}>
                  <ChevronLeft className="size-5" />
                </CtrlButton>
              </span>
            )}
            <p className="max-w-2xl text-center text-sm leading-relaxed text-white/80">{item.caption || item.alt}</p>
            {many && (
              <span className="sm:hidden">
                <CtrlButton label="Next image" onClick={() => go(1)}>
                  <ChevronRight className="size-5" />
                </CtrlButton>
              </span>
            )}
          </div>
        </div>
      )}
    </GlassModal>
  )
}
