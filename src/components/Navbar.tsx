'use client'

import { usePathname, useRouter } from 'next/navigation'
import { animatePageOut } from '@/utils/animation/animatePage'

const pages = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/project', label: 'Project' },
  { href: '/resume', label: 'Resume' },
  { href: '/contact', label: 'Contact' },
] as const

export default function Navbar() {
  const pathName = usePathname()
  const router = useRouter()
  const currentIndex = pages.findIndex((page) => page.href === pathName)
  const previousPage = currentIndex > 0 ? pages[currentIndex - 1] : undefined
  const nextPage =
    currentIndex >= 0 && currentIndex < pages.length - 1
      ? pages[currentIndex + 1]
      : undefined

  const buttonClass =
    'rounded-xl border-2 border-black-primary px-5 py-2 font-semibold text-black-primary shadow-button-card transition-all hover:bg-orange-primary disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-white'

  return (
    <nav
      aria-label="Navigasi halaman"
      className="sticky top-0 z-30 flex items-center justify-center bg-transparent px-5 py-3 md:py-5"
    >
      <div className="flex items-center gap-4">
        <button
          type="button"
          disabled={!previousPage}
          onClick={() => {
            if (previousPage) animatePageOut(previousPage.href, router)
          }}
          className={buttonClass}
        >
          ← Back
        </button>
        <button
          type="button"
          disabled={!nextPage}
          onClick={() => {
            if (nextPage) animatePageOut(nextPage.href, router)
          }}
          className={buttonClass}
        >
          Next →
        </button>
      </div>
    </nav>
  )
}
