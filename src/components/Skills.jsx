import { useEffect, useRef, useState } from 'react'
import Section from './Section.jsx'
import { skills, tools } from '../data/portfolio.js'

export default function Skills() {
  const gridRef = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true)
        observer.disconnect()
      }
    }, { threshold: 0.2 })
    observer.observe(gridRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <Section id="skills" file="skills.js">
      <div className="skills-grid" ref={gridRef}>
        {skills.map(({ icon, name, level }) => (
          <div className="skill" key={name}>
            <div className="skill-head">
              <span><i className={icon} /> {name}</span>
              <b>{level}%</b>
            </div>
            <div className="bar">
              <div style={{ width: visible ? `${level}%` : 0 }} />
            </div>
          </div>
        ))}
      </div>
      <p className="tools">Also: {tools.map((t) => <code key={t}>{t}</code>)}</p>
    </Section>
  )
}
