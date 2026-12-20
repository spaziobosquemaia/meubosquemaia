/**
 * Cria os 4 formulários do Condomínio Spazio Bosque Maia na pasta do Drive,
 * cada um com sua planilha de respostas.
 *
 * COMO USAR (uma única vez):
 *  1. Acesse https://script.google.com  →  "Novo projeto"
 *  2. Apague o conteúdo e cole este arquivo inteiro
 *  3. Clique em "Executar" (função criarTodos) e autorize o acesso
 *  4. Veja os links em "Registro de execução" e envie-os para atualizar o site
 */
const PASTA_ID = '1wsZXl9glMZu1T8MnnwFohp8BnwlQCZco';
const NOME = 'Spazio Bosque Maia';
const LGPD = 'Seus dados serão usados apenas pela administração do condomínio para esta finalidade, conforme a LGPD (Lei 13.709/2018).';
const TORRES = ['Torre 01', 'Torre 02'];

function criarTodos() {
  const pasta = DriveApp.getFolderById(PASTA_ID);
  const links = [
    criarUcondo(pasta),
    criarWhatsapp(pasta),
    criarSugestoes(pasta),
    criarReclamacoes(pasta),
  ];
  Logger.log('\n==== LINKS PARA O SITE ====\n' + links.join('\n'));
}

// ---------- utilidades ----------
function novoForm(pasta, titulo, descricao) {
  const form = FormApp.create(`${NOME} – ${titulo}`);
  form.setDescription(descricao + '\n\n' + LGPD)
      .setCollectEmail(false)
      .setAllowResponseEdits(false)
      .setLimitOneResponsePerUser(false)
      .setProgressBar(false);
  const planilha = SpreadsheetApp.create(`${NOME} – ${titulo} (respostas)`);
  form.setDestination(FormApp.DestinationType.SPREADSHEET, planilha.getId());
  DriveApp.getFileById(form.getId()).moveTo(pasta);
  DriveApp.getFileById(planilha.getId()).moveTo(pasta);
  return form;
}
function unidade(form) {
  form.addListItem().setTitle('Torre').setChoiceValues(TORRES).setRequired(true);
  form.addTextItem().setTitle('Apartamento').setHelpText('Ex.: 23').setRequired(true)
      .setValidation(FormApp.createTextValidation().requireNumber().build());
}
function telefone(form, titulo = 'Telefone / WhatsApp', obrig = true) {
  form.addTextItem().setTitle(titulo).setHelpText('Com DDD. Ex.: 11 91234-5678').setRequired(obrig)
      .setValidation(FormApp.createTextValidation()
        .requireTextMatchesPattern('^[0-9()+\\-\\s]{10,20}$')
        .setHelpText('Informe um telefone válido com DDD').build());
}
function email(form, obrig = true) {
  form.addTextItem().setTitle('E-mail').setRequired(obrig)
      .setValidation(FormApp.createTextValidation().requireTextIsEmail().build());
}
function consentimento(form) {
  form.addCheckboxItem().setTitle('Declaração')
      .setChoiceValues(['Declaro que as informações são verdadeiras e autorizo o uso pela administração do condomínio.'])
      .setRequired(true);
}
function fim(form, msg) {
  form.setConfirmationMessage(msg);
  return `${form.getTitle()}: ${form.getPublishedUrl()}`;
}

// ---------- 1. Cadastro no MRV uCondo ----------
function criarUcondo(pasta) {
  const f = novoForm(pasta, 'Cadastro no app MRV uCondo',
    'Solicite seu cadastro no aplicativo Conviver MRV (uCondo), usado para avisos de correspondência, liberação de visitantes e veículos e contato com o síndico.');
  f.addTextItem().setTitle('Nome completo').setRequired(true);
  unidade(f);
  f.addMultipleChoiceItem().setTitle('Você é').setChoiceValues(['Proprietário(a)', 'Inquilino(a)', 'Morador(a) dependente']).setRequired(true);
  email(f);
  telefone(f);
  f.addTextItem().setTitle('CPF').setHelpText('Necessário para criar o acesso no uCondo').setRequired(true)
      .setValidation(FormApp.createTextValidation()
        .requireTextMatchesPattern('^\\d{3}\\.?\\d{3}\\.?\\d{3}-?\\d{2}$')
        .setHelpText('Formato: 000.000.000-00').build());
  f.addDateItem().setTitle('Data de mudança para o condomínio').setRequired(false);
  f.addParagraphTextItem().setTitle('Outros moradores da unidade').setHelpText('Nome e parentesco, um por linha (opcional)');
  f.addSectionHeaderItem().setTitle('Somente para inquilinos');
  f.addTextItem().setTitle('Nome do proprietário');
  telefone(f, 'Telefone do proprietário', false);
  consentimento(f);
  return fim(f, 'Recebemos sua solicitação! Você receberá o convite do uCondo no e-mail informado após a validação.');
}

// ---------- 2. Entrada no grupo principal de WhatsApp ----------
function criarWhatsapp(pasta) {
  const f = novoForm(pasta, 'Entrada no grupo de WhatsApp',
    'Pedido de entrada no grupo principal de moradores. É permitido apenas 1 representante por apartamento. ' +
    'Leia as regras do grupo no site antes de enviar.');
  f.addTextItem().setTitle('Nome').setHelpText('Não precisa ser completo').setRequired(true);
  telefone(f, 'Número do WhatsApp que entrará no grupo');
  unidade(f);
  f.addMultipleChoiceItem().setTitle('Você é').setChoiceValues(['Proprietário(a)', 'Inquilino(a)']).setRequired(true);
  f.addSectionHeaderItem().setTitle('Comprovação')
      .setHelpText('Proprietários: envie aos administradores do grupo, pelo WhatsApp, o print da tela do app MRV que mostra você como titular. ' +
                   'Inquilinos: informe abaixo o proprietário para solicitarmos a autorização. Ao ser autorizado, o proprietário deixará o grupo.');
  f.addTextItem().setTitle('Nome do proprietário (somente inquilinos)');
  telefone(f, 'Telefone do proprietário (somente inquilinos)', false);
  f.addCheckboxItem().setTitle('Regras do grupo')
      .setChoiceValues(['Li e concordo com as regras do grupo de WhatsApp.']).setRequired(true);
  return fim(f, 'Pedido recebido! Um administrador entrará em contato pelo WhatsApp para concluir sua entrada.');
}

// ---------- 3. Melhorias e sugestões ----------
function criarSugestoes(pasta) {
  const f = novoForm(pasta, 'Melhorias e sugestões',
    'Tem uma ideia para melhorar o condomínio? Conte para nós. Sempre que possível, proponha uma solução.');
  f.addTextItem().setTitle('Nome').setRequired(true);
  unidade(f);
  f.addListItem().setTitle('Categoria').setChoiceValues([
    'Áreas comuns / lazer', 'Segurança e portaria', 'Limpeza e conservação', 'Jardinagem / paisagismo',
    'Manutenção e infraestrutura', 'Comunicação', 'Financeiro / economia', 'Sustentabilidade', 'Outro'
  ]).setRequired(true);
  f.addTextItem().setTitle('Título da sugestão').setRequired(true);
  f.addParagraphTextItem().setTitle('Descreva a sugestão').setRequired(true);
  f.addParagraphTextItem().setTitle('Benefícios esperados');
  f.addMultipleChoiceItem().setTitle('Gostaria de ajudar a implementar?').setChoiceValues(['Sim', 'Não', 'Talvez']);
  telefone(f, 'Telefone para contato (opcional)', false);
  return fim(f, 'Obrigado pela sugestão! Ela será avaliada pela administração e pelo conselho.');
}

// ---------- 4. Reclamações e solicitações de atendimento ----------
function criarReclamacoes(pasta) {
  const f = novoForm(pasta, 'Reclamações e atendimentos',
    'Registre reclamações, ocorrências ou solicitações de manutenção. Em emergências (incêndio, vazamento de gás, risco à vida) ligue 193/190 e avise a portaria imediatamente.');
  f.addTextItem().setTitle('Nome').setRequired(true);
  unidade(f);
  telefone(f);
  f.addMultipleChoiceItem().setTitle('Tipo').setChoiceValues([
    'Reclamação', 'Solicitação de manutenção', 'Ocorrência / incidente', 'Barulho / convivência', 'Outro'
  ]).setRequired(true);
  f.addListItem().setTitle('Área / local').setChoiceValues([
    'Minha unidade', 'Hall / corredor', 'Elevador', 'Escadas', 'Garagem', 'Portaria',
    'Salão de festas', 'Áreas de lazer', 'Lixeira', 'Fachada / área externa', 'Outro'
  ]).setRequired(true);
  f.addMultipleChoiceItem().setTitle('Urgência').setChoiceValues([
    'Baixa – pode aguardar', 'Média – resolver nos próximos dias', 'Alta – precisa de atenção hoje'
  ]).setRequired(true);
  f.addDateTimeItem().setTitle('Quando aconteceu?');
  f.addParagraphTextItem().setTitle('Descrição detalhada').setRequired(true);
  f.addTextItem().setTitle('Link de fotos ou vídeos (opcional)').setHelpText('Ex.: link do Google Drive ou Google Fotos');
  f.addMultipleChoiceItem().setTitle('Deseja retorno?').setChoiceValues(['Sim, por WhatsApp', 'Sim, por telefone', 'Não é necessário']).setRequired(true);
  return fim(f, 'Registro recebido! A administração analisará e retornará conforme a urgência informada.');
}
