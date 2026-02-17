<template>
  <footer class="footer">
    <div class="footer-wave">
      <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
        <path d="M0,60 C360,120 720,0 1080,60 C1260,90 1380,30 1440,60 L1440,120 L0,120 Z" fill="#1b4332"/>
      </svg>
    </div>

    <div class="footer-body">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <div class="footer-logo">
              <i class="fas fa-mountain-sun"></i>
              <span>Land<span class="accent">Sana</span></span>
            </div>
            <p class="footer-desc">
              Your trusted partner in finding the perfect piece of land. From residential plots to agricultural estates, we help you discover land that matches your vision.
            </p>
            <div class="social-links">
              <a href="https://www.facebook.com/" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>
              <a href="https://www.twitter.com/" aria-label="Twitter"><i class="fab fa-twitter"></i></a>
              <a href="https://www.instagram.com/" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
              <a href="https://github.com/sanaSOK" aria-label="Github"><i class="fab fa-github"></i></a>
              <a href="https://www.youtube.com/@NAAKIO-nj9of" aria-label="YouTube"><i class="fab fa-youtube"></i></a>
            </div>
          </div>

          <div class="footer-links">
            <h4>Quick Links</h4>
            <router-link to="/">Home</router-link>
            <router-link to="/properties">All Properties</router-link>
            <router-link to="/about">About Us</router-link>
            <router-link to="/contact">Contact</router-link>
          </div>

          <div class="footer-links">
            <h4>Property Types</h4>
            <router-link to="/properties?type=Residential">Residential Land</router-link>
            <router-link to="/properties?type=Agricultural">Agricultural Land</router-link>
            <router-link to="/properties?type=Commercial">Commercial Land</router-link>
            <router-link to="/properties?type=Recreational">Recreational Land</router-link>
          </div>

          <div class="footer-contact">
            <h4>Contact Us</h4>
            <div class="contact-item">
              <i class="fas fa-map-marker-alt"></i>
              <span>123 Land Avenue, Suite 500<br>New York, NY 10001</span>
            </div>
            <div class="contact-item">
              <i class="fas fa-phone"></i>
              <span>+1 (555) 123-4567</span>
            </div>
            <div class="contact-item">
              <i class="fas fa-envelope"></i>
              <span>info@landsana.com</span>
            </div>
          </div>
        </div>

        <div class="footer-bottom">
          <p>&copy; {{ currentYear }} LandSana. All rights reserved.</p>
          <div class="footer-bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Sitemap</a>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
const currentYear = new Date().getFullYear()
</script>

<style scoped>
.footer {
  position: relative;
  margin-top: 6rem;
}

.footer-wave {
  margin-bottom: -2px;
}

.footer-wave svg {
  display: block;
  width: 100%;
  height: 80px;
}

.footer-body {
  background: #1b4332;
  color: rgba(255, 255, 255, 0.85);
  padding: 3rem 0 0;
}

.footer-grid {
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr 1.2fr;
  gap: 3rem;
}

.footer-logo {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  margin-bottom: 1rem;
}

.footer-logo i {
  font-size: 1.6rem;
  color: #52b788;
}

.footer-logo span {
  font-family: 'Playfair Display', serif;
  font-size: 1.5rem;
  font-weight: 700;
  color: #fff;
}

.footer-logo .accent {
  color: #52b788;
}

.footer-desc {
  font-size: 0.9rem;
  line-height: 1.7;
  margin-bottom: 1.5rem;
  color: rgba(255, 255, 255, 0.7);
}

.social-links {
  display: flex;
  gap: 0.8rem;
}

.social-links a {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  text-decoration: none;
  transition: all 0.3s;
}

.social-links a:hover {
  background: #52b788;
  transform: translateY(-3px);
}

.footer-links h4,
.footer-contact h4 {
  font-family: 'Playfair Display', serif;
  font-size: 1.1rem;
  margin-bottom: 1.2rem;
  color: #fff;
}

.footer-links a {
  display: block;
  color: rgba(255, 255, 255, 0.7);
  text-decoration: none;
  margin-bottom: 0.7rem;
  font-size: 0.9rem;
  transition: all 0.3s;
}

.footer-links a:hover {
  color: #52b788;
  padding-left: 5px;
}

.contact-item {
  display: flex;
  gap: 0.8rem;
  margin-bottom: 1rem;
  font-size: 0.9rem;
  align-items: flex-start;
}

.contact-item i {
  color: #52b788;
  margin-top: 0.2rem;
  width: 16px;
  text-align: center;
}

.footer-bottom {
  margin-top: 3rem;
  padding: 1.5rem 0;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.85rem;
  color: rgba(255, 255, 255, 0.5);
}

.footer-bottom-links {
  display: flex;
  gap: 1.5rem;
}

.footer-bottom-links a {
  color: rgba(255, 255, 255, 0.5);
  text-decoration: none;
  transition: color 0.3s;
}

.footer-bottom-links a:hover {
  color: #52b788;
}

@media (max-width: 768px) {
  .footer-grid {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  .footer-bottom {
    flex-direction: column;
    gap: 1rem;
    text-align: center;
  }
}
</style>
