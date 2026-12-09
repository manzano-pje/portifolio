<!--
==============================================================================
Nome: CertificatesSection.vue
Tipo: COMPONENT
Responsabilidade: Renderiza a seção de formação acadêmica e certificações técnicas.
Dependências: CertificateCard, certificates
Padrão: BEM
==============================================================================
-->

<script setup lang="ts">
import { certificates } from '@/content/certificates'
import BaseTitle from '@/components/base/BaseTitle.vue'
import Container from '@/components/layout/Container.vue'
import Section from '@/components/layout/Section.vue'
import CertificateCard from '@/components/ui/CertificateCard.vue'
</script>

<template>
  <Section id="certificacoes" class="certificates-section">
    <Container class="certificates-shell">
      <div class="certificates-header">
        <span class="section-tag">Qualificação</span>
        <BaseTitle class="certificates-title">Formação & Certificações</BaseTitle>
      </div>

      <div class="certificates-grid">
        <CertificateCard
          v-for="cert in certificates"
          :key="cert.id"
          :certificate="cert"
        />
      </div>
    </Container>
  </Section>
</template>
