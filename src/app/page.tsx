'use client'

import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import Image from 'next/image'
import ScrambleText from '@/components/common/ScrambleText'

export default function Home() {
  const [isCrack, setIsCrack] = useState(0)
  const [animate, setAnimate] = useState(false)
  const constraintsRef = useRef<HTMLDivElement>(null)

  const getImage = (crackValue: number) => {
    if (crackValue < 5) return '/egg.png'
    if (crackValue < 10) return '/hatch.png'
    return '/chicken.png'
  }

  const handleCrack = () => {
    setAnimate(true)
    window.setTimeout(() => setAnimate(false), 500)
    setIsCrack((crack) => crack + 1)
  }

  return (
    <motion.div
      ref={constraintsRef}
      className="flex w-full flex-col items-center justify-center gap-6 lg:flex-row lg:space-x-6"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: 0.8,
          delay: 0.5,
          ease: [0, 0.71, 0.2, 1.01],
        }}
        className="flex w-full max-w-2xl flex-col items-center gap-3 text-black-primary xl:mt-16 xl:items-start 2xl:mt-24"
      >
        <h1 id="scramble" className="text-3xl font-bold md:text-6xl" />
        <ScrambleText>Dila</ScrambleText>
        <h2 className="w-full text-center text-xl font-bold text-pink-500 dark:text-pink-500 md:text-4xl">
          Selamat Ulang Tahun!{' '}
          <span className="hidden w-12 md:inline-block">
            <Image
              src="/wave.gif"
              alt="Birthday greeting"
              width={100}
              height={100}
            />
          </span>
        </h2>
        <h2 className="w-full text-center text-xl font-bold text-pink-500 dark:text-pink-500 md:text-3xl">
          Semoga{' '}
          <TypeAnimation
            sequence={[
              'panjang umur',
              2500,
              'sehat selalu',
              2500,
              'menjadi pribadi yang baik',
              2500,
              'bahagia selalu!',
              2500,
            ]}
            wrapper="span"
            speed={40}
            cursor
            repeat={Infinity}
            style={{ fontSize: '1em', display: 'inline-block' }}
            className="text-pink-500"
          />
        </h2>
      </motion.div>
      <motion.div className="flex w-full justify-center lg:h-full lg:w-80 lg:items-center">
        <motion.img
          drag={isCrack >= 10}
          onClick={handleCrack}
          dragConstraints={constraintsRef}
          src={getImage(isCrack)}
          className={`h-48 w-48 cursor-pointer rounded-xl object-contain sm:h-56 sm:w-56 lg:h-80 lg:w-80 xl:mt-16 ${
            animate && isCrack < 10 ? 'animate-wiggle' : ''
          }`}
          alt="Telur ulang tahun"
          width={400}
          height={400}
        />
      </motion.div>
    </motion.div>
  )
}
