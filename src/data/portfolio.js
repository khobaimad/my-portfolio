export const navLinks = ['About', 'Education', 'Skills', 'Experience', 'Projects']

export const facts = [
  { icon: 'fa-location-dot', text: 'Casablanca, Morocco' },
  { icon: 'fa-laptop-code', text: 'Freelance full-stack developer' },
  { icon: 'fa-graduation-cap', text: 'Baccalauréat in Physics, 2026' },
  { icon: 'fa-circle-check', text: 'Open to new projects' },
]

export const skills = [
  { icon: 'fa-brands fa-html5', name: 'HTML & CSS', level: 90 },
  { icon: 'fa-brands fa-js', name: 'JavaScript', level: 80 },
  { icon: 'fa-brands fa-react', name: 'React', level: 75 },
  { icon: 'fa-solid fa-fire', name: 'Firebase', level: 60 },
  { icon: 'fa-brands fa-git-alt', name: 'Git & GitHub', level: 75 },
  { icon: 'fa-solid fa-mobile-screen', name: 'Responsive design', level: 85 },
]

export const tools = ['HTML5', 'CSS3', 'JavaScript', 'React', 'Firebase', 'Git', 'GitHub']

export const projects = [
  {
    title: '4×4 Game',
    description: 'A 4×4 grid game built with React, designed to be simple to learn and fun to replay.',
    stack: ['React', 'JavaScript', 'Firebase'],
    github: 'https://github.com/khobaimad/4-4-game',
  },
]

export const email = 'khobaimad@gmail.com'
export const phone = { label: '+212 708 047 110', href: 'tel:+212708047110' }

export const socials = [
  { label: 'GitHub', icon: 'fa-brands fa-github', href: 'https://github.com/khobaimad' },
  { label: 'LinkedIn', icon: 'fa-brands fa-linkedin-in', href: 'https://www.linkedin.com/in/imad-khoba/' },
  { label: 'Instagram', icon: 'fa-brands fa-instagram', href: 'https://www.instagram.com/0_z2i/' },
  { label: 'Email', icon: 'fa-solid fa-envelope', href: `mailto:${email}` },
  { label: 'Phone', icon: 'fa-solid fa-phone', href: phone.href },
]
