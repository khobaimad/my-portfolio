import Section from './Section.jsx'
import { projects } from '../data/portfolio.js'

export default function Projects() {
  return (
    <Section id="projects" file="projects/">
      <div className="projects-grid">
        {projects.map(({ title, description, stack, github }) => (
          <article className="project" key={title}>
            <h3><i className="fa-regular fa-folder-open" /> {title}</h3>
            <p>{description}</p>
            <div className="stack">{stack.map((s) => <code key={s}>{s}</code>)}</div>
            <div className="links">
              <a href={github} target="_blank" rel="noopener" aria-label={`${title} source code on GitHub`}>
                <i className="fa-brands fa-github" /> Code
              </a>
            </div>
          </article>
        ))}
        <article className="project project-next">
          <h3><i className="fa-solid fa-plus" /> Your project</h3>
          <p>Got an idea for a website or web app? Let's build it together.</p>
          <div className="links">
            <a href="#footer"><i className="fa-solid fa-envelope" /> Contact me</a>
          </div>
        </article>
      </div>
    </Section>
  )
}
