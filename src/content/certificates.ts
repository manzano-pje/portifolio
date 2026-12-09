/*
==============================================================================
Nome: certificates.ts
Tipo: CONFIG
Responsabilidade: Centraliza a formação acadêmica e certificações relevantes.
==============================================================================
*/

import type { Certificate } from '@/types'

export const certificates: Certificate[] = [
  {
    id: 'ads',
    name: 'Análise e Desenvolvimento de Sistemas (ADS)',
    institution: 'Graduação Tecnológica',
    year: 'Em andamento',
    category: 'Arquitetura de Software',
  },
  {
    id: 'java-backend',
    name: 'Formação Java Backend & Spring Boot',
    institution: 'DIO & Alura',
    year: '2024 – 2025',
    category: 'Desenvolvimento Java',
  },
  {
    id: 'pucrs-lideranca',
    name: 'Aprender para Liderar',
    institution: 'PUCRS',
    year: '2024',
    category: 'Arquitetura de Software',
  },
  {
    id: 'bootcamps-java',
    name: 'Trilhas Cloud, APIs REST & Bancos Relacionais',
    institution: 'Santander, Cognizant & TQI',
    year: '2024',
    category: 'Spring Framework',
  },
]
