import Image from 'next/image'
import TextSection from '@/components/common/TextSection'

export default function Resume() {
  return (
    <div className="flex flex-col items-center justify-center">
      <TextSection icon="📸" text="SO CUTE" />
      <div className="mt-5 flex w-full max-w-[810px] flex-col items-end gap-4 md:mt-10">
        <a
          href="/dilaa.png"
          download="dilaa.png"
          className="flex items-center gap-2 rounded-xl border-2 border-black-primary bg-yellow-primary px-3 py-2 text-sm font-semibold text-black-primary shadow-button shadow-black-primary hover:bg-orange-primary md:px-4 md:py-3 md:text-base"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            className="h-5 w-5"
            aria-hidden="true"
          >
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <path d="m7 10 5 5 5-5M12 15V3" />
          </svg>
          <span>Download foto</span>
        </a>
        <Image
          src="/dilaa.png"
          alt="Foto Dila"
          width={1414}
          height={2000}
          sizes="(max-width: 810px) 100vw, 810px"
          loading="eager"
          className="h-auto w-full max-w-[810px] rounded-xl border-2 border-black-primary object-contain shadow-image-card shadow-black-primary"
        />
      </div>
    </div>
  )
}
