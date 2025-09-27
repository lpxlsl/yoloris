export function setupApp() {
  // Add smooth scrolling for navigation links
  const navLinks = document.querySelectorAll('.nav-link')
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault()
      const href = link.getAttribute('href')
      if (href?.startsWith('#')) {
        const target = document.querySelector(href)
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' })
        }
      }
    })
  })

  // Add hover effects to feature cards
  const featureCards = document.querySelectorAll('.feature-card')
  featureCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.classList.add('hovered')
    })
    card.addEventListener('mouseleave', () => {
      card.classList.remove('hovered')
    })
  })

  // Add click handlers for CTA buttons
  const primaryBtn = document.querySelector('.btn-primary')
  const secondaryBtn = document.querySelector('.btn-secondary')

  primaryBtn?.addEventListener('click', () => {
    alert('Welcome to Yoloris! Trading features coming soon.')
  })

  secondaryBtn?.addEventListener('click', () => {
    alert('Learn more about Yoloris\'s advanced trading capabilities.')
  })

  // Add dynamic stats animation
  const statNumbers = document.querySelectorAll('.stat-number')
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate')
      }
    })
  })

  statNumbers.forEach(stat => observer.observe(stat))
}