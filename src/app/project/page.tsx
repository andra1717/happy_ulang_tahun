import Image from 'next/image'
import TextSection from '@/components/common/TextSection'

const birthdayPhotos = [
  { src: '/dila-gallery-1.jpeg', alt: 'Foto Dila 1' },
  { src: '/dila-gallery-2.jpeg', alt: 'Foto Dila 2' },
  { src: '/dila-gallery-3.jpeg', alt: 'Foto Dila 3' },
  { src: '/dila-gallery-4.jpeg', alt: 'Foto Dila 4' },
]

export default function Project() {
  return (
    <div>
      <TextSection icon="⚒️" text="The baddest baddie in Bengkalis." />
      <div className="my-10 grid grid-cols-2 gap-4 md:grid-cols-4 lg:gap-6">
        {birthdayPhotos.map((photo, index) => (
          <div
            key={photo.src}
            className="relative aspect-[3/4] overflow-hidden rounded-lg border-4 border-black-primary bg-white shadow-image-card duration-150 hover:shadow-button-card hover:shadow-black-primary"
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              loading={index === 0 ? 'eager' : 'lazy'}
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover transition-transform duration-300 hover:scale-105"
            />
          </div>
        ))}
      </div>
    </div>
  )
}
