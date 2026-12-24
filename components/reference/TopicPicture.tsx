import { KINDS, pictureSource, pictureUrl, type Picture } from '@/data/reference/pictures'
import type { Lang } from '@/data/reference/types'

/** A reviewed picture with what it shows, what kind of picture it is, and whose it is. */
export default function TopicPicture({ picture, lang, first = false }: { picture: Picture; lang: Lang; first?: boolean }) {
  return (
    <figure className="overflow-hidden rounded-3xl border border-white/15 bg-black">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={pictureUrl(picture)} alt={picture[lang]} loading={first ? 'eager' : 'lazy'} decoding="async" className="mx-auto block max-h-[26rem] min-h-40 w-full object-contain" />
      <figcaption className="bg-[#0a0e27] px-4 py-3 text-sm leading-relaxed text-gray-200">
        <strong className="font-semibold text-white">{KINDS[picture.kind][lang]}.</strong> {picture[lang]}{' '}
        <a href={pictureSource(picture)} target="_blank" rel="noopener" className="text-gray-300 underline underline-offset-4 hover:text-white">
          <bdi>{picture.credit}</bdi>
        </a>
      </figcaption>
    </figure>
  )
}
