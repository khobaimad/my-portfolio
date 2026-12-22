import FactCarousel from './FactCarousel.jsx'
import TypedText from './TypedText.jsx'

export default function About() {
  return (
    <section id="about" className="section">
      <h2 className="file">about.md</h2>
      <div className="about-grid">
        <TypedText />
        <FactCarousel />
      </div>
    </section>
  )
}
