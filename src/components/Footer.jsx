const SOCIAL = [
  ['GitHub', 'https://github.com/khobaimad', 'fa-brands fa-github'],
  ['LinkedIn', 'https://www.linkedin.com/in/imad-khoba/', 'fa-brands fa-linkedin-in'],
  ['Instagram', 'https://www.instagram.com/0_z2i/', 'fa-brands fa-instagram'],
  ['Email', 'mailto:khobaimad@gmail.com', 'fa-solid fa-envelope'],
  ['Phone', 'tel:+212708047110', 'fa-solid fa-phone'],
]
const YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer id="footer" className="footer">
      <h2>Let's build something together</h2>
      <p>Have a project in mind? Send me a message.</p>
      <a href="mailto:khobaimad@gmail.com" className="btn"><i className="fa-solid fa-envelope" /> khobaimad@gmail.com</a>
      <p className="phone"><i className="fa-solid fa-phone" /> <a href="tel:+212708047110">+212 708 047 110</a></p>
      <ul className="social">
        {SOCIAL.map(([name, href, icon]) => (
          <li key={name}>
            <a href={href} aria-label={name} {...(href.startsWith('http') && { target: '_blank', rel: 'noopener' })}><i className={icon} /></a>
          </li>
        ))}
      </ul>
      <p className="copy">&copy; {YEAR} Imad Khoba. Built with React.</p>
    </footer>
  )
}
