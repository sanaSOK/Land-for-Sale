<template>
  <div class="contact-page">
    <!-- PAGE HEADER -->
    <section class="page-hero">
      <div class="page-hero-bg">
        <img src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1600&q=80" alt="Contact Us" />
        <div class="page-hero-overlay"></div>
      </div>
      <div class="container page-hero-content">
        <div class="breadcrumb">
          <router-link to="/">Home</router-link>
          <i class="fas fa-chevron-right"></i>
          <span>Contact Us</span>
        </div>
        <h1>Get in Touch</h1>
        <p>Have questions about a property or need help finding the perfect land? We're here to help.</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="contact-grid">
          <!-- CONTACT FORM -->
          <div class="contact-form-wrapper">
            <h2>Send Us a Message</h2>
            <p class="form-subtitle">Fill out the form below and our team will get back to you within 24 hours.</p>

            <form class="contact-form" @submit.prevent="handleSubmit">
              <div class="form-row">
                <div class="form-group">
                  <label>First Name *</label>
                  <input v-model="form.firstName" type="text" placeholder="Sok" required />
                </div>
                <div class="form-group">
                  <label>Last Name *</label>
                  <input v-model="form.lastName" type="text" placeholder="Sana" required />
                </div>
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label>Email Address *</label>
                  <input v-model="form.email" type="email" placeholder="soksana@email.com" required />
                </div>
                <div class="form-group">
                  <label>Phone Number</label>
                  <input v-model="form.phone" type="tel" placeholder="+(555) 123-456-789" />
                </div>
              </div>
              <div class="form-group">
                <label>Subject *</label>
                <select v-model="form.subject" required>
                  <option value="">Select a subject</option>
                  <option>Property Inquiry</option>
                  <option>Schedule a Visit</option>
                  <option>Selling My Land</option>
                  <option>Investment Advice</option>
                  <option>General Question</option>
                </select>
              </div>
              <div class="form-group">
                <label>Message *</label>
                <textarea v-model="form.message" rows="5" placeholder="Tell us how we can help you..." required></textarea>
              </div>
              <button type="submit" class="btn btn-primary btn-lg btn-block" :disabled="submitted">
                <template v-if="!submitted">
                  <i class="fas fa-paper-plane"></i> Send Message
                </template>
                <template v-else>
                  <i class="fas fa-check"></i> Message Sent!
                </template>
              </button>
            </form>
          </div>

          <!-- CONTACT INFO -->
          <div class="contact-info">
            <div class="info-card main-card">
              <h3>Contact Information</h3>
              <p>Reach out to us through any of these channels. Our team is available Monday through Friday, 8am - 6pm EST.</p>

              <div class="info-items">
                <div class="info-item">
                  <div class="info-icon">
                    <i class="fas fa-map-marker-alt"></i>
                  </div>
                  <div>
                    <h4>Our Office</h4>
                    <p>123 Land Avenue, Suite 500<br>New York, NY 10001</p>
                  </div>
                </div>
                <div class="info-item">
                  <div class="info-icon">
                    <i class="fas fa-phone"></i>
                  </div>
                  <div>
                    <h4>Phone</h4>
                    <p>+1 (555) 123-4567<br>+1 (555) 987-6543</p>
                  </div>
                </div>
                <div class="info-item">
                  <div class="info-icon">
                    <i class="fas fa-envelope"></i>
                  </div>
                  <div>
                    <h4>Email</h4>
                    <p>info@landvista.com<br>sales@landvista.com</p>
                  </div>
                </div>
                <div class="info-item">
                  <div class="info-icon">
                    <i class="fas fa-clock"></i>
                  </div>
                  <div>
                    <h4>Business Hours</h4>
                    <p>Mon - Fri: 8:00 AM - 6:00 PM<br>Sat: 9:00 AM - 2:00 PM</p>
                  </div>
                </div>
              </div>

              <div class="info-socials">
                <a href="https://www.facebook.com/"><i class="fab fa-facebook-f"></i></a>
                <a href="https://github.com/sanaSOK"><i class="fab fa-github"></i></a>
                <a href="https://www.instagram.com/"><i class="fab fa-instagram"></i></a>
                <a href="https://www.youtube.com/@NAAKIO-nj9of"><i class="fab fa-youtube"></i></a>
              </div>
            </div>

            <div class="info-card faq-card">
              <h3><i class="fas fa-question-circle"></i> Quick FAQ</h3>
              <div class="faq-item" v-for="faq in faqs" :key="faq.q">
                <h4>{{ faq.q }}</h4>
                <p>{{ faq.a }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const submitted = ref(false)
const form = ref({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  subject: '',
  message: ''
})

function handleSubmit() {
  submitted.value = true
  setTimeout(() => {
    submitted.value = false
    form.value = { firstName: '', lastName: '', email: '', phone: '', subject: '', message: '' }
  }, 3000)
}

const faqs = [
  { q: 'How do I schedule a property visit?', a: 'Simply fill out the contact form or call us. We\'ll coordinate a convenient time for your visit.' },
  { q: 'Do you offer financing options?', a: 'Yes, we work with several lending partners to offer flexible financing solutions.' },
  { q: 'What documents do I need?', a: 'You\'ll typically need valid ID, proof of funds, and a pre-approval letter if financing.' },
]
</script>

<style scoped>
.page-hero {
  position: relative;
  height: 380px;
  display: flex;
  align-items: flex-end;
}

.page-hero-bg {
  position: absolute;
  inset: 0;
}

.page-hero-bg img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.page-hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(27, 67, 50, 0.7) 0%, rgba(27, 67, 50, 0.9) 100%);
}

.page-hero-content {
  position: relative;
  z-index: 2;
  padding-bottom: 3rem;
  color: #fff;
}

.breadcrumb {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  margin-bottom: 1rem;
  font-size: 0.9rem;
}

.breadcrumb a { color: rgba(255, 255, 255, 0.7); text-decoration: none; }
.breadcrumb a:hover { color: #fff; }
.breadcrumb i { font-size: 0.7rem; color: rgba(255, 255, 255, 0.4); }
.breadcrumb span { color: #95d5b2; }

.page-hero-content h1 {
  font-family: 'Playfair Display', serif;
  font-size: 2.8rem;
  font-weight: 700;
  margin-bottom: 0.8rem;
}

.page-hero-content p {
  font-size: 1.1rem;
  color: rgba(255, 255, 255, 0.8);
  max-width: 500px;
}

/* SECTION */
.section { padding: 5rem 0; }

/* CONTACT GRID */
.contact-grid {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 3rem;
  align-items: start;
}

/* FORM */
.contact-form-wrapper h2 {
  font-family: 'Playfair Display', serif;
  font-size: 2rem;
  color: #1b4332;
  margin-bottom: 0.5rem;
}

.form-subtitle {
  color: #888;
  margin-bottom: 2rem;
  font-size: 0.95rem;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.form-group {
  margin-bottom: 1.2rem;
}

.form-group label {
  display: block;
  font-size: 0.85rem;
  font-weight: 600;
  color: #555;
  margin-bottom: 0.5rem;
}

.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  border: 1px solid #e0e0e0;
  border-radius: 10px;
  padding: 0.8rem 1rem;
  font-size: 0.9rem;
  font-family: inherit;
  transition: border-color 0.3s;
  resize: none;
  background: #fff;
  box-sizing: border-box;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  border-color: #2d6a4f;
  outline: none;
  box-shadow: 0 0 0 3px rgba(45, 106, 79, 0.1);
}

.btn-block {
  width: 100%;
  justify-content: center;
}

button:disabled {
  background: #52b788 !important;
  cursor: not-allowed;
}

/* CONTACT INFO */
.info-card {
  background: #fff;
  border-radius: 16px;
  padding: 2rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
  border: 1px solid #f0f0f0;
  margin-bottom: 1.5rem;
}

.main-card {
  background: #1b4332;
  color: #fff;
  border: none;
}

.main-card h3 {
  font-family: 'Playfair Display', serif;
  font-size: 1.3rem;
  margin-bottom: 0.8rem;
}

.main-card > p {
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.9rem;
  line-height: 1.6;
  margin-bottom: 2rem;
}

.info-items {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.info-item {
  display: flex;
  gap: 1rem;
  align-items: flex-start;
}

.info-icon {
  width: 45px;
  height: 45px;
  min-width: 45px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #95d5b2;
  font-size: 1rem;
}

.info-item h4 {
  font-size: 0.9rem;
  margin-bottom: 0.3rem;
}

.info-item p {
  font-size: 0.85rem;
  color: rgba(255, 255, 255, 0.7);
  line-height: 1.5;
}

.info-socials {
  display: flex;
  gap: 0.6rem;
}

.info-socials a {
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

.info-socials a:hover {
  background: #52b788;
  transform: translateY(-2px);
}

/* FAQ */
.faq-card h3 {
  font-family: 'Playfair Display', serif;
  font-size: 1.15rem;
  color: #1b4332;
  margin-bottom: 1.2rem;
}

.faq-card h3 i {
  color: #2d6a4f;
  margin-right: 0.4rem;
}

.faq-item {
  padding: 1rem 0;
  border-bottom: 1px solid #f0f0f0;
}

.faq-item:last-child { border-bottom: none; }

.faq-item h4 {
  font-size: 0.9rem;
  color: #333;
  margin-bottom: 0.4rem;
}

.faq-item p {
  font-size: 0.85rem;
  color: #888;
  line-height: 1.5;
}

@media (max-width: 768px) {
  .contact-grid { grid-template-columns: 1fr; }
  .form-row { grid-template-columns: 1fr; }
  .page-hero-content h1 { font-size: 2rem; }
}
</style>
