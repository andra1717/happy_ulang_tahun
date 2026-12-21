'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import TextSection from '@/components/common/TextSection'

export default function Thanks() {
  const answers = ['Iya, suka banget', 'Iya, sangat suka'] as const
  const [answer, setAnswer] = useState<(typeof answers)[number] | null>(null)
  const [isAlertOpen, setIsAlertOpen] = useState(false)
  const [isSurpriseOpen, setIsSurpriseOpen] = useState(false)
  const loveEmojis = [
    { emoji: '💖', left: '8%', delay: 0 },
    { emoji: '💕', left: '22%', delay: 0.3 },
    { emoji: '✨', left: '36%', delay: 0.6 },
    { emoji: '💗', left: '50%', delay: 0.15 },
    { emoji: '🎉', left: '64%', delay: 0.45 },
    { emoji: '❤️', left: '78%', delay: 0.75 },
    { emoji: '💝', left: '92%', delay: 0.2 },
  ]

  return (
    <div className="flex min-h-[calc(100vh-12rem)] flex-col items-center justify-center gap-6 xl:px-64">
      <TextSection icon="🙏" text="Thanks" classNames="text-center" />
      <button
        type="button"
        aria-haspopup="dialog"
        aria-expanded={isAlertOpen}
        aria-controls="like-alert"
        onClick={() => {
          setAnswer(null)
          setIsSurpriseOpen(false)
          setIsAlertOpen(true)
        }}
        className="flex w-full max-w-xl items-center justify-center gap-2 rounded-xl border-2 border-black-primary bg-white px-5 py-5 text-center text-xl font-bold text-black-primary shadow-button shadow-black-primary transition-all hover:bg-yellow-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black-primary md:text-3xl"
      >
        <span className="text-3xl md:text-4xl" aria-hidden="true">
          💖
        </span>
        <span>Apakah kamu suka dengan ini?</span>
      </button>
      {answer && (
        <p
          className="text-center font-semibold text-black-primary"
          role="status"
        >
          Kamu menjawab: {answer} 💖
        </p>
      )}
      {isAlertOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4"
          onClick={(event) => {
            if (event.target === event.currentTarget) setIsAlertOpen(false)
          }}
        >
          <div
            id="like-alert"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="like-alert-title"
            onKeyDown={(event) => {
              if (event.key === 'Escape') setIsAlertOpen(false)
            }}
            className="w-full max-w-sm rounded-2xl border-2 border-black-primary bg-white p-6 text-center shadow-image-card"
          >
            <h2
              id="like-alert-title"
              className="mb-5 text-xl font-bold text-black-primary"
            >
              Pilih jawabanmu
            </h2>
            <div className="flex flex-col gap-3">
              {answers.map((option, index) => (
                <button
                  key={option}
                  type="button"
                  autoFocus={index === 0}
                  onClick={() => {
                    setAnswer(option)
                    setIsAlertOpen(false)
                    setIsSurpriseOpen(true)
                  }}
                  className="rounded-xl border-2 border-black-primary bg-yellow-primary px-4 py-3 font-semibold text-black-primary shadow-button-card transition-all hover:scale-105 hover:bg-orange-primary"
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
      <AnimatePresence>
        {isSurpriseOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] flex items-center justify-center overflow-hidden bg-black/40 p-4"
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                setIsSurpriseOpen(false)
              }
            }}
          >
            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
              {loveEmojis.map(({ emoji, left, delay }, index) => (
                <motion.span
                  key={`${emoji}-${index}`}
                  initial={{ y: 80, opacity: 0, scale: 0.5 }}
                  animate={{
                    y: -800,
                    opacity: [0, 1, 1, 0],
                    scale: [0.5, 1.2, 0.9],
                    rotate: [0, 18, -18],
                  }}
                  transition={{ duration: 3, delay, ease: 'easeOut' }}
                  className="absolute bottom-0 text-4xl md:text-6xl"
                  style={{ left }}
                >
                  {emoji}
                </motion.span>
              ))}
            </div>
            <motion.div
              initial={{ scale: 0.5, rotate: -8, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 180, damping: 14 }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="surprise-title"
              className="relative w-full max-w-sm rounded-2xl border-4 border-black-primary bg-white p-7 text-center shadow-image-card"
            >
              <p className="mb-2 text-5xl" aria-hidden="true">
                🎉💖
              </p>
              <h2
                id="surprise-title"
                className="mb-3 text-3xl font-bold text-black-primary"
              >
                Surprise!
              </h2>
              <p className="mb-6 font-semibold text-black-primary">
                {answer}! mamas ganteng banget deh! 💕
              </p>
              <button
                type="button"
                onClick={() => setIsSurpriseOpen(false)}
                className="rounded-xl border-2 border-black-primary bg-yellow-primary px-5 py-2 font-semibold text-black-primary shadow-button-card transition-all hover:bg-orange-primary"
              >
                Tutup
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
