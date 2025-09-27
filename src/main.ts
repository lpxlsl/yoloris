import './style.css'
import { setupApp } from './app'

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div class="container">
    <header class="header">
      <div class="logo">
        <h1>Yoloris</h1>
        <span class="tagline">Premium Trading Platform</span>
      </div>
      <nav class="nav">
        <a href="#home" class="nav-link">Home</a>
        <a href="#trading" class="nav-link">Trading</a>
        <a href="#analytics" class="nav-link">Analytics</a>
        <a href="#profile" class="nav-link">Profile</a>
      </nav>
    </header>

    <main class="main">
      <section class="hero">
        <h2>Welcome to Yoloris</h2>
        <p>The ultimate trading platform for serious traders. Experience the power of advanced analytics and real-time market data.</p>
        <div class="cta-buttons">
          <button class="btn btn-primary">Start Trading</button>
          <button class="btn btn-secondary">Learn More</button>
        </div>
      </section>

      <section class="features">
        <div class="feature-grid">
          <div class="feature-card">
            <div class="feature-icon">📊</div>
            <h3>Advanced Analytics</h3>
            <p>Get detailed insights with Yoloris's powerful analytical tools</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">⚡</div>
            <h3>Real-time Data</h3>
            <p>Access live market data and execute trades instantly</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">🔒</div>
            <h3>Secure Trading</h3>
            <p>Your investments are protected with enterprise-grade security</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">📱</div>
            <h3>Mobile Ready</h3>
            <p>Trade on the go with Yoloris's responsive design</p>
          </div>
        </div>
      </section>

      <section class="stats">
        <div class="stats-grid">
          <div class="stat-item">
            <div class="stat-number">1M+</div>
            <div class="stat-label">Active Traders</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">$50B+</div>
            <div class="stat-label">Trading Volume</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">99.9%</div>
            <div class="stat-label">Uptime</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">24/7</div>
            <div class="stat-label">Support</div>
          </div>
        </div>
      </section>
    </main>

    <footer class="footer">
      <div class="footer-content">
        <div class="footer-section">
          <h4>Yoloris</h4>
          <p>The future of trading is here</p>
        </div>
        <div class="footer-section">
          <h4>Platform</h4>
          <ul>
            <li><a href="#trading">Trading</a></li>
            <li><a href="#analytics">Analytics</a></li>
            <li><a href="#api">API</a></li>
          </ul>
        </div>
        <div class="footer-section">
          <h4>Support</h4>
          <ul>
            <li><a href="#help">Help Center</a></li>
            <li><a href="#contact">Contact</a></li>
            <li><a href="#status">Status</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; 2025 Yoloris. All rights reserved.</p>
      </div>
    </footer>
  </div>
`

setupApp()