<template>
  <div class="properties-page">
    <!-- PAGE HEADER -->
    <section class="page-hero">
      <div class="page-hero-bg">
        <img src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1600&q=80" alt="Properties" />
        <div class="page-hero-overlay"></div>
      </div>
      <div class="container page-hero-content">
        <div class="breadcrumb">
          <router-link to="/">Home</router-link>
          <i class="fas fa-chevron-right"></i>
          <span>Properties</span>
        </div>
        <h1>Explore Our Properties</h1>
        <p>Browse through our extensive collection of premium land listings across the nation.</p>
      </div>
    </section>

    <!-- FILTERS + LISTINGS -->
    <section class="section">
      <div class="container">
        <!-- FILTER BAR -->
        <div class="filter-bar">
          <div class="filter-row">
            <div class="filter-group">
              <label>Search</label>
              <div class="filter-input">
                <i class="fas fa-search"></i>
                <input v-model="filters.search" type="text" placeholder="Location or name..." />
              </div>
            </div>
            <div class="filter-group">
              <label>Type</label>
              <select v-model="filters.type">
                <option value="">All Types</option>
                <option v-for="type in propertyTypes" :key="type" :value="type">{{ type }}</option>
              </select>
            </div>
            <div class="filter-group">
              <label>Price Range</label>
              <select v-model="filters.priceRange">
                <option value="">Any Price</option>
                <option value="0-200000">Under $200K</option>
                <option value="200000-500000">$200K - $500K</option>
                <option value="500000-1000000">$500K - $1M</option>
                <option value="1000000-99999999">$1M+</option>
              </select>
            </div>
            <div class="filter-group">
              <label>Sort By</label>
              <select v-model="filters.sort">
                <option value="newest">Newest First</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="area-desc">Largest Area</option>
              </select>
            </div>
          </div>
          <div class="filter-summary">
            <span class="results-count">
              <strong>{{ filteredProperties.length }}</strong> properties found
            </span>
            <button v-if="hasActiveFilters" class="clear-btn" @click="clearFilters">
              <i class="fas fa-times"></i> Clear Filters
            </button>
          </div>
        </div>

        <!-- LISTINGS -->
        <div v-if="filteredProperties.length" class="properties-grid">
          <PropertyCard v-for="property in filteredProperties" :key="property.id" :property="property" />
        </div>
        <div v-else class="no-results">
          <i class="fas fa-search"></i>
          <h3>No properties found</h3>
          <p>Try adjusting your filters to see more results.</p>
          <button class="btn btn-primary" @click="clearFilters">Clear All Filters</button>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import PropertyCard from '@/components/PropertyCard.vue'
import { properties, getPropertyTypes } from '@/data/properties'

const route = useRoute()
const propertyTypes = getPropertyTypes()

const filters = ref({
  search: '',
  type: '',
  priceRange: '',
  sort: 'newest',
})

onMounted(() => {
  if (route.query.search) filters.value.search = route.query.search
  if (route.query.type) filters.value.type = route.query.type
})

watch(() => route.query, (q) => {
  if (q.search) filters.value.search = q.search
  if (q.type) filters.value.type = q.type
}, { immediate: true })

const hasActiveFilters = computed(() => {
  return filters.value.search || filters.value.type || filters.value.priceRange
})

const filteredProperties = computed(() => {
  let result = [...properties]

  if (filters.value.search) {
    const q = filters.value.search.toLowerCase()
    result = result.filter(p =>
      p.title.toLowerCase().includes(q) ||
      p.location.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
    )
  }

  if (filters.value.type) {
    result = result.filter(p => p.type === filters.value.type)
  }

  if (filters.value.priceRange) {
    const [min, max] = filters.value.priceRange.split('-').map(Number)
    result = result.filter(p => p.price >= min && p.price <= max)
  }

  switch (filters.value.sort) {
    case 'price-asc': result.sort((a, b) => a.price - b.price); break
    case 'price-desc': result.sort((a, b) => b.price - a.price); break
    case 'area-desc': result.sort((a, b) => b.area - a.area); break
    default: result.sort((a, b) => b.yearListed - a.yearListed)
  }

  return result
})

function clearFilters() {
  filters.value = { search: '', type: '', priceRange: '', sort: 'newest' }
}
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

.breadcrumb a {
  color: rgba(255, 255, 255, 0.7);
  text-decoration: none;
}

.breadcrumb a:hover {
  color: #fff;
}

.breadcrumb i {
  font-size: 0.7rem;
  color: rgba(255, 255, 255, 0.4);
}

.breadcrumb span {
  color: #95d5b2;
}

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

/* FILTER BAR */
.filter-bar {
  background: #fff;
  border-radius: 16px;
  padding: 1.5rem;
  margin-top: -2rem;
  position: relative;
  z-index: 3;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.08);
  margin-bottom: 2.5rem;
}

.filter-row {
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr 1fr;
  gap: 1rem;
}

.filter-group label {
  display: block;
  font-size: 0.78rem;
  font-weight: 600;
  color: #666;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 0.5rem;
}

.filter-input {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  border: 1px solid #e0e0e0;
  border-radius: 10px;
  padding: 0.7rem 1rem;
  transition: border-color 0.3s;
}

.filter-input:focus-within {
  border-color: #2d6a4f;
}

.filter-input i {
  color: #999;
}

.filter-input input {
  border: none;
  outline: none;
  width: 100%;
  font-size: 0.9rem;
  font-family: inherit;
}

.filter-group select {
  width: 100%;
  border: 1px solid #e0e0e0;
  border-radius: 10px;
  padding: 0.7rem 1rem;
  font-size: 0.9rem;
  font-family: inherit;
  background: #fff;
  cursor: pointer;
  transition: border-color 0.3s;
  appearance: none;
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3e%3cpath fill='none' stroke='%23666' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='m2 5 6 6 6-6'/%3e%3c/svg%3e");
  background-repeat: no-repeat;
  background-position: right 0.75rem center;
  background-size: 12px;
}

.filter-group select:focus {
  border-color: #2d6a4f;
  outline: none;
}

.filter-summary {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid #f0f0f0;
}

.results-count {
  color: #666;
  font-size: 0.9rem;
}

.clear-btn {
  background: none;
  border: 1px solid #ddd;
  padding: 0.4rem 1rem;
  border-radius: 50px;
  font-size: 0.8rem;
  color: #666;
  cursor: pointer;
  transition: all 0.3s;
}

.clear-btn:hover {
  border-color: #e74c3c;
  color: #e74c3c;
}

/* PROPERTIES GRID */
.properties-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: 2rem;
}

/* NO RESULTS */
.no-results {
  text-align: center;
  padding: 4rem 2rem;
  color: #999;
}

.no-results i {
  font-size: 3rem;
  color: #ddd;
  margin-bottom: 1rem;
}

.no-results h3 {
  font-family: 'Playfair Display', serif;
  color: #555;
  margin-bottom: 0.5rem;
}

.no-results p {
  margin-bottom: 1.5rem;
}

.section {
  padding: 3rem 0 6rem;
}

@media (max-width: 768px) {
  .filter-row {
    grid-template-columns: 1fr;
  }

  .page-hero-content h1 {
    font-size: 2rem;
  }

  .properties-grid {
    grid-template-columns: 1fr;
  }
}
</style>
