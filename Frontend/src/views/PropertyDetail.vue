<template>
  <div class="property-detail" v-if="property">
    <!-- PAGE HEADER -->
    <section class="detail-hero">
      <div class="detail-hero-bg">
        <img :src="property.images[activeImage]" :alt="property.title" />
        <div class="detail-hero-overlay"></div>
      </div>
      <div class="container detail-hero-content">
        <div class="breadcrumb">
          <router-link to="/">Home</router-link>
          <i class="fas fa-chevron-right"></i>
          <router-link to="/properties">Properties</router-link>
          <i class="fas fa-chevron-right"></i>
          <span>{{ property.title }}</span>
        </div>
      </div>
    </section>

    <!-- GALLERY -->
    <section class="gallery-section">
      <div class="container">
        <div class="gallery">
          <div class="gallery-main">
            <img :src="property.images[activeImage]" :alt="property.title" />
            <div class="gallery-badges">
              <span class="badge badge-status">{{ property.status }}</span>
              <span class="badge badge-type">{{ property.type }}</span>
            </div>
          </div>
          <div class="gallery-thumbs">
            <button
              v-for="(img, idx) in property.images"
              :key="idx"
              class="thumb"
              :class="{ active: idx === activeImage }"
              @click="activeImage = idx"
            >
              <img :src="img" :alt="`View ${idx + 1}`" />
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- CONTENT -->
    <section class="detail-content">
      <div class="container">
        <div class="detail-grid">
          <!-- LEFT COLUMN -->
          <div class="detail-main">
            <div class="detail-header">
              <div>
                <h1>{{ property.title }}</h1>
                <p class="detail-location">
                  <i class="fas fa-map-marker-alt"></i> {{ property.location }}
                </p>
              </div>
              <div class="detail-price">{{ formatPrice(property.price) }}</div>
            </div>

            <!-- KEY STATS -->
            <div class="key-stats">
              <div class="stat-card">
                <i class="fas fa-ruler-combined"></i>
                <div>
                  <span class="stat-value">{{ property.area }}</span>
                  <span class="stat-label">{{ property.areaUnit }}</span>
                </div>
              </div>
              <div class="stat-card">
                <i class="fas fa-layer-group"></i>
                <div>
                  <span class="stat-value">{{ property.zoning }}</span>
                  <span class="stat-label">Zoning</span>
                </div>
              </div>
              <div class="stat-card">
                <i class="fas fa-mountain"></i>
                <div>
                  <span class="stat-value">{{ property.topography }}</span>
                  <span class="stat-label">Terrain</span>
                </div>
              </div>
              <div class="stat-card">
                <i class="fas fa-bolt"></i>
                <div>
                  <span class="stat-value">{{ property.utilities }}</span>
                  <span class="stat-label">Utilities</span>
                </div>
              </div>
            </div>

            <!-- DESCRIPTION -->
            <div class="content-section">
              <h2>About This Property</h2>
              <p>{{ property.description }}</p>
            </div>

            <!-- FEATURES -->
            <div class="content-section">
              <h2>Features & Amenities</h2>
              <div class="features-grid">
                <div v-for="feature in property.features" :key="feature" class="feature-item">
                  <i class="fas fa-check-circle"></i>
                  <span>{{ feature }}</span>
                </div>
              </div>
            </div>

            <!-- MAP (PLACEHOLDER) -->
            <div class="content-section">
              <h2>Location</h2>
              <div class="map-placeholder">
                <i class="fas fa-map"></i>
                <p>{{ property.location }}</p>
                <span>Interactive map available upon inquiry</span>
              </div>
            </div>
          </div>

          <!-- RIGHT COLUMN - SIDEBAR -->
          <div class="detail-sidebar">
            <div class="sidebar-card inquiry-card">
              <h3>Interested in this property?</h3>
              <p>Get in touch with our team for more details, site visits, and pricing negotiations.</p>
              <form class="inquiry-form" @submit.prevent="handleInquiry">
                <input type="text" placeholder="Your Name" required />
                <input type="email" placeholder="Your Email" required />
                <input type="tel" placeholder="Phone Number" />
                <textarea placeholder="I'm interested in this property..." rows="3"></textarea>
                <button type="submit" class="btn btn-primary btn-block">
                  <i class="fas fa-paper-plane"></i> Send Inquiry
                </button>
              </form>
              <div class="contact-options">
                <a href="tel:+15551234567" class="contact-option">
                  <i class="fas fa-phone"></i> Call Us
                </a>
                <a href="mailto:info@landvista.com" class="contact-option">
                  <i class="fas fa-envelope"></i> Email
                </a>
              </div>
            </div>

            <div class="sidebar-card">
              <h3>Property Summary</h3>
              <div class="summary-list">
                <div class="summary-item">
                  <span>Property Type</span>
                  <strong>{{ property.type }}</strong>
                </div>
                <div class="summary-item">
                  <span>Area</span>
                  <strong>{{ property.area }} {{ property.areaUnit }}</strong>
                </div>
                <div class="summary-item">
                  <span>Price per Acre</span>
                  <strong>{{ formatPrice(Math.round(property.price / property.area)) }}</strong>
                </div>
                <div class="summary-item">
                  <span>Zoning</span>
                  <strong>{{ property.zoning }}</strong>
                </div>
                <div class="summary-item">
                  <span>Year Listed</span>
                  <strong>{{ property.yearListed }}</strong>
                </div>
                <div class="summary-item">
                  <span>Status</span>
                  <strong class="status-active">{{ property.status }}</strong>
                </div>
              </div>
            </div>

            <div class="sidebar-card share-card">
              <h3>Share This Property</h3>
              <div class="share-buttons">
                <button class="share-btn"><i class="fab fa-facebook-f"></i></button>
                <button class="share-btn"><i class="fab fa-twitter"></i></button>
                <button class="share-btn"><i class="fab fa-linkedin-in"></i></button>
                <button class="share-btn"><i class="fas fa-link"></i></button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SIMILAR PROPERTIES -->
    <section class="section similar-section" v-if="similarProperties.length">
      <div class="container">
        <h2 class="section-title">Similar Properties</h2>
        <div class="properties-grid">
          <PropertyCard v-for="p in similarProperties" :key="p.id" :property="p" />
        </div>
      </div>
    </section>
  </div>

  <!-- NOT FOUND -->
  <div v-else class="not-found">
    <div class="container" style="padding-top: 10rem; text-align: center;">
      <i class="fas fa-map-marked-alt" style="font-size: 4rem; color: #ddd; margin-bottom: 1rem;"></i>
      <h2>Property Not Found</h2>
      <p>The property you're looking for doesn't exist or has been removed.</p>
      <router-link to="/properties" class="btn btn-primary" style="margin-top: 1rem;">Browse Properties</router-link>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import PropertyCard from '@/components/PropertyCard.vue'
import { getPropertyById, properties, formatPrice } from '@/data/properties'

const route = useRoute()
const activeImage = ref(0)

const property = computed(() => getPropertyById(route.params.id))

const similarProperties = computed(() => {
  if (!property.value) return []
  return properties
    .filter(p => p.type === property.value.type && p.id !== property.value.id)
    .slice(0, 3)
})

watch(() => route.params.id, () => {
  activeImage.value = 0
})

function handleInquiry() {
  alert('Thank you for your inquiry! Our team will contact you shortly.')
}
</script>

<style scoped>
.detail-hero {
  position: relative;
  height: 300px;
  overflow: hidden;
}

.detail-hero-bg {
  position: absolute;
  inset: 0;
}

.detail-hero-bg img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: blur(2px);
}

.detail-hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(27, 67, 50, 0.6) 0%, rgba(27, 67, 50, 0.85) 100%);
}

.detail-hero-content {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: flex-end;
  height: 100%;
  padding-bottom: 2rem;
}

.breadcrumb {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  font-size: 0.9rem;
  color: #fff;
}

.breadcrumb a {
  color: rgba(255, 255, 255, 0.7);
  text-decoration: none;
}

.breadcrumb a:hover { color: #fff; }

.breadcrumb i { font-size: 0.7rem; color: rgba(255, 255, 255, 0.4); }

.breadcrumb span { color: #95d5b2; }

/* GALLERY */
.gallery-section {
  margin-top: -3rem;
  position: relative;
  z-index: 3;
  margin-bottom: 2rem;
}

.gallery-main {
  position: relative;
  border-radius: 20px;
  overflow: hidden;
  height: 500px;
  margin-bottom: 1rem;
}

.gallery-main img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.gallery-badges {
  position: absolute;
  top: 1.5rem;
  left: 1.5rem;
  display: flex;
  gap: 0.5rem;
}

.badge {
  padding: 0.4rem 1rem;
  border-radius: 50px;
  font-size: 0.8rem;
  font-weight: 600;
}

.badge-status { background: #2d6a4f; color: #fff; }
.badge-type { background: rgba(255, 255, 255, 0.95); color: #333; }

.gallery-thumbs {
  display: flex;
  gap: 0.8rem;
}

.thumb {
  width: 100px;
  height: 70px;
  border-radius: 10px;
  overflow: hidden;
  border: 3px solid transparent;
  cursor: pointer;
  transition: all 0.3s;
  padding: 0;
  background: none;
}

.thumb.active {
  border-color: #2d6a4f;
  box-shadow: 0 4px 15px rgba(45, 106, 79, 0.3);
}

.thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* DETAIL GRID */
.detail-grid {
  display: grid;
  grid-template-columns: 1fr 380px;
  gap: 2.5rem;
  align-items: start;
}

.detail-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 2rem;
}

.detail-header h1 {
  font-family: 'Playfair Display', serif;
  font-size: 2.2rem;
  color: #1b4332;
  margin-bottom: 0.5rem;
}

.detail-location {
  color: #666;
  font-size: 1rem;
}

.detail-location i {
  color: #e74c3c;
  margin-right: 0.3rem;
}

.detail-price {
  font-family: 'Playfair Display', serif;
  font-size: 2rem;
  font-weight: 700;
  color: #2d6a4f;
  white-space: nowrap;
}

/* KEY STATS */
.key-stats {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
  margin-bottom: 2.5rem;
}

.stat-card {
  display: flex;
  align-items: center;
  gap: 1rem;
  background: #f8fbf9;
  padding: 1.2rem;
  border-radius: 12px;
  border: 1px solid #e8f0ec;
}

.stat-card i {
  font-size: 1.3rem;
  color: #2d6a4f;
  width: 40px;
  text-align: center;
}

.stat-value {
  display: block;
  font-weight: 600;
  color: #1b4332;
  font-size: 0.95rem;
}

.stat-label {
  font-size: 0.78rem;
  color: #999;
}

/* CONTENT SECTIONS */
.content-section {
  margin-bottom: 2.5rem;
}

.content-section h2 {
  font-family: 'Playfair Display', serif;
  font-size: 1.5rem;
  color: #1b4332;
  margin-bottom: 1rem;
  padding-bottom: 0.8rem;
  border-bottom: 2px solid #f0f0f0;
}

.content-section p {
  color: #555;
  line-height: 1.8;
  font-size: 0.95rem;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.8rem;
}

.feature-item {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  padding: 0.8rem 1rem;
  background: #f8fbf9;
  border-radius: 10px;
  font-size: 0.9rem;
  color: #444;
}

.feature-item i {
  color: #2d6a4f;
}

.map-placeholder {
  background: #f0f5f2;
  border-radius: 16px;
  padding: 3rem;
  text-align: center;
  border: 2px dashed #d0ddd6;
}

.map-placeholder i {
  font-size: 2.5rem;
  color: #2d6a4f;
  margin-bottom: 0.5rem;
}

.map-placeholder p {
  font-weight: 600;
  color: #1b4332;
  margin-bottom: 0.3rem;
}

.map-placeholder span {
  font-size: 0.85rem;
  color: #999;
}

/* SIDEBAR */
.sidebar-card {
  background: #fff;
  border-radius: 16px;
  padding: 1.5rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
  border: 1px solid #f0f0f0;
  margin-bottom: 1.5rem;
}

.sidebar-card h3 {
  font-family: 'Playfair Display', serif;
  font-size: 1.2rem;
  color: #1b4332;
  margin-bottom: 0.8rem;
}

.inquiry-card p {
  color: #888;
  font-size: 0.88rem;
  margin-bottom: 1.2rem;
  line-height: 1.5;
}

.inquiry-form {
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
  margin-bottom: 1rem;
}

.inquiry-form input,
.inquiry-form textarea {
  border: 1px solid #e0e0e0;
  border-radius: 10px;
  padding: 0.75rem 1rem;
  font-size: 0.9rem;
  font-family: inherit;
  transition: border-color 0.3s;
  resize: none;
}

.inquiry-form input:focus,
.inquiry-form textarea:focus {
  border-color: #2d6a4f;
  outline: none;
}

.btn-block {
  width: 100%;
  justify-content: center;
}

.contact-options {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.8rem;
}

.contact-option {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.75rem;
  border: 1px solid #e0e0e0;
  border-radius: 10px;
  color: #555;
  text-decoration: none;
  font-size: 0.85rem;
  font-weight: 500;
  transition: all 0.3s;
}

.contact-option:hover {
  border-color: #2d6a4f;
  color: #2d6a4f;
  background: #f8fbf9;
}

/* SUMMARY LIST */
.summary-list {
  display: flex;
  flex-direction: column;
}

.summary-item {
  display: flex;
  justify-content: space-between;
  padding: 0.8rem 0;
  border-bottom: 1px solid #f0f0f0;
  font-size: 0.9rem;
}

.summary-item:last-child { border-bottom: none; }

.summary-item span { color: #888; }
.summary-item strong { color: #333; }

.status-active { color: #2d6a4f !important; }

/* SHARE */
.share-buttons {
  display: flex;
  gap: 0.6rem;
}

.share-btn {
  width: 42px;
  height: 42px;
  border-radius: 10px;
  border: 1px solid #e0e0e0;
  background: #fff;
  color: #666;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
}

.share-btn:hover {
  background: #2d6a4f;
  color: #fff;
  border-color: #2d6a4f;
}

/* SIMILAR */
.similar-section {
  background: #fafcfb;
}

.similar-section .section-title {
  font-family: 'Playfair Display', serif;
  font-size: 2rem;
  color: #1b4332;
  margin-bottom: 2rem;
}

.properties-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: 2rem;
}

.section { padding: 4rem 0; }

/* not found */
.not-found h2 {
  font-family: 'Playfair Display', serif;
  color: #1b4332;
  margin-bottom: 0.5rem;
}

.not-found p { color: #888; }

@media (max-width: 768px) {
  .detail-grid {
    grid-template-columns: 1fr;
  }

  .gallery-main { height: 300px; }

  .detail-header {
    flex-direction: column;
    gap: 1rem;
  }

  .detail-header h1 { font-size: 1.6rem; }

  .key-stats { grid-template-columns: 1fr; }

  .features-grid { grid-template-columns: 1fr; }

  .properties-grid { grid-template-columns: 1fr; }
}
</style>
