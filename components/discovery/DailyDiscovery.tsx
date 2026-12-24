'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import styles from './DailyDiscovery.module.css'
import {
  getDailyFact,
  getDailyJump,
  markFactViewed,
  toggleFavorite,
  isFavorite,
  getDiscoveryStats,
  DailyFact,
  DailyJump
} from '@/lib/dailyDiscovery'
import { markTodayComplete } from '@/lib/cosmicStreak'

type Locale = 'en' | 'ar' | 'es' | 'zh'

interface DailyDiscoveryProps {
  onComplete?: () => void
  showJump?: boolean
  compact?: boolean
  locale?: Locale
}

const COPY = {
  en: {
    loading: "Loading today's discovery...",
    label: "Today's Discovery",
    hide: 'Hide',
    more: 'Learn More',
    mysteryTitle: 'A new cosmic truth awaits',
    mysteryLead: "Tap to reveal today's mind-blowing discovery",
    reveal: 'Reveal Discovery',
    saved: 'Saved',
    save: 'Save',
    share: 'Share',
    copied: 'Copied',
    progress: (viewed: number, total: number) => `${viewed} of ${total} discoveries`,
    jump: "Today's Random Jump",
    blackHole: 'Try the black hole simulator →',
    todayHref: '/today',
    blackHoleHref: '/space/black-hole-lab',
    mini: 'Daily Discovery',
    miniMore: 'Learn more →',
    next: 'Next discovery in',
    time: (h: number, m: number, s: number) => `${h}h ${m}m ${s}s`,
  },
  ar: {
    loading: 'جارٍ تحميل اكتشاف اليوم…',
    label: 'اكتشاف اليوم',
    hide: 'إخفاء',
    more: 'اعرف المزيد',
    mysteryTitle: 'حقيقة كونية جديدة بانتظارك',
    mysteryLead: 'المس لكشف اكتشاف اليوم المذهل',
    reveal: 'اكشف الاكتشاف',
    saved: 'محفوظ',
    save: 'احفظ',
    share: 'شارك',
    copied: 'نُسخ',
    progress: (viewed: number, total: number) => `${viewed} من ${total} اكتشافًا`,
    jump: 'قفزة اليوم العشوائية',
    blackHole: '← جرّب محاكي الثقب الأسود',
    todayHref: '/ar/today',
    blackHoleHref: '/space/black-hole-lab',
    mini: 'اكتشاف يومي',
    miniMore: '← اعرف المزيد',
    next: 'الاكتشاف التالي بعد',
    time: (h: number, m: number, s: number) => `${h} س ${m} د ${s} ث`,
  },
  es: {
    loading: 'Cargando el descubrimiento de hoy...',
    label: 'Descubrimiento de hoy',
    hide: 'Ocultar',
    more: 'Saber más',
    mysteryTitle: 'Una nueva verdad cósmica te espera',
    mysteryLead: 'Toca para revelar el descubrimiento de hoy',
    reveal: 'Revelar el descubrimiento',
    saved: 'Guardado',
    save: 'Guardar',
    share: 'Compartir',
    copied: 'Copiado',
    progress: (viewed: number, total: number) => `${viewed} de ${total} descubrimientos`,
    jump: 'Salto aleatorio de hoy',
    blackHole: 'Probar el simulador de agujero negro →',
    todayHref: '/today',
    blackHoleHref: '/space/black-hole-lab',
    mini: 'Descubrimiento diario',
    miniMore: 'Saber más →',
    next: 'Siguiente descubrimiento en',
    time: (h: number, m: number, s: number) => `${h}h ${m}m ${s}s`,
  },
  zh: {
    loading: '正在加载今日发现...',
    label: '今日发现',
    hide: '隐藏',
    more: '了解更多',
    mysteryTitle: '一个新的宇宙事实在等你',
    mysteryLead: '点按以揭晓今日发现',
    reveal: '揭晓发现',
    saved: '已保存',
    save: '保存',
    share: '分享',
    copied: '已复制',
    progress: (viewed: number, total: number) => `${total} 项发现中的第 ${viewed} 项`,
    jump: '今日随机跳跃',
    blackHole: '试试黑洞模拟器 →',
    todayHref: '/today',
    blackHoleHref: '/space/black-hole-lab',
    mini: '每日发现',
    miniMore: '了解更多 →',
    next: '下一项发现还有',
    time: (h: number, m: number, s: number) => `${h}小时 ${m}分 ${s}秒`,
  },
}

function factText(fact: DailyFact, locale: Locale) {
  const ar = locale === 'ar'
  return {
    hook: ar && fact.hook_ar ? fact.hook_ar : fact.hook,
    explanation: ar && fact.explanation_ar ? fact.explanation_ar : fact.explanation,
    category: ar && fact.categoryName_ar ? fact.categoryName_ar : fact.categoryName,
  }
}

export default function DailyDiscovery({ onComplete, showJump = true, compact = false, locale = 'en' }: DailyDiscoveryProps) {
  const t = COPY[locale] ?? COPY.en
  const [fact, setFact] = useState<DailyFact | null>(null)
  const [jump, setJump] = useState<DailyJump | null>(null)
  const [isRevealed, setIsRevealed] = useState(false)
  const [isFavorited, setIsFavorited] = useState(false)
  const [stats, setStats] = useState({ totalFacts: 0, viewedFacts: 0, percentComplete: 0 })
  const [showExplanation, setShowExplanation] = useState(false)
  const [shareNote, setShareNote] = useState('')

  useEffect(() => {
    const todaysFact = getDailyFact()
    setFact(todaysFact)
    setIsFavorited(isFavorite(todaysFact.id))
    setStats(getDiscoveryStats())

    if (showJump) {
      setJump(getDailyJump())
    }
  }, [showJump])

  const handleReveal = () => {
    if (!fact) return

    setIsRevealed(true)
    markFactViewed(fact.id)
    markTodayComplete()
    setStats(getDiscoveryStats())
    onComplete?.()
  }

  const handleToggleFavorite = () => {
    if (!fact) return
    const newState = toggleFavorite(fact.id)
    setIsFavorited(newState)
  }

  const handleShare = async () => {
    if (!fact) return
    const text = factText(fact, locale)
    const url = `${window.location.origin}${t.todayHref}`
    const payload = `${text.hook}\n\n${text.explanation}\n\n${url}`
    try {
      if (navigator.share) await navigator.share({ title: t.label, text: text.hook, url })
      else {
        await navigator.clipboard.writeText(payload)
        setShareNote(t.copied)
      }
    } catch {
      // Closed without sharing.
    }
  }

  if (!fact) {
    return (
      <div className={styles.loading}>
        <span className={styles.loadingIcon}>✨</span>
        <span>{t.loading}</span>
      </div>
    )
  }

  const text = factText(fact, locale)

  if (compact) {
    return (
      <div className={styles.compactCard} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
        <div className={styles.compactHeader}>
          <span className={styles.compactIcon}>{fact.icon}</span>
          <span className={styles.compactLabel}>{t.label}</span>
        </div>
        <p className={styles.compactHook}>{text.hook}</p>
        <button
          className={styles.compactButton}
          onClick={() => setShowExplanation(!showExplanation)}
        >
          {showExplanation ? t.hide : t.more}
        </button>
        {showExplanation && (
          <p className={styles.compactExplanation}>{text.explanation}</p>
        )}
        <p className="mt-3">
          <Link href={t.todayHref} className={styles.miniLink}>
            {locale === 'ar' ? '← اليوم في الفضاء' : locale === 'es' ? 'Hoy en el espacio →' : locale === 'zh' ? '今日太空 →' : 'Today in Space →'}
          </Link>
        </p>
      </div>
    )
  }

  return (
    <div className={styles.container} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      <div className={`${styles.factCard} ${isRevealed ? styles.revealed : ''}`}>
        <div className={styles.cardHeader}>
          <div className={styles.dateLabel}>
            <span className={styles.todayIcon}>📅</span>
            <span>{t.label}</span>
          </div>
          <div className={styles.category}>
            <span>{fact.categoryIcon}</span>
            <span>{text.category}</span>
          </div>
        </div>

        {!isRevealed ? (
          <div className={styles.mysteryContainer}>
            <div className={styles.mysteryIcon}>
              <span className={styles.questionMark}>?</span>
              <div className={styles.mysteryGlow} />
            </div>
            <h3 className={styles.mysteryTitle}>{t.mysteryTitle}</h3>
            <p className={styles.mysterySubtitle}>{t.mysteryLead}</p>
            <button className={styles.revealButton} onClick={handleReveal}>
              <span className={styles.revealIcon}>✨</span>
              <span>{t.reveal}</span>
            </button>
          </div>
        ) : (
          <div className={styles.revealedContent}>
            <div className={styles.factIcon}>{fact.icon}</div>

            <h2 className={styles.factHook}>{text.hook}</h2>

            <div className={styles.explanationContainer}>
              <p className={styles.explanation}>{text.explanation}</p>
            </div>

            <div className={styles.impactBadge} data-impact={fact.impact}>
              <span>{fact.impact}</span>
            </div>

            <div className={styles.actionRow}>
              <button
                className={`${styles.favoriteButton} ${isFavorited ? styles.favorited : ''}`}
                onClick={handleToggleFavorite}
              >
                <span>{isFavorited ? '❤️' : '🤍'}</span>
                <span>{isFavorited ? t.saved : t.save}</span>
              </button>

              <button className={styles.shareButton} onClick={handleShare} type="button">
                <span>📤</span>
                <span>{shareNote || t.share}</span>
              </button>
            </div>
            {/black hole|ثقب أسود/i.test(`${fact.hook} ${fact.explanation} ${fact.categoryName} ${fact.hook_ar} ${fact.explanation_ar}`) && (
              <p className="mt-4">
                <Link href={t.blackHoleHref} className={styles.jumpDestination}>
                  {t.blackHole}
                </Link>
              </p>
            )}
          </div>
        )}

        <div className={styles.progressFooter}>
          <div className={styles.progressInfo}>
            <span className={styles.progressText}>
              {t.progress(stats.viewedFacts, stats.totalFacts)}
            </span>
            <span className={styles.progressPercent}>{stats.percentComplete}%</span>
          </div>
          <div className={styles.progressBar}>
            <div
              className={styles.progressFill}
              style={{ width: `${stats.percentComplete}%` }}
            />
          </div>
        </div>
      </div>

      {showJump && jump && isRevealed && (
        <div className={styles.jumpCard}>
          <div className={styles.jumpHeader}>
            <span className={styles.jumpIcon}>🎲</span>
            <span className={styles.jumpLabel}>{t.jump}</span>
          </div>

          <Link href={jump.url} className={styles.jumpDestination}>
            <span className={styles.destinationIcon}>{jump.icon}</span>
            <div className={styles.destinationInfo}>
              <h4 className={styles.destinationTitle}>{jump.title}</h4>
              <p className={styles.destinationDesc}>{jump.description}</p>
            </div>
            <span className={styles.jumpArrow}>{locale === 'ar' ? '←' : '→'}</span>
          </Link>
        </div>
      )}
    </div>
  )
}

export function DailyDiscoveryMini({ locale = 'en' }: { locale?: Locale }) {
  const t = COPY[locale] ?? COPY.en
  const [fact, setFact] = useState<DailyFact | null>(null)

  useEffect(() => {
    setFact(getDailyFact())
  }, [])

  if (!fact) return null
  const text = factText(fact, locale)

  return (
    <div className={styles.miniCard}>
      <div className={styles.miniHeader}>
        <span className={styles.miniIcon}>{fact.icon}</span>
        <span className={styles.miniLabel}>{t.mini}</span>
      </div>
      <p className={styles.miniHook}>{text.hook}</p>
      <Link href={t.todayHref} className={styles.miniLink}>
        {t.miniMore}
      </Link>
    </div>
  )
}

export function NextDiscoveryCountdown({ locale = 'en' }: { locale?: Locale }) {
  const t = COPY[locale] ?? COPY.en
  const [timeLeft, setTimeLeft] = useState('')

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date()
      const tomorrow = new Date(now)
      tomorrow.setDate(tomorrow.getDate() + 1)
      tomorrow.setHours(0, 0, 0, 0)

      const diff = tomorrow.getTime() - now.getTime()
      const hours = Math.floor(diff / (1000 * 60 * 60))
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
      const seconds = Math.floor((diff % (1000 * 60)) / 1000)

      setTimeLeft(t.time(hours, minutes, seconds))
    }

    updateCountdown()
    const interval = setInterval(updateCountdown, 1000)
    return () => clearInterval(interval)
  }, [t])

  return (
    <div className={styles.countdown}>
      <span className={styles.countdownLabel}>{t.next}</span>
      <span className={styles.countdownTime}>{timeLeft}</span>
    </div>
  )
}
