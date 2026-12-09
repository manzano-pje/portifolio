/*
==============================================================================
Nome: projects.ts
Tipo: CONFIG
Responsabilidade: Centraliza os dados dos projetos exibidos na seção de destaque.
==============================================================================
*/

import type { Project } from '@/types'

export const projects: Project[] = [
  {
    id: 'proofchain',
    name: 'ProofChain',
    subtitle: 'Plataforma SaaS de Certificação Auditável',
    description:
      'Plataforma SaaS multi-tenant para emissão, gestão e validação auditável de certificados digitais. Estruturada em Java 17+ e Spring Boot com isolamento de dados, autenticação JWT e rastreabilidade via blockchain.',
    tags: [
      'Java 17',
      'Spring Boot',
      'Multi-tenancy',
      'Spring Security / JWT',
      'PostgreSQL',
      'Docker',
    ],
    image: '',
    githubUrl: 'https://github.com/manzano-pje/proofchain',
    inDevelopment: true,
  },
  {
    id: 'controle-estoque',
    name: 'Sistema de Gestão de Estoque',
    subtitle: 'Controle de Produtos, Categorias e Fornecedores',
    description:
      'API RESTful para gerenciamento de catálogo de produtos, movimentações de entrada/saída e controle de estoque, desenvolvida com Spring Boot, persistência relacional com JPA/Hibernate e documentação OpenAPI.',
    tags: [
      'Java 17',
      'Spring Boot',
      'Spring Data JPA',
      'Hibernate',
      'PostgreSQL / MySQL',
      'Docker',
    ],
    image: '',
    githubUrl: 'https://github.com/manzano-pje/estoque',
  },
  {
    id: 'restaurante',
    name: 'Sistema de Gestão de Restaurante',
    subtitle: 'Orquestração de Pedidos e Fluxo Operacional',
    description:
      'Backend para controle de mesas, pedidos e roteamento entre setores de atendimento, estruturado em arquitetura em camadas e mensageria assíncrona com RabbitMQ.',
    tags: [
      'Java 17',
      'Spring Boot',
      'RabbitMQ',
      'MySQL',
      'Docker',
      'REST API',
    ],
    image: '',
    githubUrl: 'https://github.com/manzano-pje/restaurante',
  },
]
