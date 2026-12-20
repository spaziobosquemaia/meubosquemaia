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
    { label: "Avisos – Torre 01", href: "https://chat.whatsapp.com/KNXZOvQnra76tihAWfxTlC" },
    { label: "Avisos – Torre 02", href: "https://chat.whatsapp.com/JAlPSYd6wPT4UP4Nw1VnUT" }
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
    {
      titulo: "Grupo de WhatsApp",
      doc: "https://docs.google.com/document/d/1OSzfl-72WIxWIAERZrOTYNrpnWJvKVLcoTCvOQmMDFQ/edit?tab=t.0",
      conteudo: [
        "Regras revisadas em 25/09/2024. Seus direitos terminam onde começam os do vizinho.",
        "✅ Direitos: participar do grupo; fazer críticas construtivas; compartilhar soluções, ideias e conteúdo útil a todos; pedir esclarecimentos de forma ética e transparente.",
        "📌 Deveres: ser educado e cordial; respeitar opiniões diferentes; mensagens claras e objetivas; formalizar dúvidas e problemas pelo livro da portaria, visitas presenciais, WhatsApp ou e-mail do síndico; bom senso no horário; seguir as orientações de conselheiros, subsíndicos e síndico; evitar áudios; tratar conflitos pessoais no privado; sem acusações, ameaças ou indiretas.",
        "🚫 Proibido: ofender qualquer pessoa; mais de uma pessoa por apartamento no grupo; correntes ou notícias sem fonte confiável; conteúdo ofensivo sobre religião, posição social, gostos ou cultura; chamar a atenção de alguém no grupo (faça no privado); propaganda repetitiva.",
        "⚠️ Punições: cada apartamento tem 3 avisos (não expiram). Depois: B7 – 7 dias fora do grupo; B14 – reincidência, 14 dias; B30 – nova reincidência, 30 dias a cada infração. Durante o banimento o apartamento fica sem representante.",
        "🙋 Novos participantes: proprietários enviam aos administradores nome, telefone, apto/torre e print do app MRV como titular. Inquilinos informam também nome e telefone do proprietário para autorização; o proprietário sai do grupo (1 representante por apartamento).",
        "📣 Divulgação de produtos/serviços: máximo de 4 fotos por postagem; não seja repetitivo. Para mais fotos, divida em postagens na semana, use colagem (Canva, Layout, PicsArt, PhotoGrid, Moldiv) ou um álbum do Google Fotos.",
        "⚖️ Cada morador responde legalmente pelo que envia no grupo."
      ]
    }
  ],

  // Arquivos ficam na pasta documents/. Basta adicionar uma linha aqui para um novo PDF.
  documentos: [
    { titulo: "Convenção do Condomínio", categoria: "Normas", href: "documents/convensao/ConvensaoSpazioBosqueMaia.pdf" },
    { titulo: "Minuta do Regimento Interno", categoria: "Normas", href: "documents/minuta/Minuta Regimento Interno.pdf" },
    { titulo: "Execução Fiscal – IPTU", categoria: "Jurídico", href: "documents/Execução Fiscal - IPTU_Imposto Predial e Territorial Urbano.pdf" },

    { titulo: "Autorização de Acesso de Prestadores de Serviços", categoria: "Formulários Lello", href: "documents/lello_formularios/Autorizacao de Acesso de Prestadores de Servicos.pdf" },
    { titulo: "Cadastro Complementar de Moradores", categoria: "Formulários Lello", href: "documents/lello_formularios/Cadastro Complementar de Moradores.pdf" },
    { titulo: "Cadastro de Condôminos", categoria: "Formulários Lello", href: "documents/lello_formularios/Cadastro de Condominos.pdf" },
    { titulo: "Comunicado de Obras e Instalações", categoria: "Formulários Lello", href: "documents/lello_formularios/Comunicado de Obras e Instalacoes.pdf" },

    { titulo: "Planta Térreo – Torre 2", categoria: "Plantas", href: "documents/plantas_baixas/Planta_BosqueMaia_23_arq_T2_Térreo-2017.07.17.pdf" },
    { titulo: "Planta Tipo – Torres 1 e 2", categoria: "Plantas", href: "documents/plantas_baixas/Pirituba_arq_exe_lote23_f02_tipo_t1et2_his_2017.12.15.pdf" },
    { titulo: "Implantação – Lote 23", categoria: "Plantas", href: "documents/plantas_baixas/Pirituba_arq_exe_lote23_f14_impl_his_2017.12.15.pdf" },
    { titulo: "Apartamento de canto", categoria: "Plantas", href: "documents/plantas_baixas/SP GRAND RESERVA PAULISTA_AP DE CANTO_R1.pdf" },
    { titulo: "Projeto Cliente (hidráulica por apto)", categoria: "Plantas", href: "documents/plantas_baixas/Projeto Cliente - Bosque Maia 04.10.pdf" },
    { titulo: "Planta Elétrica – Torres", categoria: "Plantas", href: "documents/plantas_baixas/Planta Eletrica_Torres.pdf" },
    { titulo: "Planta Elétrica e Hidráulica", categoria: "Plantas", href: "documents/plantas_baixas/Planta_Eletrica_Hidraulica.pdf" },
    { titulo: "Planta Hidráulica", categoria: "Plantas", href: "documents/plantas_baixas/Planta_Hidraulica.pdf" },
    { titulo: "Esquema do Quadro de Carga", categoria: "Plantas", href: "documents/plantas_baixas/Esquema_Quadro de Carga.pdf" },
    { titulo: "Infraestrutura – Lote 23", categoria: "Plantas", href: "documents/plantas_baixas/Infra Bosque Maia (Lote 23).pdf" },
    { titulo: "Infraestrutura – Drenagem", categoria: "Plantas", href: "documents/plantas_baixas/Infra Bosque Maia - Drenagem.pdf" },
    { titulo: "Infraestrutura – Esgoto", categoria: "Plantas", href: "documents/plantas_baixas/Infra Bosque Maia - Esgoto.pdf" }
  ],

  faq: [
    { p: "Como reservo o salão de festas?", r: "Pelo app Lello para Moradores, na opção de reservas." },
    { p: "Como libero a entrada de visitantes ou carros?", r: "Pelo app Conviver MRV." },
    { p: "Qual o horário para obras e mudanças?", r: "Seg a sex 8h–17h e sáb 10h–16h. Domingos e feriados não é permitido." },
    { p: "Onde vejo a prestação de contas?", r: "No app Lello para Moradores ou no site da Lello." },
    { p: "Como funciona o consumo de gás natural?", r: "Assista ao vídeo explicativo:", video: "o00QCdI845Q" },
    { p: "Onde encontro os formulários da Lello (obras, cadastro, prestadores)?", r: "Na seção Documentos, categoria Formulários Lello. Imprima, preencha e entregue na portaria." }
  ],

  formularios: [
    { label: "Cadastro no app MRV uCondo", icone: "📱", desc: "Solicite seu acesso ao Conviver MRV (uCondo).", href: "https://docs.google.com/forms/d/e/1FAIpQLSfP0QFE5vE0e8BCGxoSkmk7_Y45VAD3yMwWByDo5kisIOLSCQ/viewform" },
    { label: "Entrada no grupo de WhatsApp", icone: "💬", desc: "Pedido de entrada no grupo principal de moradores (1 por apartamento).", href: "https://docs.google.com/forms/d/e/1FAIpQLSftpxmRpynMDe31Xa7NyxWPbWmmRTqAoRRcGJlzSjLvF_hatA/viewform" },
    { label: "Melhorias e sugestões", icone: "💡", desc: "Envie ideias para melhorar o condomínio.", href: "https://docs.google.com/forms/d/e/1FAIpQLSd9fp4Wffqc2XVD6KXBFAFrWIJ9sF6J3hta6k3NzoIEZHgXrw/viewform" },
    { label: "Reclamações e atendimentos", icone: "🛎️", desc: "Registre reclamações, ocorrências ou pedidos de manutenção.", href: "https://docs.google.com/forms/d/e/1FAIpQLScRSNMPECYdUwz-ePDwr-jWvGSNN5ECJp7RjzKwZE9_n_fw6Q/viewform" },
    { label: "Cadastro de Empreendedores", icone: "🏪", desc: "Divulgue seu produto ou serviço.", href: "https://forms.gle/mUFshosJfphVBqF96" }
  ],

  // Os prestadores vêm desta planilha do Google (editável sem mexer no site).
  // Se ela não carregar, o site usa a lista "servicos" abaixo como reserva.
  planilhaServicos: "https://docs.google.com/spreadsheets/d/10ErLrdxXD_VEtYVXSuHihBcFxcCRx1sdz9GZhXQlJyA/gviz/tq?tqx=out:csv",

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
