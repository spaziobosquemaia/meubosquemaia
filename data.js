// ============================================================
//  CONTEÚDO DO SITE — edite apenas este arquivo para atualizar.
// ============================================================
window.SITE_DATA = {
  nome: "Spazio Bosque Maia",
  endereco: "Av. Aparecida do Rio Negro, 435 – Jardim Iris – São Paulo/SP – CEP 05144-085",

  avisos: [
    { icone: "🪟", titulo: "Janelas e beirais", texto: "Não deixe objetos em janelas e beirais: risco de queda e acidentes." },
    { icone: "🛠️", titulo: "Obras e mudanças", texto: "Seg a sex 8h–17h · Sáb 10h–16h · Proibido aos domingos e feriados.", link: "#regras" },
    { icone: "🗑️", titulo: "Descarte de lixo", texto: "Separe o lixo e utilize apenas os locais e horários indicados." },
    { icone: "🤫", titulo: "Silêncio", texto: "Respeite o horário de silêncio: das 22h às 8h." }
  ],

  contatos: [
    {
      titulo: "Síndico", nome: "Kleber Leite",
      itens: [
        { tipo: "whatsapp", label: "(11) 95093-7523", href: "https://wa.me/5511950937523" },
        { tipo: "endereco", label: "Ed. Spazio Bosque Maia – Av. Aparecida do Rio Negro, 435" }
      ]
    },
    {
      titulo: "Administradora (Lello)", nome: "Gerente: Euclides Francisco dos Santos Faria",
      itens: [
        { tipo: "pessoa", label: "Consultor: Allan Costa de Melo Carvalho (1326)" },
        { tipo: "email", label: "allan.carvalho@lello.com.br", href: "mailto:allan.carvalho@lello.com.br" },
        { tipo: "telefone", label: "Filial: (11) 5908-4900", href: "tel:+551159084900" },
        { tipo: "email", label: "atendimento.condominios@lello.com.br", href: "mailto:atendimento.condominios@lello.com.br" },
        { tipo: "site", label: "lellocondominios.com.br", href: "https://www.lellocondominios.com.br/" }
      ]
    }
  ],

  apps: [
    {
      nome: "Conviver MRV (uCondo)",
      usos: ["Aviso de correspondências", "Contato com o síndico", "Liberação de carros", "Liberação de pessoas"],
      links: [
        { label: "Acessar pelo site", href: "https://mrv.ucondo.com.br/login.aspx" },
        { label: "Google Play", href: "https://play.google.com/store/apps/details?id=br.com.ucondo.mrv.android" }
      ]
    },
    {
      nome: "Lello para Moradores",
      usos: ["Prestação de contas", "Reserva do salão de festas", "Reclamações sobre outros apartamentos"],
      links: [{ label: "Google Play", href: "https://play.google.com/store/apps/details?id=app.lello.morar" }]
    }
  ],

  grupos: [
    { label: "Grupo de WhatsApp 1", href: "https://chat.whatsapp.com/KNXZOvQnra76tihAWfxTlC" },
    { label: "Grupo de WhatsApp 2", href: "https://chat.whatsapp.com/JAlPSYd6wPT4UP4Nw1VnUT" }
  ],

  regras: [
    {
      titulo: "Obras e mudanças",
      conteudo: [
        "Mudanças, obras de qualquer natureza, montagem de móveis e visitas de prestadores de serviço só podem ocorrer:",
        "• Segunda a sexta: 8h às 17h",
        "• Sábado: 10h às 16h",
        "• Domingos e feriados nacionais/estaduais: não permitido",
        "O horário é obrigatório para todos os moradores. Penalidades definidas em assembleia: 1) notificação; 2) multa de 50% da cota condominial vigente; 3) multa de 100% da cota condominial vigente."
      ]
    },
    { titulo: "Silêncio", conteudo: ["Horário de silêncio das 22h às 8h."] },
    { titulo: "Normas do condomínio", conteudo: ["Consulte a minuta do Regimento Interno na seção Documentos."] },
    { titulo: "Grupo de WhatsApp", conteudo: ["Use os grupos com respeito e para assuntos do condomínio."] }
  ],

  documentos: [
    { titulo: "Manual de Manutenção (MRV)", categoria: "Manuais", href: "" },
    { titulo: "Minuta do Regimento Interno", categoria: "Normas", href: "" },
    { titulo: "Plantas", categoria: "Documentos", href: "" },
    { titulo: "Documentos Lello", categoria: "Documentos", href: "" },
    { titulo: "Procedimentos", categoria: "Documentos", href: "" },
    { titulo: "Vagas de motos", categoria: "Documentos", href: "" }
  ],

  faq: [
    { p: "Como reservo o salão de festas?", r: "Pelo app Lello para Moradores, na opção de reservas." },
    { p: "Como libero a entrada de visitantes ou carros?", r: "Pelo app Conviver MRV." },
    { p: "Qual o horário para obras e mudanças?", r: "Seg a sex 8h–17h e sáb 10h–16h. Domingos e feriados não é permitido." },
    { p: "Onde vejo a prestação de contas?", r: "No app Lello para Moradores ou no site da Lello." },
    { p: "Gás natural", r: "Em breve." }
  ],

  formularios: [
    { label: "Cadastro de Empreendedores", href: "https://forms.gle/mUFshosJfphVBqF96" }
  ],

  servicos: [
    { nome: "Loja Mobbe – moda feminina", desc: "Qualidade a preço justo.", links: [
      { label: "Instagram", href: "https://www.instagram.com/lojamobbe" },
      { label: "Catálogo WhatsApp", href: "https://wa.me/c/5511941989743" } ] },
    { nome: "Consultor de Consórcio", desc: "Ademicon Jardins.", links: [
      { label: "Instagram", href: "https://www.instagram.com/ademiconjardins" } ] },
    { nome: "Aulas de Matemática", desc: "Reforço para ensino fundamental e médio.", links: [
      { label: "Superprof", href: "https://www.superprof.com.br/engenheira-pos-graduada-pela-ufrj-aula-matematica-para-ensinos-fundamental-medio-tanto-para-reforco-quanto-para.html" } ] },
    { nome: "Consultor em Tecnologia", desc: "Raphael.", links: [
      { label: "Site", href: "https://raphaelmaria.com.br" } ] }
  ],

  moradores: [
    { nome: "Gisleine", fone: "5511967576781" },
    { nome: "Felipe", fone: "5511988364737" },
    { nome: "Ingrid", fone: "551121994754007" },
    { nome: "Raphael", fone: "5511960611839" }
  ]
};
