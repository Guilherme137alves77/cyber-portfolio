/* ===== Typing effect (terminal) ===== */
const typingText = document.querySelector('.typing')

const words = [
  '> sentinel-firewall ativo [ok]',
  '> redes: online [ok]',
  '> linux vm: rodando [ok]',
  '> buscando vaga TI...'
]

let wordIndex = 0
let charIndex = 0

function typeEffect() {
  if (!typingText) return

  if (charIndex < words[wordIndex].length) {
    typingText.textContent += words[wordIndex][charIndex]
    charIndex++
    setTimeout(typeEffect, 70)
  } else {
    setTimeout(eraseEffect, 1500)
  }
}

function eraseEffect() {
  if (charIndex > 0) {
    typingText.textContent = words[wordIndex].substring(0, charIndex - 1)
    charIndex--
    setTimeout(eraseEffect, 40)
  } else {
    wordIndex = (wordIndex + 1) % words.length
    setTimeout(typeEffect, 300)
  }
}

typeEffect()

/* ===== Navbar scroll + active link ===== */
const navbar = document.getElementById('navbar')
const navLinks = document.querySelectorAll('.nav-links a')
const sections = document.querySelectorAll('section[id]')

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40)

  let current = ''
  sections.forEach((section) => {
    const top = section.offsetTop - 120
    if (window.scrollY >= top) {
      current = section.getAttribute('id')
    }
  })

  navLinks.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`)
  })
})

/* ===== Mobile menu ===== */
const menuToggle = document.getElementById('menuToggle')
const navWrapper = document.getElementById('navWrapper')

menuToggle?.addEventListener('click', () => {
  const isOpen = navWrapper.classList.toggle('open')
  menuToggle.setAttribute('aria-expanded', isOpen)
})

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navWrapper.classList.remove('open')
    menuToggle.setAttribute('aria-expanded', 'false')
  })
})

/* ===== Skill bars animation on scroll ===== */
const skillFills = document.querySelectorAll('.skill-fill')

const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const width = entry.target.dataset.width
        entry.target.style.width = `${width}%`
        skillObserver.unobserve(entry.target)
      }
    })
  },
  { threshold: 0.3 }
)

skillFills.forEach((fill) => skillObserver.observe(fill))

/* ===== Fade-in sections ===== */
const fadeElements = document.querySelectorAll(
  '.about-card, .card, .service-card, .timeline-item, .skill-item, .contact-box'
)

fadeElements.forEach((el) => el.classList.add('fade-in'))

const fadeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible')
      }
    })
  },
  { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
)

fadeElements.forEach((el) => fadeObserver.observe(el))
