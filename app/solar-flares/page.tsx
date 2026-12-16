import PageTemplate from '@/components/PageTemplate'
import { pageMetadata } from '@/utils/pageMetadata'

export const metadata = pageMetadata('/solar-flares')

export default function SolarFlaresPage() {
  return (
    <PageTemplate
      title="Solar Flares"
      subtitle="Explosions on the Sun"
      heroImage="https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w=1920"
      heroImageAlt="Solar Flares"
      didYouKnow={[
        "Solar flares can release energy equivalent to millions of nuclear bombs!",
        "The largest solar flare ever recorded was in 2003!",
        "Solar flares can black out radio signals within minutes!",
        "Solar flares travel at the speed of light!",
      ]}
      sections={[
        {
          title: "What Are Solar Flares?",
          content: "Solar flares are sudden, intense bursts of radiation from the Sun's surface, caused by the release of magnetic energy stored in the Sun's atmosphere. They're the most powerful explosions in our Solar System, releasing energy equivalent to millions of 100-megaton hydrogen bombs. Solar flares can last from minutes to hours and emit radiation across the electromagnetic spectrum, from radio waves to gamma rays.",
          image: "https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w=800",
          imageAlt: "Solar Flare"
        },
        {
          title: "Classification",
          content: "Solar flares are classified by their X-ray brightness: C-class (small), M-class (medium), and X-class (large). X-class flares are the most powerful. The largest flare ever recorded was an X28 flare in 2003, though it may have been even stronger as it saturated the detectors. Each class is 10 times more powerful than the previous one.",
        },
        {
          title: "Effects on Earth",
          content: "The light of a flare reaches Earth in about eight minutes and can disturb radio communications and navigation on the sunlit side. Its radiation can also be a risk to astronauts. Strong flares often come with a coronal mass ejection, a cloud of plasma that takes one to three days to arrive. It is these clouds that cause bright auroras and can disturb satellites and power grids. In the strongest storm on record, the Carrington Event of 1859, telegraph systems failed in many countries.",
        }
      ]}
      facts={[
        { fact: "Solar flares occur more frequently during solar maximum", icon: "📈" },
        { fact: "Flares can reach Earth in 8 minutes", icon: "⚡" },
        { fact: "The Carrington Event of 1859 was the strongest solar storm on record", icon: "💥" },
        { fact: "Flares are associated with sunspots", icon: "☀️" },
      ]}
      relatedLinks={[
        { name: "The Sun", href: "/sun" },
        { name: "Space Weather", href: "/space-weather" },
        { name: "Solar Wind", href: "/solar-wind" }
      ]}
    />
  )
}

