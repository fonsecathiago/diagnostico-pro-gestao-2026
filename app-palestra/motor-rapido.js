/* ===== MOTOR COMPARTILHADO (extraído do diagnóstico) ===== */
const ROMAN=['','I','II','III','IV'];

const RAPIDO=[
  {code:'3.1.1', dim:'Controles Internos', tipo:'fixo', nivel:4, rot:'Mapeamento das atividades', nota:'Ação interna — considerada atendida.'},
  {code:'3.1.2', dim:'Controles Internos', tipo:'fixo', nivel:4, rot:'Manualização das atividades', nota:'Ação interna — considerada atendida.'},
  {code:'3.1.3', dim:'Controles Internos', tipo:'sn', nivelSim:4, piso:0, ess:true,
    rot:'Certificação de dirigentes e conselheiros',
    q:'Seu RPPS está regular no CADPREV quanto à certificação profissional de dirigentes, conselheiros e membros do comitê de investimentos?'},
  {code:'3.1.4', dim:'Controles Internos', tipo:'mult', ess:true,
    rot:'Estrutura de controle interno',
    q:'Qual estrutura de controle interno mais se assemelha à do seu RPPS?',
    opts:[
      {t:'Controle interno criado por lei dentro do RPPS', nivel:4},
      {t:'Unidade/departamento de controle interno do Ente atua para o RPPS', nivel:3},
      {t:'Controlador interno do Ente atua para o RPPS', nivel:2},
      {t:'Não há estrutura de controle interno', nivel:0},
    ]},
  {code:'3.1.5', dim:'Controles Internos', tipo:'cum',
    rot:'Política de segurança da informação',
    subs:[
      {nivel:3, q:'O RPPS dispõe de política de classificação da informação, com temporalidade de guarda?'},
      {nivel:4, q:'O RPPS dispõe de rotinas de auditoria de acesso e de recuperação em caso de desastres?'},
    ], piso:2},
  {code:'3.1.6', dim:'Controles Internos', tipo:'sn', nivelSim:4, piso:0, ess:true,
    rot:'Gestão da base de dados cadastrais',
    q:'Seu RPPS mantém eSocial em dia, censo previdenciário e prova de vida, conforme exigido?'},

  {code:'3.2.1', dim:'Governança Corporativa', tipo:'fixo', nivel:4, ess:true, rot:'Relatório de governança', nota:'Ação interna — considerada atendida.'},
  {code:'3.2.2', dim:'Governança Corporativa', tipo:'mult', ess:true,
    rot:'Planejamento',
    q:'Qual rotina de planejamento o RPPS mantém?',
    opts:[
      {t:'Planejamento estratégico (5 anos) com revisão anual', nivel:4},
      {t:'Plano de ação anual', nivel:2},
      {t:'Não mantém rotina de planejamento', nivel:0},
    ]},
  {code:'3.2.3', dim:'Governança Corporativa', tipo:'sn', nivelSim:4, piso:2, ess:true,
    rot:'Relatório de gestão atuarial',
    q:'O RPPS elaborou e cumpre um Plano de Trabalho Atuarial?'},
  {code:'3.2.4', dim:'Governança Corporativa', tipo:'sn', nivelSim:4, piso:2,
    rot:'Código de ética',
    q:'O RPPS possui Comissão de Ética constituída e atuante?'},
  {code:'3.2.5', dim:'Governança Corporativa', tipo:'cum',
    rot:'Saúde e segurança do servidor',
    subs:[
      {nivel:3, q:'O RPPS mantém LTCAT e PPP atualizados para expostos a agentes nocivos, com revisão das aposentadorias por incapacidade em até 3 anos?'},
      {nivel:4, q:'Dispõe de perícia oficial em saúde com equipe multiprofissional e interdisciplinar?'},
    ], piso:2},
  {code:'3.2.6', dim:'Governança Corporativa', tipo:'cum', ess:true,
    rot:'Política de investimentos',
    subs:[
      {nivel:3, q:'O RPPS utiliza metodologia que demonstre a compatibilidade entre ativo e passivo (ALM)?'},
      {nivel:4, q:'Possui área específica na estrutura do RPPS para gestão e acompanhamento contínuo dos investimentos?'},
    ], piso:2},
  {code:'3.2.7', dim:'Governança Corporativa', tipo:'mult', ess:true,
    rot:'Comitê de investimentos',
    q:'Qual a composição do Comitê de Investimentos?',
    opts:[
      {t:'5 membros, com maioria de servidores efetivos e segurados do RPPS', nivel:4},
      {t:'5 membros', nivel:3},
      {t:'3 a 4 membros', nivel:2},
    ]},
  {code:'3.2.8', dim:'Governança Corporativa', tipo:'sn', nivelSim:4, piso:0, ess:true,
    rot:'Transparência',
    q:'O RPPS dispõe de site na internet para publicação das informações?'},
  {code:'3.2.9', dim:'Governança Corporativa', tipo:'sn', nivelSim:4, piso:2,
    rot:'Limites de alçadas',
    q:'Existe política de alçadas exigindo assinatura em conjunto para atos de gestão de ativos e de passivos do RPPS?'},
  {code:'3.2.10', dim:'Governança Corporativa', tipo:'sn', nivelSim:3, piso:2,
    rot:'Segregação das atividades',
    q:'Há segregação entre as atividades de investimentos e as atividades administrativo-financeiras?'},
  {code:'3.2.11', dim:'Governança Corporativa', tipo:'mult',
    rot:'Ouvidoria',
    q:'Qual situação de ouvidoria mais se aproxima do seu RPPS?',
    opts:[
      {t:'Ouvidor próprio do RPPS, servidor efetivo', nivel:4},
      {t:'Ouvidor próprio do RPPS, comissionado', nivel:3},
      {t:'Ouvidor da prefeitura atende o RPPS, servidor efetivo', nivel:3},
      {t:'Ouvidor da prefeitura atende o RPPS, comissionado', nivel:2},
      {t:'Não há ouvidoria estruturada', nivel:1},
    ]},
  {code:'3.2.12', dim:'Governança Corporativa', tipo:'cum', ess:true,
    rot:'Diretoria executiva',
    subs:[
      {nivel:2, q:'Todos os membros da Diretoria Executiva têm formação de nível superior?'},
      {nivel:3, q:'Essa formação é compatível com o cargo/atribuição exercida?'},
      {nivel:4, q:'Pelo menos um membro da Diretoria é segurado do RPPS?'},
    ], piso:1},
  {code:'3.2.13', dim:'Governança Corporativa', tipo:'sn', nivelSim:3, piso:2,
    rot:'Conselho fiscal',
    q:'O Conselho Fiscal possui composição paritária (Ente e segurados em número igual)?'},
  {code:'3.2.14', dim:'Governança Corporativa', tipo:'sn', nivelSim:3, piso:2,
    rot:'Conselho deliberativo',
    q:'O Conselho Deliberativo possui composição paritária (Ente e segurados em número igual)?'},
  {code:'3.2.15', dim:'Governança Corporativa', tipo:'sn', nivelSim:3, piso:2,
    rot:'Mandato e recondução',
    q:'Os membros da Diretoria têm mandato (substituição só nas hipóteses legais) OU, não tendo mandato, possuem 2 anos de experiência em RPPS e certificação profissional válida?'},
  {code:'3.2.16', dim:'Governança Corporativa', tipo:'cum',
    rot:'Gestão de pessoas',
    subs:[
      {nivel:2, q:'A Unidade Gestora tem quadro próprio, com ao menos 1 servidor efetivo?'},
      {nivel:4, q:'Possui cargo dedicado para a área de investimentos?'},
    ], piso:1},

  {code:'3.3.1', dim:'Educação Previdenciária', tipo:'fixo', nivel:4, rot:'Plano de capacitação', nota:'Ação interna — considerada atendida.'},
  {code:'3.3.2', dim:'Educação Previdenciária', tipo:'sn', nivelSim:3, piso:2, ess:true,
    rot:'Diálogo com os segurados',
    q:'O RPPS realiza ações de educação previdenciária (audiência pública, seminários, preparação para aposentadoria), previstas em normativo?'},
];

function nivelRapido(it, resp){
  if(it.tipo==='fixo') return it.nivel;
  if(it.tipo==='sn'){
    const v=resp[it.code];
    if(v==='sim') return it.nivelSim;
    if(v==='nao') return it.piso;
    return null; // não respondido
  }
  if(it.tipo==='mult'){
    const oi=resp[it.code];
    if(oi===undefined) return null;
    return it.opts[oi].nivel;
  }
  if(it.tipo==='cum'){
    const r=resp[it.code]; if(!r) return null;
    // cumulativo: percorre subs em ordem; enquanto 'sim', sobe ao nivel da sub; para na 1a 'nao'
    let nivel=it.piso, ok=true;
    for(let i=0;i<it.subs.length;i++){
      if(r[i]===undefined) return null; // incompleto
      if(r[i]==='sim' && ok){ nivel=it.subs[i].nivel; }
      else { ok=false; }
    }
    return nivel;
  }
  return null;
}

/* Calcula o nível (0..4 ou null) de cada ação a partir de um objeto de respostas.
   Retorna {code: nivel}. Usado no celular para montar o payload enviado ao banco. */
function calcularNiveis(resp){
  const out={};
  RAPIDO.forEach(it=>{ out[it.code]=nivelRapido(it, resp); });
  return out;
}

/* A partir de um array de submissões (cada uma = {code:nivel}), calcula:
   - mediaPct[n] = média dos percentuais individuais no nível n
   - distrib[n]  = quantos RPPS atingem PELO MENOS o nível n
   - n = total de submissões */
function agregarSala(subs){
  const total=RAPIDO.length; // 24
  const N=subs.length;
  const mediaPct={1:0,2:0,3:0,4:0}, distrib={1:0,2:0,3:0,4:0};
  if(N===0) return {mediaPct,distrib,n:0};
  subs.forEach(sub=>{
    for(let nv=1;nv<=4;nv++){
      const atingem=RAPIDO.filter(it=>{const x=sub[it.code]; return x!==null&&x!==undefined&&x>=nv;}).length;
      mediaPct[nv]+= atingem/total*100;
      // "atinge o nível nv" para distribuição: consideramos que o RPPS alcança nv se
      // a proporção de ações nesse nível for alta (>=80% do total), aproximando a régua de certificação
      if(atingem/total>=0.8) distrib[nv]++;
    }
  });
  for(let nv=1;nv<=4;nv++){ mediaPct[nv]=Math.round(mediaPct[nv]/N); }
  return {mediaPct,distrib,n:N};
}
