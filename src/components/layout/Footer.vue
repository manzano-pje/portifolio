<!--
==============================================================================
Nome: Footer.vue
Tipo: LAYOUT
Responsabilidade: Define a seção de contato e rodapé principal do portfólio.
Dependências: Container
Padrão: BEM
==============================================================================
-->

<template>
  <footer id="contato" class="portfolio-footer">
    <Container class="footer-shell">
      <div class="footer-content">
        <div class="footer-copy">
          <span class="footer-eyebrow">Contato</span>

          <h3 class="footer-title">
            Vamos trabalhar juntos?
          </h3>

          <p class="footer-description">
            Estou aberto a oportunidades como Desenvolvedor Backend Java.
            Vamos conversar sobre como posso agregar valor técnico e visão de negócio ao seu time?
          </p>
        </div>

        <div class="footer-contacts">
          <div class="footer-contact-column">
            <a class="footer-contact" href="mailto:manzano.pje@gmail.com">
              <span class="footer-contact-icon footer-contact-icon--email" aria-hidden="true"></span>
              <span class="footer-contact-content">
                <span class="footer-contact-label">E-mail</span>
                   <span class="footer-contact-value">
                     manzano.pje@gmail.com
                   </span>
              </span>
            </a>

            <a
              class="footer-contact"
              href="https://wa.me/5511983050657?text=Ol%C3%A1%2C%20Paulo!%20Acessei%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar."
              target="_blank"
              rel="noopener noreferrer"
            >
              <span class="footer-contact-icon footer-contact-icon--whatsapp" aria-hidden="true"></span>
              <span class="footer-contact-content">
                <span class="footer-contact-label">WhatsApp</span>
                <span class="footer-contact-value">(11) 98305-0657</span>
              </span>
            </a>
          </div>

          <div class="footer-contact-column">
            <a
              class="footer-contact"
              href="https://www.linkedin.com/in/paulo-manzano"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span class="footer-contact-icon footer-contact-icon--linkedin" aria-hidden="true"></span>
              <span class="footer-contact-content">
                <span class="footer-contact-label">LinkedIn</span>
                <span class="footer-contact-value">/in/paulo-manzano</span>
              </span>
            </a>

            <a
              class="footer-contact"
              href="https://github.com/manzano-pje"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span class="footer-contact-icon footer-contact-icon--github" aria-hidden="true"></span>
              <span class="footer-contact-content">
                <span class="footer-contact-label">GitHub</span>
                <span class="footer-contact-value">github.com/manzano-pje</span>
              </span>
            </a>
          </div>
        </div>

        <div class="footer-visual" aria-hidden="true">
          <img src="@/assets/images/backgrounds/globo.png" alt="" />
        </div>
      </div>
    </Container>

    <div class="footer-bottom">
      <p>© 2026 Paulo Manzano — Desenvolvedor Backend Java.</p>
    </div>
  </footer>
</template>

<script setup lang="ts">
import Container from '@/components/layout/Container.vue'
</script>
