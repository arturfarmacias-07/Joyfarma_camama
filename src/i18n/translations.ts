import type { Language } from '../data/pharmacy';

export interface TranslationBundle {
  header: {
    hoursTitle: string;
    hoursSubtitle: string;
    consultBtn: string;
    prescriptionBtn: string;
    orderListBtn: string;
  };
  nav: {
    home: string;
    categories: string;
    deliveryPickup: string;
    about: string;
    contacts: string;
    drive: string;
    searchPlaceholder: string;
    searchLabel: string;
    searchClear: string;
    menuToggle: string;
  };
  hero: {
    titleBefore: string;
    titleHighlight: string;
    titleAfter: string;
    description: string;
    ctaProducts: string;
    ctaPrescription: string;
    ctaWhatsApp: string;
    photoAlt: string;
  };
  featured: {
    title: string;
    subtitle: string;
    filterAll: string;
    viewAllCatalogBtn: string;
    reservedImageLabel: string;
    reservedNameLabel: string;
    consultBtn: string;
    viewDetailsBtn: string;
    noPriceNote: string;
  };
  categoriesShowcase: {
    title: string;
    subtitle: string;
    viewAllBtn: string;
    exploreBtn: string;
    productCountSingular: string;
    productCountPlural: string;
  };
  productDetail: {
    categoryLabel: string;
    brandLabel: string;
    presentationLabel: string;
    compositionLabel: string;
    indicationLabel: string;
    noPriceNotice: string;
    consultWhatsAppBtn: string;
    addToOrderBtn: string;
    addedToOrderBtn: string;
    closeBtn: string;
  };
  services: {
    deliveryTitle: string;
    deliveryText: string;
    deliveryFreeNote: string;
    deliveryPhoneLabel: string;
    pickupTitle: string;
    pickupText: string;
    vantagemTitle: string;
    vantagemText: string;
  };
  prescriptionSection: {
    titleLine1: string;
    titleLine2: string;
    description: string;
    button: string;
    validationNote: string;
  };
  searchResults: {
    heading: string;
    matchingCategories: string;
    matchingProducts: string;
    noProductsYet: string;
    directConsultBtn: string;
    addToOrderBtn: string;
    addedNotice: string;
    clearSearch: string;
  };
  categoriesPage: {
    title: string;
    subtitle: string;
    backHome: string;
    specializedGroupTitle: string;
    departmentsGroupTitle: string;
    catalogPending: string;
    consultCategory: string;
    addCategoryRequest: string;
  };
  deliveryPage: {
    title: string;
    subtitle: string;
    backHome: string;
    modeDeliveryTitle: string;
    modeDeliveryDesc: string;
    modePickupTitle: string;
    modePickupDesc: string;
    builderTitle: string;
    builderSubtitle: string;
    itemNameLabel: string;
    itemNamePlaceholder: string;
    itemQtyLabel: string;
    addItemBtn: string;
    emptyList: string;
    removeItem: string;
    fulfillmentLabel: string;
    fulfillmentDelivery: string;
    fulfillmentPickup: string;
    addressLabel: string;
    addressPlaceholder: string;
    noPricesNotice: string;
    confirmationNotice: string;
    previewTitle: string;
    sendWhatsAppBtn: string;
    validationEmptyList: string;
    validationNoAddress: string;
    validationEmptyItemName: string;
  };
  aboutPage: {
    title: string;
    subtitle: string;
    backHome: string;
    whoWeAreTitle: string;
    whoWeAreText: string;
    hoursTitle: string;
    hoursText: string;
    legalTitle: string;
    entityLabel: string;
    nifLabel: string;
    locationsTitle: string;
    primaryLocationLabel: string;
    secondaryLocationLabel: string;
    pendingTitle: string;
    pendingItems: string[];
  };
  contactsPage: {
    title: string;
    subtitle: string;
    backHome: string;
    channelsTitle: string;
    whatsappMainLabel: string;
    deliveryLineLabel: string;
    secondaryLineLabel: string;
    emailLabel: string;
    facebookLabel: string;
    facebookPendingNote: string;
    locationTitle: string;
    openMapsBtn: string;
    mapsNote: string;
  };
  drivePage: {
    title: string;
    subtitle: string;
    backHome: string;
    connectTitle: string;
    connectDescription: string;
    capabilities: string[];
    signOutBtn: string;
    rootFolderName: string;
    uploadBtn: string;
    uploadingLabel: string;
    newFolderBtn: string;
    newFolderPlaceholder: string;
    createFolderBtn: string;
    refreshBtn: string;
    filterLabel: string;
    filterAll: string;
    filterFolders: string;
    filterImages: string;
    filterArchives: string;
    searchPlaceholder: string;
    searchBtn: string;
    loadingLabel: string;
    emptyFolder: string;
    folderTypeLabel: string;
    openFolderBtn: string;
    previewBtn: string;
    downloadBtn: string;
    openDriveBtn: string;
    renameBtn: string;
    deleteBtn: string;
    renamePrompt: string;
    saveRenameBtn: string;
    cancelBtn: string;
    closeBtn: string;
    confirmDeleteTitle: string;
    confirmDeleteBody: string;
    confirmDeleteBtn: string;
    confirmRenameTitle: string;
    confirmRenameBody: string;
    confirmRenameBtn: string;
    authError: string;
    loadError: string;
    uploadError: string;
    uploadSuccess: string;
    folderCreated: string;
    renameSuccess: string;
    deleteSuccess: string;
  };
  prescriptionModal: {
    title: string;
    subtitle: string;
    stepsTitle: string;
    steps: string[];
    medicineNoteLabel: string;
    medicineNotePlaceholder: string;
    safetyNotice: string;
    openWhatsAppBtn: string;
    closeBtn: string;
  };
  socialModal: {
    title: string;
    body: string;
    copyNameBtn: string;
    copiedText: string;
    closeBtn: string;
  };
  footer: {
    aboutTitle: string;
    aboutText: string;
    learnMore: string;
    locationTitle: string;
    alsoAt: string;
    googleMapsBtn: string;
    contactsTitle: string;
    whatsappLabel: string;
    deliveriesLabel: string;
    secondaryLabel: string;
    emailLabel: string;
    followUsTitle: string;
    facebookPending: string;
    bottomTagline: string;
    bottomSubLabel: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationBundle> = {
  pt: {
    header: {
      hoursTitle: '24 Horas',
      hoursSubtitle: '7 dias por semana.',
      consultBtn: 'Consultar',
      prescriptionBtn: 'Enviar Receita',
      orderListBtn: 'Pedido',
    },
    nav: {
      home: 'Início',
      categories: 'Categorias',
      deliveryPickup: 'Entregas e Levantamento',
      about: 'Sobre a Joyfarma',
      contacts: 'Contactos',
      drive: 'Google Drive',
      searchPlaceholder: 'Pesquisar produtos...',
      searchLabel: 'Pesquisar produtos no catálogo',
      searchClear: 'Limpar pesquisa',
      menuToggle: 'Abrir menu de navegação',
    },
    hero: {
      titleBefore: 'A sua saúde merece confiança. Estamos aqui por si, ',
      titleHighlight: '24 horas por dia',
      titleAfter: '.',
      description:
        'Medicamentos, vitaminas, suplementos, produtos de higiene, dermocosmética e equipamentos médicos. Consulte a disponibilidade e os preços e faça a sua encomenda directamente com a nossa equipa.',
      ctaProducts: 'Consultar produtos',
      ctaPrescription: 'Enviar receita',
      ctaWhatsApp: 'Falar com a Joyfarma',
      photoAlt: 'Interior da Farmácia JOYFARMA na Rotunda do Camama, Luanda, Angola',
    },
    featured: {
      title: 'Produtos em Destaque',
      subtitle:
        'Selecção representativa de medicamentos, xaropes, antiparasitários, higiene infantil e ortopedia disponíveis na Farmácia JOYFARMA. Filtre por categoria ou consulte o catálogo completo.',
      filterAll: 'Destaques',
      viewAllCatalogBtn: 'Ver catálogo completo',
      reservedImageLabel: 'Espaço reservado para fotografia',
      reservedNameLabel: 'Espaço reservado para produto',
      consultBtn: 'Consultar',
      viewDetailsBtn: 'Ver ficha',
      noPriceNote: 'Preços e stock informados directamente pela equipa no WhatsApp.',
    },
    categoriesShowcase: {
      title: 'Categorias de Produtos',
      subtitle:
        'Organizámos todos os 145 produtos disponíveis por indicação clínica, composição activa e forma farmacêutica (comprimidos, xaropes, suspensões, gotas, pomadas, injectáveis e ortopedia).',
      viewAllBtn: 'Ver todas as especialidades da farmácia',
      exploreBtn: 'Ver produtos',
      productCountSingular: 'produto',
      productCountPlural: 'produtos',
    },
    productDetail: {
      categoryLabel: 'Categoria',
      brandLabel: 'Marca',
      presentationLabel: 'Apresentação / Forma',
      compositionLabel: 'Composição / Material',
      indicationLabel: 'Problema que resolve / Indicação de uso',
      noPriceNotice:
        'Regra comercial: os preços e disponibilidade são informados directamente pela equipa no WhatsApp.',
      consultWhatsAppBtn: 'Consultar pelo WhatsApp',
      addToOrderBtn: 'Adicionar ao pedido',
      addedToOrderBtn: 'Adicionado ao pedido',
      closeBtn: 'Fechar',
    },
    services: {
      deliveryTitle: 'Entregas ao domicílio',
      deliveryText: 'Envie-nos o nome do medicamento ou uma fotografia da receita médica.',
      deliveryFreeNote: 'Entrega gratuita ao domicílio em Luanda.',
      deliveryPhoneLabel: 'Entregas:',
      pickupTitle: 'Levantamento na farmácia',
      pickupText: 'Faça a sua consulta ou encomenda e levante os produtos na Joyfarma.',
      vantagemTitle: 'É cliente Vantagem Plus?',
      vantagemText:
        'Apresente o seu cartão no momento do pagamento e beneficie dos descontos aplicáveis.',
    },
    prescriptionSection: {
      titleLine1: 'Não encontra o medicamento que procura?',
      titleLine2: 'Podemos ajudar.',
      description:
        'Envie-nos o nome do medicamento ou uma fotografia da receita médica. A nossa equipa irá verificar a disponibilidade e responder directamente.',
      button: 'Consultar pelo WhatsApp',
      validationNote:
        'Medicamentos sujeitos a receita médica requerem validação presencial ou documental pela equipa farmacêutica.',
    },
    searchResults: {
      heading: 'Resultados da pesquisa para',
      matchingCategories: 'Categorias relacionadas',
      matchingProducts: 'Produtos encontrados',
      noProductsYet:
        'O catálogo online está preparado para receber os produtos confirmados pela farmácia. Não apresentamos produtos ou preços fictícios. Pode consultar este pedido directamente com a nossa equipa.',
      directConsultBtn: 'Consultar disponibilidade pelo WhatsApp',
      addToOrderBtn: 'Adicionar ao pedido',
      addedNotice: 'Adicionado à lista de consulta/encomenda.',
      clearSearch: 'Fechar pesquisa',
    },
    categoriesPage: {
      title: 'Categorias do Catálogo',
      subtitle:
        'Seleccione uma categoria para consultar disponibilidade e preços directamente com a equipa da JOYFARMA.',
      backHome: 'Voltar ao início',
      specializedGroupTitle: 'Categorias com produtos disponíveis',
      departmentsGroupTitle: 'Todas as especialidades da farmácia',
      catalogPending:
        'Catálogo de produtos desta categoria em actualização pela farmácia. Consulte o stock actual pelo WhatsApp.',
      consultCategory: 'Consultar esta categoria',
      addCategoryRequest: 'Incluir no pedido',
    },
    deliveryPage: {
      title: 'Entregas ao Domicílio e Levantamento na Farmácia',
      subtitle:
        'Monte a sua lista de produtos ou medicamentos e envie directamente para a equipa da JOYFARMA pelo WhatsApp, sem preços exibidos online.',
      backHome: 'Voltar ao início',
      modeDeliveryTitle: 'Entrega gratuita ao domicílio',
      modeDeliveryDesc:
        'Disponível em Luanda. Indique os produtos, quantidades e o seu endereço para entrega.',
      modePickupTitle: 'Levantamento na farmácia',
      modePickupDesc:
        'Prepare o seu pedido e levante directamente na Farmácia JOYFARMA (Rotunda do Camama, 24h).',
      builderTitle: 'Lista de consulta e encomenda',
      builderSubtitle:
        'Adicione o nome do medicamento ou produto pretendido e ajuste as quantidades.',
      itemNameLabel: 'Nome do medicamento ou produto',
      itemNamePlaceholder: 'Ex.: Nome do medicamento ou produto pretendido',
      itemQtyLabel: 'Quantidade',
      addItemBtn: 'Adicionar à lista',
      emptyList: 'A sua lista está vazia. Adicione um produto acima para preparar a mensagem.',
      removeItem: 'Remover',
      fulfillmentLabel: 'Modalidade pretendida',
      fulfillmentDelivery: 'Entrega gratuita ao domicílio (Luanda)',
      fulfillmentPickup: 'Levantamento na farmácia (Rotunda do Camama)',
      addressLabel: 'Endereço completo para entrega em Luanda',
      addressPlaceholder: 'Bairro, rua, ponto de referência...',
      noPricesNotice:
        'Os preços por produto, disponibilidade e total são informados directamente pela equipa da JOYFARMA no WhatsApp.',
      confirmationNotice:
        'A encomenda fica sujeita à confirmação de disponibilidade pela equipa farmacêutica.',
      previewTitle: 'Pré-visualização da mensagem WhatsApp',
      sendWhatsAppBtn: 'Rever e enviar no WhatsApp',
      validationEmptyList: 'Adicione pelo menos um produto antes de abrir o WhatsApp.',
      validationNoAddress: 'Para entrega ao domicílio, indique o seu endereço.',
      validationEmptyItemName: 'Escreva o nome do produto ou medicamento.',
    },
    aboutPage: {
      title: 'Sobre a Farmácia JOYFARMA',
      subtitle:
        'Comprometida com a saúde, atendimento responsável, soluções farmacêuticas e produtos de procedência garantida.',
      backHome: 'Voltar ao início',
      whoWeAreTitle: 'Quem somos',
      whoWeAreText:
        'A Joyfarma é uma farmácia comprometida com a saúde, oferecendo soluções farmacêuticas, atendimento responsável e medicamentos de procedência garantida em Luanda.',
      hoursTitle: 'Horário de funcionamento',
      hoursText: 'Aberto 24 horas por dia, 7 dias por semana, incluindo feriados.',
      legalTitle: 'Identificação institucional',
      entityLabel: 'Entidade:',
      nifLabel: 'NIF:',
      locationsTitle: 'Localizações',
      primaryLocationLabel: 'Localização principal:',
      secondaryLocationLabel: 'Referência adicional:',
      pendingTitle: 'Elementos em actualização / pendentes de confirmação',
      pendingItems: [
        'Produtos adicionais para especialidades ainda em actualização (além dos 145 produtos farmacêuticos, pediátricos, dermocosméticos, dentários, diagnósticos, veterinários e ortopédicos já publicados).',
        'Ligação directa confirmada da página oficial no Facebook (Joy_Farma / JOY FARMA).',
        'Coordenadas exactas de GPS (pino directo) para o mapa.',
      ],
    },
    contactsPage: {
      title: 'Contactos e Localização',
      subtitle:
        'Fale directamente com a equipa farmacêutica da JOYFARMA a qualquer hora do dia ou da noite.',
      backHome: 'Voltar ao início',
      channelsTitle: 'Canais oficiais de atendimento',
      whatsappMainLabel: 'WhatsApp principal',
      deliveryLineLabel: 'Contacto de entregas',
      secondaryLineLabel: 'Contacto secundário',
      emailLabel: 'Correio electrónico',
      facebookLabel: 'Facebook oficial',
      facebookPendingNote: 'Nome oficial: Joy_Farma / JOY FARMA (URL directo pendente de confirmação).',
      locationTitle: 'Onde estamos',
      openMapsBtn: 'Abrir no Google Maps',
      mapsNote: 'Abre pesquisa pelo endereço confirmado em Luanda (sem coordenadas inventadas).',
    },
    drivePage: {
      title: 'Gestão de Ficheiros e Catálogo — Google Drive',
      subtitle:
        'Aceda, organize, carregue e pré-visualize pastas de produtos, fotografias de catálogo, ficheiros ZIP e documentos directamente no seu Google Drive.',
      backHome: 'Voltar ao início',
      connectTitle: 'Ligar conta Google Drive à Farmácia JOYFARMA',
      connectDescription:
        'Inicie sessão com a sua conta Google para consultar pastas de produtos, carregar novas imagens ou gerir documentos de referência com segurança.',
      capabilities: [
        'Navegar por pastas, fotografias de produtos, pacotes ZIP e PDFs no Google Drive.',
        'Carregar novas fotografias de catálogo ou criar pastas organizadas por categoria.',
        'Pré-visualizar imagens de produtos e incluí-las na lista de consulta WhatsApp.',
        'Renomear ou eliminar ficheiros com confirmação obrigatória antes de qualquer alteração.',
      ],
      signOutBtn: 'Terminar sessão',
      rootFolderName: 'Meu Drive',
      uploadBtn: 'Carregar ficheiro',
      uploadingLabel: 'A carregar...',
      newFolderBtn: 'Nova pasta',
      newFolderPlaceholder: 'Nome da nova pasta (ex.: Ortopedia / Xaropes)',
      createFolderBtn: 'Criar pasta',
      refreshBtn: 'Actualizar',
      filterLabel: 'Filtrar ficheiros do Google Drive',
      filterAll: 'Todos',
      filterFolders: 'Pastas',
      filterImages: 'Imagens',
      filterArchives: 'ZIP & PDF',
      searchPlaceholder: 'Pesquisar no Drive...',
      searchBtn: 'Procurar',
      loadingLabel: 'A carregar ficheiros do Google Drive...',
      emptyFolder: 'Nenhum ficheiro encontrado nesta pasta ou filtro.',
      folderTypeLabel: 'Pasta',
      openFolderBtn: 'Abrir',
      previewBtn: 'Pré-visualizar',
      downloadBtn: 'Descarregar',
      openDriveBtn: 'Abrir no Drive',
      renameBtn: 'Renomear',
      deleteBtn: 'Eliminar',
      renamePrompt: 'Novo nome:',
      saveRenameBtn: 'Confirmar nome',
      cancelBtn: 'Cancelar',
      closeBtn: 'Fechar',
      confirmDeleteTitle: 'Eliminar ficheiro no Google Drive?',
      confirmDeleteBody:
        'Esta acção irá eliminar permanentemente o seguinte ficheiro do seu Google Drive:',
      confirmDeleteBtn: 'Sim, eliminar ficheiro',
      confirmRenameTitle: 'Confirmar alteração de nome?',
      confirmRenameBody: 'Confirma a alteração de nome deste item no Google Drive?',
      confirmRenameBtn: 'Confirmar alteração',
      authError: 'Não foi possível concluir o início de sessão Google.',
      loadError: 'Erro ao comunicar com o Google Drive.',
      uploadError: 'Não foi possível enviar o ficheiro para o Google Drive.',
      uploadSuccess: 'Ficheiro carregado com sucesso:',
      folderCreated: 'Pasta criada no Google Drive:',
      renameSuccess: 'Nome actualizado no Google Drive:',
      deleteSuccess: 'Ficheiro eliminado do Google Drive:',
    },
    prescriptionModal: {
      title: 'Enviar Receita Médica',
      subtitle:
        'Siga os passos simples abaixo para enviar a fotografia da sua receita médica pelo canal oficial do WhatsApp.',
      stepsTitle: 'Como funciona',
      steps: [
        'Clique em "Abrir WhatsApp para enviar receita".',
        'O WhatsApp oficial da JOYFARMA abrirá com a mensagem inicial preenchida.',
        'Anexe a fotografia legível da sua receita médica directamente na conversa.',
        'A nossa equipa farmacêutica valida e responde com disponibilidade e preços.',
      ],
      medicineNoteLabel: 'Observação ou nome do medicamento (opcional)',
      medicineNotePlaceholder: 'Ex.: Observação adicional para a equipa...',
      safetyNotice:
        'Medicamentos sujeitos a receita médica só são dispensados após validação pela equipa da farmácia.',
      openWhatsAppBtn: 'Abrir WhatsApp para enviar receita',
      closeBtn: 'Fechar',
    },
    socialModal: {
      title: 'Facebook Oficial — JOYFARMA',
      body: 'Identificação confirmada: Joy_Farma / JOY FARMA. O endereço URL directo da página oficial encontra-se pendente de confirmação antes da publicação.',
      copyNameBtn: 'Copiar nome da página',
      copiedText: 'Nome copiado: JOY FARMA',
      closeBtn: 'Fechar',
    },
    footer: {
      aboutTitle: 'Sobre a Joyfarma.',
      aboutText:
        'A Joyfarma é uma farmácia comprometida com a saúde, oferecendo soluções farmacêuticas, atendimento responsável e medicamentos de procedência garantida.',
      learnMore: 'Saber mais →',
      locationTitle: 'Localização.',
      alsoAt: 'Também estamos no:',
      googleMapsBtn: 'Google Maps',
      contactsTitle: 'Contactos.',
      whatsappLabel: 'WhatsApp:',
      deliveriesLabel: 'Entregas:',
      secondaryLabel: 'Secundário:',
      emailLabel: 'Email:',
      followUsTitle: 'Siga-nos.',
      facebookPending: 'URL oficial pendente de confirmação',
      bottomTagline:
        'Soluções farmacêuticas, atendimento responsável, medicamentos de procedência garantida.',
      bottomSubLabel: 'Farmácia',
    },
  },
  en: {
    header: {
      hoursTitle: '24 Hours',
      hoursSubtitle: '7 days a week.',
      consultBtn: 'Consult',
      prescriptionBtn: 'Send Prescription',
      orderListBtn: 'Order',
    },
    nav: {
      home: 'Home',
      categories: 'Categories',
      deliveryPickup: 'Delivery & Pickup',
      about: 'About Joyfarma',
      contacts: 'Contacts',
      drive: 'Google Drive',
      searchPlaceholder: 'Search products...',
      searchLabel: 'Search products in catalog',
      searchClear: 'Clear search',
      menuToggle: 'Toggle navigation menu',
    },
    hero: {
      titleBefore: 'Your health deserves trust. We are here for you, ',
      titleHighlight: '24 hours a day',
      titleAfter: '.',
      description:
        'Medicines, vitamins, supplements, hygiene products, dermocosmetics and medical equipment. Check availability and prices and place your order directly with our team.',
      ctaProducts: 'Consult products',
      ctaPrescription: 'Send prescription',
      ctaWhatsApp: 'Talk to Joyfarma',
      photoAlt: 'Interior of JOYFARMA Pharmacy at Rotunda do Camama, Luanda, Angola',
    },
    featured: {
      title: 'Featured Products',
      subtitle:
        'Curated selection of antibiotics, antiparasitics, cardiovascular medicines, syrups, baby care and orthopedics at JOYFARMA Pharmacy. Filter by category or explore the full catalog.',
      filterAll: 'Featured',
      viewAllCatalogBtn: 'View full catalog',
      reservedImageLabel: 'Reserved image area',
      reservedNameLabel: 'Reserved product slot',
      consultBtn: 'Consult',
      viewDetailsBtn: 'Details',
      noPriceNote: 'Prices and stock are provided directly by our team via WhatsApp.',
    },
    categoriesShowcase: {
      title: 'Product Categories',
      subtitle:
        'All 145 verified products organized coherently by clinical purpose, active ingredient and dosage form (tablets, syrups, suspensions, drops, ointments, injectables and orthopedics).',
      viewAllBtn: 'View all pharmacy departments',
      exploreBtn: 'View products',
      productCountSingular: 'product',
      productCountPlural: 'products',
    },
    productDetail: {
      categoryLabel: 'Category',
      brandLabel: 'Brand',
      presentationLabel: 'Presentation / Form',
      compositionLabel: 'Composition / Material',
      indicationLabel: 'Problem solved / Usage indication',
      noPriceNotice:
        'Commercial rule: prices and stock are provided directly by our team via WhatsApp.',
      consultWhatsAppBtn: 'Consult via WhatsApp',
      addToOrderBtn: 'Add to order list',
      addedToOrderBtn: 'Added to order list',
      closeBtn: 'Close',
    },
    services: {
      deliveryTitle: 'Home delivery',
      deliveryText: 'Send us the medicine name or a photo of your medical prescription.',
      deliveryFreeNote: 'Free home delivery in Luanda.',
      deliveryPhoneLabel: 'Deliveries:',
      pickupTitle: 'Pharmacy pickup',
      pickupText: 'Make your inquiry or order and collect your products at Joyfarma.',
      vantagemTitle: 'Vantagem Plus member?',
      vantagemText:
        'Present your card at checkout and benefit from applicable discounts.',
    },
    prescriptionSection: {
      titleLine1: 'Cannot find the medicine you need?',
      titleLine2: 'We can help.',
      description:
        'Send us the name of the medicine or a photo of your medical prescription. Our team will check availability and reply directly.',
      button: 'Consult via WhatsApp',
      validationNote:
        'Prescription-only medicines require validation by our pharmaceutical team.',
    },
    searchResults: {
      heading: 'Search results for',
      matchingCategories: 'Matching categories',
      matchingProducts: 'Products found',
      noProductsYet:
        'The online catalog is prepared for confirmed pharmacy items. We do not display fabricated products or prices. You can consult our team directly for this request.',
      directConsultBtn: 'Check availability on WhatsApp',
      addToOrderBtn: 'Add to order list',
      addedNotice: 'Added to consultation/order list.',
      clearSearch: 'Close search',
    },
    categoriesPage: {
      title: 'Catalog Categories',
      subtitle:
        'Select a category to check product availability and prices directly with the JOYFARMA team.',
      backHome: 'Back to home',
      specializedGroupTitle: 'Categories with published products',
      departmentsGroupTitle: 'All pharmacy departments',
      catalogPending:
        'Products for this category are being updated by the pharmacy. Check current stock via WhatsApp.',
      consultCategory: 'Consult this category',
      addCategoryRequest: 'Add to order list',
    },
    deliveryPage: {
      title: 'Home Delivery and Pharmacy Pickup',
      subtitle:
        'Build your list of medicines or products and send it directly to the JOYFARMA team on WhatsApp, with no prices displayed online.',
      backHome: 'Back to home',
      modeDeliveryTitle: 'Free home delivery',
      modeDeliveryDesc:
        'Available in Luanda. Provide the product names, quantities and your delivery address.',
      modePickupTitle: 'Pharmacy pickup',
      modePickupDesc:
        'Prepare your request and pick up directly at JOYFARMA Pharmacy (Rotunda do Camama, 24h).',
      builderTitle: 'Consultation and order list',
      builderSubtitle: 'Add the medicine or product name and adjust quantities.',
      itemNameLabel: 'Medicine or product name',
      itemNamePlaceholder: 'E.g., Requested medicine or product name',
      itemQtyLabel: 'Quantity',
      addItemBtn: 'Add to list',
      emptyList: 'Your list is empty. Add an item above to prepare your WhatsApp message.',
      removeItem: 'Remove',
      fulfillmentLabel: 'Preferred option',
      fulfillmentDelivery: 'Free home delivery (Luanda)',
      fulfillmentPickup: 'Pharmacy pickup (Rotunda do Camama)',
      addressLabel: 'Full delivery address in Luanda',
      addressPlaceholder: 'Neighborhood, street, landmark...',
      noPricesNotice:
        'Item prices, availability and total are provided directly by the JOYFARMA team via WhatsApp.',
      confirmationNotice:
        'Orders remain subject to availability confirmation by the pharmacy team.',
      previewTitle: 'WhatsApp message preview',
      sendWhatsAppBtn: 'Review and send on WhatsApp',
      validationEmptyList: 'Add at least one item before opening WhatsApp.',
      validationNoAddress: 'Please enter your delivery address for home delivery.',
      validationEmptyItemName: 'Enter the medicine or product name.',
    },
    aboutPage: {
      title: 'About JOYFARMA Pharmacy',
      subtitle:
        'Committed to health, responsible care, pharmaceutical solutions and verified products.',
      backHome: 'Back to home',
      whoWeAreTitle: 'Who we are',
      whoWeAreText:
        'Joyfarma is a pharmacy committed to health, providing pharmaceutical solutions, responsible care and medicines of guaranteed origin in Luanda.',
      hoursTitle: 'Opening hours',
      hoursText: 'Open 24 hours a day, 7 days a week, including public holidays.',
      legalTitle: 'Corporate details',
      entityLabel: 'Entity:',
      nifLabel: 'Tax ID (NIF):',
      locationsTitle: 'Locations',
      primaryLocationLabel: 'Main location:',
      secondaryLocationLabel: 'Additional reference:',
      pendingTitle: 'Items pending confirmation',
      pendingItems: [
        'Additional items for departments still being updated (beyond the 145 pharmaceutical, pediatric, dermocosmetic, dental, diagnostic, veterinary and orthopedic products already published).',
        'Confirmed direct URL for the official Facebook page (Joy_Farma / JOY FARMA).',
        'Verified exact GPS coordinates for map pinning.',
      ],
    },
    contactsPage: {
      title: 'Contacts & Location',
      subtitle:
        'Reach the JOYFARMA pharmacy team directly at any time of day or night.',
      backHome: 'Back to home',
      channelsTitle: 'Official contact channels',
      whatsappMainLabel: 'Main WhatsApp',
      deliveryLineLabel: 'Delivery contact',
      secondaryLineLabel: 'Secondary contact',
      emailLabel: 'Email',
      facebookLabel: 'Official Facebook',
      facebookPendingNote: 'Official page name: Joy_Farma / JOY FARMA (direct URL pending confirmation).',
      locationTitle: 'Where to find us',
      openMapsBtn: 'Open in Google Maps',
      mapsNote: 'Opens Google Maps search with the confirmed Luanda address.',
    },
    drivePage: {
      title: 'Catalog & File Workspace — Google Drive',
      subtitle:
        'Browse, organize, upload, and preview product folders, catalog images, ZIP packs, and reference documents directly from your Google Drive.',
      backHome: 'Back to home',
      connectTitle: 'Connect Google Drive to JOYFARMA Pharmacy',
      connectDescription:
        'Sign in with Google to inspect product image folders, upload new catalog sheets, or manage documents securely.',
      capabilities: [
        'Browse folders, product images, ZIP archives, and PDFs in Google Drive.',
        'Upload new catalog images or organize folders by pharmacy category.',
        'Preview product photos and add items to your WhatsApp inquiry list.',
        'Rename or delete files with explicit confirmation prior to any change.',
      ],
      signOutBtn: 'Sign out',
      rootFolderName: 'My Drive',
      uploadBtn: 'Upload file',
      uploadingLabel: 'Uploading...',
      newFolderBtn: 'New folder',
      newFolderPlaceholder: 'New folder name (e.g. Orthopedics / Syrups)',
      createFolderBtn: 'Create folder',
      refreshBtn: 'Refresh',
      filterLabel: 'Filter Google Drive files',
      filterAll: 'All',
      filterFolders: 'Folders',
      filterImages: 'Images',
      filterArchives: 'ZIP & PDF',
      searchPlaceholder: 'Search Drive...',
      searchBtn: 'Search',
      loadingLabel: 'Loading files from Google Drive...',
      emptyFolder: 'No files found in this folder or filter.',
      folderTypeLabel: 'Folder',
      openFolderBtn: 'Open',
      previewBtn: 'Preview',
      downloadBtn: 'Download',
      openDriveBtn: 'Open in Drive',
      renameBtn: 'Rename',
      deleteBtn: 'Delete',
      renamePrompt: 'New name:',
      saveRenameBtn: 'Continue',
      cancelBtn: 'Cancel',
      closeBtn: 'Close',
      confirmDeleteTitle: 'Delete file from Google Drive?',
      confirmDeleteBody:
        'This action will permanently delete the following file from your Google Drive:',
      confirmDeleteBtn: 'Yes, delete file',
      confirmRenameTitle: 'Confirm file rename?',
      confirmRenameBody: 'Please confirm renaming this item in your Google Drive:',
      confirmRenameBtn: 'Confirm rename',
      authError: 'Google sign-in could not be completed.',
      loadError: 'Error communicating with Google Drive.',
      uploadError: 'Failed to upload file to Google Drive.',
      uploadSuccess: 'File uploaded successfully:',
      folderCreated: 'Folder created in Google Drive:',
      renameSuccess: 'File renamed in Google Drive:',
      deleteSuccess: 'File deleted from Google Drive:',
    },
    prescriptionModal: {
      title: 'Send Medical Prescription',
      subtitle:
        'Follow these quick steps to send a photo of your prescription via official WhatsApp.',
      stepsTitle: 'How it works',
      steps: [
        'Click "Open WhatsApp to send prescription".',
        'JOYFARMA official WhatsApp opens with a pre-filled greeting.',
        'Attach a clear photo of your prescription directly in the chat.',
        'Our pharmacy team reviews and replies with availability and prices.',
      ],
      medicineNoteLabel: 'Note or medicine name (optional)',
      medicineNotePlaceholder: 'E.g., Additional note for our team...',
      safetyNotice:
        'Prescription medicines are only dispensed after validation by our pharmacy team.',
      openWhatsAppBtn: 'Open WhatsApp to send prescription',
      closeBtn: 'Close',
    },
    socialModal: {
      title: 'Official Facebook — JOYFARMA',
      body: 'Confirmed page name: Joy_Farma / JOY FARMA. The direct URL is pending confirmation prior to publication.',
      copyNameBtn: 'Copy page name',
      copiedText: 'Copied: JOY FARMA',
      closeBtn: 'Close',
    },
    footer: {
      aboutTitle: 'About Joyfarma.',
      aboutText:
        'Joyfarma is a pharmacy committed to health, offering pharmaceutical solutions, responsible service and medicines of guaranteed origin.',
      learnMore: 'Learn more →',
      locationTitle: 'Location.',
      alsoAt: 'Also located at:',
      googleMapsBtn: 'Google Maps',
      contactsTitle: 'Contacts.',
      whatsappLabel: 'WhatsApp:',
      deliveriesLabel: 'Deliveries:',
      secondaryLabel: 'Secondary:',
      emailLabel: 'Email:',
      followUsTitle: 'Follow us.',
      facebookPending: 'Official URL pending confirmation',
      bottomTagline:
        'Pharmaceutical solutions, responsible service, medicines of guaranteed origin.',
      bottomSubLabel: 'Pharmacy',
    },
  },
  fr: {
    header: {
      hoursTitle: '24 Heures',
      hoursSubtitle: '7 jours sur 7.',
      consultBtn: 'Consulter',
      prescriptionBtn: 'Envoyer Ordonnance',
      orderListBtn: 'Commande',
    },
    nav: {
      home: 'Accueil',
      categories: 'Catégories',
      deliveryPickup: 'Livraison et Retrait',
      about: 'À propos',
      contacts: 'Contacts',
      drive: 'Google Drive',
      searchPlaceholder: 'Rechercher des produits...',
      searchLabel: 'Rechercher des produits dans le catalogue',
      searchClear: 'Effacer la recherche',
      menuToggle: 'Ouvrir le menu de navigation',
    },
    hero: {
      titleBefore: 'Votre santé mérite confiance. Nous sommes là pour vous, ',
      titleHighlight: '24 heures sur 24',
      titleAfter: '.',
      description:
        'Médicaments, vitamines, compléments, produits d’hygiène, dermocosmétique et équipements médicaux. Consultez la disponibilité et les prix et passez commande directement auprès de notre équipe.',
      ctaProducts: 'Consulter les produits',
      ctaPrescription: 'Envoyer ordonnance',
      ctaWhatsApp: 'Parler à Joyfarma',
      photoAlt: 'Intérieur de la Pharmacie JOYFARMA à Rotunda do Camama, Luanda, Angola',
    },
    featured: {
      title: 'Produits en Vedette',
      subtitle:
        'Sélection représentative de médicaments, sirops, antiparasitaires, soins bébé et orthopédie disponibles à la Pharmacie JOYFARMA. Filtrez par catégorie ou consultez tout le catalogue.',
      filterAll: 'Sélection',
      viewAllCatalogBtn: 'Voir tout le catalogue',
      reservedImageLabel: 'Espace réservé à l’image',
      reservedNameLabel: 'Espace réservé au produit',
      consultBtn: 'Consulter',
      viewDetailsBtn: 'Fiche produit',
      noPriceNote: 'Prix et disponibilité communiqués directement sur WhatsApp.',
    },
    categoriesShowcase: {
      title: 'Catégories de Produits',
      subtitle:
        'Les 145 produits disponibles sont classés par indication clinique, principe actif et forme pharmaceutique (comprimés, sirops, suspensions, collyres, pommades, injectables et orthopédie).',
      viewAllBtn: 'Voir tous les rayons de la pharmacie',
      exploreBtn: 'Voir les produits',
      productCountSingular: 'produit',
      productCountPlural: 'produits',
    },
    productDetail: {
      categoryLabel: 'Catégorie',
      brandLabel: 'Marque',
      presentationLabel: 'Présentation / Forme',
      compositionLabel: 'Composition / Matériau',
      indicationLabel: 'Problème résolu / Indication d’usage',
      noPriceNotice:
        'Règle commerciale : les prix et la disponibilité sont communiqués directement sur WhatsApp.',
      consultWhatsAppBtn: 'Consulter sur WhatsApp',
      addToOrderBtn: 'Ajouter à la demande',
      addedToOrderBtn: 'Ajouté à la demande',
      closeBtn: 'Fermer',
    },
    services: {
      deliveryTitle: 'Livraison à domicile',
      deliveryText: 'Envoyez-nous le nom du médicament ou une photo de votre ordonnance.',
      deliveryFreeNote: 'Livraison gratuite à domicile à Luanda.',
      deliveryPhoneLabel: 'Livraisons :',
      pickupTitle: 'Retrait en pharmacie',
      pickupText: 'Faites votre demande ou commande et retirez vos produits chez Joyfarma.',
      vantagemTitle: 'Client Vantagem Plus ?',
      vantagemText:
        'Présentez votre carte lors du paiement et bénéficiez des remises applicables.',
    },
    prescriptionSection: {
      titleLine1: 'Vous ne trouvez pas le médicament recherché ?',
      titleLine2: 'Nous pouvons vous aider.',
      description:
        'Envoyez-nous le nom du médicament ou une photo de l’ordonnance médicale. Notre équipe vérifiera la disponibilité et vous répondra directement.',
      button: 'Consulter sur WhatsApp',
      validationNote:
        'Les médicaments sur ordonnance nécessitent une validation par l’équipe pharmaceutique.',
    },
    searchResults: {
      heading: 'Résultats de recherche pour',
      matchingCategories: 'Catégories associées',
      matchingProducts: 'Produits trouvés',
      noProductsYet:
        'Le catalogue en ligne est prêt à recevoir les produits confirmés par la pharmacie. Aucun produit ou prix fictif n’est affiché. Vous pouvez consulter notre équipe directement.',
      directConsultBtn: 'Vérifier la disponibilité sur WhatsApp',
      addToOrderBtn: 'Ajouter à la demande',
      addedNotice: 'Ajouté à la liste de demande/commande.',
      clearSearch: 'Fermer la recherche',
    },
    categoriesPage: {
      title: 'Catégories du Catalogue',
      subtitle:
        'Sélectionnez une catégorie pour vérifier la disponibilité et les prix directement avec l’équipe JOYFARMA.',
      backHome: 'Retour à l’accueil',
      specializedGroupTitle: 'Catégories avec produits disponibles',
      departmentsGroupTitle: 'Tous les rayons de la pharmacie',
      catalogPending:
        'Le catalogue de cette catégorie est en cours de mise à jour. Vérifiez la disponibilité sur WhatsApp.',
      consultCategory: 'Consulter cette catégorie',
      addCategoryRequest: 'Ajouter à la liste',
    },
    deliveryPage: {
      title: 'Livraison à Domicile et Retrait en Pharmacie',
      subtitle:
        'Préparez votre liste de produits et envoyez-la directement à l’équipe JOYFARMA sur WhatsApp, sans prix affichés en ligne.',
      backHome: 'Retour à l’accueil',
      modeDeliveryTitle: 'Livraison gratuite à domicile',
      modeDeliveryDesc:
        'Disponible à Luanda. Indiquez les produits, les quantités et votre adresse de livraison.',
      modePickupTitle: 'Retrait en pharmacie',
      modePickupDesc:
        'Préparez votre demande et retirez directement à la Pharmacie JOYFARMA (Rotunda do Camama, 24h).',
      builderTitle: 'Liste de consultation et de commande',
      builderSubtitle: 'Ajoutez le nom du médicament ou produit souhaité et ajustez les quantités.',
      itemNameLabel: 'Nom du médicament ou produit',
      itemNamePlaceholder: 'Ex. : Nom du médicament ou produit souhaité',
      itemQtyLabel: 'Quantité',
      addItemBtn: 'Ajouter à la liste',
      emptyList: 'Votre liste est vide. Ajoutez un article ci-dessus pour préparer le message.',
      removeItem: 'Supprimer',
      fulfillmentLabel: 'Option souhaitée',
      fulfillmentDelivery: 'Livraison gratuite à domicile (Luanda)',
      fulfillmentPickup: 'Retrait en pharmacie (Rotunda do Camama)',
      addressLabel: 'Adresse complète de livraison à Luanda',
      addressPlaceholder: 'Quartier, rue, point de repère...',
      noPricesNotice:
        'Les prix par produit, la disponibilité et le total sont communiqués directement par l’équipe JOYFARMA sur WhatsApp.',
      confirmationNotice:
        'La commande reste soumise à la confirmation de disponibilité par l’équipe.',
      previewTitle: 'Aperçu du message WhatsApp',
      sendWhatsAppBtn: 'Vérifier et envoyer sur WhatsApp',
      validationEmptyList: 'Ajoutez au moins un article avant d’ouvrir WhatsApp.',
      validationNoAddress: 'Veuillez indiquer votre adresse pour la livraison à domicile.',
      validationEmptyItemName: 'Saisissez le nom du médicament ou produit.',
    },
    aboutPage: {
      title: 'À propos de la Pharmacie JOYFARMA',
      subtitle:
        'Engagée pour la santé, un service responsable, des solutions pharmaceutiques et des produits d’origine garantie.',
      backHome: 'Retour à l’accueil',
      whoWeAreTitle: 'Qui sommes-nous',
      whoWeAreText:
        'Joyfarma est une pharmacie engagée pour la santé, offrant des solutions pharmaceutiques, un accueil responsable et des médicaments d’origine garantie à Luanda.',
      hoursTitle: 'Horaires d’ouverture',
      hoursText: 'Ouvert 24 heures sur 24, 7 jours sur 7, jours fériés inclus.',
      legalTitle: 'Identification légale',
      entityLabel: 'Entité :',
      nifLabel: 'NIF :',
      locationsTitle: 'Adresses',
      primaryLocationLabel: 'Adresse principale :',
      secondaryLocationLabel: 'Référence complémentaire :',
      pendingTitle: 'Informations en attente de confirmation',
      pendingItems: [
        'Produits complémentaires pour les rayons en cours d’ajout (en plus des 145 produits pharmaceutiques, pédiatriques, dermocosmétiques, dentaires, diagnostiques, vétérinaires et orthopédiques déjà publiés).',
        'Lien direct confirmé vers la page Facebook officielle (Joy_Farma / JOY FARMA).',
        'Coordonnées GPS exactes pour la carte.',
      ],
    },
    contactsPage: {
      title: 'Contacts et Localisation',
      subtitle:
        'Contactez directement l’équipe pharmaceutique de JOYFARMA à toute heure.',
      backHome: 'Retour à l’accueil',
      channelsTitle: 'Canaux officiels',
      whatsappMainLabel: 'WhatsApp principal',
      deliveryLineLabel: 'Contact livraisons',
      secondaryLineLabel: 'Contact secondaire',
      emailLabel: 'E-mail',
      facebookLabel: 'Facebook officiel',
      facebookPendingNote: 'Page officielle : Joy_Farma / JOY FARMA (URL direct en attente de confirmation).',
      locationTitle: 'Notre localisation',
      openMapsBtn: 'Ouvrir dans Google Maps',
      mapsNote: 'Ouvre la recherche Google Maps sur l’adresse confirmée à Luanda.',
    },
    drivePage: {
      title: 'Gestion des Fichiers et Catalogue — Google Drive',
      subtitle:
        'Parcourez, organisez, importez et prévisualisez vos dossiers de produits, photos de catalogue, archives ZIP et documents dans Google Drive.',
      backHome: 'Retour à l’accueil',
      connectTitle: 'Connecter Google Drive à la Pharmacie JOYFARMA',
      connectDescription:
        'Connectez-vous avec Google pour consulter vos dossiers de produits, importer de nouvelles images ou gérer vos documents.',
      capabilities: [
        'Parcourir dossiers, images produits, archives ZIP et PDF dans Google Drive.',
        'Importer de nouvelles photos de catalogue ou créer des dossiers par rayon.',
        'Prévisualiser les images produits et les ajouter à votre demande WhatsApp.',
        'Renommer ou supprimer des fichiers avec confirmation explicite préalable.',
      ],
      signOutBtn: 'Déconnexion',
      rootFolderName: 'Mon Drive',
      uploadBtn: 'Importer un fichier',
      uploadingLabel: 'Import en cours...',
      newFolderBtn: 'Nouveau dossier',
      newFolderPlaceholder: 'Nom du dossier (ex. : Orthopédie / Sirops)',
      createFolderBtn: 'Créer',
      refreshBtn: 'Actualiser',
      filterLabel: 'Filtrer les fichiers Google Drive',
      filterAll: 'Tous',
      filterFolders: 'Dossiers',
      filterImages: 'Images',
      filterArchives: 'ZIP & PDF',
      searchPlaceholder: 'Rechercher dans Drive...',
      searchBtn: 'Chercher',
      loadingLabel: 'Chargement des fichiers Google Drive...',
      emptyFolder: 'Aucun fichier trouvé dans ce dossier ou filtre.',
      folderTypeLabel: 'Dossier',
      openFolderBtn: 'Ouvrir',
      previewBtn: 'Aperçu',
      downloadBtn: 'Télécharger',
      openDriveBtn: 'Ouvrir dans Drive',
      renameBtn: 'Renommer',
      deleteBtn: 'Supprimer',
      renamePrompt: 'Nouveau nom :',
      saveRenameBtn: 'Continuer',
      cancelBtn: 'Annuler',
      closeBtn: 'Fermer',
      confirmDeleteTitle: 'Supprimer le fichier sur Google Drive ?',
      confirmDeleteBody:
        'Cette action supprimera définitivement le fichier suivant de votre Google Drive :',
      confirmDeleteBtn: 'Oui, supprimer',
      confirmRenameTitle: 'Confirmer le changement de nom ?',
      confirmRenameBody: 'Confirmez-vous le renommage de cet élément sur Google Drive ?',
      confirmRenameBtn: 'Confirmer',
      authError: 'La connexion Google n’a pas pu être finalisée.',
      loadError: 'Erreur lors de la communication avec Google Drive.',
      uploadError: 'Impossible d’importer le fichier sur Google Drive.',
      uploadSuccess: 'Fichier importé avec succès :',
      folderCreated: 'Dossier créé sur Google Drive :',
      renameSuccess: 'Fichier renommé sur Google Drive :',
      deleteSuccess: 'Fichier supprimé de Google Drive :',
    },
    prescriptionModal: {
      title: 'Envoyer une Ordonnance Médicale',
      subtitle:
        'Suivez ces étapes simples pour envoyer une photo de votre ordonnance via WhatsApp officiel.',
      stepsTitle: 'Comment procéder',
      steps: [
        'Cliquez sur « Ouvrir WhatsApp pour envoyer l’ordonnance ».',
        'Le WhatsApp officiel de JOYFARMA s’ouvre avec un message pré-rempli.',
        'Joignez directement la photo lisible de votre ordonnance dans la conversation.',
        'Notre équipe vérifie et vous répond avec la disponibilité et les prix.',
      ],
      medicineNoteLabel: 'Remarque ou nom du médicament (optionnel)',
      medicineNotePlaceholder: 'Ex. : Précision utile pour notre équipe...',
      safetyNotice:
        'Les médicaments sur ordonnance ne sont délivrés qu’après validation par notre équipe.',
      openWhatsAppBtn: 'Ouvrir WhatsApp pour envoyer l’ordonnance',
      closeBtn: 'Fermer',
    },
    socialModal: {
      title: 'Facebook Officiel — JOYFARMA',
      body: 'Nom officiel confirmé : Joy_Farma / JOY FARMA. L’adresse URL directe est en attente de confirmation avant publication.',
      copyNameBtn: 'Copier le nom de la page',
      copiedText: 'Nom copié : JOY FARMA',
      closeBtn: 'Fermer',
    },
    footer: {
      aboutTitle: 'À propos de Joyfarma.',
      aboutText:
        'Joyfarma est une pharmacie engagée pour la santé, proposant des solutions pharmaceutiques, un service responsable et des médicaments d’origine garantie.',
      learnMore: 'En savoir plus →',
      locationTitle: 'Localisation.',
      alsoAt: 'Également à :',
      googleMapsBtn: 'Google Maps',
      contactsTitle: 'Contacts.',
      whatsappLabel: 'WhatsApp :',
      deliveriesLabel: 'Livraisons :',
      secondaryLabel: 'Secondaire :',
      emailLabel: 'Email :',
      followUsTitle: 'Suivez-nous.',
      facebookPending: 'URL officiel en attente de confirmation',
      bottomTagline:
        'Solutions pharmaceutiques, service responsable, médicaments d’origine garantie.',
      bottomSubLabel: 'Pharmacie',
    },
  },
};
