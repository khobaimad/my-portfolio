import BinaryCanvas from './BinaryCanvas.jsx'
import Lamp from './Lamp.jsx'

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <BinaryCanvas />
      <div className="hero-text">
        <p className="hello">Hi, I'm</p>
        <h1>Imad Khoba</h1>
        <p className="lead">A full-stack developer who turns ideas into clean, working web apps.</p>
        <div className="hero-actions">
          <a href="#projects" className="btn">See my projects</a>
          <a href="#footer" className="btn btn-ghost">Get in touch</a>
        </div>
      </div>
      <Lamp />
    </section>
  )
}
