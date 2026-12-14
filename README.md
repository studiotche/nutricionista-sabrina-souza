# Nutricionista Sabrina Souza — Site Institucional

Site institucional estático, responsivo e otimizado para SEO local da **Sabrina Souza**, nutricionista em Parobé/RS e fundadora da Nutrir Corpo & Mente, com dados estruturados (Schema.org) e conversão via WhatsApp.

Base: template Astro do Studio Tchê (o mesmo dos sites da Lenara Limberger, Talia Guimarães, Caroline Piacheski, Beatriz Oliveira, Izabel Campos e Luana Dias), com a paleta da foto de perfil dela: o azul do arco (`#4B86D0`; `#2F67AE` nos botões e destaques, para ter contraste), o cinza-lilás do segundo arco (`#C3C9D6`), o coral da blusa nos detalhes (`#B8401F` nas etiquetas; `#F4B59E` sobre o escuro) e azul-marinho (`#1F3F6C`) nos blocos escuros, sobre um fundo branco-azulado (`#F6F8FB`).

## Stack

- [Astro](https://astro.build/) 6
- TypeScript
- CSS com design tokens (`src/styles/global.css`)
- `@astrojs/sitemap`

## Conteúdo

Todos os dados estão em `src/data/site.ts`. Fontes usadas:

- Perfil no Google ("Nutricionista Sabrina Souza"): endereço, telefone, horários, acessibilidade, formas de pagamento, nota 5,0 (24 avaliações), depoimentos, a foto de perfil e as fotos do consultório.
- Instagram [@nutri_sabrinasouza](https://www.instagram.com/nutri_sabrinasouza/): bio ("Chega de 'segunda eu começo'").
- Página de links: "Fundadora da Nutrir Corpo & Mente".

## Logo

Não encontramos um logo dela publicado, então foi criado um logo provisório: monograma "SS" dentro de dois arcos (azul e cinza-lilás, como na foto de perfil), "Sabrina Souza" em Cormorant Garamond e "NUTRICIONISTA" em Cinzel. Se ela tiver um logo (ou o da Nutrir Corpo & Mente), vale substituir.

## Imagens que mudam por cliente

Em `public/assets/images/`, todas em WebP:

| Imagem | Arquivo | Tamanho | Origem |
| --- | --- | --- | --- |
| Fundo do hero (desktop e celular) | `hero-sabrina-souza.webp` · `hero-mobile-sabrina-souza.webp` | 1920×1000 · 800×850 | Foto de perfil circular (Google) sobre fundo claro |
| Prévia de link (Open Graph) | `og-sabrina-souza.webp` | 1200×630 | Hero + logo |
| Sobre a profissional | `sobre-sabrina-souza.webp` | 920×1200 | Foto de perfil circular |
| Consultório | `consultorio-sabrina-souza.webp` | 1160×760 | Google |
| Atendimento | `atendimento-sabrina-souza.webp` | 1160×760 | Ela escrevendo no receituário, enviada pelo estúdio |
| Favicon | `favicon-sabrina-souza.webp` | 256×256 | Monograma do logo |

## Pendências antes da publicação definitiva

- Confirmar o número do **CRN** (campo `crn`, hoje vazio).
- Fotos: o site tem só uma foto dela (a de perfil, de 1080 px, usada no hero e no Sobre). Fotos de um ensaio deixariam o site mais completo.
- Logo oficial e e-mail de contato, se existirem.

## Desenvolvimento

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

O deploy no GitHub Pages roda pelo workflow `.github/workflows/astro.yml` a cada push na `main`.
