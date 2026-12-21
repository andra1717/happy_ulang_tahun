'use client'

import TextSection from '@/components/common/TextSection';
import Image from 'next/image';

export default function About() {
  return (
    <section className="text-black-primary">
      <TextSection icon="😎" text="it's More About Dilla." />
      <div className="mx-auto mb-12 mt-8 flex flex-col items-center justify-center md:gap-10 lg:flex-row">
        <div className="profile-photo-background relative aspect-auto h-60 w-60 items-baseline justify-center rounded-3xl border-4 border-black-primary bg-white shadow-image-card shadow-black-primary md:h-96 md:w-1/2 xl:w-96">
          <div className="absolute right-0 flex h-12 w-16 translate-x-8 translate-y-6 items-center justify-center rounded-t-xl rounded-br-xl border-4 border-black-primary bg-orange-primary shadow-image-card shadow-black-primary md:h-16 md:w-20">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8 md:h-12 md:w-12"
              viewBox="0 0 24 24"
            >
              <g
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
              >
                <path
                  strokeDasharray={48}
                  strokeDashoffset={48}
                  d="M17 9v9a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V9z"
                >
                  <animate
                    fill="freeze"
                    attributeName="stroke-dashoffset"
                    dur="0.6s"
                    values="48;0"
                  />
                </path>
                <path
                  strokeDasharray={14}
                  strokeDashoffset={14}
                  d="M17 14H20C20.55 14 21 13.55 21 13V10C21 9.45 20.55 9 20 9H17"
                >
                  <animate
                    fill="freeze"
                    attributeName="stroke-dashoffset"
                    begin="0.6s"
                    dur="0.2s"
                    values="14;28"
                  />
                </path>
              </g>
              <mask id="lineMdCoffeeLoop0">
                <path
                  fill="none"
                  stroke="#fff"
                  strokeWidth={2}
                  d="M8 0c0 2-2 2-2 4s2 2 2 4-2 2-2 4 2 2 2 4M12 0c0 2-2 2-2 4s2 2 2 4-2 2-2 4 2 2 2 4M16 0c0 2-2 2-2 4s2 2 2 4-2 2-2 4 2 2 2 4"
                >
                  <animateMotion
                    calcMode="linear"
                    dur="3s"
                    path="M0 0v-8"
                    repeatCount="indefinite"
                  />
                </path>
              </mask>
              <rect
                width={24}
                height={0}
                y={7}
                fill="currentColor"
                mask="url(#lineMdCoffeeLoop0)"
              >
                <animate
                  fill="freeze"
                  attributeName="y"
                  begin="0.8s"
                  dur="0.6s"
                  values="7;2"
                />
                <animate
                  fill="freeze"
                  attributeName="height"
                  begin="0.8s"
                  dur="0.6s"
                  values="0;5"
                />
              </rect>
            </svg>
          </div>
          <Image
            src={'/dila-birthday.png'}
            alt="Dila"
            width={1000}
            height={1000}
            className="h-full w-full rounded-lg object-cover object-center"
          />
        </div>
        <p className="mt-5 text-center text-base text-secondary-text md:mt-0 md:text-justify lg:w-1/2 xl:text-lg">
          <em>Happy birthday!</em> Semoga di umur yang baru ini, semua{' '}
          <em>goals</em> dan rencana yang lagi kamu kejar bisa berjalan lancar
          dan tercapai satu per satu.{' '}
          <em>You deserve all the good things in life</em>, terutama kesehatan
          yang selalu prima, rezeki yang berkah, dan hari-hari yang penuh tawa.
          <br />
          <br />
          Semoga di umur yang tambah 1 tahun ini, setiap langkah dan usaha yang
          dijalani selalu membuahkan hasil terbaik serta karier atau impiannya
          makin <em>flourishing</em>.{' '}
          <em>
            May your day be filled with joy and laughter, and have a fantastic
            year ahead!
          </em>
          <br />
          <br />
          Jangan terlalu <em>stress</em> sama hal-hal di luar kendali,{' '}
          <em>just enjoy your special day and stay awesome!</em>
        </p>
      </div>
    </section>
  )
}
