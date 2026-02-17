<template>
  <router-link :to="`/property/${property.id}`" class="property-card">
    <div class="card-image">
      <img :src="property.image" :alt="property.title" loading="lazy" />
      <div class="card-badges">
        <span class="badge badge-status">{{ property.status }}</span>
        <span class="badge badge-type">{{ property.type }}</span>
      </div>
      <div class="card-price">{{ formatPrice(property.price) }}</div>
      <div class="card-overlay">
        <span class="view-btn">View Details <i class="fas fa-arrow-right"></i></span>
      </div>
    </div>
    <div class="card-body">
      <h3 class="card-title">{{ property.title }}</h3>
      <p class="card-location">
        <i class="fas fa-map-marker-alt"></i> {{ property.location }}
      </p>
      <div class="card-details">
        <div class="detail">
          <i class="fas fa-ruler-combined"></i>
          <span>{{ property.area }} {{ property.areaUnit }}</span>
        </div>
        <div class="detail">
          <i class="fas fa-layer-group"></i>
          <span>{{ property.zoning }}</span>
        </div>
        <div class="detail">
          <i class="fas fa-mountain"></i>
          <span>{{ property.topography }}</span>
        </div>
      </div>
      <div class="card-features">
        <span v-for="feature in property.features.slice(0, 3)" :key="feature" class="feature-tag">
          {{ feature }}
        </span>
        <span v-if="property.features.length > 3" class="feature-more">+{{ property.features.length - 3 }}</span>
      </div>
    </div>
  </router-link>
</template>

<script setup>
import { formatPrice } from '@/data/properties'

defineProps({
  property: { type: Object, required: true }
})
</script>

<style scoped>
.property-card {
  background: #fff;
  border-radius: 16px;
  overflow: hidden;
  text-decoration: none;
  color: inherit;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
  transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
  display: flex;
  flex-direction: column;
}

.property-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.12);
}

.card-image {
  position: relative;
  height: 240px;
  overflow: hidden;
}

.card-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s ease;
}

.property-card:hover .card-image img {
  transform: scale(1.08);
}

.card-overlay {
  position: absolute;
  inset: 0;
  background: rgba(27, 67, 50, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s;
}

.property-card:hover .card-overlay {
  opacity: 1;
}

.view-btn {
  background: #fff;
  color: #1b4332;
  padding: 0.7rem 1.6rem;
  border-radius: 50px;
  font-weight: 600;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transform: translateY(10px);
  transition: transform 0.3s;
}

.property-card:hover .view-btn {
  transform: translateY(0);
}

.card-badges {
  position: absolute;
  top: 1rem;
  left: 1rem;
  display: flex;
  gap: 0.5rem;
}

.badge {
  padding: 0.35rem 0.8rem;
  border-radius: 50px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.badge-status {
  background: #2d6a4f;
  color: #fff;
}

.badge-type {
  background: rgba(255, 255, 255, 0.95);
  color: #333;
}

.card-price {
  position: absolute;
  bottom: 1rem;
  right: 1rem;
  background: rgba(0, 0, 0, 0.75);
  color: #fff;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  font-weight: 700;
  font-size: 1.1rem;
  backdrop-filter: blur(4px);
}

.card-body {
  padding: 1.4rem;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.card-title {
  font-family: 'Playfair Display', serif;
  font-size: 1.2rem;
  font-weight: 600;
  color: #1b4332;
  margin: 0 0 0.5rem;
}

.card-location {
  color: #666;
  font-size: 0.88rem;
  margin: 0 0 1rem;
}

.card-location i {
  color: #e74c3c;
  margin-right: 0.3rem;
}

.card-details {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.5rem;
  padding: 1rem 0;
  border-top: 1px solid #f0f0f0;
  border-bottom: 1px solid #f0f0f0;
}

.detail {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.3rem;
  font-size: 0.78rem;
  color: #555;
  text-align: center;
}

.detail i {
  color: #2d6a4f;
  font-size: 0.9rem;
}

.card-features {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-top: 1rem;
  margin-top: auto;
  padding-top: 1rem;
}

.feature-tag {
  background: #f0faf4;
  color: #2d6a4f;
  padding: 0.25rem 0.6rem;
  border-radius: 6px;
  font-size: 0.75rem;
  font-weight: 500;
}

.feature-more {
  background: #e8e8e8;
  color: #666;
  padding: 0.25rem 0.6rem;
  border-radius: 6px;
  font-size: 0.75rem;
  font-weight: 600;
}
</style>
