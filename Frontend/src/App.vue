<script setup>
import NavBar from './components/NavBar.vue'
import FooterSection from './components/FooterSection.vue'
</script>

<template>
  <div id="land-app">
    <NavBar />
    <main>
      <router-view v-slot="{ Component }">
        <transition name="page-fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
    <FooterSection />
  </div>
</template>

<style>
#land-app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

#land-app > main {
  flex: 1;
}
</style>
