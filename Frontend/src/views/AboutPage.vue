<template>
  <div class="about-page">
    <!-- PAGE HEADER -->
    <section class="page-hero">
      <div class="page-hero-bg">
        <img src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1600&q=80" alt="About Us" />
        <div class="page-hero-overlay"></div>
      </div>
      <div class="container page-hero-content">
        <div class="breadcrumb">
          <router-link to="/">Home</router-link>
          <i class="fas fa-chevron-right"></i>
          <span>About Us</span>
        </div>
        <h1>About LandVista</h1>
        <p>Your trusted partner in premium land sales and investment opportunities across America.</p>
      </div>
    </section>

    <!-- OUR STORY -->
    <section class="section">
      <div class="container">
        <div class="story-grid">
          <div class="story-content">
            <div class="section-badge">Our Story</div>
            <h2>Connecting People with <span>Their Perfect Land</span> Since 2010</h2>
            <p>LandVista was founded with a simple mission: to make buying land as easy and transparent as possible. What started as a small real estate office in New York has grown into the nation's premier land marketplace.</p>
            <p>We understand that land is more than just property — it's potential. Whether you're looking to build your dream home, start a farm, or make a smart investment, our team of experienced land specialists is here to guide you every step of the way.</p>
            <div class="story-stats">
              <div class="story-stat">
                <span class="stat-num">500+</span>
                <span class="stat-txt">Properties Sold</span>
              </div>
              <div class="story-stat">
                <span class="stat-num">50</span>
                <span class="stat-txt">States Covered</span>
              </div>
              <div class="story-stat">
                <span class="stat-num">98%</span>
                <span class="stat-txt">Client Satisfaction</span>
              </div>
            </div>
          </div>
          <div class="story-image">
            <img src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80" alt="Our story" />
          </div>
        </div>
      </div>
    </section>

    <!-- VALUES -->
    <section class="section values-section">
      <div class="container">
        <div class="section-header">
          <div class="section-badge">Our Values</div>
          <h2 class="section-title">What Drives <span>Our Success</span></h2>
        </div>
        <div class="values-grid">
          <div class="value-card" v-for="v in values" :key="v.title">
            <div class="value-icon">
              <i :class="v.icon"></i>
            </div>
            <h3>{{ v.title }}</h3>
            <p>{{ v.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- TEAM -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <div class="section-badge">Our Team</div>
          <h2 class="section-title">Meet the <span>Experts</span></h2>
          <p class="section-desc">Our team of passionate land specialists brings decades of combined experience to help you find the perfect property.</p>
        </div>
        <div class="team-grid">
          <div class="team-card" v-for="member in team" :key="member.name">
            <div class="team-avatar" :style="{ background: member.bg }">
              {{ member.name.split(' ').map(n => n[0]).join('') }}
            </div>
            <h3>{{ member.name }}</h3>
            <span class="team-role">{{ member.role }}</span>
            <p>{{ member.bio }}</p>
            <div class="team-socials">
              <a href="#"><i class="fab fa-linkedin-in"></i></a>
              <a href="#"><i class="fab fa-twitter"></i></a>
              <a href="#"><i class="fas fa-envelope"></i></a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="cta-section">
      <div class="container cta-content">
        <h2>Ready to Start Your Land Journey?</h2>
        <p>Let our experienced team help you find the perfect piece of land.</p>
        <div class="cta-buttons">
          <router-link to="/properties" class="btn btn-white btn-lg">Browse Properties</router-link>
          <router-link to="/contact" class="btn btn-outline-white btn-lg">Get in Touch</router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
const values = [
  { icon: 'fas fa-eye', title: 'Transparency', desc: 'We believe in complete openness. Every listing includes detailed documentation, verified boundaries, and honest assessments.' },
  { icon: 'fas fa-handshake', title: 'Integrity', desc: 'Our reputation is built on trust. We never oversell and always ensure our clients make informed decisions.' },
  { icon: 'fas fa-lightbulb', title: 'Innovation', desc: 'We leverage cutting-edge technology including satellite imaging, virtual tours, and data analytics for better decisions.' },
  { icon: 'fas fa-users', title: 'Client-First', desc: 'Your goals are our priority. We take the time to understand your vision and match you with the ideal property.' },
  { icon: 'fas fa-leaf', title: 'Sustainability', desc: 'We promote responsible land use and partner with conservation organizations to protect natural resources.' },
  { icon: 'fas fa-trophy', title: 'Excellence', desc: 'We strive for excellence in every transaction, from the first inquiry to the final closing and beyond.' },
]

const team = [
  { name: 'James Mitchell', role: 'Founder & CEO', bio: 'With 20+ years in real estate, James founded LandVista to revolutionize the land buying experience.', bg: 'linear-gradient(135deg, #2d6a4f, #52b788)' },
  { name: 'Sarah Williams', role: 'Head of Sales', bio: 'Sarah leads our sales team with expertise in residential and agricultural properties across 30 states.', bg: 'linear-gradient(135deg, #4a6fa5, #7ea8d4)' },
  { name: 'David Chen', role: 'Market Analyst', bio: 'David provides data-driven market insights that help our clients make smart investment decisions.', bg: 'linear-gradient(135deg, #b07d2e, #d4a53c)' },
  { name: 'Emily Rodriguez', role: 'Client Relations', bio: 'Emily ensures every client receives personalized attention and a seamless buying experience.', bg: 'linear-gradient(135deg, #6b3a2c, #a0634e)' },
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

.section-header { text-align: center; margin-bottom: 3rem; }

.section-badge {
  display: inline-block;
  background: #f0faf4;
  color: #2d6a4f;
  padding: 0.4rem 1.2rem;
  border-radius: 50px;
  font-size: 0.85rem;
  font-weight: 600;
  margin-bottom: 1rem;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.section-title {
  font-family: 'Playfair Display', serif;
  font-size: 2.4rem;
  color: #1b4332;
  margin-bottom: 0.5rem;
}

.section-title span { color: #2d6a4f; }

.section-desc {
  color: #666;
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.7;
}

/* STORY */
.story-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
}

.story-content h2 {
  font-family: 'Playfair Display', serif;
  font-size: 2.2rem;
  color: #1b4332;
  margin-bottom: 1.5rem;
  line-height: 1.3;
}

.story-content h2 span { color: #2d6a4f; }

.story-content p {
  color: #666;
  line-height: 1.8;
  margin-bottom: 1rem;
}

.story-stats {
  display: flex;
  gap: 2rem;
  margin-top: 2rem;
  padding-top: 2rem;
  border-top: 1px solid #eee;
}

.story-stat { text-align: center; }

.stat-num {
  display: block;
  font-family: 'Playfair Display', serif;
  font-size: 2rem;
  font-weight: 700;
  color: #2d6a4f;
}

.stat-txt {
  font-size: 0.85rem;
  color: #888;
}

.story-image {
  border-radius: 20px;
  overflow: hidden;
}

.story-image img {
  width: 100%;
  height: 450px;
  object-fit: cover;
  border-radius: 20px;
}

/* VALUES */
.values-section { background: #fafcfb; }

.values-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
}

.value-card {
  background: #fff;
  padding: 2rem;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.04);
  border: 1px solid #f0f0f0;
  transition: all 0.3s;
}

.value-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
}

.value-icon {
  width: 55px;
  height: 55px;
  border-radius: 14px;
  background: #f0faf4;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.3rem;
  color: #2d6a4f;
  margin-bottom: 1.2rem;
}

.value-card h3 {
  font-family: 'Playfair Display', serif;
  font-size: 1.15rem;
  color: #1b4332;
  margin-bottom: 0.6rem;
}

.value-card p {
  color: #888;
  font-size: 0.88rem;
  line-height: 1.6;
}

/* TEAM */
.team-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 2rem;
}

.team-card {
  text-align: center;
  background: #fff;
  padding: 2rem;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
  border: 1px solid #f0f0f0;
  transition: all 0.3s;
}

.team-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.08);
}

.team-avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-weight: 700;
  font-size: 1.3rem;
  margin: 0 auto 1rem;
}

.team-card h3 {
  font-family: 'Playfair Display', serif;
  font-size: 1.1rem;
  color: #1b4332;
  margin-bottom: 0.3rem;
}

.team-role {
  display: block;
  font-size: 0.85rem;
  color: #2d6a4f;
  font-weight: 500;
  margin-bottom: 0.8rem;
}

.team-card p {
  color: #888;
  font-size: 0.85rem;
  line-height: 1.6;
  margin-bottom: 1rem;
}

.team-socials {
  display: flex;
  justify-content: center;
  gap: 0.6rem;
}

.team-socials a {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  border: 1px solid #e0e0e0;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #666;
  text-decoration: none;
  transition: all 0.3s;
}

.team-socials a:hover {
  background: #2d6a4f;
  color: #fff;
  border-color: #2d6a4f;
}

/* CTA */
.cta-section {
  background: linear-gradient(135deg, #1b4332 0%, #2d6a4f 100%);
  padding: 5rem 0;
  text-align: center;
  color: #fff;
}

.cta-content h2 {
  font-family: 'Playfair Display', serif;
  font-size: 2.5rem;
  margin-bottom: 1rem;
}

.cta-content p {
  font-size: 1.1rem;
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 2rem;
}

.cta-buttons {
  display: flex;
  justify-content: center;
  gap: 1rem;
}

@media (max-width: 768px) {
  .story-grid { grid-template-columns: 1fr; gap: 2rem; }
  .page-hero-content h1 { font-size: 2rem; }
  .cta-content h2 { font-size: 1.8rem; }
  .cta-buttons { flex-direction: column; align-items: center; }
  .story-stats { flex-direction: column; gap: 1rem; }
}
</style>
