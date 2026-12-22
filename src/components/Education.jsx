import Section from './Section.jsx'

export default function Education() {
  return (
    <Section id="education" file="education.json">
      <div className="timeline">
        <article className="tl-item">
          <time>2026</time>
          <h3>Baccalauréat in Physics</h3>
          <p className="where">Graduated with Honors (Mention Bien)</p>
          <p>Strong foundations in mathematics, physics and logical reasoning.</p>
        </article>
      </div>
    </Section>
  )
}
