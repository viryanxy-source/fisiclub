/* =============================================================================
   FISICLUB ACADEMIA — SCRIPT.JS
   -----------------------------------------------------------------------------
   Renderiza todo o conteúdo a partir de FISICLUB (dados.js) e cuida das
   interações: menu mobile, carrossel, animações de entrada, scrollspy,
   barra de progresso e botão flutuante de WhatsApp.

   Não é necessário alterar este arquivo ao rebrandar o site: basta ajustar
   os dados em dados.js.
   ============================================================================= */

(function () {
  "use strict";

  /* ===========================================================================
     0. BOOT
     =========================================================================== */
  document.documentElement.classList.add("js");

  const DATA = window.FISICLUB;

  if (!DATA) {
    console.error("[FISICLUB] dados.js não foi carregado — verifique a ordem dos scripts.");
    return;
  }

  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Escapa texto para uso em atributos HTML */
  function esc(valor) {
    return String(valor == null ? "" : valor)
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  /* Gera um <svg> usando o sprite inline do index.html */
  function icon(id, classe) {
    return (
      '<svg class="' + (classe || "") + '" viewBox="0 0 24 24" aria-hidden="true">' +
      '<use href="#' + esc(id) + '"></use></svg>'
    );
  }

  /* Monta o link de WhatsApp com a mensagem pré-preenchida */
  function wa(mensagem) {
    const texto = DATA.mensagens[mensagem] || DATA.mensagens.planos || "";
    return "https://wa.me/" + DATA.contato.whatsapp + "?text=" + encodeURIComponent(texto);
  }

  /* Botão de WhatsApp pronto para uso */
  function btnWa(mensagem, rotulo, classe) {
    return (
      '<a class="' + (classe || "btn btn--wa") + '" href="' + esc(wa(mensagem)) +
      '" target="_blank" rel="noopener">' + icon("i-whatsapp") + "<span>" + esc(rotulo) + "</span></a>"
    );
  }

  /* ===========================================================================
     1. SEO — título, descrição e dados estruturados
     =========================================================================== */
  function aplicarSeo() {
    const meta = DATA.meta;

    document.title = meta.nome + " | Treino sério em " + meta.cidade + " - " + meta.uf;

    const desc = $('meta[name="description"]');
    if (desc) desc.setAttribute("content", meta.descricao);

    const canonical = $('link[rel="canonical"]');
    if (canonical) canonical.setAttribute("href", meta.urlBase);

    const ogTitle = $('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", meta.nome + " | Treino sério em " + meta.cidade + " - " + meta.uf);

    const ogDesc = $('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", meta.descricao);

    const ogImage = $('meta[property="og:image"]');
    if (ogImage) ogImage.setAttribute("content", meta.urlBase + meta.imagemSocial);

    const jsonLd = {
      "@context": "https://schema.org",
      "@type": "HealthClub",
      name: meta.nome,
      description: meta.descricao,
      url: meta.urlBase,
      image: meta.urlBase + meta.imagemSocial,
      telephone: DATA.contato.telefoneLink,
      address: {
        "@type": "PostalAddress",
        streetAddress: DATA.contato.endereco.logradouro,
        addressLocality: DATA.contato.endereco.cidade,
        addressRegion: DATA.contato.endereco.uf,
        postalCode: DATA.contato.endereco.cep,
        addressCountry: "BR",
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: String(DATA.avaliacoes.nota),
        reviewCount: String(DATA.avaliacoes.total),
        bestRating: "5",
        worstRating: "1",
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "06:00",
          closes: "11:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "14:00",
          closes: "23:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Saturday",
          opens: "14:00",
          closes: "17:00",
        },
      ],
    };

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(jsonLd);
    document.head.appendChild(script);
  }

  /* ===========================================================================
     2. HEADER / NAVEGAÇÃO
     =========================================================================== */
  function renderNav() {
    $("#navList").innerHTML = DATA.nav
      .map(
        (item) =>
          '<li><a class="nav__link" href="#' + esc(item.id) + '" data-nav="' + esc(item.id) + '">' +
          esc(item.label) + "</a></li>"
      )
      .join("");

    $("#navCta").innerHTML =
      '<a class="btn btn--primary" href="' + esc(wa("matricula")) + '" target="_blank" rel="noopener">' +
      esc("Matricule-se") + "</a>";
  }

  function initMenuMobile() {
    const toggle = $("#navToggle");
    const nav = $("#nav");
    const backdrop = $("#navBackdrop");

    function abrir() {
      nav.classList.add("is-open");
      backdrop.hidden = false;
      requestAnimationFrame(() => backdrop.classList.add("is-visible"));
      toggle.setAttribute("aria-expanded", "true");
      toggle.setAttribute("aria-label", "Fechar menu de navegação");
      document.body.classList.add("is-locked");
    }

    function fechar() {
      nav.classList.remove("is-open");
      backdrop.classList.remove("is-visible");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Abrir menu de navegação");
      document.body.classList.remove("is-locked");
      setTimeout(() => {
        if (!nav.classList.contains("is-open")) backdrop.hidden = true;
      }, 320);
    }

    toggle.addEventListener("click", () => {
      if (nav.classList.contains("is-open")) fechar();
      else abrir();
    });

    backdrop.addEventListener("click", fechar);

    nav.addEventListener("click", (e) => {
      if (e.target.closest(".nav__link")) fechar();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        fechar();
        toggle.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 960 && nav.classList.contains("is-open")) fechar();
    });
  }

  /* ===========================================================================
     3. HERO
     =========================================================================== */
  function renderHero() {
    const hero = DATA.hero;

    $("#heroSelo").textContent = hero.selo;
    $("#heroTitulo").innerHTML = hero.titulo;
    $("#heroSubtitulo").innerHTML = hero.subtitulo;

    $("#heroCtas").innerHTML =
      btnWa(hero.ctaPrincipal.mensagem, hero.ctaPrincipal.rotulo, "btn btn--wa") +
      '<a class="btn btn--ghost" href="' + esc(wa(hero.ctaSecundario.mensagem)) + '" target="_blank" rel="noopener">' +
      icon("i-check-circle") + "<span>" + esc(hero.ctaSecundario.rotulo) + "</span></a>";

    $("#heroSelos").innerHTML = hero.selos
      .map(
        (selo) =>
          '<div class="selo"><span class="selo__icon">' + icon(selo.icone) + "</span><span>" +
          '<span class="selo__title">' + esc(selo.titulo) + "</span>" +
          '<span class="selo__text">' + esc(selo.texto) + "</span></span></div>"
      )
      .join("");

    $("#heroStats").innerHTML = hero.stats
      .map(
        (s) =>
          '<li class="stat"><span class="stat__value">' + esc(s.valor) +
          (s.sufixo ? "<sup>" + esc(s.sufixo) + "</sup>" : "") +
          '</span><span class="stat__label">' + esc(s.rotulo) + "</span></li>"
      )
      .join("");

    /* Selo de nota: estrelas proporcionais à nota real */
    const aval = DATA.avaliacoes;
    $("#heroScore").textContent = aval.nota.toFixed(2).replace(".", ",");
    $("#heroStars").innerHTML = estrelas(aval.nota);
    $("#heroScoreNote").textContent = aval.total + " avaliações";
  }

  /* ===========================================================================
     4. MODALIDADES
     =========================================================================== */
  function renderModalidades() {
    $("#modalidadesTrack").innerHTML = DATA.modalidades
      .map(
        (m) =>
          "<li>" +
          '<article class="card' + (m.destaque ? " card--highlight" : "") + '">' +
          '<div class="card__icon">' + icon(m.icone) + "</div>" +
          '<span class="card__tag">' + esc(m.tag) + "</span>" +
          '<h3 class="card__name">' + esc(m.nome) + "</h3>" +
          '<p class="card__desc">' + m.descricao + "</p>" +
          '<ul class="card__list">' +
          m.destaques.map((d) => "<li>" + esc(d) + "</li>").join("") +
          "</ul>" +
          '<div class="card__cta">' +
          btnWa(m.cta.mensagem, m.cta.rotulo, "btn btn--sm " + (m.destaque ? "btn--primary" : "btn--wa")) +
          "</div>" +
          "</article></li>"
      )
      .join("");
  }

  function initCarrossel() {
    const track = $("#modalidadesTrack");
    const botoes = $$("#modalidadesNav .carousel__btn");
    if (!track || !botoes.length) return;

    function podeRolar() {
      return track.scrollWidth > track.clientWidth + 4;
    }

    function atualizarBotoes() {
      const ativo = podeRolar();
      botoes.forEach((b) => {
        b.style.display = ativo ? "" : "none";
        if (!ativo) return;
        const dir = Number(b.dataset.dir);
        const max = track.scrollWidth - track.clientWidth - 2;
        if (dir < 0) b.disabled = track.scrollLeft <= 2;
        else b.disabled = track.scrollLeft >= max;
      });
    }

    botoes.forEach((btn) => {
      btn.addEventListener("click", () => {
        const card = track.firstElementChild;
        const passo = card ? card.getBoundingClientRect().width + 14 : track.clientWidth * 0.8;
        track.scrollBy({ left: passo * Number(btn.dataset.dir), behavior: "smooth" });
      });
    });

    track.addEventListener("scroll", () => {
      window.clearTimeout(track._t);
      track._t = window.setTimeout(atualizarBotoes, 90);
    }, { passive: true });

    window.addEventListener("resize", atualizarBotoes);
    atualizarBotoes();
  }

  /* ===========================================================================
     5. ESTRUTURA / DIFERENCIAIS / GALERIA
     =========================================================================== */
  function renderEstrutura() {
    const dif = DATA.diferenciais;

    $("#estruturaTitulo").textContent = dif.titulo;
    $("#estruturaSubtitulo").textContent = dif.subtitulo;

    $("#featuresGrid").innerHTML = dif.itens
      .map(
        (item) =>
          '<li class="feature' + (item.destaque ? " feature--highlight" : "") + '">' +
          '<span class="feature__icon">' + icon(item.icone) + "</span>" +
          "<div>" +
          '<h3 class="feature__title">' + esc(item.titulo) + "</h3>" +
          '<p class="feature__text">' + esc(item.texto) + "</p>" +
          "</div></li>"
      )
      .join("");

    const gal = DATA.galeria;
    $("#galeria").innerHTML = gal.fotos
      .map(
        (f) =>
          '<figure class="gallery__item">' +
          '<img src="' + esc(f.src) + '" alt="' + esc(f.alt) + '" loading="lazy" decoding="async">' +
          "<figcaption>" + esc(f.legenda) + "</figcaption></figure>"
      )
      .join("");
  }

  /* ===========================================================================
     6. HORÁRIOS E PLANOS
     =========================================================================== */
  function renderHorarios() {
    const h = DATA.horarios;

    $("#horariosTitulo").textContent = h.titulo;
    $("#horariosSubtitulo").innerHTML = h.subtitulo;

    const cabecalho =
      "<thead><tr><th scope=\"col\">Dia</th><th scope=\"col\">Horário</th></tr></thead>";

    const linhas = h.linhas
      .map((linha) => {
        if (linha.fechado || !linha.faixas.length) {
          return (
            "<tr><th scope=\"row\">" + esc(linha.dia) + '</th><td><span class="closed">Fechado</span></td></tr>'
          );
        }
        const slots = linha.faixas
          .map((faixa) => {
            const tarde = /^(1[4-9]|2[0-3])/.test(faixa);
            return '<span class="slot' + (tarde ? " slot--late" : "") + '">' + esc(faixa) + "</span>";
          })
          .join("");
        return '<tr><th scope="row">' + esc(linha.dia) + "</th><td>" + slots + "</td></tr>";
      })
      .join("");

    $("#horariosTable").innerHTML = cabecalho + "<tbody>" + linhas + "</tbody>";
    $("#horariosObs").textContent = h.observacao;

    $("#horariosDestaques").innerHTML = h.destaques
      .map(
        (d) =>
          '<li class="hours-highlight"><span class="hours-highlight__icon">' + icon(d.icone) + "</span>" +
          "<div><div class=\"hours-highlight__title\">" + esc(d.titulo) + "</div>" +
          '<div class="hours-highlight__text">' + esc(d.texto) + "</div></div></li>"
      )
      .join("");

    /* Plano resumido para o card de localização */
    $("#locationHours").innerHTML = [
      { d: "Segunda a sexta", h: "06:00 – 11:00 e 14:00 – 23:00" },
      { d: "Sábado", h: "14:00 – 17:00" },
      { d: "Domingo", h: "Fechado" },
    ]
      .map((l) => "<li><span>" + esc(l.d) + "</span><strong>" + esc(l.h) + "</strong></li>")
      .join("");
  }

  function renderPlanos() {
    const p = DATA.planos;

    $("#planosTitulo").textContent = p.titulo;
    $("#planosSubtitulo").textContent = p.subtitulo;

    $("#plansGrid").innerHTML = p.itens
      .map(
        (item) =>
          '<li class="plan' + (item.destaque ? " plan--highlight" : "") + '">' +
          '<div class="plan__icon">' + icon(item.icone) + "</div>" +
          '<h3 class="plan__name">' + esc(item.nome) + "</h3>" +
          '<p class="plan__text">' + item.texto + "</p>" +
          '<div class="plan__cta">' +
          btnWa(item.cta.mensagem, item.cta.rotulo, "btn btn--sm " + (item.destaque ? "btn--primary" : "btn--wa")) +
          "</div></li>"
      )
      .join("");
  }

  /* ===========================================================================
     7. AVALIAÇÕES
     =========================================================================== */
  /* Estrelas proporcionais à nota (ex.: 4,22 -> 4 cheias + 22% da quinta) */
  function estrelas(nota) {
    const pct = Math.max(0, Math.min(100, (nota / 5) * 100));
    const linha = '<span class="stars__row">' + icon("i-star").repeat(5) + "</span>";
    return (
      '<span class="stars" role="img" aria-label="' +
      esc(nota.toFixed(2).replace(".", ",")) +
      ' de 5 estrelas">' +
      '<span class="stars__base">' + linha + "</span>" +
      '<span class="stars__fill" style="width:' + pct.toFixed(2) + '%">' + linha + "</span>" +
      "</span>"
    );
  }

  function renderAvaliacoes() {
    const a = DATA.avaliacoes;

    $("#avaliacoesTitulo").textContent = a.titulo;
    $("#avaliacoesSubtitulo").innerHTML = a.subtitulo;

    $("#ratingNumber").textContent = a.nota.toFixed(2).replace(".", ",");
    $("#ratingCount").textContent = a.total + " avaliações · " + a.origem;
    $("#ratingStars").innerHTML = estrelas(a.nota);
    $("#btnAvaliacoesGoogle").href = a.linkGoogle;

    const temDepoimentos = Boolean(a.depoimentos && a.depoimentos.length);

    $("#avaliacoesCardsTitulo").textContent = temDepoimentos
      ? a.cards.tituloComAvaliacios
      : a.cards.titulo;

    $("#reviewsGrid").innerHTML = temDepoimentos
      ? a.depoimentos
          .map(
            (d) =>
              '<li class="review">' +
              '<div class="review__stars">' + estrelas(d.nota) + "</div>" +
              '<p class="review__text">"' + esc(d.texto) + '"</p>' +
              '<div class="review__author">' +
              '<span class="review__avatar">' + esc(d.autor.charAt(0)) + "</span>" +
              "<div><div class=\"review__name\">" + esc(d.autor) + "</div>" +
              '<div class="review__source">' + esc(a.origem) + "</div></div></div></li>"
          )
          .join("")
      : a.cards.itens
          .map(
            (item) =>
              '<li class="review review--card">' +
              '<span class="review__icon">' + icon(item.icone) + "</span>" +
              '<h3 class="review__title">' + esc(item.titulo) + "</h3>" +
              '<p class="review__text">' + esc(item.texto) + "</p></li>"
          )
          .join("");

    $("#reviewsCta").href = wa("avaliacoes");
  }

  /* ===========================================================================
     8. FAQ
     =========================================================================== */
  function renderFaq() {
    const f = DATA.faq;

    $("#faqTitulo").textContent = f.titulo;
    $("#faqSubtitulo").textContent = f.subtitulo;

    $("#faqList").innerHTML = f.itens
      .map(
        (item, i) =>
          '<details class="faq-item"' + (i === 0 ? " open" : "") + ">" +
          "<summary>" + esc(item.pergunta) + icon("i-chevron-down") + "</summary>" +
          '<div class="faq-item__answer">' + item.resposta + "</div>" +
          "</details>"
      )
      .join("");

    /* Mantém apenas uma pergunta aberta por vez */
    const itens = $$("#faqList .faq-item");
    itens.forEach((item) => {
      item.addEventListener("toggle", () => {
        if (!item.open) return;
        itens.forEach((outro) => {
          if (outro !== item) outro.open = false;
        });
      });
    });
  }

  /* ===========================================================================
     9. LOCALIZAÇÃO
     =========================================================================== */
  function renderLocalizacao() {
    const c = DATA.contato;
    const e = c.endereco;

    $("#enderecoCompleto").innerHTML =
      esc(e.logradouro) + "<br>" + esc(e.bairro) + " — " + esc(e.cidade) + " - " + esc(e.uf) +
      "<br>CEP " + esc(e.cep);

    $("#btnRota").href = c.maps.rota;
    $("#btnMapa").href = c.maps.buscar;
    $("#btnRotaMapa").href = c.maps.rota;
    $("#enderecoMapa").textContent = e.logradouro + " — " + e.bairro + ", " + e.cidade + " - " + e.uf;

    $("#telefoneTexto").textContent = c.telefone;
    $("#linkTelefone").href = "tel:" + c.telefoneLink;

    $("#linkWhatsapp").href = wa("matricula");

    $("#mapaIframe").src =
      "https://maps.google.com/maps?q=" +
      encodeURIComponent("FISICLUB Academia, " + e.completo) +
      "&t=&z=16&ie=UTF8&iwloc=&output=embed";
  }

  /* ===========================================================================
     10. RODAPÉ E CTA FINAL
     =========================================================================== */
  function renderRodape() {
    const r = DATA.rodape;
    const c = DATA.contato;

    $("#rodapeDescricao").textContent = r.descricao;

    $("#rodapeLinks").innerHTML = r.linksRapidos
      .map((l) => '<li><a href="#' + esc(l.id) + '">' + esc(l.label) + "</a></li>")
      .join("");

    $("#footerTelefone").href = "tel:" + c.telefoneLink;
    $("#footerTelefoneTexto").textContent = c.telefone;
    $("#footerWhatsapp").href = wa("matricula");
    $("#footerMaps").href = c.maps.buscar;

    $("#rodapeEndereco").innerHTML =
      esc(c.endereco.logradouro) + "<br>" + esc(c.endereco.bairro) + "<br>" +
      esc(c.endereco.cidade) + " - " + esc(c.endereco.uf) + "<br>CEP " + esc(c.endereco.cep);

    $("#rodapeHorario").textContent =
      "Seg a sex: 06:00 – 11:00 e 14:00 – 23:00 · Sáb: 14:00 – 17:00 · Dom: fechado";

    $("#footerLegal").textContent = r.legal;
    $("#footerAno").textContent = new Date().getFullYear();

    $("#finalCtas").innerHTML =
      btnWa("matricula", "Falar no WhatsApp", "btn btn--wa") +
      '<a class="btn btn--primary" href="' + esc(wa("planos")) + '" target="_blank" rel="noopener">' +
      icon("i-check-circle") + "<span>Consultar Planos e Valores</span></a>";
  }

  /* ===========================================================================
     11. INTERAÇÕES — scroll, reveal, scrollspy, botão flutuante
     =========================================================================== */
  function initScroll() {
    const header = $("#header");
    const progress = $("#scrollProgress");
    const flutuante = $("#whatsappFloat");

    flutuante.href = wa("matricula");

    function aoRolar() {
      const y = window.scrollY;

      header.classList.toggle("is-scrolled", y > 12);
      flutuante.classList.toggle("is-visible", y > 260);

      const altura = document.documentElement.scrollHeight - window.innerHeight;
      const pct = altura > 0 ? Math.min(100, (y / altura) * 100) : 0;
      progress.style.width = pct + "%";
    }

    window.addEventListener("scroll", aoRolar, { passive: true });
    aoRolar();
  }

  function initReveal() {
    const alvos = $$(".reveal");

    if (reduceMotion || !("IntersectionObserver" in window)) {
      alvos.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const obs = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (!entrada.isIntersecting) return;
          entrada.target.classList.add("is-visible");
          obs.unobserve(entrada.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );

    alvos.forEach((el) => obs.observe(el));

    /* Rede de segurança: se algo ficar invisível, é exibido */
    window.setTimeout(() => {
      alvos.forEach((el) => el.classList.add("is-visible"));
    }, 4000);
  }

  function initScrollspy() {
    const links = $$(".nav__link[data-nav]");
    if (!links.length || !("IntersectionObserver" in window)) return;

    const secoes = links
      .map((l) => document.getElementById(l.dataset.nav))
      .filter(Boolean);

    const obs = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (!entrada.isIntersecting) return;
          links.forEach((l) => l.classList.toggle("is-active", l.dataset.nav === entrada.target.id));
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    secoes.forEach((s) => obs.observe(s));
  }

  function initAncoras() {
    /* Rolagem suave com deslocamento do header fixo (fallback) */
    document.addEventListener("click", (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const id = link.getAttribute("href");
      if (!id || id === "#") return;
      const alvo = document.querySelector(id);
      if (!alvo) return;

      e.preventDefault();
      const header = $("#header");
      const offset = (header ? header.offsetHeight : 64) + 12;
      const topo = alvo.getBoundingClientRect().top + window.scrollY - offset;

      window.scrollTo({ top: topo, behavior: reduceMotion ? "auto" : "smooth" });
      if (history.replaceState) history.replaceState(null, "", id);
    });
  }

  /* ===========================================================================
     12. INICIALIZAÇÃO
     =========================================================================== */
  function init() {
    try {
      aplicarSeo();
      renderNav();
      renderHero();
      renderModalidades();
      renderEstrutura();
      renderHorarios();
      renderPlanos();
      renderAvaliacoes();
      renderFaq();
      renderLocalizacao();
      renderRodape();

      initMenuMobile();
      initCarrossel();
      initScroll();
      initReveal();
      initScrollspy();
      initAncoras();
    } catch (erro) {
      console.error("[FISICLUB] erro ao renderizar o site:", erro);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
