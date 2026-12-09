<!--
==============================================================================
Nome: ProjectCard.vue
Tipo: COMPONENT
Responsabilidade: Renderiza o card de um projeto com tecnologias e links de ação.
Dependências: BaseCard, Project
Padrão: BEM
==============================================================================
-->

<script setup lang="ts">
import type { Project } from '@/types'
import BaseCard from '@/components/base/BaseCard.vue'

defineProps<{
  project: Project
}>()
</script>

<template>
  <BaseCard class="project-card card">
    <div class="project-card__header">
      <div>
        <h3 class="project-card__title">{{ project.name }}</h3>
        <p class="project-card__subtitle">{{ project.subtitle }}</p>
      </div>
      <span v-if="project.inDevelopment" class="project-card__status">
        Em Desenvolvimento
      </span>
    </div>

    <p class="project-card__description">{{ project.description }}</p>

    <div class="project-card__tags">
      <span
        v-for="tag in project.tags.slice(0, 6)"
        :key="tag"
        class="project-card__tag badge"
      >
        {{ tag }}
      </span>
    </div>

    <div class="project-card__actions">
      <a
        v-if="project.githubUrl"
        class="project-card__button project-card__button--primary"
        :href="project.githubUrl"
        target="_blank"
        rel="noopener noreferrer"
      >
        Código no GitHub
      </a>

      <a
        v-if="project.demoUrl"
        class="project-card__button project-card__button--ghost"
        :href="project.demoUrl"
        target="_blank"
        rel="noopener noreferrer"
      >
        Documentação / Demo
      </a>
    </div>
  </BaseCard>
</template>
