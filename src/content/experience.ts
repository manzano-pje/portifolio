/*
==============================================================================
Nome: experience.ts
Tipo: CONFIG
Responsabilidade: Centraliza o histórico profissional exibido na linha do tempo.
==============================================================================
*/

import type { Experience } from '@/types'

export const experiences: Experience[] = [
  {
    id: 'energia-amiga',
    company: 'Energia Amiga',
    role: 'Gerente de Operações e Comercial',
    period: 'Novembro de 2023 – Atual',
     description: `Gestão ponta a ponta do ciclo de vida do cliente e das operações financeiras/contratuais — desde o primeiro contato comercial até faturamento, monitoramento operacional, gestão de inadimplência, notificações extrajudiciais, protestos e formalização/distrato de contratos.
                               Essa atuação consolidou minha visão sistêmica de regras de negócio críticas, estados operacionais e auditoria, competências aplicadas diretamente na modelagem de sistemas backend em Java.`,
    activities: [
      'Regras de Negócio & Contratos',
      'Gestão Financeira & Compliance',
      'Operações Ponta a Ponta',
      'Visão Sistêmica',
    ],
  },
  {
    id: 'simbiose-ventures',
    company: 'Simbiose Ventures',
    role: 'Desenvolvedor Back-end Java',
    period: 'Experiência Técnica',
    description:
      'Desenvolvimento e manutenção de APIs RESTful e aplicações corporativas utilizando Java e Spring Boot, aplicando arquitetura em camadas, persistência relacional e integração entre sistemas.',
    activities: ['Java', 'Spring Boot', 'APIs REST', 'Arquitetura em Camadas'],
  },
  {
    id: 'devsfree',
    company: 'DevsFree',
    role: 'Desenvolvedor Back-end Java',
    period: 'Projetos Colaborativos',
    description:
      'Desenvolvimento colaborativo de serviços backend com Java e Spring Boot, aplicando boas práticas de Clean Code, versionamento Git/GitHub e metodologias ágeis (Scrum/Kanban).',
    activities: ['Java', 'Spring Boot', 'Git & GitHub', 'Scrum'],
  },
  {
    id: 'acrb',
    company: 'ACRB',
    role: 'Coordenador de Editoração Eletrônica e Marketing',
    period: '16+ anos de atuação',
    description:
      'Liderança de equipe e coordenação de processos produtivos, planejamento de entregas e comunicação visual, consolidando disciplina operacional, organização e foco em resultado.',
    activities: ['Liderança', 'Gestão de Processos', 'Planejamento', 'Resolução de Problemas'],
  },
]
