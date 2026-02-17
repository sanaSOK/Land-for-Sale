<template>
  <div class="home">
    <!-- HERO SECTION -->
    <section class="hero">
      <div class="hero-bg">
        <img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1600&q=80" alt="Beautiful landscape" />
        <div class="hero-gradient"></div>
      </div>
      <div class="container hero-content">
        <div class="hero-badge">
          <i class="fas fa-award"></i> #1 Land Marketplace in the US
        </div>
        <h1 class="hero-title">
          Find Your Perfect <br />
          <span class="highlight">Piece of Land</span>
        </h1>
        <p class="hero-subtitle">
          Discover premium land listings across the United States. From sprawling ranches to
          oceanfront plots — your dream property awaits.
        </p>

        <!-- SEARCH BOX -->
        <div class="hero-search">
          <div class="search-field">
            <i class="fas fa-search"></i>
            <input v-model="searchQuery" type="text" placeholder="Search by location or property name..." @keyup.enter="goToProperties" />
          </div>
          <div class="search-field">
            <i class="fas fa-layer-group"></i>
            <select v-model="searchType">
              <option value="">All Types</option>
              <option v-for="type in propertyTypes" :key="type" :value="type">{{ type }}</option>
            </select>
          </div>
          <button class="search-btn" @click="goToProperties">
            <i class="fas fa-search"></i> Search
          </button>
        </div>

        <div class="hero-stats">
          <div class="stat">
            <span class="stat-number">500+</span>
            <span class="stat-label">Properties Listed</span>
          </div>
          <div class="stat">
            <span class="stat-number">50</span>
            <span class="stat-label">States Covered</span>
          </div>
          <div class="stat">
            <span class="stat-number">2,000+</span>
            <span class="stat-label">Happy Buyers</span>
          </div>
          <div class="stat">
            <span class="stat-number">15+</span>
            <span class="stat-label">Years Experience</span>
          </div>
        </div>
      </div>
      <div class="hero-scroll">
        <i class="fas fa-chevron-down"></i>
      </div>
    </section>

    <!-- FEATURED PROPERTIES -->
    <section class="section featured-section">
      <div class="container">
        <div class="section-header">
          <div class="section-badge">Featured Listings</div>
          <h2 class="section-title">Handpicked <span>Premium Properties</span></h2>
          <p class="section-desc">
            Explore our curated selection of the finest land listings, each carefully verified and ready for your next investment.
          </p>
        </div>

        <div class="properties-grid">
          <PropertyCard v-for="property in featuredProperties" :key="property.id" :property="property" />
        </div>

        <div class="section-cta">
          <router-link to="/properties" class="btn btn-primary btn-lg">
            View All Properties <i class="fas fa-arrow-right"></i>
          </router-link>
        </div>
      </div>
    </section>

    <!-- PROPERTY TYPES -->
    <section class="section types-section">
      <div class="container">
        <div class="section-header">
          <div class="section-badge">Categories</div>
          <h2 class="section-title">Explore by <span>Land Type</span></h2>
          <p class="section-desc">
            Whether you're looking for farmland, a residential plot, or commercial real estate — we've got you covered.
          </p>
        </div>

        <div class="types-grid">
          <router-link
            v-for="cat in categories"
            :key="cat.name"
            :to="`/properties?type=${cat.name}`"
            class="type-card"
          >
            <div class="type-icon" :style="{ background: cat.gradient }">
              <i :class="cat.icon"></i>
            </div>
            <h3>{{ cat.name }}</h3>
            <p>{{ cat.desc }}</p>
            <span class="type-count">{{ cat.count }} listings</span>
          </router-link>
        </div>
      </div>
    </section>

    <!-- WHY CHOOSE US -->
    <section class="section why-section">
      <div class="container">
        <div class="why-grid">
          <div class="why-content">
            <div class="section-badge">Why LandVista</div>
            <h2 class="section-title left-align">Your Trusted Partner in <span>Land Investment</span></h2>
            <p class="why-desc">
              With over 15 years of experience in the land market, we bring expertise, transparency, and dedication to every transaction.
            </p>
            <div class="why-features">
              <div class="why-feature" v-for="feature in whyFeatures" :key="feature.title">
                <div class="why-feature-icon">
                  <i :class="feature.icon"></i>
                </div>
                <div>
                  <h4>{{ feature.title }}</h4>
                  <p>{{ feature.desc }}</p>
                </div>
              </div>
            </div>
            <router-link to="/about" class="btn btn-primary">
              Learn More About Us <i class="fas fa-arrow-right"></i>
            </router-link>
          </div>
          <div class="why-image">
            <img src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80" alt="Beautiful landscape" />
            <div class="why-image-badge">
              <span class="badge-number">15+</span>
              <span class="badge-text">Years of<br>Excellence</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- TESTIMONIALS -->
    <section class="section testimonials-section">
      <div class="container">
        <div class="section-header">
          <div class="section-badge">Testimonials</div>
          <h2 class="section-title">What Our <span>Clients Say</span></h2>
        </div>

        <div class="testimonials-grid">
          <div class="testimonial-card" v-for="t in testimonials" :key="t.name">
            <div class="stars">
              <i class="fas fa-star" v-for="n in 5" :key="n"></i>
            </div>
            <p class="testimonial-text">"{{ t.text }}"</p>
            <div class="testimonial-author">
              <div class="author-avatar" :style="{ background: t.color }">
                {{ t.name.charAt(0) }}
              </div>
              <div>
                <h4>{{ t.name }}</h4>
                <span>{{ t.role }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA SECTION -->
    <section class="cta-section">
      <div class="container cta-content">
        <h2>Ready to Find Your Dream Land?</h2>
        <p>Browse hundreds of premium land listings and take the first step towards your vision.</p>
        <div class="cta-buttons">
          <router-link to="/properties" class="btn btn-white btn-lg">
            <i class="fas fa-search"></i> Browse Properties
          </router-link>
          <router-link to="/contact" class="btn btn-outline-white btn-lg">
            <i class="fas fa-phone"></i> Contact Us
          </router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import PropertyCard from '@/components/PropertyCard.vue'
import { properties, getFeaturedProperties, getPropertyTypes } from '@/data/properties'

const router = useRouter()
const searchQuery = ref('')
const searchType = ref('')

const featuredProperties = computed(() => getFeaturedProperties())
const propertyTypes = computed(() => getPropertyTypes())

function goToProperties() {
  const query = {}
  if (searchQuery.value) query.search = searchQuery.value
  if (searchType.value) query.type = searchType.value
  router.push({ path: '/properties', query })
}

const categories = [
  { name: 'Residential', icon: 'fas fa-home', desc: 'Perfect plots for your dream home build', count: properties.filter(p => p.type === 'Residential').length, gradient: 'linear-gradient(135deg, #2d6a4f, #52b788)' },
  { name: 'Agricultural', icon: 'fas fa-tractor', desc: 'Fertile farmland and ranch properties', count: properties.filter(p => p.type === 'Agricultural').length, gradient: 'linear-gradient(135deg, #b07d2e, #d4a53c)' },
  { name: 'Commercial', icon: 'fas fa-building', desc: 'Prime commercial and industrial sites', count: properties.filter(p => p.type === 'Commercial').length, gradient: 'linear-gradient(135deg, #2c3e6b, #4a6fa5)' },
  { name: 'Recreational', icon: 'fas fa-campground', desc: 'Nature retreats and recreational land', count: properties.filter(p => p.type === 'Recreational').length, gradient: 'linear-gradient(135deg, #6b3a2c, #a0634e)' },
]

const whyFeatures = [
  { icon: 'fas fa-shield-halved', title: 'Verified Listings', desc: 'Every property is physically inspected and legally verified before listing.' },
  { icon: 'fas fa-chart-line', title: 'Market Insights', desc: 'Get detailed market analysis and investment potential for every property.' },
  { icon: 'fas fa-handshake', title: 'Expert Guidance', desc: 'Our land specialists guide you through every step of the purchase process.' },
  { icon: 'fas fa-lock', title: 'Secure Transactions', desc: 'Protected payments and transparent documentation for peace of mind.' },
]

const testimonials = [
  { name: 'Sarah Johnson', role: 'Ranch Owner, Texas', text: 'LandVista made finding our dream ranch incredibly easy. The team was professional, knowledgeable, and truly cared about matching us with the perfect property.', color: '#2d6a4f' },
  { name: 'Michael Chen', role: 'Real Estate Investor', text: 'I\'ve bought three properties through LandVista. Their market insights and verification process give me complete confidence in every investment decision.', color: '#4a6fa5' },
  { name: 'Emily Rodriguez', role: 'Homeowner, Colorado', text: 'From our first call to closing day, the LandVista team was exceptional. They helped us navigate zoning, utilities, and everything in between. Highly recommended!', color: '#b07d2e' },
]
</script>

<style scoped>
/* HERO */
.hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  overflow: hidden;
}

.hero-bg {
  position: absolute;
  inset: 0;
}

.hero-bg img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.hero-gradient {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(27, 67, 50, 0.92) 0%, rgba(45, 106, 79, 0.8) 50%, rgba(27, 67, 50, 0.85) 100%);
}

.hero-content {
  position: relative;
  z-index: 2;
  padding-top: 6rem;
  text-align: center;
  color: #fff;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(8px);
  padding: 0.6rem 1.4rem;
  border-radius: 50px;
  font-size: 0.85rem;
  font-weight: 500;
  margin-bottom: 1.5rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.hero-badge i {
  color: #ffd700;
}

.hero-title {
  font-family: 'Playfair Display', serif;
  font-size: 4rem;
  font-weight: 700;
  line-height: 1.15;
  margin-bottom: 1.5rem;
  text-shadow: 0 2px 30px rgba(0, 0, 0, 0.2);
}

.hero-title .highlight {
  color: #95d5b2;
  position: relative;
}

.hero-subtitle {
  font-size: 1.2rem;
  max-width: 620px;
  margin: 0 auto 2.5rem;
  line-height: 1.7;
  color: rgba(255, 255, 255, 0.85);
}

/* HERO SEARCH */
.hero-search {
  display: flex;
  gap: 0;
  background: #fff;
  border-radius: 16px;
  padding: 0.5rem;
  max-width: 720px;
  margin: 0 auto 3rem;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
}

.search-field {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.8rem 1rem;
  border-right: 1px solid #eee;
}

.search-field:last-of-type {
  border-right: none;
  flex: 0.6;
}

.search-field i {
  color: #999;
  font-size: 0.9rem;
}

.search-field input,
.search-field select {
  border: none;
  outline: none;
  background: none;
  font-size: 0.95rem;
  color: #333;
  width: 100%;
  font-family: inherit;
}

.search-field select {
  cursor: pointer;
  appearance: none;
}

.search-btn {
  background: #2d6a4f;
  color: #fff;
  border: none;
  padding: 0.8rem 2rem;
  border-radius: 12px;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  white-space: nowrap;
}

.search-btn:hover {
  background: #1b4332;
}

/* HERO STATS */
.hero-stats {
  display: flex;
  justify-content: center;
  gap: 3rem;
}

.stat {
  text-align: center;
}

.stat-number {
  display: block;
  font-family: 'Playfair Display', serif;
  font-size: 2rem;
  font-weight: 700;
}

.stat-label {
  font-size: 0.85rem;
  color: rgba(255, 255, 255, 0.7);
}

.hero-scroll {
  position: absolute;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  animation: bounce 2s infinite;
  color: rgba(255, 255, 255, 0.6);
  font-size: 1.2rem;
}

@keyframes bounce {
  0%, 20%, 50%, 80%, 100% { transform: translateX(-50%) translateY(0); }
  40% { transform: translateX(-50%) translateY(-10px); }
  60% { transform: translateX(-50%) translateY(-5px); }
}

/* SECTIONS */
.section {
  padding: 6rem 0;
}

.section-header {
  text-align: center;
  margin-bottom: 3.5rem;
}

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
  font-size: 2.6rem;
  font-weight: 700;
  color: #1b4332;
  margin-bottom: 1rem;
}

.section-title span {
  color: #2d6a4f;
}

.section-title.left-align {
  text-align: left;
}

.section-desc {
  font-size: 1.05rem;
  color: #666;
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.7;
}

/* PROPERTIES GRID */
.properties-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: 2rem;
}

.section-cta {
  text-align: center;
  margin-top: 3rem;
}

/* FEATURED SECTION */
.featured-section {
  background: #fafcfb;
}

/* TYPES */
.types-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1.5rem;
}

.type-card {
  background: #fff;
  padding: 2rem;
  border-radius: 16px;
  text-decoration: none;
  color: inherit;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
  transition: all 0.3s;
  text-align: center;
  border: 1px solid #f0f0f0;
}

.type-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.1);
  border-color: #52b788;
}

.type-icon {
  width: 70px;
  height: 70px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1.2rem;
  font-size: 1.6rem;
  color: #fff;
}

.type-card h3 {
  font-family: 'Playfair Display', serif;
  font-size: 1.2rem;
  color: #1b4332;
  margin-bottom: 0.5rem;
}

.type-card p {
  color: #888;
  font-size: 0.88rem;
  line-height: 1.5;
  margin-bottom: 1rem;
}

.type-count {
  color: #2d6a4f;
  font-weight: 600;
  font-size: 0.85rem;
}

/* WHY SECTION */
.why-section {
  background: #f5faf7;
}

.why-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
}

.why-desc {
  color: #666;
  line-height: 1.7;
  margin-bottom: 2rem;
}

.why-features {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.why-feature {
  display: flex;
  gap: 1rem;
  align-items: flex-start;
}

.why-feature-icon {
  width: 48px;
  height: 48px;
  min-width: 48px;
  border-radius: 12px;
  background: #2d6a4f;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
}

.why-feature h4 {
  font-size: 1rem;
  color: #1b4332;
  margin-bottom: 0.3rem;
}

.why-feature p {
  color: #888;
  font-size: 0.88rem;
  line-height: 1.5;
}

.why-image {
  position: relative;
  border-radius: 20px;
  overflow: hidden;
}

.why-image img {
  width: 100%;
  height: 500px;
  object-fit: cover;
  border-radius: 20px;
}

.why-image-badge {
  position: absolute;
  bottom: 1.5rem;
  right: 1.5rem;
  background: #fff;
  padding: 1rem 1.5rem;
  border-radius: 16px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
  display: flex;
  align-items: center;
  gap: 0.8rem;
}

.badge-number {
  font-family: 'Playfair Display', serif;
  font-size: 2rem;
  font-weight: 700;
  color: #2d6a4f;
}

.badge-text {
  font-size: 0.8rem;
  color: #666;
  line-height: 1.3;
}

/* TESTIMONIALS */
.testimonials-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: 2rem;
}

.testimonial-card {
  background: #fff;
  padding: 2rem;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
  border: 1px solid #f0f0f0;
  transition: all 0.3s;
}

.testimonial-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
}

.stars {
  margin-bottom: 1rem;
}

.stars i {
  color: #ffc107;
  margin-right: 2px;
}

.testimonial-text {
  color: #555;
  line-height: 1.7;
  font-size: 0.95rem;
  margin-bottom: 1.5rem;
  font-style: italic;
}

.testimonial-author {
  display: flex;
  align-items: center;
  gap: 0.8rem;
}

.author-avatar {
  width: 45px;
  height: 45px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-weight: 700;
  font-size: 1.1rem;
}

.testimonial-author h4 {
  font-size: 0.95rem;
  color: #1b4332;
  margin-bottom: 0.15rem;
}

.testimonial-author span {
  font-size: 0.8rem;
  color: #999;
}

/* CTA SECTION */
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
  max-width: 500px;
  margin-left: auto;
  margin-right: auto;
}

.cta-buttons {
  display: flex;
  justify-content: center;
  gap: 1rem;
}

/* RESPONSIVE */
@media (max-width: 768px) {
  .hero-title {
    font-size: 2.4rem;
  }

  .hero-search {
    flex-direction: column;
    gap: 0;
  }

  .search-field {
    border-right: none;
    border-bottom: 1px solid #eee;
  }

  .search-field:last-of-type {
    flex: 1;
  }

  .hero-stats {
    flex-wrap: wrap;
    gap: 1.5rem;
  }

  .stat {
    flex: 1;
    min-width: 120px;
  }

  .section-title {
    font-size: 1.8rem;
  }

  .properties-grid,
  .testimonials-grid {
    grid-template-columns: 1fr;
  }

  .why-grid {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  .cta-content h2 {
    font-size: 1.8rem;
  }

  .cta-buttons {
    flex-direction: column;
    align-items: center;
  }
}
</style>
