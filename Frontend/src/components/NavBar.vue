<template>
  <nav class="navbar" :class="{ scrolled: isScrolled, 'menu-open': isMobileMenuOpen }">
    <div class="container navbar-content">
      <router-link to="/" class="logo" @click="closeMobileMenu">
        <i class="fas fa-mountain-sun logo-icon"></i>
        <span class="logo-text">Land<span class="logo-accent">Sana</span></span>
      </router-link>

      <button class="mobile-toggle" @click="toggleMobileMenu" :aria-label="isMobileMenuOpen ? 'Close menu' : 'Open menu'">
        <span class="bar" :class="{ open: isMobileMenuOpen }"></span>
        <span class="bar" :class="{ open: isMobileMenuOpen }"></span>
        <span class="bar" :class="{ open: isMobileMenuOpen }"></span>
      </button>

      <div class="nav-links" :class="{ active: isMobileMenuOpen }">
        <router-link to="/" @click="closeMobileMenu">Home</router-link>
        <router-link to="/properties" @click="closeMobileMenu">Properties</router-link>
        <router-link to="/about" @click="closeMobileMenu">About</router-link>
        <router-link to="/contact" @click="closeMobileMenu">Contact</router-link>
        <router-link to="/properties" class="btn-nav" @click="closeMobileMenu">
          <i class="fas fa-search"></i> Explore Land
        </router-link>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)

function handleScroll() {
  isScrolled.value = window.scrollY > 50
}

function toggleMobileMenu() {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
  document.body.style.overflow = isMobileMenuOpen.value ? 'hidden' : ''
}

function closeMobileMenu() {
  isMobileMenuOpen.value = false
  document.body.style.overflow = ''
}

onMounted(() => window.addEventListener('scroll', handleScroll))
onUnmounted(() => window.removeEventListener('scroll', handleScroll))
</script>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  padding: 1.2rem 0;
  transition: all 0.35s ease;
  background: transparent;
}

.navbar.scrolled {
  background: rgba(255, 255, 255, 0.97);
  box-shadow: 0 2px 30px rgba(0, 0, 0, 0.08);
  padding: 0.8rem 0;
  backdrop-filter: blur(12px);
}

.navbar-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  text-decoration: none;
  z-index: 1001;
}

.logo-icon {
  font-size: 1.8rem;
  color: #2d6a4f;
  transition: color 0.3s;
}

.logo-text {
  font-family: 'Playfair Display', serif;
  font-size: 1.6rem;
  font-weight: 700;
  color: #fff;
  transition: color 0.3s;
}

.logo-accent {
  color: #52b788;
}

.navbar.scrolled .logo-text {
  color: #1b4332;
}

.navbar.scrolled .logo-icon {
  color: #2d6a4f;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 2rem;
}

.nav-links a {
  text-decoration: none;
  color: rgba(255, 255, 255, 0.9);
  font-weight: 500;
  font-size: 0.95rem;
  transition: color 0.3s;
  position: relative;
}

.nav-links a::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 0;
  height: 2px;
  background: #52b788;
  transition: width 0.3s;
}

.nav-links a:hover::after,
.nav-links a.router-link-exact-active::after {
  width: 100%;
}

.navbar.scrolled .nav-links a {
  color: #333;
}

.navbar.scrolled .nav-links a:hover {
  color: #2d6a4f;
}

.btn-nav {
  background: #2d6a4f !important;
  color: #fff !important;
  padding: 0.65rem 1.4rem !important;
  border-radius: 50px !important;
  font-weight: 600 !important;
  transition: all 0.3s !important;
}

.btn-nav::after {
  display: none !important;
}

.btn-nav:hover {
  background: #1b4332 !important;
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(45, 106, 79, 0.3);
}

.btn-nav i {
  margin-right: 0.4rem;
}

.mobile-toggle {
  display: none;
  flex-direction: column;
  gap: 5px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.5rem;
  z-index: 1001;
}

.mobile-toggle .bar {
  width: 26px;
  height: 2.5px;
  background: #fff;
  border-radius: 2px;
  transition: all 0.3s ease;
}

.navbar.scrolled .mobile-toggle .bar {
  background: #333;
}

.bar.open:nth-child(1) {
  transform: rotate(45deg) translate(5px, 5px);
}

.bar.open:nth-child(2) {
  opacity: 0;
}

.bar.open:nth-child(3) {
  transform: rotate(-45deg) translate(6px, -6px);
}

@media (max-width: 768px) {
  .mobile-toggle {
    display: flex;
  }

  .nav-links {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(27, 67, 50, 0.98);
    flex-direction: column;
    justify-content: center;
    gap: 2rem;
    opacity: 0;
    visibility: hidden;
    transition: all 0.35s ease;
    backdrop-filter: blur(10px);
  }

  .nav-links.active {
    opacity: 1;
    visibility: visible;
  }

  .nav-links a {
    color: #fff !important;
    font-size: 1.3rem;
  }

  .navbar.menu-open .mobile-toggle .bar {
    background: #fff;
  }
}
</style>
