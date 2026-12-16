'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { calendar, type SkyEvent } from '@/lib/sky/events'
import { CHECKED, DISCOVERIES, getUpcomingMissions, MISSIONS, STATUS_COLOR, type Mission } from '@/lib/liveUniverse'
import styles from './Live.module.css'

const DAY = 86_400_000
const ICONS: Record<SkyEvent['kind'], string> = { moon: '🌙', eclipse: '🌘', meteors: '☄️', planet: '🪐', season: '🌍' }

const SourceLink = ({ href, name = 'Source' }: { href: string; name?: string }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm text-purple-300 underline underline-offset-4">
    {name}<span className="sr-only"> (opens in a new tab)</span>
  </a>
)

/** What is really coming up in the sky, what was found lately, and which missions are next. */
export default function LiveUniverse() {
  // Depends on today's date, so it is worked out in the browser.
  const [events, setEvents] = useState<SkyEvent[]>([])
  useEffect(() => {
    const now = Date.now()
    setEvents(calendar(now, now + 45 * DAY).slice(0, 6))
  }, [])

  return (
    <div className={styles.dashboard}>
      <div className={styles.header}>
        <h1 className={styles.title}>🌌 Live Universe</h1>
        <p className={styles.subtitle}>What is coming up in the sky, what was found lately, and where we are going next.</p>
      </div>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>📅 Next in the sky</h2>
          <Link href="/calendar" className={styles.viewAll}>Full calendar →</Link>
        </div>
        <div className={styles.weekGrid}>
          {events.map((event) => (
            <div key={`${event.time}${event.title}`} className={styles.weekCard}>
              <span className={styles.weekIcon}>{ICONS[event.kind]}</span>
              <div className={styles.weekContent}>
                <h3 className={styles.weekTitle}>{event.title}</h3>
                <p className={styles.weekSubtitle}>{new Date(event.time).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
              </div>
              {event.href && <Link href={event.href} className={styles.weekLink}>How to see it →</Link>}
            </div>
          ))}
        </div>
        <p className="mt-4"><Link href="/tonight" className={styles.viewAll}>See tonight’s sky from your city →</Link></p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>🔬 Recent discoveries and milestones</h2>
        <div className={styles.discoveryList}>
          {DISCOVERIES.map((item) => (
            <div key={item.id} className={styles.discoveryCard}>
              <div className={styles.discoveryIcon}>{item.icon}</div>
              <div className={styles.discoveryContent}>
                <div className={styles.discoveryMeta}><span className={styles.discoveryDate}>{item.date}</span></div>
                <h3 className={styles.discoveryTitle}>{item.title}</h3>
                <p className={styles.discoveryDescription}>{item.description}</p>
                <SourceLink href={item.sourceUrl} name={`Source: ${item.source}`} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>🚀 Upcoming missions</h2>
          <Link href="/missions" className={styles.viewAll}>View timeline →</Link>
        </div>
        <div className={styles.missionList}>
          {getUpcomingMissions().map((mission) => (
            <div key={mission.id} className={styles.missionCard}>
              <div className={styles.missionIcon}>{mission.icon}</div>
              <div className={styles.missionContent}>
                <h3 className={styles.missionName}>{mission.name}</h3>
                <p className={styles.missionAgency}>{mission.agency} • {mission.destination}</p>
                <p className={styles.missionDescription}>{mission.description}</p>
                <div className={styles.missionDate}><span>📅 {mission.launch}</span></div>
                <SourceLink href={mission.sourceUrl} />
              </div>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-white/70">Checked on {CHECKED}. Planned dates often change.</p>
      </section>
    </div>
  )
}

export function MissionsTimeline() {
  // Group missions by year
  const missionsByYear: Record<number, Mission[]> = {}
  MISSIONS.forEach(mission => {
    if (!missionsByYear[mission.launchYear]) {
      missionsByYear[mission.launchYear] = []
    }
    missionsByYear[mission.launchYear].push(mission)
  })

  const years = Object.keys(missionsByYear)
    .map(Number)
    .sort((a, b) => a - b)

  return (
    <div className={styles.timeline}>
      <div className={styles.timelineHeader}>
        <h1 className={styles.timelineTitle}>🚀 Space Missions Timeline</h1>
        <p className={styles.timelineSubtitle}>
          Spacecraft on their way now, and what is planned next. Checked on {CHECKED}; planned dates often change.
        </p>
      </div>

      <div className={styles.timelineContent}>
        {years.map(year => (
          <div key={year} className={styles.yearSection}>
            <div className={styles.yearMarker}>
              <span className={styles.yearLabel}>{year}</span>
            </div>
            <div className={styles.yearMissions}>
              {missionsByYear[year].map(mission => (
                <div key={mission.id} className={styles.timelineMission}>
                  <div className={styles.timelineMissionHeader}>
                    <span className={styles.timelineMissionIcon}>{mission.icon}</span>
                    <div>
                      <h3 className={styles.timelineMissionName}>{mission.name}</h3>
                      <p className={styles.timelineMissionAgency}>{mission.agency}</p>
                    </div>
                    <span 
                      className={styles.timelineMissionStatus}
                      style={{ background: `${STATUS_COLOR[mission.status]}20`, color: STATUS_COLOR[mission.status] }}
                    >
                      {mission.status}
                    </span>
                  </div>
                  <p className={styles.timelineMissionDestination}>
                    🎯 {mission.destination} · {mission.launch}
                  </p>
                  <p className={styles.timelineMissionDescription}>
                    {mission.description}
                  </p>
                  <div className={styles.timelineMissionObjectives}>
                    <h4>Objectives:</h4>
                    <ul>
                      {mission.objectives.map((obj, i) => (
                        <li key={i}>{obj}</li>
                      ))}
                    </ul>
                  </div>
                  <SourceLink href={mission.sourceUrl} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Mars 2026 Feature */}
      <div className={styles.mars2026}>
        <div className={styles.mars2026Content}>
          <span className={styles.mars2026Icon}>🔴</span>
          <h2>The Road to Mars</h2>
          <p>
            Earth and Mars line up for a short trip only about every 26 months, so missions leave in
            waves. See how we got from the first blurry pictures to rovers, and what comes next.
          </p>
          <Link href="/library/mars-exploration" className={styles.mars2026Link}>
            Read the full Mars story →
          </Link>
        </div>
      </div>
    </div>
  )
}
