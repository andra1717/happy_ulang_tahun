import React, { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

const CYCLES_PER_LETTER = 3
const SHUFFLE_TIME = 75
const CHARS =
  'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890!@#$%^&*()_+-=[]{}|;:,.<>?/\\'

type Props = {
  children: string
}

const ScrambleText: React.FC<Props> = ({ children }) => {
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const TARGET_TEXT = children

  const [text, setText] = useState(TARGET_TEXT)

  const stopScramble = useCallback(() => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
    setText(TARGET_TEXT)
  }, [TARGET_TEXT])

  const scramble = useCallback(() => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current)
    }
    let pos = 0

    intervalRef.current = setInterval(() => {
      const scrambled = TARGET_TEXT.split('')
        .map((char, index) => {
          if (pos / CYCLES_PER_LETTER > index) {
            return char
          }

          const randomCharIndex = Math.floor(Math.random() * CHARS.length)
          const randomChar = CHARS[randomCharIndex]

          return randomChar
        })
        .join('')

      setText(scrambled)
      pos++

      if (pos >= TARGET_TEXT.length * CYCLES_PER_LETTER) {
        stopScramble()
      }
    }, SHUFFLE_TIME)
  }, [TARGET_TEXT, stopScramble])

  useEffect(() => {
    scramble()
    return () => {
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current)
      }
    }
  }, [scramble])

  return (
    <motion.h1
      whileHover={{
        scale: 1.025,
      }}
      whileTap={{
        scale: 0.975,
      }}
      onMouseEnter={scramble}
      onMouseLeave={stopScramble}
      className="cursor-pointer text-center text-3xl font-bold text-pink-500 md:text-6xl"
    >
      {text}
    </motion.h1>
  )
}

export default ScrambleText
