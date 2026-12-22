import { useInView } from '../hooks.js'
import PixelCard from './PixelCard.jsx'

// pixel-card look, in the site's reds
const CARD = {
  as: 'article', colors: ['#830000', '#BC0202', '#FF0000'], glowColor: '#BC0202',
  shape: 'square', origin: 'center', gap: 5, pixelSize: 2, speed: 35, revealDuration: 600,
  spotlight: 0.5, glow: 0.5, opacity: 0.35, fade: 0.7, trigger: 'hover', radius: 24, clickPulse: true, intro: true,
}

const SKILLS = [
  ['fa-brands fa-html5', 'HTML & CSS', 90],
  ['fa-brands fa-js', 'JavaScript', 80],
  ['fa-brands fa-react', 'React', 75],
  ['fa-solid fa-fire', 'Firebase', 60],
  ['fa-brands fa-git-alt', 'Git & GitHub', 75],
  ['fa-solid fa-mobile-screen', 'Responsive design', 85],
]
const TOOLS = ['HTML5', 'CSS3', 'JavaScript', 'React', 'Firebase', 'Git', 'GitHub']

function Section({ id, title, children }) {
  return <section id={id} className="section"><h2 className="file">{title}</h2>{children}</section>
}

export function Education() {
  return (
    <Section id="education" title="education.json">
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

function Skill({ icon, name, level }) {
  const [ref, seen] = useInView(0.4)
  return (
    <div className="skill">
      <div className="skill-head"><span><i className={icon} /> {name}</span><b>{level}%</b></div>
      <div className="bar" ref={ref}><div style={{ width: seen ? `${level}%` : 0 }} /></div>
    </div>
  )
}

export function Skills() {
  return (
    <Section id="skills" title="skills.js">
      <div className="skills-grid">
        {SKILLS.map(([icon, name, level]) => <Skill key={name} icon={icon} name={name} level={level} />)}
      </div>
      <p className="tools">Also: {TOOLS.map((t) => <span key={t}><code>{t}</code> </span>)}</p>
    </Section>
  )
}

export function Experience() {
  return (
    <Section id="experience" title="experience.log">
      <div className="timeline">
        <article className="tl-item">
          <time>2026 – Present</time>
          <h3>Freelance Full-Stack Developer</h3>
          <p className="where">Self-employed, Casablanca</p>
          <ul>
            <li>Available for websites, web apps and interactive projects.</li>
            <li>Building and publishing my own projects on GitHub.</li>
            <li>Learning with every project and looking for my first clients.</li>
          </ul>
        </article>
      </div>
    </Section>
  )
}

export function Projects() {
  return (
    <Section id="projects" title="projects/">
      <div className="projects-grid">
        <PixelCard {...CARD} className="project">
          <h3><i className="fa-regular fa-folder-open" /> 4×4 Game</h3>
          <p>A 4×4 grid game built with React, designed to be simple to learn and fun to replay.</p>
          <div className="stack"><code>React</code><code>JavaScript</code><code>Firebase</code></div>
          <div className="links">
            <a href="https://github.com/khobaimad/4-4-game" target="_blank" rel="noopener" aria-label="4×4 Game source code on GitHub"><i className="fa-brands fa-github" /> Code</a>
          </div>
        </PixelCard>
        <PixelCard {...CARD} className="project project-next">
          <h3><i className="fa-solid fa-plus" /> Your project</h3>
          <p>Got an idea for a website or web app? Let's build it together.</p>
          <div className="links"><a href="#footer"><i className="fa-solid fa-envelope" /> Contact me</a></div>
        </PixelCard>
      </div>
    </Section>
  )
}
