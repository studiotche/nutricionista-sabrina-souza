# Nutricionista Sabrina Souza — Site Institucional

Site institucional estático, responsivo e otimizado para SEO local da **Sabrina Souza**, nutricionista em Parobé/RS e fundadora da Nutrir Corpo & Mente, com dados estruturados (Schema.org) e conversão via WhatsApp.

Base: template Astro do Studio Tchê (o mesmo dos sites da Lenara Limberger, Talia Guimarães, Caroline Piacheski, Beatriz Oliveira, Izabel Campos e Luana Dias), com a paleta da foto do hero: fundos no nude quente da parede (`#FAF4EF` e `#F2E6DC`), terracota (`#9A4A35`) nos botões e destaques, o vermelho do batom (`#A3302A`) nas etiquetas, o pêssego da luminária (`#EFC9A8`) sobre o escuro e o café do cabelo (`#3B2C24`) nos blocos escuros.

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

Não encontramos um logo dela publicado, então foi criado um logo provisório: monograma "SS" dentro de dois arcos (caramelo e nude, nos tons da foto do hero), "Sabrina Souza" em Cormorant Garamond e "NUTRICIONISTA" em Cinzel. Se ela tiver um logo (ou o da Nutrir Corpo & Mente), vale substituir.

## Imagens que mudam por cliente

Em `public/assets/images/`, todas em WebP:

| Imagem | Arquivo | Tamanho | Origem |
| --- | --- | --- | --- |
| Fundo do hero (desktop e celular) | `hero-sabrina-souza.webp` · `hero-mobile-sabrina-souza.webp` | 1920×1000 · 852×905 (recorte centrado nela, na resolução original) | Foto dela de blusa branca, enviada pelo estúdio |
| Prévia de link (Open Graph) | `og-sabrina-souza.webp` | 1200×630 | Hero + logo |
| Sobre a profissional | `sobre-sabrina-souza.webp` | 920×1200 | Foto de perfil circular |
| Consultório | `consultorio-sabrina-souza.webp` | 1160×760 | Google |
| Atendimento | `atendimento-sabrina-souza.webp` | 1160×760 | Ela escrevendo no receituário, enviada pelo estúdio |
| Favicon | `favicon-sabrina-souza.webp` | 256×256 | Monograma do logo |

## Pendências antes da publicação definitiva

- Confirmar o número do **CRN** (campo `crn`, hoje vazio).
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
