<!--
==============================================================================
Nome: App.vue
Tipo: VIEW
Responsabilidade: Compõe a estrutura principal da landing page e integra as seções do portfólio.
Padrão: BEM
==============================================================================
-->

<template>
  <div id="app-shell">
    <Header />

    <main>
      <HeroSection />

      <section class="about-skills-wrapper">
        <div class="about-skills-grid">
          <AboutSection />
          <SkillsSection />
        </div>
      </section>

      <ProjectsSection />
      <ExperienceSection />
      <CertificatesSection />
    </main>

    <Footer />
  </div>
</template>

<script setup lang="ts">
import Header from '@/components/layout/Header.vue'
import Footer from '@/components/layout/Footer.vue'
import HeroSection from '@/sections/hero/HeroSection.vue'
import AboutSection from '@/sections/about/AboutSection.vue'
import SkillsSection from '@/sections/skills/SkillsSection.vue'
import ProjectsSection from '@/sections/projects/ProjectsSection.vue'
import ExperienceSection from '@/sections/experience/ExperienceSection.vue'
import CertificatesSection from '@/sections/certificates/CertificatesSection.vue'
</script>

<style scoped>
.about-skills-wrapper {
  width: 100%;
  padding: var(--space-6) 0;
  background: var(--color-background);
}

.about-skills-grid {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 var(--space-5);
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  gap: var(--space-5);
  align-items: stretch;
}

@media (max-width: 980px) {
  .about-skills-grid {
    grid-template-columns: 1fr;
  }
}
</style>
