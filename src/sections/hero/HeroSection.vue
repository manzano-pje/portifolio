<!--
==============================================================================
Nome: HeroSection.vue
Tipo: COMPONENT
Responsabilidade: Renderiza a dobra principal (Hero) com posicionamento e CTAs.
Dependências: BaseBadge, BaseButton, Container, Section, profile
Padrão: BEM
==============================================================================
-->

<script setup lang="ts">
import { profile } from '@/content/profile'
import BaseBadge from '@/components/base/BaseBadge.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import Container from '@/components/layout/Container.vue'
import Section from '@/components/layout/Section.vue'
</script>

<template>
  <Section id="hero" class="hero-section">
    <Container class="hero-container">
      <div class="hero-content animate-fadeInUp">
        <BaseBadge class="hero-badge">
          {{ profile.role }}
        </BaseBadge>

        <h1 class="hero-title">
          Olá, eu sou
          <span class="hero-highlight">
            {{ profile.name }}
          </span>
        </h1>

        <p class="hero-summary">
          {{ profile.summary }}
        </p>

        <p class="hero-description">
          {{ profile.description }}
        </p>

        <div class="hero-actions">
          <BaseButton href="#projetos">
            Ver projetos
          </BaseButton>

          <BaseButton
            variant="secondary"
            href="https://github.com/manzano-pje"
          >
            GitHub
          </BaseButton>

          <BaseButton
            variant="ghost"
            href="https://www.linkedin.com/in/paulo-manzano"
          >
            LinkedIn
          </BaseButton>
        </div>
      </div>

      <div class="hero-visual animate-fadeIn">
        <img
          :src="profile.photo"
          :alt="profile.name"
          class="profile-image"
        />
      </div>
    </Container>
  </Section>
</template>
