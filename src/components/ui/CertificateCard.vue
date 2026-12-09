<!--
==============================================================================
Nome: CertificateCard.vue
Tipo: COMPONENT
Responsabilidade: Renderiza um card de formação ou certificação técnica.
Dependências: BaseCard, Certificate
Padrão: BEM
==============================================================================
-->

<script setup lang="ts">
import type { Certificate } from '@/types'
import BaseCard from '@/components/base/BaseCard.vue'

defineProps<{
  certificate: Certificate
}>()
</script>

<template>
  <BaseCard class="certificate-card">
    <div>
      <span class="certificate-card__category">{{ certificate.category }}</span>
      <h3 class="certificate-card__name">{{ certificate.name }}</h3>
    </div>

    <div class="certificate-card__footer">
      <span>{{ certificate.institution }}</span>
      <span>{{ certificate.year }}</span>
    </div>
  </BaseCard>
</template>
