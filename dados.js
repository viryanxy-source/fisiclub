/* =============================================================================
   FISICLUB ACADEMIA — ARQUIVO DE DADOS (WHITE-LABEL)
   -----------------------------------------------------------------------------
   TODO o conteúdo textual do site (textos, horários, modalidades, links,
   mensagens de WhatsApp, galeria e SEO) está centralizado NESTE arquivo.

   Para rebrandar o site para outra academia, basta alterar os blocos abaixo.
   Nenhuma alteração em index.html, style.css ou script.js é necessária.

   Como usar:
     1. meta        -> identidade, SEO e dados do esquema (JSON-LD)
     2. contato    -> WhatsApp, telefone, endereço e links do Google Maps
     3. mensagens  -> textos pré-preenchidos das CTAs de WhatsApp
     4. secoes     -> hero, modalidades, diferenciais, galeria, horarios,
                      planos, avaliacoes, faq e rodape

   Convencao: textos podem conter <strong> para destaque em amarelo.
   ============================================================================= */

const FISICLUB = {
  /* ---------------------------------------------------------------------------
     1. META / IDENTIDADE / SEO
     ------------------------------------------------------------------------ */
  meta: {
    nome: 'FISICLUB ACADEMIA',
    nomeCurto: 'FISICLUB',
    cidade: 'Toledo',
    uf: 'PR',
    tagline: 'Treino sério em Toledo - PR',
    descricao:
      'FISICLUB Academia em Toledo - PR: musculação, cross, funcional, ritmos, jump, abdominal e área de lutas com tatame e sacos de pancada. Aberta até 23h, com ar-condicionado, estacionamento próprio e acompanhamento de personal trainer.',
    keywords:
      'academia Toledo PR, musculação Toledo, cross training Toledo, aula de funcional Toledo, artes marciais Toledo, FISICLUB, academia Wellhub Toledo, personal trainer Toledo',
    urlBase: 'https://viryanxy-source.github.io/fisiclub/',
    imagemSocial: 'assets/fotos/og-fisiclub.jpg',
    idioma: 'pt-BR',
    fundacao: 2016,
  },

  /* ---------------------------------------------------------------------------
     2. CONTATO E LOCALIZACAO
     ------------------------------------------------------------------------ */
  contato: {
    whatsapp: '5545998317595', // formato internacional, somente numeros
    telefone: '(45) 99831-7595',
    telefoneLink: '+5545998317595',
    endereco: {
      logradouro: 'R. dos Pioneiros, 330',
      bairro: 'Jardim Paulista',
      cidade: 'Toledo',
      uf: 'PR',
      cep: '85910-080',
      completo: 'R. dos Pioneiros, 330 – Jardim Paulista, Toledo - PR, 85910-080',
      curto: 'R. dos Pioneiros, 330 – Jardim Paulista',
    },
    maps: {
      // Abre o local no Google Maps
      buscar:
        'https://www.google.com/maps/search/?api=1&query=FISICLUB+Academia+-+R.+dos+Pioneiros,+330+-+Jardim+Paulista,+Toledo+-+PR,+85910-080',
      // Abre o trajeto/rota ate o local
      rota:
        'https://www.google.com/maps/dir/?api=1&destination=R.+dos+Pioneiros,+330+-+Jardim+Paulista,+Toledo+-+PR,+85910-080&travelmode=driving',
    },
    instagram: '', // preencher com a URL real (ex.: https://instagram.com/fisiclub)
  },

  /* ---------------------------------------------------------------------------
     3. MENSAGENS PRE-PREENCHIDAS DO WHATSAPP
     ------------------------------------------------------------------------ */
  mensagens: {
    planos:
      'Olá! Gostaria de consultar os planos e valores da FISICLUB Academia em Toledo.',
    wellhub:
      'Olá! Gostaria de verificar se a FISICLUB aceita Wellhub (Gympass) e a partir de qual plano.',
    lutas:
      'Olá! Gostaria de saber os horários das aulas de artes marciais e sobre a área de lutas da FISICLUB.',
    estrutura:
      'Olá! Gostaria de conhecer a estrutura da FISICLUB Academia (equipamentos, tatame e área de lutas).',
    matricula:
      'Olá! Quero me matricular na FISICLUB Academia em Toledo.',
    horarios:
      'Olá! Gostaria de confirmar os horários de funcionamento e das aulas da FISICLUB.',
    musculacao:
      'Olá! Gostaria de saber mais sobre a área de musculação da FISICLUB e sobre acompanhamento com personal trainer.',
    cross:
      'Olá! Gostaria de saber mais sobre as aulas de cross e funcional da FISICLUB.',
    ritmos:
      'Olá! Gostaria de saber mais sobre as aulas de ritmos, jump e abdominal da FISICLUB.',
    avaliacoes:
      'Olá! Gostaria de saber mais sobre a academia e pedir orientação para escolher o melhor treino para mim.',
    acessibilidade:
      'Olá! Gostaria de confirmar a disponibilidade do elevador e das condições de acessibilidade para a minha visita.',
  },

  /* ---------------------------------------------------------------------------
     4. NAVEGACAO
     ------------------------------------------------------------------------ */
  nav: [
    { id: 'modalidades', label: 'Modalidades' },
    { id: 'estrutura', label: 'Estrutura' },
    { id: 'horarios', label: 'Horários' },
    { id: 'localizacao', label: 'Localização' },
  ],

  /* ---------------------------------------------------------------------------
     5. HERO
     ------------------------------------------------------------------------ */
  hero: {
    selo: 'Toledo - PR · Jardim Paulista',
    titulo: 'Treino sério.<br>Estrutura completa.<br><em>Aberto até 23h.</em>',
    subtitulo:
      'Musculação, cross, funcional, ritmos, jump e abdominal — mais uma área de lutas completa com <strong>tatame e sacos de pancada</strong>. Ambiente climatizado, estacionamento próprio e acompanhamento de personal trainer.',
    ctaPrincipal: {
      rotulo: 'Falar no WhatsApp',
      mensagem: 'matricula',
    },
    ctaSecundario: {
      rotulo: 'Consultar Planos e Valores',
      mensagem: 'planos',
    },
    selos: [
      {
        icone: 'i-wellhub',
        titulo: 'Aceita Wellhub',
        texto: 'A partir do plano Basic',
        link: true,
      },
    ],
    stats: [
      { valor: '4,22', rotulo: 'Nota média', sufixo: '/5' },
      { valor: '23', rotulo: 'Avaliações' },
      { valor: '23:00', rotulo: 'Aberto até' },
      { valor: '4', rotulo: 'Modalidades' },
    ],
  },

  /* ---------------------------------------------------------------------------
     6. MODALIDADES
     ------------------------------------------------------------------------ */
  modalidades: [
    {
      id: 'musculacao',
      icone: 'i-dumbbell',
      nome: 'Musculação',
      tag: 'Força & Hipertrofia',
      descricao:
        'Área de musculação com equipamentos para treino de força, hipertrofia e condicionamento físico. Montagem de treino e acompanhamento com personal trainer, do primeiro treino ao nível avançado.',
      destaques: [
        'Equipamentos de musculação',
        'Montagem de treino orientada',
        'Acompanhamento com personal trainer',
      ],
      cta: { rotulo: 'Falar no WhatsApp', mensagem: 'musculacao' },
    },
    {
      id: 'cross-funcional',
      icone: 'i-bolt',
      nome: 'Cross e Funcional',
      tag: 'Condicionamento',
      descricao:
        'Aulas de cross training e treino funcional em turma: resistência, mobilidade, capacidade aeróbica e trabalho de core em aulas dinâmicas e-progressivas.',
      destaques: [
        'Aulas coletivas de alta intensidade',
        'Trabalho de core e mobilidade',
        'Instrutor acompanha a turma',
      ],
      cta: { rotulo: 'Falar no WhatsApp', mensagem: 'cross' },
    },
    {
      id: 'ritmos-jump-abdominal',
      icone: 'i-music',
      nome: 'Ritmos, Jump e Abdominal',
      tag: 'Cardio em Grupo',
      descricao:
        'Aulas coletivas de ritmos, jump e abdominal com música e ritmo alto. Treino cardiovascular intenso, divertido e com gasto calórico elevado — ideal para manter a constância.',
      destaques: [
        'Ritmos, jump e abdominal',
        'Treino cardiovascular em grupo',
        'Aulas com música e instrutor',
      ],
      cta: { rotulo: 'Falar no WhatsApp', mensagem: 'ritmos' },
    },
    {
      id: 'lutas',
      icone: 'i-fist',
      nome: 'Área de Lutas / Artes Marciais',
      tag: 'Tatame + Saco de Pancada',
      descricao:
        'Espaço de lutas equipado com <strong>tatame e sacos de pancada</strong> para a prática de artes marciais e treino de luta. Um diferencial da estrutura da FISICLUB.',
      destaques: [
        'Tatame instalado',
        'Sacos de pancada disponíveis',
        'Espaço dedicado ao treino de luta',
      ],
      destaque: true,
      cta: { rotulo: 'Ver horários de artes marciais', mensagem: 'lutas' },
    },
  ],

  /* ---------------------------------------------------------------------------
     7. DIFERENCIAIS E ESTRUTURA
     ------------------------------------------------------------------------ */
  diferenciais: {
    titulo: 'Estrutura e comodidades',
    subtitulo:
      'Um espaço pensado para o treino sério: do ar-condicionado ao estacionamento, tudo para você chegar, treinar e ir embora sem perrengue.',
    itens: [
      {
        icone: 'i-snow',
        titulo: 'Ar-condicionado',
        texto: 'Ambiente climatizado para treinar com conforto em qualquer estação do ano.',
      },
      {
        icone: 'i-locker',
        titulo: 'Armários',
        texto: 'Armários para guarda-volumes, roupa e objetos pessoais durante o treino.',
      },
      {
        icone: 'i-parking',
        titulo: 'Estacionamento próprio',
        texto: 'Estacionamento próprio no local, sem a correria de vaga na rua.',
      },
      {
        icone: 'i-mat',
        titulo: 'Tatame e sacos de pancada',
        texto: 'Área de lutas com tatame e sacos de pancada instalados no espaço.',
      },
      {
        icone: 'i-access',
        titulo: 'Estrutura com acessibilidade e elevador',
        texto:
          'O espaço possui acessibilidade e elevador de acesso. A disponibilidade pode variar — confirme com a gente antes de vir.',
      },
      {
        icone: 'i-personal',
        titulo: 'Acompanhamento com personal trainer',
        texto: 'Orientação de treino e acompanhamento de personal trainer na musculação.',
      },
      {
        icone: 'i-wifi',
        titulo: 'Wi-Fi',
        texto: 'Wi-Fi no espaço para tocar suas playlists e conectar durante o treino.',
      },
      {
        icone: 'i-wellhub',
        titulo: 'Aceita Wellhub',
        texto: 'Parceira Wellhub (Gympass) a partir do plano Basic — seu plano vira treino aqui.',
        destaque: true,
      },
    ],
  },

  /* ---------------------------------------------------------------------------
     8. GALERIA (fotos reais da unidade)
     ------------------------------------------------------------------------ */
  galeria: {
    titulo: 'A estrutura por dentro',
    subtitulo: 'Fachada, recepção e aulas coletivas na unidade do Jardim Paulista.',
    fotos: [
      {
        src: 'assets/fotos/foto1.webp',
        alt: 'Fachada da FISICLUB Academia com a marca yellow sobre fundo escuro',
        legenda: 'Fachada e recepção',
      },
      {
        src: 'assets/fotos/foto2.webp',
        alt: 'Recepção da FISICLUB Academia com avaliação física e ambientação em preto e amarelo',
        legenda: 'Recepção e avaliação física',
      },
      {
        src: 'assets/fotos/foto3.webp',
        alt: 'Aula coletiva de funcional com alunos no tatame da FISICLUB',
        legenda: 'Aulas coletivas de funcional',
      },
    ],
  },

  /* ---------------------------------------------------------------------------
     9. HORARIOS
     ------------------------------------------------------------------------ */
  horarios: {
    titulo: 'Horários de funcionamento',
    subtitulo:
      'Aberto nos dois períodos do dia, com <strong>horário estendido até 23h</strong> para quem treina depois do trabalho.',
    linhas: [
      { dia: 'Segunda-feira', faixas: ['06:00 – 11:00', '14:00 – 23:00'] },
      { dia: 'Terça-feira', faixas: ['06:00 – 11:00', '14:00 – 23:00'] },
      { dia: 'Quarta-feira', faixas: ['06:00 – 11:00', '14:00 – 23:00'] },
      { dia: 'Quinta-feira', faixas: ['06:00 – 11:00', '14:00 – 23:00'] },
      { dia: 'Sexta-feira', faixas: ['06:00 – 11:00', '14:00 – 23:00'] },
      { dia: 'Sábado', faixas: ['14:00 – 17:00'] },
      { dia: 'Domingo', faixas: [], fechado: true },
    ],
    observacao:
      'Horários podem sofrer alterações em feriados e datas especiais. Confirme pelo WhatsApp antes de vir.',
    destaques: [
      { icone: 'i-clock', titulo: 'Dois períodos', texto: '06:00 às 11:00 e 14:00 às 23:00' },
      { icone: 'i-moon', titulo: 'Horário estendido', texto: 'Treino possível até as 23h' },
      { icone: 'i-calendar', titulo: 'Sábado à tarde', texto: '14:00 às 17:00' },
    ],
  },

  /* ---------------------------------------------------------------------------
     10. PLANOS
     ------------------------------------------------------------------------ */
  planos: {
    titulo: 'Planos e valores',
    subtitulo:
      'Valores e condições são informados pela equipe. Mande uma mensagem e receba todas as informações direto no WhatsApp.',
    itens: [
      {
        icone: 'i-calendar',
        nome: 'Plano Mensal',
        texto:
          'Acesso à área de musculação, às aulas coletivas e à área de lutas dentro do horário de funcionamento.',
        cta: { rotulo: 'Consultar Planos e Valores', mensagem: 'planos' },
      },
      {
        icone: 'i-repeat',
        nome: 'Plano Recorrente',
        texto:
          'Mensalidade recorrente com acesso às modalidades, aulas coletivas e acompanhamento de personal trainer.',
        cta: { rotulo: 'Consultar Planos e Valores', mensagem: 'planos' },
      },
      {
        icone: 'i-wellhub',
        nome: 'Wellhub (Gympass)',
        texto:
          'Já tem Wellhub? A FISICLUB aceita Wellhub a partir do plano <strong>Basic</strong>. Use seu plano aqui em Toledo.',
        destaque: true,
        cta: { rotulo: 'Verificar Wellhub', mensagem: 'wellhub' },
      },
    ],
  },

  /* ---------------------------------------------------------------------------
     11. AVALIACOES (PROVA SOCIAL)
     ------------------------------------------------------------------------ */
  avaliacoes: {
    titulo: '4,22 de nota em 23 avaliações',
    subtitulo:
      'Média pública da FISICLUB no <strong>Google</strong> para a unidade do Jardim Paulista, em Toledo.',
    nota: 4.22,
    total: 23,
    origem: 'Google',
    /* Abre a ficha da academia no Google (nota + avaliações) */
    linkGoogle:
      'https://www.google.com/maps/search/?api=1&query=FISICLUB+Academia+-+R.+dos+Pioneiros,+330+-+Jardim+Paulista,+Toledo+-+PR',

    /*
      DEPOIMENTOS REAIS (opcional)
      -------------------------------------------------------------------------
      A nota 4,22 e o total de 23 avaliações são dados verificados. Os textos
      de depoimento são de escolha da academia: o site NÃO publica falas
      inventadas em nome de alunos.

      Enquanto este array estiver VAZIO, a secao mostra os tres cards
      "cards.itens" (fatos verificados da estrutura). Para publicar as falas
      literais das avaliacoes do Google, cole os trechos reais aqui:

        depoimentos: [
          { texto: 'Trecho literal da avaliacao.', autor: 'Nome do aluno', nota: 5 },
        ],

      O script alterna automaticamente entre depoimentos e cards.
    */
    depoimentos: [],

    /* Cards exibidos quando nao ha depoimentos literais publicados */
    cards: {
      titulo: 'E o que você encontra ao chegar',
      tituloComAvaliacoes: 'O que dizem os alunos',
      itens: [
        {
          icone: 'i-snow',
          titulo: 'Estrutura climatizada',
          texto:
            'Ar-condicionado, armários para guarda-volumes e Wi-Fi em todo o espaço de treino.',
        },
        {
          icone: 'i-mat',
          titulo: 'Área de lutas completa',
          texto:
            'Tatame e sacos de pancada instalados no espaço, com estacionamento próprio no local.',
        },
        {
          icone: 'i-personal',
          titulo: 'Treino acompanhado',
          texto:
            'Acompanhamento de personal trainer e aulas coletivas de cross, funcional, ritmos, jump e abdominal.',
        },
      ],
    },
  },

  /* ---------------------------------------------------------------------------
     12. FAQ
     ------------------------------------------------------------------------ */
  faq: {
    titulo: 'Perguntas frequentes',
    subtitulo: 'Respostas rápidas para você decidir antes de falar com a gente.',
    itens: [
      {
        pergunta: 'A academia aceita Wellhub (Gympass)?',
        resposta:
          'Sim. A FISICLUB é parceira Wellhub e aceita acesso a partir do plano <strong>Basic</strong>. Se você já tem Wellhub, pode usar seu plano aqui em Toledo.',
      },
      {
        pergunta: 'Em quais horários a academia funciona?',
        resposta:
          'De segunda a sexta, das <strong>06:00 às 11:00</strong> e das <strong>14:00 às 23:00</strong>. No sábado, das 14:00 às 17:00. Domingo, fechada.',
      },
      {
        pergunta: 'Quais modalidades estão disponíveis?',
        resposta:
          'Musculação, cross e funcional, ritmos, jump e abdominal — e a área de lutas com tatame e sacos de pancada para a prática de artes marciais.',
      },
      {
        pergunta: 'A estrutura tem ar-condicionado e estacionamento?',
        resposta:
          'Sim. Há ar-condicionado no ambiente, estacionamento próprio, armários para guarda-volumes, Wi-Fi e acompanhamento com personal trainer.',
      },
      {
        pergunta: 'Como funciona a acessibilidade?',
        resposta:
          'A estrutura tem acessibilidade e elevador de acesso. Como a disponibilidade do elevador pode variar, confirme com a gente pelo WhatsApp antes da sua visita.',
      },
      {
        pergunta: 'Como faço para matricular ou tirar dúvidas?',
        resposta:
          'Fale com a equipe pelo WhatsApp <strong>(45) 99831-7595</strong>. A gente informa planos, valores, horários de aulas e todos os detalhes da estrutura.',
      },
    ],
  },

  /* ---------------------------------------------------------------------------
     13. RODAPE
     ------------------------------------------------------------------------ */
  rodape: {
    descricao:
      'Academia em Toledo - PR com musculação, cross, funcional, ritmos, jump, abdominal e área de lutas com tatame e sacos de pancada.',
    linksRapidos: [
      { id: 'modalidades', label: 'Modalidades' },
      { id: 'estrutura', label: 'Estrutura' },
      { id: 'horarios', label: 'Horários e Planos' },
      { id: 'avaliacoes', label: 'Avaliações' },
      { id: 'localizacao', label: 'Localização' },
    ],
    legal:
      'Horários e informações podem sofrer alterações. Confirme os detalhes com a equipe da academia.',
  },
};

/* Exposto globalmente para uso pelo script.js (e por qualquer integracao). */
window.FISICLUB = FISICLUB;
