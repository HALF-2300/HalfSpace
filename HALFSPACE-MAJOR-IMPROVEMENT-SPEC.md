# HALFSPACE — MAJOR PRODUCT IMPROVEMENT

Engineering instructions for Opus 5.5

## MISSION

You are responsible for substantially improving the existing HalfSpace application.
Work directly inside the current repository and improve the actual running product.
Do not create a separate prototype or replace the existing application.
The goal is to make HalfSpace a distinctive, technically sophisticated, scientifically credible space-exploration experience.

## 1. Inspect and preserve the existing application

Before implementing changes:

- Understand the existing architecture, routes, components, and dependencies.
- Identify which experiences already work.
- Reuse the current visual identity.
- Preserve existing functional features.
- Fix actual defects rather than rebuilding functioning systems.

You have authority to make ordinary engineering decisions and implement improvements independently.
Do not waste time on unnecessary reports or repeated approval requests.

## 2. Build the Earth-to-Universe experience

This is the highest priority.

Create a connected exploration experience that allows visitors to travel conceptually through:

Earth → Earth Orbit → Moon → Solar System → Stars → Milky Way → Galaxies → Observable Universe

Requirements:

- Interactive visualization using appropriate 3D technology.
- Smooth, controllable camera movement.
- Zoom, rotate, and object selection.
- Detailed information about selected celestial objects.
- Clear spatial orientation and navigation.
- Accurate astronomical scale where practical.
- Clearly identified educational scaling when realistic scale is impractical.
- Back navigation and saved exploration position.

Integrate with the existing HalfMap project where technically appropriate.
Do not replace, duplicate, or unnecessarily modify HalfMap.

## 3. Develop meaningful astronomy experiences

Improve the existing sections.

### Solar System

- Interactive orbital visualization.
- Selectable planets.
- Planetary comparisons.
- Orbital periods and distances.
- Optional simulation time controls.

### Planets

- High-quality representations.
- Surface features.
- Atmosphere and temperature.
- Moons and orbital information.
- Scientific data with references.

### Stars

- Stellar classifications.
- Temperature, luminosity, and mass comparisons.
- Stellar evolution visualization.
- Educational explanations of stellar lifecycles.

### Galaxies

- Milky Way exploration.
- Galaxy morphology.
- Relative scale comparisons.
- Real astronomical imagery where appropriately licensed.

### Black Holes

- Gravitational lensing visualization.
- Accretion disk explanations.
- Event horizon and photon sphere concepts.
- Clearly distinguish simulations from observations.

### Space Sound

- Real astronomical sonifications where available.
- Accessible playback controls.
- Accurate explanations of how the data became sound.

## 4. Connect HalfSpace to authentic scientific information

Evaluate reliable public scientific resources, including:

- NASA
- NASA/JPL
- ESA
- Public astronomical catalogs
- Established orbital-data providers

Use actual scientific datasets where appropriate.
Implement caching, error handling, and fallback content.
Never fabricate live telemetry, observational data, or astronomical measurements.
Display source attribution and observation timestamps where relevant.

## 5. Improve the homepage without replacing its identity

Preserve the recognizable HalfSpace branding.

Improve the experience through:

- Stronger visual hierarchy.
- More compelling interactive previews.
- Better typography and spacing.
- Reduced navigation clutter.
- One consistent language selector.
- Responsive layout.
- Carefully controlled animations.
- Better presentation of the Fact of the Day.

Replace generic promotional language with content that explains the product's actual capabilities.

The homepage should immediately communicate:

> HalfSpace is a place to explore, understand, and experience the universe.

Make the primary Start Exploring action launch the real exploration experience.

## 6. Engineering quality and performance

Aim for a professional production-quality architecture.

Priorities:

- Efficient GPU utilization.
- Lazy loading of heavy visualizations.
- Responsive rendering.
- Stable memory usage.
- Efficient image and texture loading.
- WebGL failure handling.
- Keyboard accessibility.
- Reduced-motion support.
- Mobile compatibility.
- Browser compatibility.
- No unnecessary dependencies.

Reuse existing technology where it works.
Do not introduce large architectural changes without a measurable benefit.

## 7. Implement incrementally

Begin with the highest-impact functional improvements.
Prioritize a compelling, working Earth-to-space journey before expanding every astronomical category.
Ensure existing navigation works, scientific information is credible, and the exploration experience is stable.
Test the changes using the project's existing tools.
Do not deploy publicly, spend money, or introduce paid services without authorization.

## 8. Completion expectations

Deliver actual working improvements, not just architectural proposals.

At the end, provide a concise report containing:

1. What was implemented.
2. What visitors can now experience.
3. Tests performed and results.
4. Remaining limitations.
5. The next highest-impact engineering improvement.

Final objective:
Build HalfSpace into an exceptional space-exploration platform distinguished by scientific credibility, seamless exploration, visual quality, and engineering performance.

BEGIN IMPLEMENTATION IN THE CURRENT REPOSITORY.

## One additional idea I would prioritize

Give HalfSpace an Exploration Engine.

Imagine a visitor opens HalfSpace, sees Earth, selects the Moon, travels outward, chooses Mars, and then continues toward Jupiter.
At every stage, the visitor can stop, investigate, compare, read, and continue the journey.
The experience should feel continuous rather than like opening unrelated pages.
This creates a reusable foundation for adding new celestial objects, missions, datasets, and interactive experiences without rebuilding the product each time.

My recommended first milestone for Opus 5.5: Deliver a complete, functioning Earth → Moon → Mars → Jupiter interactive journey inside the existing HalfSpace website.
That single well-executed feature would be a much bigger advance than adding dozens of decorative pages.
