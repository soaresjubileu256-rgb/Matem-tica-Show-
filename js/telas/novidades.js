/* =========================================================
   NOVIDADES — avisa o que mudou no app
   - Ao abrir o Início depois de uma atualização, aparece uma janela
     "Novidades" com o que há de novo (uma vez por conta).
   - O sininho no Início fica com uma bolinha vermelha enquanto houver
     novidade que a pessoa não viu; a lista completa fica na tela Novidades
     (também no Perfil).
   - Contas novas já começam com tudo visto (não recebem a lista de cara).
   Pra anunciar algo novo: acrescente uma entrada NO TOPO de NEWS com um "v"
   maior que o anterior.
   ========================================================= */
const NEWS = [
  {v:41, date:'2026-12-05', title:'Limpar o caderno de erros', items:[
    {ico:'🧹', t:'Botão Limpar no caderno de erros', d:'No fim da lista do Caderno de erros tem o botão Limpar: apaga todas as questões, ou só as de um assunto se você escolher um nos filtros. Antes ele pergunta se você tem certeza.', go:'errors'}
  ]},
  {v:40, date:'2026-12-05', title:'Alternativas mais caprichadas', items:[
    {ico:'🎯', t:'Alternativas parecidas com a certa', d:'As alternativas erradas agora ficam pertinho da resposta certa (27000, 26800, 27200…) e trazem erros comuns, como algarismos trocados ou a vírgula no lugar errado. Não dá mais pra acertar no chute: faça a conta!', go:'path'}
  ]},
  {v:39, date:'2026-12-05', title:'Menos perguntas repetidas', items:[
    {ico:'🔀', t:'Perguntas variadas na Trilha', d:'Cada fase agora passa por tipos diferentes de pergunta antes de repetir algum, e evita duas perguntas seguidas com o mesmo enunciado mudando só os números.', go:'path'},
    {ico:'➕', t:'Mais tipos de pergunta', d:'Entraram perguntas novas em mais de 40 níveis: sequências com figuras, bactérias e pH em logaritmos, apertos de mão em combinatória, roda-gigante no ciclo trigonométrico e muito mais.'}
  ]},
  {v:38, date:'2026-11-27', title:'Subir de nível ficou mais bonito', items:[
    {ico:'🏅', t:'Medalha de nível', d:'Ao subir de nível aparece uma medalha dourada com louros, o seu título (com aviso quando é um título novo) e quantos níveis faltam pro próximo.', go:'progress'}
  ]},
  {v:37, date:'2026-11-27', title:'Muito mais questões', items:[
    {ico:'📚', t:'124 tipos novos de pergunta', d:'Exercícios, Trilha, Treino e Desafio do Dia ganharam perguntas novas em quase todos os assuntos: problemas do dia a dia (ônibus, pizza, troco, terreno, juros, parcelas), regra de três composta, inequações, função quadrática, números complexos, probabilidade, sólidos e mais. Todas com passo a passo.', go:'exercisesSubjects'}
  ]},
  {v:36, date:'2026-11-26', title:'Trilha virou mapa de aventura', items:[
    {ico:'🗺️', t:'Mapa de aventura', d:'Cada episódio da Trilha agora é um mapa com cenário próprio (floresta, ilha, deserto, montanha…). As fases são pontos ligados por uma trilha, o caminho feito fica dourado e o Pi espera você em cima da fase atual.', go:'path'}
  ]},
  {v:35, date:'2026-11-17', title:'Listas com cara nova', items:[
    {ico:'🎨', t:'Mesmo visual da página Praticar', d:'As listas de assuntos (Aprender, Exercícios, Qual o próximo passo), o menu do Perfil e os botões de dados das Configurações ganharam cartões coloridos, com ícone grande.', go:'content'},
  ]},
  {v:34, date:'2026-11-17', title:'App mais leve', items:[
    {ico:'🪶', t:'Menos travadas', d:'O confete, a cópia automática e o salvamento das respostas ficaram bem mais leves. Em celular mais simples, o app trava muito menos.', go:'home'},
  ]},
  {v:33, date:'2026-11-17', title:'Tour e ajuda atualizados', items:[
    {ico:'🎬', t:'Tour novo', d:'O tour do Pi agora mostra tudo o que chegou: chefe do episódio, prêmios, missão da semana, protetor, presente de nível e levar a conta pra outro celular. Reveja em Ajuda → Rever o tour guiado.', go:'help'},
    {ico:'📘', t:'Como usar', d:'Tópicos novos na Ajuda: Prêmios e baús, Desafiar amigo, Contra o relógio e Levar a conta pra outro celular.', go:'help'},
  ]},
  {v:32, date:'2026-11-11', title:'Mais prêmios no jogo', items:[
    {ico:'🎁', t:'Presente de nível', d:'Subiu de nível? Ganha moedas (mais a cada nível) e, a cada 5 níveis, um item de visual novo.', go:'progress'},
    {ico:'💰', t:'Prêmio surpresa da Trilha', d:'O baú agora pode dar moedas, um baú cheio, protetor de ofensiva, XP em dobro ou até um item da Loja.', go:'path'},
    {ico:'👾', t:'8 conquistas novas', d:'Caça-chefes, Domador de chefes, Desafiante, Semana completa, Salvo pelo gelo, Volta por cima, Colecionador e Estrela do show.', go:'achievements'},
  ]},
  {v:31, date:'2026-11-11', title:'App mais organizado', items:[
    {ico:'📚', t:'Estudar com 4 abas', d:'Aprender, Praticar, Provas e Erros. Em Praticar ficam juntos Exercícios, Treino, Desafios, Qual o próximo passo e Tabuada.', go:'practice'},
    {ico:'🎮', t:'Arena com 4 abas', d:'Fases, Desafio do Dia, Jogos e Simulado. Em Jogos ficam Relâmpago, Contra o relógio, Quiz, Desafiar amigo e Duelo.', go:'games'},
    {ico:'🔺', t:'Laboratório nas Ferramentas', d:'O Laboratório de Geometria agora fica junto do Resolver, da Calculadora e do Caderno.', go:'geoLab'},
  ]},
  {v:30, date:'2026-11-10', title:'Mais rápido e mais organizado', items:[
    {ico:'⚡', t:'Abre na hora', d:'O app agora abre direto do celular, sem esperar a internet, até com sinal fraco. As atualizações chegam sozinhas em segundo plano.', go:'home'},
    {ico:'🏠', t:'Início mais organizado', d:'A Trilha e o seu dia (meta, Desafio do Dia e missões) aparecem primeiro; o cartão do jogador e a frase do dia ficaram logo abaixo.', go:'home'},
  ]},
  {v:29, date:'2026-11-08', title:'Trocou de celular? Leve sua conta', items:[
    {ico:'📲', t:'Levar pra outro celular', d:'Em Configurações → Seus dados, gere um código e mande pra você mesmo. No celular novo, toque em "Trazer conta de outro celular" e cole a mensagem: o progresso vem junto.', go:'settings'},
    {ico:'💡', t:'O app percebe quando você erra seguido', d:'Errou 3 seguidas do mesmo assunto? Aparece um atalho pra rever a explicação sem sair da questão.', go:'exercisesSubjects'},
  ]},
  {v:28, date:'2026-11-07', title:'Muito mais questões', items:[
    {ico:'📚', t:'Tipos novos de pergunta em todos os assuntos', d:'Mais de 200 tipos novos: problemas do dia a dia, "qual número falta", sequências, idades, juros, probabilidade, matrizes e muito mais. As questões repetem bem menos.', go:'exercisesSubjects'},
    {ico:'📅', t:'Também no Desafio do Dia', d:'A partir de amanhã, o Desafio do Dia também sorteia os tipos novos.', go:'dailyIntro'},
  ]},
  {v:27, date:'2026-11-06', title:'Desafie seus amigos', items:[
    {ico:'🎯', t:'Desafiar amigo', d:'Na Arena: jogue 7 perguntas, mande o código e seu amigo joga as mesmas. Quem acerta mais vence!', go:'friendChallenge'},
    {ico:'👾', t:'Chefe do episódio', d:'A Grande final de cada episódio agora é uma luta contra o chefe: cada acerto tira vida dele.', go:'path'},
    {ico:'⬆️', t:'Fases que se adaptam', d:'Acertou 3 seguidas? Vem uma pergunta bônus mais difícil. Errou 2? Vem uma de reforço. E o combo 🔥 aparece na fase.', go:'path'},
  ]},
  {v:26, date:'2026-11-06', title:'Mais motivos pra jogar', items:[
    {ico:'🧰', t:'Missão da semana', d:'Uma missão maior toda semana, embaixo das missões do dia. Completou? Abre um baú com 100 moedas e +60 XP.', go:'home'},
    {ico:'🏅', t:'Medalha de episódio', d:'Terminou a Grande final de um episódio? Ganha uma medalha (veja em Conquistas) e +50 moedas.', go:'achievements'},
    {ico:'🎁', t:'Novidades na Loja', d:'Baú misterioso (sai um item que você ainda não tem) e XP em dobro por 15 minutos.', go:'loja'},
  ]},
  {v:25, date:'2026-11-06', title:'Jogo mais justo e animado', items:[
    {ico:'🧊', t:'Protetor de ofensiva', d:'Compre na Loja ou no painel da ofensiva (🔥). Se você ficar um dia sem jogar, ele salva seus dias seguidos. Dá pra guardar 2.', go:'loja'},
    {ico:'📒', t:'Sem vidas? Revise seus erros', d:'Quando as vidas acabarem, revise 3 erros do seu caderno e acerte pelo menos 2 pra ganhar 1 vida.', go:'path'},
    {ico:'⬆️', t:'Fim de fase com mais emoção', d:'A barra de nível enche com o XP que você ganhou e mostra quando você sobe de nível.', go:'path'},
  ]},
  {v:24, date:'2026-11-06', title:'Resolver mais esperto', items:[
    {ico:'🔎', t:'Raiz no meio da conta', d:'O Resolver agora resolve contas com raiz junto, como √16 + 1, 2√9 ou (√49 − 2) × 3, mostrando a raiz primeiro.', go:'solve'},
    {ico:'🧮', t:'MMC e MDC como no caderno', d:'Dá pra escrever mmc(4,6) ou mdc(12,18) do jeito que se escreve na escola.', go:'solve'},
  ]},
  {v:23, date:'2026-10-30', title:'Versão pra computador', items:[
    {ico:'💻', t:'Tela grande de verdade', d:'No computador o menu fica na lateral, o Início vira duas colunas e as listas de assuntos aparecem lado a lado.', go:'home'},
    {ico:'⌨️', t:'Atalhos de teclado', d:'Nas fases: 1–4 (ou A–D) escolhe a resposta, Enter confirma e passa pra próxima. Esc fecha avisos e a correção animada; ← e → passam os passos.', go:'path'},
  ]},
  {v:22, date:'2026-10-30', title:'Ranking e explicações animadas', items:[
    {ico:'🏆', t:'Ranking da semana', d:'Em Progresso → Ranking: dispute XP com os amigos. Mande seu código e cole o deles. Zera toda segunda!', go:'ranking'},
    {ico:'🎬', t:'Explicações animadas', d:'Equação com balança, frações com pizza e porcentagem com o quadro de 100, no Aprender.', go:'content'},
    {ico:'🛒', t:'Problemas do dia a dia', d:'Adição, subtração, multiplicação, divisão, frações, decimais e porcentagem agora têm questões com situações do dia a dia.', go:'exercisesSubjects'},
  ]},
  {v:21, date:'2026-10-29', title:'Frase do dia', items:[
    {ico:'💬', t:'Uma frase nova todo dia', d:'No Início aparece uma frase motivacional diferente a cada dia, pra começar os estudos com energia. Toque em 🔊 pra ouvir.', go:'home'},
  ]},
  {v:20, date:'2026-10-24', title:'Correção animada, Contra o relógio e cópias automáticas', items:[
    {ico:'🎬', t:'Correção animada', d:'Depois de responder, toque em "Ver a correção animada": o Pi mostra a resolução passo a passo, um passo de cada vez, e dá pra ouvir em voz alta.', go:'path'},
    {ico:'⏱️', t:'Contra o relógio', d:'Escolha um assunto e acerte o máximo de questões em 60 segundos. Cada assunto tem o seu recorde!', go:'speedRun'},
    {ico:'🛟', t:'Cópias automáticas', d:'O app guarda sozinho uma cópia do seu progresso todo dia. Se algo der errado, recupere em Configurações → Cópias automáticas.', go:'settings'},
  ]},
  {v:19, date:'2026-10-22', title:'Simulados das provas com muito mais questões', items:[
    {ico:'📝', t:'Quase o triplo de questões', d:'ENEM, ETEC, Fuvest, Unicamp, Unesp e OBMEP ganharam 80 modelos novos de questão, com situações, gráficos e figuras diferentes.', go:'exams'},
    {ico:'🔄', t:'Sem repetir', d:'O simulado lembra o que você já fez: só repete uma questão depois de passar por todas, e nunca coloca duas parecidas na mesma prova.', go:'exams'},
  ]},
  {v:18, date:'2026-10-17', title:'Loja do Pi e ajudas com moedas', items:[
    {ico:'🛍️', t:'Loja do Pi', d:'Use suas moedas pra trocar o chapéu e os acessórios do Pi, a moldura do avatar, o fundo do cartão e a comemoração. Tem até uma coroa de ouro rara!', go:'loja'},
    {ico:'✂️', t:'Ajudas nas fases', d:'Na Trilha e na Arena: 50/50 tira duas erradas (15 moedas) e +1 vida (20 moedas), com limite por dia.', go:'home'},
  ]},
  {v:17, date:'2026-10-17', title:'Simulados no estilo de cada prova', items:[
    {ico:'📝', t:'Simulado ENEM, ETEC, Fuvest, Unicamp, Unesp e OBMEP', d:'Na aba Provas, cada prova tem o seu simulado com questões de interpretação no estilo dela: situações do dia a dia, tabelas, gráficos e figuras, com alternativas e tempo. Na correção, cada alternativa errada explica a pegadinha.', go:'exams'},
    {ico:'📜', t:'Missões novas todo dia', d:'Agora são 3 missões sorteadas por dia. Concluiu? Novas só amanhã.', go:'home'},
  ]},
  {v:16, date:'2026-10-16', title:'Conteúdos por prova e 17 assuntos novos', items:[
    {ico:'🎓', t:'Conteúdos por prova', d:'Na aba Provas de Estudar, veja o que estudar de Matemática pro ENEM, ETEC, Fuvest, Unicamp, Unesp e OBMEP.', go:'exams'},
    {ico:'🧊', t:'Geometria espacial avançada', d:'Área da superfície, diagonais, geratriz do cone, relação de Euler, o que acontece quando um sólido cresce e sólidos um dentro do outro.', go:'content'},
    {ico:'📖', t:'16 assuntos novos em Aprender', d:'Grandezas e escalas, regra de três composta, divisores e primos, sequências, ângulos, produtos notáveis, semelhança e Tales, lógica e casa dos pombos, inequações, polinômios, números complexos, sistemas lineares, cônicas, probabilidade condicional, equações trigonométricas e parcelamento. Todos com explicação do zero, exemplos e exercícios.', go:'content'},
  ]},
  {v:15, date:'2026-10-05', title:'Abas e novos modos de estudo', items:[
    {ico:'🗂️', t:'Menu novo e abas', d:'O menu de baixo ficou com 5 botões: Aprender e Exercícios agora moram juntos em "Estudar". Dentro de cada parte, abas no topo levam direto a cada página.', go:'content'},
    {ico:'🪜', t:'Qual o próximo passo?', d:'O Pi resolve um exemplo com você, mas antes de cada passo você tenta adivinhar qual vem. Depois é sua vez de resolver uma parecida.', go:'stepSetup'},
    {ico:'🔀', t:'Mistura do dia', d:'10 questões de vários assuntos que você já estudou, misturados. Ajuda a lembrar e a escolher o caminho certo, como numa prova. Vale +20 XP por dia.', go:'home'},
  ]},
  {v:14, date:'2026-10-05', title:'Início de cara nova', items:[
    {ico:'🏠', t:'Início', d:'Bom dia/boa tarde do Pi, a meta de hoje num anel com certas, acerto e combo, as fases do episódio na Trilha, "Tudo em dia" quando não sobra nada e uma Dica do Pi nova todo dia.', go:'home'},
  ]},
  {v:13, date:'2026-10-05', title:'Configurações de cara nova', items:[
    {ico:'⚙️', t:'Configurações', d:'Cartões com chaves de liga/desliga, prévia do tema e do tamanho do texto, nível escolar em cartões e a data da sua última cópia de segurança.', go:'settings'},
  ]},
  {v:12, date:'2026-10-05', title:'Perfil de cara nova e avatar', items:[
    {ico:'📷', t:'Sua foto ou um avatar', d:'No Perfil, toque na sua foto: tire uma foto, escolha uma da galeria ou use um bichinho ou símbolo com a cor que quiser. Aparece também no Início e na tela de entrada.', go:'profile'},
    {ico:'👤', t:'Perfil', d:'Nível e XP, seus números, atalhos pra conquistas e certificados e as medalhas recentes.', go:'profile'},
  ]},
  {v:11, date:'2026-10-05', title:'Certificados de cara nova', items:[
    {ico:'📜', t:'Certificados', d:'Sua coleção com galeria, o próximo certificado, a data em que cada um foi conquistado, filtros e botão de compartilhar. A impressão sai inteira numa folha só.', go:'certificates'},
  ]},
  {v:10, date:'2026-10-05', title:'Conquistas de cara nova', items:[
    {ico:'🏅', t:'Conquistas', d:'Sala de troféus com a próxima conquista, as recentes, medalhas por categoria com barra de progresso e a escada de títulos.', go:'achievements'},
  ]},
  {v:9, date:'2026-10-05', title:'Progresso de cara nova', items:[
    {ico:'📈', t:'Meu progresso', d:'Seu nível e XP, certas e erradas, atividade dos últimos 14 dias, domínio dos assuntos e lista de assuntos com ordenação.', go:'progress'},
    {ico:'🕘', t:'Histórico', d:'Respostas separadas por dia, com filtro de certas e erradas.', go:'history'},
  ]},
  {v:8, date:'2026-10-05', title:'Arena de cara nova', items:[
    {ico:'⚔️', t:'Arena', d:'Sua patente na Arena, Desafio do Dia com a semana e o relógio, atalho pra próxima fase, recorde de cada modo e filtros nas fases.', go:'arena'},
  ]},
  {v:7, date:'2026-10-05', title:'Relatório e Caderno de erros de cara nova', items:[
    {ico:'🔁', t:'Caderno de erros', d:'Veja suas questões erradas, as etapas até aprender, a resposta de cada uma e o que volta pra revisão.', go:'errors'},
    {ico:'📊', t:'Relatório semanal', d:'Veja semanas anteriores, o selo da semana, certas e erradas por dia, conquistas e botões pra treinar o que precisa.', go:'report'},
  ]},
  {v:6, date:'2026-10-05', title:'Fale com a gente', items:[
    {ico:'💬', t:'Sua opinião', d:'Dê uma nota pro app e mande sugestões ou avise de um erro. Fica no Perfil, em "Fale com a gente".', go:'profile'},
  ]},
  {v:5, date:'2026-10-05', title:'Desafios e Treino de cara nova', items:[
    {ico:'🏆', t:'Desafios', d:'Escolha os assuntos e quantas questões, bata seu recorde e reveja cada resposta no fim.', go:'challengeDifficulty'},
    {ico:'🎯', t:'Treino personalizado', d:'Atalhos (pontos fracos, meu nível, surpresa), dificuldade em cartões e revisão de cada resposta.', go:'personalizedSetup'},
  ]},
  {v:4, date:'2026-10-05', title:'Trilha de cara nova', items:[
    {ico:'⭐', t:'Trilha', d:'Resumo do seu progresso, episódios concluídos recolhidos, nome de cada fase, linha colorida mostrando até onde você chegou e botão pra voltar à fase atual.', go:'path'},
  ]},
  {v:3, date:'2026-10-04', title:'Ferramentas e jogos de cara nova', items:[
    {ico:'✏️', t:'Caderno', d:'Miniaturas nítidas, folha sobre a mesa, ícones novos e "✓ Salvo" no topo.', go:'notebook'},
    {ico:'🧮', t:'Calculadora', d:'Conta inteira com parênteses e ordem certa das operações, resultado enquanto digita e histórico.', go:'calculator'},
    {ico:'🔎', t:'Resolver questão', d:'Resolve equações com parênteses e frações, MMC, MDC, média e fatorial, com passo a passo em linha do tempo.', go:'solve'},
    {ico:'✖️', t:'Tabuada', d:'Estudar com dicas e bolinhas, Quadro de Pitágoras e Treinar com recorde.', go:'tabuada'},
    {ico:'⚔️', t:'Duelo a dois', d:'Cartão VS, placar entre vocês, tempo por conta e tipo de conta.', go:'duel'},
    {ico:'⚡', t:'Relâmpago', d:'Tipos de conta com recorde próprio, combo ×2 e a resposta certa quando você erra.', go:'lightning'},
    {ico:'🎤', t:'Quiz do Show', d:'Escolha os assuntos e use as ajudas 50:50, +10s e Pular. No fim, reveja todas as respostas.', go:'quizSetup'},
    {ico:'📝', t:'Simulado', d:'Modelos prontos, avisos de tempo e "Refazer as erradas" no resultado.', go:'examSetup'},
  ]},
  {v:2, date:'2026-10-04', title:'Login e certificado novos', items:[
    {ico:'👋', t:'Entrada mais fácil', d:'Contas em lista com cores, aviso de Caps Lock e "as senhas são iguais" no cadastro.'},
    {ico:'📜', t:'Certificado mais bonito', d:'Versões verde e roxa, selo, moldura e símbolos de matemática.', go:'certificates'},
    {ico:'🎬', t:'Pi, o apresentador', d:'"Luzes, câmera... show!"'},
  ]},
];
const NEWS_LATEST = NEWS[0].v;
const newsKey = ()=> `mathstudy-news-seen:${currentUserId()}`;
function newsSeen(){ try{ return Number(localStorage.getItem(newsKey())) || 0; }catch(e){ return NEWS_LATEST; } }
function markNewsSeen(){ try{ localStorage.setItem(newsKey(), String(NEWS_LATEST)); }catch(e){} }
function newsUnseen(){ const s = newsSeen(); return NEWS.filter(n=>n.v > s); }
let _newsShownThisRun = false;

function fmtNewsDate(d){ const [y,m,dd] = d.split('-'); return `${dd}/${m}/${y}`; }
function newsItemsHTML(items){
  return items.map((it,i)=>`<div class="nw-item"><span class="nw-ico">${it.ico}</span><div class="nw-txt"><b>${it.t}</b><p>${it.d}</p></div>${it.go ? `<button type="button" class="nw-go" data-i="${i}">Ver ›</button>` : ''}</div>`).join('');
}
function wireNewsGo(root, items, before){
  root.querySelectorAll('.nw-go').forEach(b=> b.onclick = ()=>{ const it = items[+b.dataset.i]; if(before) before(); markNewsSeen(); go(it.go); });
}

/* janela que aparece sozinha depois de uma atualização */
function showNewsSheet(){
  const list = newsUnseen();
  if(!list.length || _newsShownThisRun) return false;
  _newsShownThisRun = true;
  const items = list.flatMap(n=>n.items);
  const bg = document.createElement('div');
  bg.className = 'gm-modal-bg sheet';
  bg.innerHTML = `<div class="gm-modal nw-sheet" role="dialog" aria-label="Novidades">
      <div class="nw-hero"><span class="nw-confetti" aria-hidden="true">🎉</span><small>ATUALIZAÇÃO</small><h2>Novidades no Matemática Show!</h2><p>${list[0].title}${list.length>1 ? ` e mais ${list.length-1} atualização${list.length>2?'ões':''}` : ''}</p></div>
      <div class="nw-list">${newsItemsHTML(items)}</div>
      <button type="button" class="nw-ok">Entendi! 🚀</button>
      <button type="button" class="nw-all">Ver todas as novidades</button>
    </div>`;
  const close = ()=>{ markNewsSeen(); bg.remove(); const b = document.querySelector('.news-bell'); if(b) b.classList.remove('dot'); };
  wireNewsGo(bg, items, ()=> bg.remove());
  bg.querySelector('.nw-ok').onclick = close;
  bg.querySelector('.nw-all').onclick = ()=>{ close(); go('news'); };
  bg.addEventListener('click', e=>{ if(e.target===bg) close(); });
  document.body.appendChild(bg);
  playTones([523,659,784], 0.08, 'triangle', 0.06);
  return true;
}

/* sininho do topo do Início */
function newsBellButton(){
  const b = h(`<button class="auth-logout news-bell ${newsUnseen().length?'dot':''}" title="Novidades" aria-label="Novidades do app">🔔</button>`);
  b.onclick = ()=> go('news');
  return b;
}

/* tela com todas as novidades */
function newsScreen(){
  const wrap = document.createElement('div');
  wrap.appendChild(topbar('🔔 Novidades', true, ()=>go('home')));
  const c = h(`<div class="content nw-screen"></div>`);
  const unseen = new Set(newsUnseen().map(n=>n.v));
  c.appendChild(h(`<p class="nw-intro">Tudo o que mudou no app, das atualizações mais novas para as mais antigas.</p>`));
  NEWS.forEach(n=>{
    const card = h(`<div class="nw-card ${unseen.has(n.v)?'new':''}">
        <div class="nw-card-h"><div><b>${n.title}</b><small>${fmtNewsDate(n.date)}</small></div>${unseen.has(n.v) ? '<span class="nw-badge">NOVO</span>' : ''}</div>
        <div class="nw-list">${newsItemsHTML(n.items)}</div>
      </div>`);
    wireNewsGo(card, n.items);
    c.appendChild(card);
  });
  markNewsSeen();
  wrap.appendChild(c);
  return wrap;
}

/* o service worker trocou de versão com o app aberto: oferece recarregar */
(function watchAppUpdate(){
  if(!('serviceWorker' in navigator)) return;
  const hadController = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', ()=>{
    if(!hadController || document.querySelector('.upd-bar')) return;
    const bar = h(`<div class="upd-bar" role="status"><span>🎉 Saiu uma versão nova do app!</span><button type="button">Atualizar</button><button type="button" class="x" aria-label="Fechar">✕</button></div>`);
    bar.querySelector('button').onclick = ()=> location.reload();
    bar.querySelector('.x').onclick = ()=> bar.remove();
    document.body.appendChild(bar);
  });
})();
