<!--
==============================================================================
Nome: Header.vue
Tipo: LAYOUT
Responsabilidade: Define o cabeçalho fixo com navegação por âncoras e ação principal.
Padrão: BEM
==============================================================================
-->

<template>
  <header class="portfolio-header">
    <div class="header-container">
      <a class="portfolio-brand" href="#hero">Paulo Manzano</a>

      <nav class="portfolio-navigation" aria-label="Navegação principal">
        <a class="navigation-link" href="#hero">Início</a>
        <a class="navigation-link" href="#sobre">Sobre</a>
        <a class="navigation-link" href="#projetos">Projetos</a>
        <a class="navigation-link" href="#experiencia">Experiência</a>
        <a class="navigation-link" href="#certificacoes">Formação</a>
        <a class="navigation-link" href="#contato">Contato</a>
      </nav>

      <div class="header-actions">
        <a
          class="header-button"
          href="https://wa.me/5511983050657?text=Ol%C3%A1%2C%20Paulo!%20Acessei%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar."
          target="_blank"
          rel="noopener noreferrer"
        >
          Vamos conversar
        </a>
      </div>
    </div>
  </header>
</template>
