/*
==============================================================================
Nome: profile.ts
Tipo: CONFIG
Responsabilidade: Centraliza os dados principais da seção Hero do portfólio.
==============================================================================
*/

import type { Profile } from '@/types'
import imageHero from '@/assets/images/profile/fundo1.png'

export const profile: Profile = {
  name: 'Paulo Manzano',
  shortName: 'PM',
  role: 'Java Backend Developer | Spring Boot',
  summary:
    'Construo APIs RESTful escaláveis e sistemas backend orientados a regras de negócio reais.',
  description:
    'Unindo engenharia Java 17+ e Spring Boot à experiência prática em gestão operacional, financeira e contratual.',
  photo: imageHero,
  resumeUrl: 'https://www.linkedin.com/in/paulo-manzano',
}
