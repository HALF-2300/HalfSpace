'use client'

import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { find, prepare, type SearchEntry } from '@/lib/search'

const T = {
  en: { label: 'Search HalfSPACE', hint: 'Search planets, stars, questions, games…', close: 'Close', none: 'Nothing found. Try another word, or fewer of them.', try: 'Try', ideas: ['Mars', 'black hole', 'eclipse', 'gravity', 'how old is the universe'], kinds: { topic: 'Topic', question: 'Question', do: 'To do', page: 'Page' }, loading: 'Loading…', failed: 'Search couldn’t load. Check your connection and try again.', count: (n: number) => `${n} result${n === 1 ? '' : 's'}` },
  ar: { label: 'ابحث في HalfSPACE', hint: 'ابحث عن كوكب أو نجم أو سؤال أو لعبة…', close: 'إغلاق', none: 'لا نتائج. جرّب كلمة أخرى أو كلمات أقل.', try: 'جرّب', ideas: ['المريخ', 'ثقب أسود', 'الجاذبية', 'عمر الكون', 'القمر'], kinds: { topic: 'موضوع', question: 'سؤال', do: 'نشاط', page: 'صفحة' }, loading: 'جارٍ التحميل…', failed: 'تعذّر تحميل البحث. تحقق من الاتصال وحاول من جديد.', count: (n: number) => `عدد النتائج: ${n}` },
  es: { label: 'Buscar en HalfSPACE', hint: 'Busca planetas, estrellas, preguntas, juegos…', close: 'Cerrar', none: 'No hay resultados. Prueba otra palabra, o menos palabras.', try: 'Prueba', ideas: ['Marte', 'agujero negro', 'eclipse', 'gravedad', 'edad del universo'], kinds: { topic: 'Tema', question: 'Pregunta', do: 'Actividad', page: 'Página' }, loading: 'Cargando…', failed: 'No se pudo cargar la búsqueda. Comprueba la conexión e inténtalo de nuevo.', count: (n: number) => `${n} resultado${n === 1 ? '' : 's'}` },
  zh: { label: '搜索 HalfSPACE', hint: '搜索行星、恒星、问题、游戏…', close: '关闭', none: '没有结果。换一个词，或少用几个词。', try: '试试', ideas: ['火星', '黑洞', '食', '引力', '宇宙年龄'], kinds: { topic: '主题', question: '问题', do: '活动', page: '页面' }, loading: '加载中…', failed: '搜索未能加载。请检查网络后重试。', count: (n: number) => `${n} 条结果` },
}

export default function SearchModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const path = usePathname() ?? '/'
  const lang = path.startsWith('/ar') ? 'ar' : path.startsWith('/es') ? 'es' : path.startsWith('/zh') ? 'zh' : 'en'
  const t = T[lang]
  const router = useRouter()
  const dialog = useRef<HTMLDialogElement>(null)
  const [query, setQuery] = useState('')
  const [at, setAt] = useState(0)
  const [entries, setEntries] = useState<{ lang: string; list: SearchEntry[] } | 'failed' | null>(null)
  const loaded = entries !== 'failed' && entries?.lang === lang ? entries.list : null
  const index = useMemo(() => (loaded ? prepare(loaded) : null), [loaded])
  const results = useMemo(() => (index ? find(index, query) : []), [index, query])

  // A real dialog: the browser keeps the focus inside, closes on Escape, and gives the focus back.
  useEffect(() => {
    if (isOpen && !dialog.current?.open) dialog.current?.showModal()
    if (!isOpen && dialog.current?.open) dialog.current.close()
    if (!isOpen) setQuery('')
  }, [isOpen])
  useEffect(() => {
    if (!isOpen || loaded) return
    setEntries(null)
    fetch(`/data/search-${lang}.json`)
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error(String(response.status)))))
      .then((list: SearchEntry[]) => setEntries({ lang, list }))
      .catch(() => setEntries('failed'))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, lang])
  useEffect(() => setAt(0), [query])

  const keys = (e: React.KeyboardEvent) => {
    // Chrome would only clear the box on the first Escape.
    if (e.key === 'Escape') {
      e.preventDefault()
      onClose()
    }
    if (!results.length) return
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      const next = (at + (e.key === 'ArrowDown' ? 1 : results.length - 1)) % results.length
      setAt(next)
      document.getElementById(`found-${next}`)?.scrollIntoView({ block: 'nearest' })
    } else if (e.key === 'Enter') {
      e.preventDefault()
      onClose()
      router.push(results[at].href)
    }
  }
  return (
    <dialog
      ref={dialog}
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      aria-label={t.label}
      onClose={onClose}
      onClick={(e) => e.target === dialog.current && onClose()}
      className="m-0 mx-auto mt-[8vh] max-h-[84vh] w-[min(42rem,calc(100vw-1.5rem))] max-w-none overflow-hidden rounded-2xl border border-purple-300/40 bg-[#0d1130] p-0 text-white shadow-2xl backdrop:bg-black/75"
    >
      {isOpen && (
        <div className="flex max-h-[84vh] flex-col">
          <div className="flex items-center gap-2 border-b border-white/15 p-3">
            <input
              autoFocus
              type="search"
              role="combobox"
              aria-expanded={results.length > 0}
              aria-controls="found"
              aria-activedescendant={results.length ? `found-${at}` : undefined}
              aria-label={t.label}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={keys}
              placeholder={t.hint}
              enterKeyHint="search"
              autoComplete="off"
              className="min-h-12 w-full min-w-0 flex-1 rounded-xl bg-white/10 px-4 text-lg text-white placeholder-gray-300 outline-none focus-visible:ring-2 focus-visible:ring-purple-300"
            />
            <button type="button" onClick={onClose} className="min-h-12 rounded-xl px-4 font-medium text-gray-100 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white">{t.close}</button>
          </div>
          <div className="overflow-y-auto p-2">
            <p role="status" className={results.length ? 'sr-only' : 'px-3 py-4 text-gray-200 empty:hidden'}>
              {entries === 'failed' ? t.failed : !query.trim() ? '' : !index ? t.loading : results.length ? t.count(results.length) : t.none}
            </p>
            {!query.trim() && entries !== 'failed' && (
              <div className="flex flex-wrap items-center gap-2 p-3">
                <span className="text-gray-200">{t.try}:</span>
                {t.ideas.map((idea) => <button key={idea} type="button" onClick={() => setQuery(idea)} className="min-h-11 rounded-full border border-white/25 px-4 text-gray-100 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white">{idea}</button>)}
              </div>
            )}
            <ul id="found" role="listbox" aria-label={t.label}>
              {results.map((result, i) => (
                <li key={result.href} id={`found-${i}`} role="option" aria-selected={i === at}>
                  <Link href={result.href} onClick={onClose} onMouseEnter={() => setAt(i)} tabIndex={-1} className={`block rounded-xl px-3 py-3 ${i === at ? 'bg-purple-600/50' : ''}`}>
                    <span className="flex items-baseline justify-between gap-3">
                      <span className="font-semibold text-white">{result.title}</span>
                      <span className="shrink-0 text-xs text-gray-200">{t.kinds[result.kind]}</span>
                    </span>
                    <span className="mt-0.5 line-clamp-2 text-sm leading-relaxed text-gray-200">{result.about}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </dialog>
  )
}
