# FISICLUB ACADEMIA — Site Vitrine

Site de conversão (mobile-first) para a **FISICLUB Academia**, localizada em
**R. dos Pioneiros, 330 – Jardim Paulista, Toledo – PR (CEP 85910-080)**.

HTML, CSS e JavaScript puros, sem build, sem dependências e sem framework.
Basta abrir o `index.html` no navegador ou publicar a pasta em qualquer
hosting estático (GitHub Pages, Netlify, Vercel, Cloudflare Pages).

---

## 📁 Estrutura

```
.
├── index.html          # Estrutura semântica + sprite de ícones SVG
├── style.css           # Design system (tokens, componentes, responsividade)
├── script.js           # Renderização, menu, carrossel, animações, CTAs
├── dados.js            # ⚙️ TODO O CONTEÚDO — centralizado para white-label
├── robots.txt          # Indexação + referência do sitemap
├── sitemap.xml         # URL canônica do site
├── README.md
└── assets/
    ├── favicon.svg
    └── fotos/
        ├── foto1.webp       # Fachada da unidade
        ├── foto2.webp       # Recepção / avaliação física
        ├── foto3.webp       # Aula coletiva de funcional
        ├── logo-marca.webp  # Marca oficial (rodapé)
        ├── logo.webp        # Arquivo original da marca
        ├── og-fisiclub.jpg  # Imagem de compartilhamento (1200×630)
        └── apple-touch-icon.png
```

---

## ⚙️ White-label: onde mudar o conteúdo

**Tudo o que é texto, horário, modalidade ou link está em `dados.js`.**
Nenhuma alteração em `index.html`, `style.css` ou `script.js` é necessária
para rebrandar o site.

| Bloco em `dados.js` | O que controla |
| --- | --- |
| `meta` | Nome, cidade, descrição, keywords, URL canônica, imagem social |
| `contato` | WhatsApp, telefone, endereço, links do Google Maps |
| `mensagens` | Textos pré-preenchidos de cada CTA de WhatsApp |
| `nav` | Links do menu (header e rodapé) |
| `hero` | Headline, subtítulo, CTAs, selos e estatísticas |
| `modalidades` | Cards de modalidade (título, tag, descrição, destaques, CTA) |
| `diferenciais` | Grid de estrutura e comodidades |
| `galeria` | Fotos e legendas |
| `horarios` | Tabela de funcionamento, destaques e observação |
| `planos` | Cards de planos (Mensal, Recorrente, Wellhub) |
| `avaliacoes` | Nota, total de avaliações e depoimentos |
| `faq` | Perguntas e respostas |
| `rodape` | Descrição, links rápidos e aviso legal |

### Trocar o WhatsApp

```js
contato: {
  whatsapp: '5545998317595',  // formato internacional, só números
  telefone: '(45) 99831-7595',
}
```

Ao trocar o número, todas as CTAs (header, hero, cards, planos, avaliações,
rodapé e o botão flutuante) passam a usar a nova mensagem automaticamente.

### Trocar as cores

Todas as cores estão em variáveis CSS no topo de `style.css`:

```css
:root {
  --bg: #0d0d0d;      /* fundo preto/grafite */
  --bg-2: #161616;    /* fundo de seção alternada */
  --text: #f5f5f5;   /* texto claro */
  --yellow: #facc15; /* destaque / CTA */
}
```

---

## 🧱 Seções do site

1. **Header fixo** — logo estilizado `FISICLUB ACADEMIA`, links rápidos
   (Modalidades, Estrutura, Horários, Localização) e botão **Matricule-se**.
2. **Hero** — headline de impacto, CTA para o WhatsApp, selo de aceitação
   **Wellhub** e barra de estatísticas (nota 4,22 · 23 avaliações · 23:00 ·
   4 modalidades).
3. **Modalidades** — cards vindos do `dados.js`; **carrossel horizontal com
   scroll-snap no mobile**, grade de 2 colunas no tablet e cards completos no
   desktop. Cada card abre o WhatsApp com mensagem específica.
4. **Estrutura e comodidades** — grade com ícones + galeria de fotos reais da
   unidade.
5. **Horários e planos** — tabela de funcionamento (vira lista de cartões no
   mobile) + cards de consulta de planos (Mensal, Recorrente e Wellhub).
6. **Avaliações** — nota **4,22** com estrelas proporcionais + 23 avaliações no
   Google, link para a ficha do Google e cards com os fatos da estrutura
   (ou depoimentos literais, quando cadastrados em `dados.js`).
7. **FAQ** — acordeão com as dúvidas mais comuns (apenas uma aberta por vez).
8. **Localização** — endereço completo, resumo de horários, rota no Google
   Maps e mapa embutido com fallback próprio.
9. **CTA final + rodapé** — repetição do botão de WhatsApp e links de contato.

Além disso: botão flutuante do WhatsApp (aparece após rolar a página), barra
de progresso de leitura no header, scrollspy no menu, animações de entrada via
`IntersectionObserver` e `prefers-reduced-motion` respeitado.

---

## ✅ Regras de conteúdo respeitadas

Estas regras foram aplicadas para evitar promessas falsas na página:

- **Sem avaliação de cortesia.** O site não divulga nenhuma oferta de aula de
  cortesia nem de teste sem custo. As CTAs principais são **Consultar Planos e
  Valores**, **Falar no WhatsApp** e **Conhecer a Estrutura**.
- **Sem menção a comodidades de banho.** O banheiro não possui equipamento de
  banho instalado, portanto o assunto não aparece em nenhuma parte do site.
- **Acessibilidade honesta.** O selo é **“Estrutura com acessibilidade e
  elevador”** e o texto deixa explícito que a disponibilidade pode variar —
  sem prometer uso ativo do elevador.
- **Wellhub.** Destaque em três pontos: selo no hero, item na grade de
  estrutura e card de plano, todos informando **a partir do plano Basic**.
- **Horários.** Segunda a sexta `06:00–11:00` e `14:00–23:00`; sábado
  `14:00–17:00`; domingo fechado. O horário estendido até 23h é tratado
  como diferencial (badge no hero, card de destaque e texto do FAQ).
- **Fechamento às 23:00.** O site exibe `14:00 – 23:00` em todos os pontos
  (tabela, FAQ, JSON-LD, card de localização e rodapé). O listing do
  parceiro Wellhub mostra `23:59`, mas o horário real de fechamento é 23:00 —
  **não reverter esse valor**.
- **Cores dos CTAs.** O destaque é o amarelo `#FACC15` da marca, inclusive nos
  botões de WhatsApp (o glifo do WhatsApp permanece verde). O botão flutuante
  continua verde, para identificação imediata da plataforma.

### Dados verificados

| Item | Valor | Origem |
| --- | --- | --- |
| Endereço | R. dos Pioneiros, 330 – Jardim Paulista, Toledo – PR, 85910-080 | Perfil do parceiro Wellhub |
| Telefone / WhatsApp | (45) 99831-7595 | Diretórios locais de Toledo-PR |
| Horários | Segunda a sexta 06:00–11:00 e 14:00–**23:00** · Sábado 14:00–17:00 · Domingo fechado | Informado pelo proprietário (o listing do parceiro Wellhub exibe 23:59) |
| Nota | 4,22 em 23 avaliações | Perfil do parceiro Wellhub (dados do Google) |
| Wellhub | A partir do plano Basic | Perfil do parceiro Wellhub |

---

## 📝 Avaliações: como publicar os depoimentos reais

A nota **4,22** e o total de **23 avaliações** são dados verificados (perfil do
parceiro Wellhub, que espelha o Google). **O site não publica falas inventadas em
nome de alunos.** Enquanto o array `avaliacoes.depoimentos` estiver vazio, a seção
mostra:

- a nota **4,22** com estrelas proporcionais (4 cheias + 22% da quinta);
- o total de avaliações e a origem (Google);
- um botão **“Ler as avaliações no Google”** que abre a ficha da academia;
- três cards com **fatos verificados** da estrutura (climatização, área de lutas,
  acompanhamento com personal).

Para publicar os trechos literais das avaliações, cole-os em `dados.js`:

```js
avaliacoes: {
  // ...
  depoimentos: [
    { texto: 'Trecho literal da avaliação.', autor: 'Nome do aluno', nota: 5 },
  ],
}
```

Com o array preenchido, o site troca automaticamente os cards pelos depoimentos
literais (título da seção muda para “O que dizem os alunos”).

---

## 🚀 Publicação

**GitHub Pages**

```bash
git checkout --orphan gh-pages
git add .
git commit -m "Publica o site"
git push -u origin gh-pages
```

Depois ative **Settings → Pages → Source: `gh-pages` / root**.

**Qualquer outro hosting** — envie a pasta inteira. Não há build step.

---

## 🧪 Desenvolvimento

Abrir com um servidor local evita restrições de `file://`:

```bash
python3 -m http.server 8000
# http://localhost:8000
```

Checklist de validação:

- [x] Sem erros de console em mobile (390px), tablet (768px) e desktop (1440px)
- [x] Sem rolagem horizontal em nenhum breakpoint
- [x] Nenhum termo sobre avaliação de cortesia ou comodidades de banho nas páginas renderizadas
- [x] Todas as CTAs abrem o WhatsApp com mensagem pré-preenchida específica
- [x] Suporte a `prefers-reduced-motion` e navegação por teclado

---

© 2026 FISICLUB Academia — Toledo - PR.
