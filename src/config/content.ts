/**
 * Todo o conteúdo da apresentação "O caminho da prosperidade médica"
 * (Dr. Gustavo Sá · Plano 2027 · 5 de dezembro de 2026).
 *
 * Fonte do texto: "Plano 2027 Gustavo Sa.pdf" (45 slides).
 * Marcação nos textos: **negrito**, ==destaque em azul== e \n para quebra de linha.
 */

export const DECK = {
  title: 'O caminho da prosperidade médica — Plano 2027 · Dr. Gustavo Sá',
  hint: '← → navegar · F tela cheia · N notas',
}

export const PHOTO_SEAL = 'Pode tirar foto'

export const LOGO = {
  onDark: { src: 'assets/logo-plano2027-branco.webp', alt: 'Plano 2027' },
  onLight: { src: 'assets/logo-plano2027-azul.webp', alt: 'Plano 2027' },
}

export const SPEAKER = {
  name: 'Dr. Gustavo Sá',
  role: 'Anfitrião do Plano 2027',
  date: '5 de dezembro de 2026',
  photo: 'assets/gustavo-sa-anfitriao.webp',
  avatar: 'assets/gustavo-sa-avatar.webp',
  photoAlt: 'Dr. Gustavo Sá, de óculos e camisa preta, com os braços cruzados',
}

const DEMOGRAFIA = 'Fonte: Demografia Médica no Brasil 2025 (FMUSP/AMB/Ministério da Saúde).'

/* ================================================================== */
/* 01 · ABERTURA                                                       */
/* ================================================================== */

export const COVER = {
  logo: LOGO.onDark,
  label: SPEAKER.date,
  title: 'O caminho da\n==prosperidade médica==',
  speaker: SPEAKER,
}

export const LEMBRA = {
  eyebrow: 'Abertura',
  title: 'Lembra por que você\nquis ser ==médico?==',
  instruction: 'Feche os olhos por 20 segundos e volte lá.',
  seconds: 20,
}

export const NINGUEM = {
  eyebrow: 'O que ninguém nos contou',
  line1: 'Aprendemos a cuidar da vida dos outros.',
  line2: 'Quem nos ensinou\na construir a nossa?',
}

export type QuizData = {
  eyebrow: string
  title: string
  options: { letter: string; text: string }[]
}

export const QUIZ_1: QuizData = {
  eyebrow: 'Quiz 1',
  title: 'Quantas vagas de Medicina o Brasil abria por ano em 2024?',
  options: [
    { letter: 'A', text: '18 mil' },
    { letter: 'B', text: '28 mil' },
    { letter: 'C', text: '38 mil' },
    { letter: 'D', text: '48 mil' },
  ],
}

export const RESPOSTA_1 = {
  answer: 'Resposta: D',
  value: '48.491',
  label: 'vagas de Medicina em 2024.',
  compareLabel: 'Vagas por ano',
  compare: [
    { label: '2004', value: '13.820', pct: 28.5 },
    { label: '2024', value: '48.491', pct: 100 },
  ],
  share: { pct: 79, text: 'Cerca de **79%** em instituições privadas.' },
  source: DEMOGRAFIA,
}

export const UBER = {
  title: 'Médico: o ==novo Uber?==',
  from: { value: '635 mil', label: 'médicos em 2025', pct: 55 },
  to: { value: '1,15 milhão', label: 'projeção para 2035', pct: 100 },
  source: DEMOGRAFIA,
}

export const FUNIL = {
  title: 'O funil da ==residência==',
  stats: [
    { value: '32.611', text: 'formados em 2024', pct: 100 },
    { value: '16.189', text: 'vagas de residência no comparativo', pct: 49.6 },
    { value: '40,9%', text: 'dos médicos eram generalistas em 2024', pct: 40.9 },
  ],
  source: DEMOGRAFIA,
}

export const QUIZ_2: QuizData = {
  eyebrow: 'Quiz 2',
  title: 'Qual a renda média mensal que o médico declara no Imposto de Renda?',
  options: [
    { letter: 'A', text: 'R$ 18 mil' },
    { letter: 'B', text: 'R$ 27 mil' },
    { letter: 'C', text: 'R$ 37 mil' },
    { letter: 'D', text: 'R$ 52 mil' },
  ],
}

export const RESPOSTA_2 = {
  answer: 'Resposta: C',
  value: 'R$ 36,8 mil',
  label: 'por mês, em média, declarados no Imposto de Renda.',
  note: 'Ano-base 2022. Soma todas as fontes declaradas: **não é salário nem renda líquida do trabalho médico.**',
  compareLabel: 'Valores corrigidos',
  compare: [
    { label: '2012', value: 'R$ 39,7 mil', pct: 100 },
    { label: '2022', value: 'R$ 36,8 mil', pct: 92.7 },
  ],
  source: DEMOGRAFIA,
}

export const QUIZ_3: QuizData = {
  eyebrow: 'Quiz 3',
  title: 'Quantos estudantes de Medicina no Brasil apresentam depressão?',
  options: [
    { letter: 'A', text: '1 em cada 20' },
    { letter: 'B', text: '1 em cada 10' },
    { letter: 'C', text: '1 em cada 5' },
    { letter: 'D', text: 'Quase 1 em cada 3' },
  ],
}

export const RESPOSTA_3 = {
  answer: 'Resposta: D',
  stats: [
    { value: '30,6%', text: 'depressão', focus: true },
    { value: '32,9%', text: 'ansiedade' },
    { value: '49,9%', text: 'estresse' },
    { value: '51,5%', text: 'sono de baixa qualidade' },
  ],
  help: 'Pedir ajuda também é cuidado. **CVV: 188.**',
  source: 'Fonte: Pacheco JP et al. Rev Bras Psiquiatr. 2017;39(4):369-378. Meta-análise, 59 estudos.',
}

export const HISTORIA = {
  eyebrow: 'Minha história',
  title: 'De Caratinga\na ==São Paulo==',
  items: [
    'Vim para uma cidade onde **nunca tinha pisado**',
    'Larguei um **cargo de gestão** em um hospital',
    'Meu sonho era ganhar **R$ 100 mil por mês** como médico',
    'No começo, eu era **médico, recepção, enfermagem e atendimento**',
  ],
  photo: { src: SPEAKER.photo, alt: SPEAKER.photoAlt },
}

export const DILEMA = {
  quote: 'O mais difícil é sempre o que\n==está na nossa frente.==',
  lead: 'Hoje, o meu dilema: **abrir ou não uma clínica maior.**',
}

export const VIDA = {
  title: 'Qual vida você quer\nconstruir em ==2027?==',
  values: ['Liberdade financeira', 'Liberdade de tempo', 'Ser humano no centro'],
}

/* ================================================================== */
/* 02 · ESCALA                                                         */
/* ================================================================== */

export const ESCALA = {
  number: '02',
  label: 'Escala',
  title: 'Como escalar sua clínica\n==com velocidade==',
  lead: 'Menos blá-blá-blá, mais mão na massa.',
}

export const PONTO_COM = {
  quote: 'Médico que não é ponto com\né ==ponto fora.==',
  lead: 'O que mais me fez crescer: **botar a cara e cuidar das minhas relações.**',
}

export const METODO = {
  title: 'Meu ==método==',
  steps: [
    { title: 'Aparecer', body: 'Botar a cara.' },
    { title: 'Transformar', body: 'Resultado na vida do paciente.' },
    { title: 'Relacionar', body: 'Amizade verdadeira.' },
    { title: 'Estruturar', body: 'Equipe, parceiros e recorrência.' },
  ],
}

export const RESGATAR = {
  title: 'O poder de\n==resgatar uma vida==',
  moments: [
    { text: 'Um paciente recuperou energia e voltou a vestir **um terno que não usava havia anos.**' },
    { text: 'Depois, os convites. E, em cada jantar, **alguém perguntava o que tinha mudado.**' },
  ],
}

export const ALMOCO = {
  eyebrow: 'O almoço de quarta-feira',
  lines: [
    { value: '7', text: 'pessoas novas à mesa.' },
    { value: '4', text: 'marcaram consulta no dia seguinte.' },
  ],
}

export const PONTE = {
  title: 'Paciente, amigo, ==ponte==',
  rules: [
    'A amizade precisa ser **verdadeira**',
    'O cuidado **nunca depende** de favor ou indicação',
    'O **sigilo** continua valendo no jantar',
    'Quem conta a própria história **é o paciente**, se quiser',
  ],
}

export const INFLUENCIADORES = {
  eyebrow: 'Influenciadores',
  title: 'Olhe onde ninguém\nestá ==olhando.==',
  path: 'Meu caminho:',
  genres: ['Funk', 'Trap', 'Rap'],
  lead: 'Um público muitas vezes **negligenciado**, e com **enorme alcance**.',
}

export const ALCANCE = {
  eyebrow: 'A conta do alcance',
  value: '30',
  of: 'de 9 milhões',
  share: '0,0003%',
  text: 'É só ==0,0003%== da audiência.',
  disclaimer: 'Exemplo ilustrativo, não é previsão de resultado.',
}

export const PARCERIA_INFLUENCIADOR = {
  title: 'Como eu começo\na ==parceria==',
  steps: [
    'Eu mesmo chamo, **direto no Instagram**',
    'Falo de **imagem, trabalho e saúde**, com respeito',
    'Alinho o **compromisso** de cada lado',
    'Meço **contatos, agendamentos e comparecimento**',
  ],
  compliance: 'Publicidade identificada e sem promessa de resultado',
}

export const HORA_SALA = {
  title: 'Sua sala vazia\n==custa dinheiro==',
  name: 'Hora-sala',
  formula: { left: 'custo mensal da sala', op: '÷', right: 'horas disponíveis' },
  exampleLabel: 'Exemplo',
  example: [
    { value: 'R$ 12.000', label: 'custo mensal da sala' },
    { op: '÷' },
    { value: '200 h', label: 'horas disponíveis' },
    { op: '=' },
    { value: 'R$ 60', label: 'por hora, usada ou não', emphasis: true },
  ],
}

export const PARCERIA_MEDICOS = {
  title: 'Parceria com ==médicos==',
  items: [
    { title: 'Estrutura completa e captação', body: 'Com filmmaker.' },
    { title: 'Abra a planilha', body: 'Mostre todos os custos.' },
    { title: 'Contrato escrito', body: 'E revisado por advogado.' },
  ],
  split: {
    tag: 'Em alguns casos',
    left: { value: '50%', label: 'do líquido para a clínica' },
    right: { value: '50%', label: 'para o médico' },
  },
}

export const ECOSSISTEMA = {
  eyebrow: 'Ecossistema',
  title: 'Interconsulta ==de verdade==',
  specialties: [
    { title: 'Psiquiatria', body: 'Cuidado integrado.' },
    { title: 'Ginecologia', body: 'Cuidado integrado.' },
    { title: 'Tricologia', body: 'Avaliação conjunta, com tricoscópio.' },
  ],
  rule: 'Indicação por **necessidade clínica**, com **consentimento**. ==Sem comissão.==',
}

export const DIFICIL = {
  first: 'É difícil?',
  second: 'Muito.',
  lead: 'Lidar com médico exige conversa, transparência e controle do ego.\n**Inclusive do nosso.**',
}

export const AGENDA = {
  quote: 'Agenda sempre lotada é sinal\nde ==preço errado.==',
  lead: 'Lotou? **Revise o preço.**',
}

export const MATEMATICA = {
  title: 'A matemática\n==do crescimento==',
  row: [
    { value: '300', label: 'contatos', at: 0 },
    { op: '×', at: 1 },
    { value: '20%', label: 'de conversão', at: 1 },
    { op: '×', at: 2 },
    { value: 'R$ 2.500', label: 'ticket médio', at: 2 },
    { op: '=', at: 3 },
    { value: 'R$ 150 mil', label: 'de receita', at: 3, emphasis: true },
  ],
  disclaimer: 'Exemplo ilustrativo. **Receita não é lucro.**',
}

export const HORA = {
  title: 'Dependa menos\n==da sua hora==',
  items: [
    { title: 'Recorrência', body: 'Produtos e programas que gerem recorrência, **quando houver indicação**.' },
    { title: 'Equipe habilitada', body: 'Serviços conduzidos por **biomédico, fisioterapeuta** e outros.' },
    { title: 'Gestão', body: '**Processos, responsáveis e indicadores.**' },
  ],
}

export const RECORDE = {
  eyebrow: 'Meu recorde',
  revenue: { value: 'R$ 3,2 milhões', text: 'faturados em um único mês' },
  margin: { from: '60%', to: '65%', text: 'de margem' },
  note: 'Foi um recorde. **O cenário atual não é esse.**',
}

export const ERROS = {
  title: 'Erros que eu ==não repetiria==',
  cards: [
    {
      tag: 'Erro 1',
      title: 'R$ 1,2 milhão',
      body: 'Negócio ruim fora da medicina, oferecido dentro do consultório. **Ainda não recebi.**',
    },
    {
      tag: 'Erro 2',
      title: 'Olho no caixa',
      body: 'Me empolguei com uma novidade e **deleguei demais o financeiro.**',
    },
  ],
}

/* ================================================================== */
/* 03 · 2027                                                           */
/* ================================================================== */

export const CAOS = {
  number: '03',
  label: '2027',
  title: '2027: crescer\n==em meio ao caos==',
  lead: 'Cenário, decisões e próximos passos.',
}

export const OUVIMOS = {
  title: 'O que ==ouvimos hoje==',
  speakers: [
    { topic: 'Preço e concorrência', name: 'Dr. Rafael Ultramar', photo: 'assets/rafael-ultramar.jpg', initials: 'RU' },
    { topic: 'Conversão', name: 'Júlio Lara', photo: 'assets/julio-lara.webp', initials: 'JL' },
    { topic: 'Gestão e empreendedorismo', name: 'Alisson', photo: 'assets/alisson.webp', initials: 'A' },
    { topic: 'Posicionamento e demanda', name: 'Daniel Lara', photo: 'assets/daniel-lara.webp', initials: 'DL' },
  ],
}

export const CONCORRENCIA = {
  eyebrow: 'Mais concorrência',
  value: '1,15 milhão',
  text: 'de médicos projetados para 2035.',
  statement: 'Diferenciação deixa de ser ==opcional.==',
  source: DEMOGRAFIA,
}

export const IMPOSTOS = {
  title: 'Impostos mudam ==em 2027==',
  highlight: { value: '60%', text: 'de redução na alíquota para **serviços de saúde listados em lei**' },
  items: ['A **CBS** passa a valer e substitui **PIS e Cofins**', 'Nem toda receita da clínica entra na redução'],
  alert: 'Menor alíquota não garante pagar menos: **simule com seu contador.**',
  source: 'Fonte: Lei Complementar 214/2025.',
}

export const PESSOA_FISICA = {
  title: 'E na pessoa física,\n==já desde 2026==',
  cards: [
    {
      tag: 'Dividendos',
      value: '10%',
      body: '**retido** sobre dividendos acima de R$ 50 mil no mês, pagos pela mesma empresa à mesma pessoa',
    },
    {
      tag: 'Imposto mínimo',
      value: 'R$ 600 mil',
      body: '**Imposto mínimo** para renda anual acima de R$ 600 mil',
    },
  ],
  source: 'Fonte: Lei 15.270/2025.',
}

export const ATRAVESSA = {
  title: 'Como o médico empreendedor\n==atravessa 2027==',
  pillars: [
    { title: 'Marca', body: 'Aparecer com ética.' },
    { title: 'Relações', body: 'Ambientes e confiança.' },
    { title: 'Recorrência', body: 'Menos dependência da hora.' },
    { title: 'Caixa', body: 'Olho no financeiro.' },
  ],
}

export const ESCREVA = {
  eyebrow: 'Exercício',
  title: 'Escreva ==agora.==',
  questions: [
    'Quanto preciso **lucrar** por mês?',
    'Quantas **horas** quero trabalhar?',
    'O que vou **parar** de fazer?',
    'Quem preciso ter **ao meu lado**?',
  ],
}

export const NOVENTA_DIAS = {
  title: 'Seus próximos ==90 dias==',
  phases: [
    { label: 'Dias 1–30', title: 'Números', body: 'Custos, margem e hora-sala.' },
    { label: 'Dias 31–60', title: 'Posicionamento', body: 'E uma parceria.' },
    { label: 'Dias 61–90', title: 'Processos', body: 'Recorrência e revisão de preço.' },
  ],
}

export const SOZINHO = {
  line1: 'Sozinho dá.',
  line2: 'Mas custa mais.',
  lead: 'Tempo, erros caros e decisões **sem ninguém para contrapor.**',
}

export const CLUB = {
  title: 'Self-Med ==Club==',
  lead: 'Um clube de **aprendizado e experiências** para você caminhar ao meu lado e desenhar a sua forma de crescer.',
  photo: { src: 'assets/gustavo-sa-consultorio.webp', alt: 'Dr. Gustavo Sá no consultório' },
}

export const ALEM = {
  title: 'Além da ==sala de aula==',
  cards: [
    { title: 'Acompanhamento', body: 'Um plano para o seu momento.' },
    { title: 'Acessos', body: 'Pessoas e ambientes.' },
    { title: 'Experiências', body: 'Porsche Cup, esqui, Club Med Trancoso.', focus: true },
  ],
}

export const PARA_QUEM = {
  title: 'Para ==quem é==',
  items: [
    'Quer construir uma clínica, **não só preencher plantões**',
    'Está disposto a **aparecer e executar**',
    'Coloca o **ser humano no centro**',
  ],
}

export const FINAL = {
  title: 'Não construa só uma\ncarreira de sucesso.\n==Construa uma vida de sucesso.==',
  question: 'Vamos caminhar juntos?',
  speaker: SPEAKER,
  logo: LOGO.onDark,
  /** Logo do Self-Med Club, com a mesma animação da proposta (dr.gustavosa.com.br/selfmedclub/proposta) */
  club: {
    symbol: { src: 'assets/selfmedclub-brasao.svg', viewBox: '0 0 444.73 513.58', alt: 'Brasão Self-Med Club' },
    wordmark: { src: 'assets/selfmedclub-logo.svg', viewBox: '0 0 1031.64 327.97', alt: 'Self-Med Club' },
  },
}

/* ================================================================== */
/* Notas do apresentador (tecla N)                                     */
/* ================================================================== */

export const NOTES: Record<string, string> = {
  cover: '[ABERTURA] O caminho da prosperidade médica. Dr. Gustavo Sá · 5 de dezembro de 2026.',
  lembra:
    '[ABERTURA] Pedir para a sala fechar os olhos por 20 segundos e voltar ao momento em que decidiu ser médico.\n\n(clique) Inicia o cronômetro de 20 segundos na tela.',
  ninguem: '[ABERTURA] "Aprendemos a cuidar da vida dos outros." Pausa. "Quem nos ensinou a construir a nossa?"',
  'quiz-1': '[QUIZ 1] Ler a pergunta e pedir para a sala votar levantando a mão em cada alternativa. A resposta está no próximo slide.',
  'resposta-1':
    '[RESPOSTA: D] 48.491 vagas em 2024. Eram 13.820 em 2004. Cerca de 79% em instituições privadas.\n\nFonte: Demografia Médica no Brasil 2025 (FMUSP/AMB/Ministério da Saúde).',
  uber: '635 mil médicos em 2025. Projeção de 1,15 milhão para 2035.\n\nFonte: Demografia Médica no Brasil 2025.',
  funil:
    '32.611 formados em 2024 e 16.189 vagas de residência no comparativo. 40,9% dos médicos eram generalistas em 2024.\n\nFonte: Demografia Médica no Brasil 2025.',
  'quiz-2': '[QUIZ 2] Votação com a mão levantada. A resposta está no próximo slide.',
  'resposta-2':
    '[RESPOSTA: C] R$ 36,8 mil. Ano-base 2022. Soma todas as fontes declaradas: não é salário nem renda líquida do trabalho médico. Em 2012 era R$ 39,7 mil (valores corrigidos).',
  'quiz-3': '[QUIZ 3] Votação com a mão levantada. A resposta está no próximo slide.',
  'resposta-3':
    '[RESPOSTA: D] 30,6% depressão, 32,9% ansiedade, 49,9% estresse, 51,5% sono de baixa qualidade.\n\nPedir ajuda também é cuidado. CVV: 188.\n\nFonte: Pacheco JP et al. Rev Bras Psiquiatr. 2017. Meta-análise, 59 estudos.',
  historia: '[HISTÓRIA] De Caratinga a São Paulo.',
  dilema: 'Hoje, o meu dilema: abrir ou não uma clínica maior.',
  vida: 'Liberdade financeira. Liberdade de tempo. Ser humano no centro.',
  escala: '[02 · ESCALA] Menos blá-blá-blá, mais mão na massa.',
  'ponto-com': 'O que mais me fez crescer: botar a cara e cuidar das minhas relações.',
  metodo: '[MÉTODO] Aparecer, transformar, relacionar, estruturar. Slide bom para foto.',
  resgatar: '(clique) Revela o segundo momento: os convites e a pergunta em cada jantar.',
  almoco: '7 pessoas novas à mesa. No dia seguinte, 4 marcaram consulta.',
  ponte: 'Os limites da relação paciente-amigo.',
  influenciadores: 'Meu caminho: funk, trap e rap. Um público muitas vezes negligenciado, e com enorme alcance.',
  alcance: 'Exemplo ilustrativo, não é previsão de resultado.',
  'parceria-influenciador': 'Publicidade identificada e sem promessa de resultado. Slide bom para foto.',
  'hora-sala': '(clique) Revela o exemplo: R$ 12.000 ÷ 200 h = R$ 60 por hora, usada ou não. Slide bom para foto.',
  'parceria-medicos': 'Em alguns casos, 50% do líquido para a clínica e 50% para o médico.',
  ecossistema: 'Indicação por necessidade clínica, com consentimento. Sem comissão.',
  dificil: '(clique) "Muito." (clique) Lidar com médico exige conversa, transparência e controle do ego. Inclusive do nosso.',
  agenda: 'Lotou? Revise o preço.',
  matematica:
    'Cada clique revela um número: 300 contatos × 20% de conversão × R$ 2.500 = R$ 150 mil.\n\nExemplo ilustrativo. Receita não é lucro.\n\nObs.: o rótulo "ticket médio" do R$ 2.500 foi incluído para leitura; ajuste se preferir.',
  hora: 'Dependa menos da sua hora.',
  recorde: 'Foi um recorde. O cenário atual não é esse.',
  erros: 'Erros que eu não repetiria.',
  caos: '[03 · 2027] Cenário, decisões e próximos passos.',
  ouvimos: 'Recapitular os palestrantes do dia.',
  concorrencia: 'Diferenciação deixa de ser opcional.\n\nFonte: Demografia Médica no Brasil 2025.',
  impostos: 'Fonte: Lei Complementar 214/2025.',
  'pessoa-fisica': 'Fonte: Lei 15.270/2025.',
  atravessa: 'Marca, relações, recorrência e caixa.',
  escreva: '[EXERCÍCIO] Cada clique revela uma pergunta. Dar tempo para a sala escrever. Slide bom para foto.',
  'noventa-dias': 'Slide bom para foto.',
  sozinho: 'Tempo, erros caros e decisões sem ninguém para contrapor.',
  club: '[SELF-MED CLUB]',
  alem: 'Acompanhamento, acessos e experiências.',
  'para-quem': 'Para quem é o Self-Med Club.',
  final: 'Vamos caminhar juntos?',
}
