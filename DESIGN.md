# Identidade Visual & Design System — Qadosh

Referência visual preservada em: [identidade-visual.jpg](file:///Users/eduardofelyx/Downloads/Qadosh/qadosh-lp/assets/brand/identidade-visual.jpg)

---

## 1. Paleta de Cores

### Cores Primárias

| Conceito | Nome Token | HEX | RGB | Função & Aplicação |
| :--- | :--- | :--- | :--- | :--- |
| **Criatividade** | `primary-criatividade` | `#842BDB` | `rgb(132, 43, 219)` | Cor principal de destaque, botões de ação (CTA), gradientes vibrantes e elementos herói. |
| **Autoridade** | `primary-autoridade` | `#000000` | `rgb(0, 0, 0)` | Fundo primário (Dark Mode puro), superfícies estruturais, contraste e profundidade máxima. |
| **Minimalismo** | `primary-minimalismo` | `#E8E8F0` | `rgb(232, 232, 240)` | Tipografia principal sobre fundo escuro, cartões claros, contrastes limpos e elementos high-key. |

---

### Cores Secundárias

| Conceito | Nome Token | HEX | RGB | Função & Aplicação |
| :--- | :--- | :--- | :--- | :--- |
| **Inovação** | `secondary-inovacao` | `#6020B4` | `rgb(96, 32, 180)` | Suporte e transição da Criatividade; hover states de CTAs, badges e bordas sutis iluminadas. |
| **Energia** | `secondary-energia` | `#3E137E` | `rgb(62, 19, 126)` | Tom profundo de acento; backgrounds de cartões elevados, sombras e glow ambiente. |

---

### Escalas e Desdobramentos de Tonalidades (Shades)

#### Roxo / Violeta (Criatividade → Energia)
- `purple-400` / Criatividade: `#842BDB` (rgb(132, 43, 219))
- `purple-500` / Inovação: `#6020B4` (rgb(96, 32, 180))
- `purple-600` / Energia: `#3E137E` (rgb(62, 19, 126))
- `purple-800` / Base Profunda: `#230752` (rgb(35, 7, 82))

#### Neutros Escuros (Autoridade)
- `dark-950` / Autoridade (Pitch Black): `#000000` (rgb(0, 0, 0))
- `dark-900` / Superfície Nível 1: `#141414` (rgb(20, 20, 20))
- `dark-800` / Superfície Nível 2 / Cards: `#212121` (rgb(33, 33, 33))
- `dark-700` / Bordas & Linhas Divisórias: `#282828` (rgb(40, 40, 40))
- `dark-600` / Controles Neutros: `#2F2F2F` (rgb(47, 47, 47))

#### Neutros Claros (Minimalismo)
- `light-50` / Minimalismo puro: `#E8E8F0` (rgb(232, 232, 240))
- `light-100` / Cinza Frio Suave: `#C0C3CC` (rgb(192, 195, 204))
- `light-200` / Texto Secundário: `#9395A1` (rgb(147, 149, 161))
- `light-400` / Muted Text / Badges: `#636772` (rgb(99, 103, 114))

---

## 2. Tokens CSS (`globals.css`)

```css
:root {
  /* Cores Primárias */
  --color-criatividade: #842BDB;
  --color-autoridade: #000000;
  --color-minimalismo: #E8E8F0;

  /* Cores Secundárias */
  --color-inovacao: #6020B4;
  --color-energia: #3E137E;
  --color-profunda: #230752;

  /* Escala de Neutros Escuros (Dark Surfaces) */
  --surface-bg: #000000;
  --surface-card: #141414;
  --surface-card-hover: #212121;
  --surface-border: #282828;

  /* Tipografia */
  --text-primary: #E8E8F0;
  --text-secondary: #9395A1;
  --text-muted: #636772;
}
```

---

## 3. Configuração Tailwind CSS (`tailwind.config.ts` ou Tailwind v4)

```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        brand: {
          criatividade: '#842BDB',
          autoridade: '#000000',
          minimalismo: '#E8E8F0',
          inovacao: '#6020B4',
          energia: '#3E137E',
          profunda: '#230752',
        },
        surface: {
          bg: '#000000',
          card: '#141414',
          hover: '#212121',
          border: '#282828',
        },
        content: {
          primary: '#E8E8F0',
          secondary: '#9395A1',
          muted: '#636772',
        }
      },
      borderRadius: {
        'card': '24px',
        'pill': '9999px',
      }
    }
  }
}
```

---

## 4. Princípios de Aplicação & Estilo Visual

1. **Predominância Dark Mode (Autoridade):**
   - Fundos em preto absoluto (`#000000`) conferem ar premium, foco e autoridade.
   - Cards e superfícies utilizam tons escuros com bordas sutis (`#282828`) ou efeito glassmorphism translúcido com gradientes violetas.

2. **Destaque Dinâmico (Criatividade & Inovação):**
   - Roxo vibrante (`#842BDB`) deve ser reservado para ações principais (CTAs), ícones ativos e acentos de destaque.
   - Gradientes lineares fluidos partindo de `#842BDB` para `#6020B4` e profundidade em `#3E137E`.

3. **Legibilidade & Respiro (Minimalismo):**
   - Tipografia sem serifa (Inter, Geist Sans ou SF Pro), com kerning equilibrado e tracking limpo.
   - O `#E8E8F0` é a cor principal de texto, evitando branco estridente `#FFFFFF` para maior conforto ótico.

4. **Formas e Bordas:**
   - Cantos arredondados generosos (`border-radius: 20px` a `28px` para cartões, e estilo pílula `full rounded` para tags e botões secundários).

---

## 5. Logotipo & Ativos de Marca

O logotipo da **Qadosh Agência** é composto pelo wordmark tipográfico em minúsculas ("qadosh" + subtítulo "agência") acompanhado pelo símbolo de 3 chevrons ascendentes em roxo vibrante (`#842BDB`), simbolizando progresso, velocidade e escala.

### Arquivos Disponíveis no Projeto

| Arquivo | Formato | Aplicação |
| :--- | :--- | :--- |
| [`public/logo.png`](file:///Users/eduardofelyx/Downloads/Qadosh/qadosh-lp/public/logo.png) | PNG Transparente | **Padrão Dark Mode:** texto branco com símbolo roxo. Usar no header/navbar e footer. |
| [`public/logo-light-mode.png`](file:///Users/eduardofelyx/Downloads/Qadosh/qadosh-lp/public/logo-light-mode.png) | PNG Transparente | **Variante Light Mode:** texto grafite escuro (`#141414`) com símbolo roxo. |
| [`public/logo-symbol.png`](file:///Users/eduardofelyx/Downloads/Qadosh/qadosh-lp/public/logo-symbol.png) | PNG Transparente | Símbolo isolado (3 chevrons). Ideal para avatares, app icon e docks. |
| [`public/logo-wordmark.png`](file:///Users/eduardofelyx/Downloads/Qadosh/qadosh-lp/public/logo-wordmark.png) | PNG Transparente | Tipografia isolada ("qadosh agência"). |
| [`public/favicon.ico`](file:///Users/eduardofelyx/Downloads/Qadosh/qadosh-lp/public/favicon.ico) | ICO | Favicon padrão do navegador (32x32). |
| [`public/favicon-192x192.png`](file:///Users/eduardofelyx/Downloads/Qadosh/qadosh-lp/public/favicon-192x192.png) | PNG | Favicon Android / PWA. |
| [`public/favicon-512x512.png`](file:///Users/eduardofelyx/Downloads/Qadosh/qadosh-lp/public/favicon-512x512.png) | PNG | Ícone de tela inicial de alta resolução / Splash. |

*Backups em alta resolução arquivados em:* [`assets/brand/`](file:///Users/eduardofelyx/Downloads/Qadosh/qadosh-lp/assets/brand/)

