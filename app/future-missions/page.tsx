import PageTemplate from '@/components/PageTemplate'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/future-missions')

export default function FutureMissionsPage() {
  return (
    <PageTemplate
      title="Future Missions"
      subtitle="The Next Frontier"
      heroImage="https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w=1920"
      heroImageAlt="Future Missions"
      didYouKnow={[
        "In April 2026, Artemis II flew four astronauts around the Moon!",
        "The Europa Clipper will find out whether Jupiter's moon Europa could support life!",
        "Mars sample return missions will bring Martian rocks to Earth for analysis!",
        "Future telescopes will directly image Earth-like exoplanets!",
      ]}
      sections={[
        {
          title: "Artemis Program",
          content: "NASA's Artemis program is returning astronauts to the Moon. In April 2026, Artemis II carried four people around it and safely home, the first crew to travel there since 1972. Artemis III is planned for 2027 as a test in Earth orbit, where the Orion spacecraft will dock with commercial lunar landers. The first landing is planned for Artemis IV in 2028. NASA then aims to build a base on the surface. Dates in spaceflight often slip, so expect changes.",
        },
        {
          title: "Mars Exploration",
          content: "Multiple missions are planned for Mars exploration. The Perseverance rover has collected rock samples that scientists hope to bring to Earth, though how and when is not settled. SpaceX is developing Starship for crewed missions to Mars. The European Space Agency's ExoMars rover will search for signs of life. These missions will pave the way for eventual human settlement on the Red Planet. The first humans could land on Mars in the 2030s or 2040s.",
        },
        {
          title: "Europa Clipper",
          content: "NASA's Europa Clipper mission will explore Jupiter's moon Europa, which has a subsurface ocean that may harbor life. The spacecraft will perform multiple flybys, studying the moon's ice shell, ocean, and composition. It was launched in October 2024 and is due to arrive in 2030. It is not designed to find life itself, but to tell us whether Europa has what life needs. Europa's ocean may contain twice as much water as all of Earth's oceans combined.",
        },
        {
          title: "Next-Generation Telescopes",
          content: "Future space telescopes will expand our capabilities. The Habitable Worlds Observatory will search for signs of life on exoplanets. The Nancy Grace Roman Space Telescope will study dark energy and exoplanets. These telescopes will help answer fundamental questions about the universe and the possibility of life elsewhere.",
        }
      ]}
      facts={[
        { fact: "Artemis IV, planned for 2028, is to land astronauts on the Moon", icon: "👩‍🚀" },
        { fact: "Europa Clipper was launched in 2024 and arrives in 2030", icon: "🛰️" },
        { fact: "Rock samples from Mars are waiting for a way to Earth", icon: "📦" },
        { fact: "Future telescopes will search for alien life", icon: "🔭" },
      ]}
      relatedLinks={[
        { name: "Missions", href: "/missions" },
        { name: "Mars", href: "/mars" },
        { name: "Moon", href: "/moon" },
        { name: "Telescopes", href: "/telescopes" }
      ]}
    />
  )
}

