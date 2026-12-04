/* =========================================================
   MAIS QUESTÕES — LOTE 3 (05/12/2026)
   Na Trilha, cada fase tem 5 perguntas; os níveis com só 2 ou 3 tipos de pergunta
   repetiam o mesmo tipo trocando só os números. Aqui entram 2 tipos novos em cada
   um desses níveis. Desafios do Dia de antes de 05/12/2026 são recriados sem este lote.
   Usa MQ_NOMES, mqReais, mqTry (mais-questoes.js) e mqT (mais-questoes-2.js) só na hora de gerar.
   ========================================================= */
const MAIS_QUESTOES_3 = {
  dinheiro:{
    medio:[
      ()=>{ const a=randInt(1,4), b=randInt(1,5), c=randInt(1,8), t=(5000*a+2000*b+25*c)/100;
        return mkSingle(`Num cofrinho há ${a} ${a>1?'notas':'nota'} de R$ 50, ${b} ${b>1?'notas':'nota'} de R$ 20 e ${c} ${c>1?'moedas':'moeda'} de R$ 0,25. Quantos reais há no cofrinho?`, t, [`Notas: ${a} × 50 + ${b} × 20 = ${50*a+20*b}.`, `Moedas: ${c} × 0,25 = ${String(c*25/100).replace('.',',')}.`, `Total: ${String(t).replace('.',',')} reais`]); },
      ()=>{ const p=randInt(3,9)*50, s=randInt(2,8)*10, sem=Math.ceil(p/s);
        return mkSingle(`${pick(MQ_NOMES)} quer comprar um tênis de R$ ${p} e guarda R$ ${s} por semana. Em quantas semanas, no mínimo, junta o dinheiro?`, sem, [`${p} ÷ ${s} = ${String(Math.round(p/s*100)/100).replace('.',',')}.`, p%s ? `Não dá exato: precisa de mais uma semana → ${sem} semanas` : `Dá exato: ${sem} semanas`]); },
    ],
  },
  decimais:{
    facil:[
      ()=>{ const a=randInt(11,95), b=randInt(1,a-1);
        return mkSingle(`${String(a/10).replace('.',',')} − ${String(b/10).replace('.',',')} = ?`, (a-b)/10, [`Alinhe as vírgulas e subtraia: ${a} − ${b} = ${a-b} décimos.`, `= ${String((a-b)/10).replace('.',',')}`]); },
      ()=>{ const c=randInt(105,995);
        return mkSingle(`Um lápis custa ${mqReais(c/100)}. Quanto custam 10 lápis? (em reais)`, c/10, [`Multiplicar por 10: a vírgula anda 1 casa pra direita.`, `${mqReais(c/100)} × 10 = ${mqReais(c/10)}`]); },
    ],
  },
  porcentagem:{
    facil:[
      ()=>{ const n=pick([20,40,60,80,100,120,200]), nm=pick(MQ_NOMES);
        return mkSingle(`${nm} tinha ${n} figurinhas e deu 25% delas pro irmão. Quantas figurinhas deu?`, n/4, [`25% é a quarta parte (1/4).`, `${n} ÷ 4 = ${n/4} figurinhas`]); },
      ()=>{ const n=pick([20,25,40,50]), a=randInt(1,n-1), pc=a*100/n;
        return mkSingle(`Numa turma de ${n} alunos, ${a} faltaram. Quantos por cento faltaram?`, pc, [`${a} de ${n}: ${a} ÷ ${n} = ${String(a/n).replace('.',',')}.`, `× 100 = ${String(pc).replace('.',',')}%`]); },
    ],
  },
  angulos:{
    medio:[
      ()=>{ const a=randInt(20,80);
        return mkSingle(`Dois ângulos são complementares (somam 90°). Um mede ${a}°. Quanto mede o outro? (em graus)`, 90-a, [`Complementares somam 90°.`, `90 − ${a} = ${90-a}°`]); },
      ()=>{ const n=pick([5,6,8,10,12]), s=(n-2)*180;
        return mkSingle(`Qual é a soma dos ângulos internos de um polígono de ${n} lados? (em graus)`, s, [`Soma = (n − 2) × 180°.`, `(${n} − 2) × 180 = ${s}°`]); },
    ],
  },
  mmcmdc:{
    facil:[
      ()=>{ const g=randInt(2,6), a=g*randInt(2,5), b=g*mqTry(()=>randInt(2,7), v=>gcd(v,a/g)===1 && v!==a/g);
        return mkSingle(`Qual é o maior número que divide ${a} e ${b} ao mesmo tempo?`, gcd(a,b), [`É o MDC de ${a} e ${b}.`, `MDC(${a}, ${b}) = ${gcd(a,b)}`]); },
      ()=>{ const [a,b]=pick([[2,5],[3,4],[4,6],[6,9],[4,10],[3,5]]);
        return mkSingle(`${pick(MQ_NOMES.slice(0,8))} vai ao clube a cada ${a} dias e ${pick(MQ_NOMES.slice(8))} a cada ${b} dias. Se foram juntos hoje, daqui a quantos dias vão juntos de novo?`, lcm(a,b), [`Procure o primeiro múltiplo comum: MMC(${a}, ${b}).`, `MMC(${a}, ${b}) = ${lcm(a,b)} dias`]); },
    ],
  },
  potenciacao:{
    facil:[
      ()=>{ const r=randInt(2,12);
        return mkSingle(`√${r*r} = ?`, r, [`Que número vezes ele mesmo dá ${r*r}?`, `${r} × ${r} = ${r*r} → √${r*r} = ${r}`]); },
      ()=>{ const n=randInt(2,9);
        return mkSingle(`Um quadrado tem ${n} cm de lado. Quantos quadradinhos de 1 cm² cabem nele?`, n*n, [`Área = lado²: ${n}² = ${n} × ${n}.`, `${n*n} quadradinhos`]); },
    ],
    dificil:[
      ()=>{ const r=randInt(2,6);
        return mkSingle(`∛${r*r*r} = ?`, r, [`Que número multiplicado 3 vezes por ele mesmo dá ${r*r*r}?`, `${r} × ${r} × ${r} = ${r*r*r} → ∛${r*r*r} = ${r}`]); },
      ()=>{ const a=randInt(2,5), b=randInt(2,4), c=randInt(2,4);
        return mkSingle(`Escreva como uma só potência de ${a} e diga o expoente: ${a}^${b} × ${a}^${c}`.replace(/\^(\d)/g,(m,d)=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]), b+c, [`Mesma base na multiplicação: some os expoentes.`, `${b} + ${c} = ${b+c}`]); },
    ],
  },
  estatistica:{
    facil:[
      ()=>{ const n=pick(MQ_NOMES), m=randInt(5,9), a=randInt(Math.max(1,m-3),Math.min(10,m+3)), b=randInt(Math.max(1,m-3),Math.min(10,m+3)), c=3*m-a-b;
        if(c<0 || c>10) return mkSingle(`${n} tirou 6, 7 e 8 nas provas. Qual foi a média?`, 7, [`6 + 7 + 8 = 21.`, `21 ÷ 3 = 7`]);
        return mkSingle(`${n} tirou ${a}, ${b} e ${c} nas provas. Qual foi a média?`, m, [`Some as notas: ${a} + ${b} + ${c} = ${3*m}.`, `Divida por 3: ${3*m} ÷ 3 = ${m}`]); },
      ()=>{ const v=Array.from({length:5},()=>randInt(1,30)).sort((a,b)=>a-b);
        return mkSingle(`Qual é a mediana de ${v.slice().sort(()=>Math.random()-.5).join(', ')}?`, v[2], [`Coloque em ordem: ${v.join(', ')}.`, `O do meio é ${v[2]}`]); },
    ],
    medio:[
      ()=>{ const v = mqTry(()=>{ const k=randInt(3,5), m=randInt(4,12), kn=Array.from({length:k},()=>randInt(1,20)); return {k,m,kn,u:m*(k+1)-kn.reduce((x,y)=>x+y,0)}; }, o=> o.u>=0 && o.u<=25) || {k:3,m:5,kn:[4,6,5],u:5};
        const {k,m,kn,u} = v, sk = kn.reduce((x,y)=>x+y,0);
        return mkSingle(`A média de ${k+1} números é ${m}. Os ${k} primeiros são ${kn.join(', ')}. Qual é o último?`, u, [`Soma total = média × quantidade = ${m} × ${k+1} = ${m*(k+1)}.`, `Soma dos conhecidos: ${sk}.`, `Último: ${m*(k+1)} − ${sk} = ${u}`]); },
      ()=>{ const v=Array.from({length:6},()=>randInt(1,20)).sort((a,b)=>a-b), m=(v[2]+v[3])/2;
        return mkSingle(`Qual é a mediana de ${v.slice().sort(()=>Math.random()-.5).join(', ')}?`, m, [`Em ordem: ${v.join(', ')}.`, `São 6 números: a mediana é a média dos dois do meio: (${v[2]} + ${v[3]}) ÷ 2 = ${String(m).replace('.',',')}`]); },
    ],
  },
  regra3comp:{
    medio:[
      ()=>{ const v = mqTry(()=>{ const p=randInt(2,6), d=randInt(2,8), m=10*randInt(2,20), p2=randInt(2,9), d2=randInt(2,10); return {p,d,m,p2,d2,r:m*p2*d2/(p*d)}; }, o=> Number.isInteger(o.r) && o.r!==o.m);
        const {p,d,m,p2,d2,r} = v;
        return mkSingle(`${p} pintores pintam ${m} m² de parede em ${d} dias. Quantos m² ${p2} pintores pintam em ${d2} dias?`, r, [`Mais pintores → mais parede; mais dias → mais parede (diretas).`, `m² = ${m} × ${p2}/${p} × ${d2}/${d}`, `= ${r} m²`]); },
      ()=>{ const v = mqTry(()=>{ const t=randInt(2,6), h=randInt(2,8), l=100*randInt(2,30), t2=randInt(2,8), h2=randInt(2,10); return {t,h,l,t2,h2,r:l*t2*h2/(t*h)}; }, o=> Number.isInteger(o.r));
        const {t,h,l,t2,h2,r} = v;
        return mkSingle(`${t} torneiras enchem ${l} litros em ${h} horas. Quantos litros ${t2} torneiras iguais enchem em ${h2} horas?`, r, [`Mais torneiras → mais litros; mais horas → mais litros.`, `litros = ${l} × ${t2}/${t} × ${h2}/${h}`, `= ${r} litros`]); },
    ],
  },
  padroes:{
    facil:[
      ()=>{ const a=randInt(1,20), r=randInt(2,9), n=pick(MQ_NOMES);
        return mkSingle(`${n} tinha ${a} figurinhas no 1º dia e ganha ${r} novas por dia. Quantas terá no 5º dia?`, a+4*r, [`A cada dia soma ${r}: ${a}, ${a+r}, ${a+2*r}, ${a+3*r}, …`, `No 5º dia: ${a} + 4 × ${r} = ${a+4*r}`]); },
      ()=>{ const a=randInt(1,4), r=pick([2,3]);
        return mkSingle(`Uma planta tem ${a} ${a>1?'folhas':'folha'} na 1ª semana e o número de folhas fica ${r===2?'duas':'três'} vezes maior a cada semana. Quantas folhas terá na 4ª semana?`, a*Math.pow(r,3), [`Semana a semana: ${[0,1,2,3].map(i=>a*Math.pow(r,i)).join(', ')}.`, `Na 4ª semana: ${a*Math.pow(r,3)} folhas`]); },
      ()=>{ const a=randInt(60,120), r=randInt(3,9);
        return mkSingle(`Um jogo começa com ${a} pontos de energia e perde ${r} a cada rodada. Com quantos pontos termina a 4ª rodada?`, a-4*r, [`A cada rodada tira ${r}: ${a} − 4 × ${r}.`, `${a} − ${4*r} = ${a-4*r}`]); },
    ],
    medio:[
      ()=>{ const n=randInt(5,15);
        return mkSingle(`Na sequência 1, 4, 9, 16, 25, …, qual é o ${n}º termo?`, n*n, [`São os quadrados: 1², 2², 3², …`, `O ${n}º termo é ${n}² = ${n*n}`]); },
      ()=>{ const n=randInt(4,12);
        return mkSingle(`Uma escada de cubinhos tem 1 cubo no 1º degrau, 2 no 2º, 3 no 3º, e assim por diante. Quantos cubos tem uma escada de ${n} degraus?`, n*(n+1)/2, [`Some 1 + 2 + … + ${n}.`, `Atalho: ${n} × ${n+1} ÷ 2 = ${n*(n+1)/2}`]); },
    ],
  },
  produtos:{
    facil:[
      ()=>{ const a=randInt(2,9), b=randInt(2,9), c=randInt(1,9);
        return mkSingle(`Colocando o fator comum em evidência: ${a*b}x + ${a*c} = ${a}(${b}x + ?). Qual número vai no lugar do ?`, c, [`Divida cada termo por ${a}.`, `${a*c} ÷ ${a} = ${c}`]); },
      ()=>{ const a=randInt(2,12);
        return mkSingle(`Desenvolvendo (x + ${a})(x − ${a}), qual é o termo sem x? (dê o número, com sinal)`, -a*a, [`(a + b)(a − b) = a² − b².`, `x² − ${a*a}: o termo é −${a*a}`]); },
    ],
  },
  sistemas:{
    facil:[
      ()=>{ const x=randInt(2,15), y=randInt(1,15);
        return mkXY(`x = ${x} e x + y = ${x+y}. Quanto valem x e y?`, x, y, [`Já sabemos x = ${x}.`, `${x} + y = ${x+y} → y = ${y}`]); },
      ()=>{ const a=randInt(3,12), b=randInt(1,a-1);
        return mkXY(`${pick(MQ_NOMES.slice(0,8))} tem x reais e ${pick(MQ_NOMES.slice(8))} tem y reais. Juntos têm R$ ${a+b} e o primeiro tem R$ ${a-b} a mais. Quanto tem cada um? (x é o primeiro)`, a, b, [`x + y = ${a+b} e x − y = ${a-b}.`, `Somando: 2x = ${2*a} → x = ${a}.`, `y = ${a+b} − ${a} = ${b}`]); },
    ],
    medio:[
      ()=>{ const x=randInt(1,9), y=randInt(1,9), a=randInt(2,4);
        return mkXY(`${a}x + y = ${a*x+y}\nx − y = ${x-y}`, x, y, [`Some as duas: ${a+1}x = ${a*x+y + x-y}.`, `x = ${x}.`, `${x} − y = ${x-y} → y = ${y}`]); },
      ()=>{ const c=randInt(2,9), p=randInt(2,9), pc=pick([3,4,5]), pp=pick([6,7,8,9]);
        return mkXY(`Na cantina, ${c+p} lanches custaram R$ ${c*pc+p*pp}: cada coxinha (x) custa R$ ${pc} e cada pastel (y), R$ ${pp}. Quantos de cada foram comprados?`, c, p, [`x + y = ${c+p} e ${pc}x + ${pp}y = ${c*pc+p*pp}.`, `Se todos fossem coxinhas: ${(c+p)*pc}. Sobram ${c*pc+p*pp - (c+p)*pc} → cada pastel custa ${pp-pc} a mais.`, `y = ${p*(pp-pc)} ÷ ${pp-pc} = ${p}; x = ${c}`]); },
    ],
  },
  semelhanca:{
    facil:[
      ()=>{ const [a,b,c]=pick([[3,4,5],[6,8,10],[5,12,13],[9,12,15],[8,15,17]]);
        return mkSingle(`Uma escada de ${c} m encosta num muro com o pé a ${a} m da parede. A que altura ela toca o muro? (em m)`, b, [`Pitágoras: altura² + ${a}² = ${c}².`, `altura² = ${c*c} − ${a*a} = ${b*b} → altura = ${b} m`]); },
      ()=>{ const k=randInt(2,4), a=randInt(2,9);
        return mkSingle(`Numa foto ampliada ${k} vezes, um lado que media ${a} cm passa a medir quanto? (em cm)`, a*k, [`Ampliar ${k} vezes multiplica as medidas por ${k}.`, `${a} × ${k} = ${a*k} cm`]); },
    ],
    medio:[
      ()=>{ const k=randInt(2,5), a=randInt(2,6), b=randInt(2,6);
        return mkSingle(`Dois retângulos são semelhantes. O menor mede ${a} cm × ${b} cm e o maior tem o lado correspondente a ${a} cm medindo ${a*k} cm. Qual é a área do maior? (em cm²)`, a*k*b*k, [`Razão de semelhança: ${a*k} ÷ ${a} = ${k}.`, `O maior mede ${a*k} × ${b*k}.`, `Área: ${a*k*b*k} cm²`]); },
      ()=>{ const [a,b,c]=pick([[6,8,10],[9,12,15],[5,12,13],[12,16,20]]);
        return mkSingle(`Um terreno retangular mede ${a} m por ${b} m. Quanto mede a diagonal? (em m)`, c, [`A diagonal é a hipotenusa: d² = ${a}² + ${b}².`, `d² = ${a*a} + ${b*b} = ${c*c} → d = ${c} m`]); },
    ],
    dificil:[
      ()=>{ const s=randInt(2,8), k=randInt(2,4), som=s*k*randInt(2,4);
        return mkSingle(`Um poste projeta uma sombra de ${som} m. No mesmo instante, uma vara de ${s} m projeta sombra de ${s*k} m. Qual é a altura do poste? (em m)`, som/k, [`Os triângulos são semelhantes: altura/sombra é igual nos dois.`, `${s}/${s*k} = h/${som} → h = ${som} ÷ ${k} = ${som/k} m`]); },
      ()=>{ const [a,b,c]=pick([[3,4,5],[6,8,10],[5,12,13],[9,12,15]]), h=a*b/c;
        return mkSingle(`Num triângulo retângulo de catetos ${a} e ${b}, qual é a altura relativa à hipotenusa? (até 2 casas)`, Math.round(h*100)/100, [`Hipotenusa: ${c}.`, `Área de dois jeitos: ${a} × ${b} = ${c} × h.`, `h = ${a*b} ÷ ${c} = ${String(Math.round(h*100)/100).replace('.',',')}`]); },
    ],
  },
  logica:{
    medio:[
      ()=>{ const n=randInt(4,8);
        return mkSingle(`Num campeonato com ${n} times, cada time joga uma vez contra cada um dos outros. Quantos jogos são?`, n*(n-1)/2, [`Cada par de times faz 1 jogo: C(${n}, 2).`, `${n} × ${n-1} ÷ 2 = ${n*(n-1)/2}`]); },
      ()=>{ const k=randInt(3,7);
        return mkSingle(`Numa sala há ${k*12+1} pessoas. No mínimo, quantas fazem aniversário no mesmo mês?`, k+1, [`Casa dos pombos: 12 meses ("casas") e ${k*12+1} pessoas.`, `${k*12+1} ÷ 12 = ${k} e sobra 1 → algum mês tem pelo menos ${k+1}`]); },
    ],
  },
  conjuntos:{
    facil:[
      ()=>{ const n=randInt(2,9);
        return mkSingle(`Qual é o oposto (simétrico) de ${n}?`, -n, [`O oposto tem o mesmo tamanho e sinal contrário.`, `Oposto de ${n} é −${n}`]); },
      ()=>{ const a=randInt(4,12), b=randInt(4,12), i=randInt(1,Math.min(a,b)-1);
        return mkSingle(`A tem ${a} elementos, B tem ${b} e os dois têm ${i} em comum. Quantos elementos tem A ∩ B?`, i, [`A ∩ B são os elementos que estão nos dois ao mesmo tempo.`, `n(A ∩ B) = ${i}`]); },
    ],
    dificil:[
      ()=>{ const d=randInt(1,8);
        return mkFrac(`Escreva a dízima 0,${d}${d}${d}… como fração.`, d, 9, [`Um algarismo repetindo: o número sobre 9.`, `0,${d}${d}${d}… = ${d}/9${gcd(d,9)>1?' = '+fracStr(d,9):''}`]); },
      ()=>{ const a=randInt(10,25), b=randInt(10,25), i=randInt(3,9), n=a+b-i+randInt(2,10);
        return mkSingle(`Numa pesquisa com ${n} pessoas, ${a} leem jornal, ${b} leem revista e ${i} leem os dois. Quantas não leem nenhum dos dois?`, n-(a+b-i), [`Leem pelo menos um: ${a} + ${b} − ${i} = ${a+b-i}.`, `Nenhum: ${n} − ${a+b-i} = ${n-(a+b-i)}`]); },
    ],
  },
  modular:{
    facil:[
      ()=>{ const a=randInt(-9,-1), b=randInt(1,9);
        return mkSingle(`Quanto vale |${a}| × ${b}?`.replace('-','−'), -a*b, [`|${a}| = ${-a}.`.replace('-','−'), `${-a} × ${b} = ${-a*b}`]); },
      ()=>{ const n=randInt(2,9);
        return mkSingle(`Se f(x) = |x|, quanto vale f(−${n}) + f(${n})?`, 2*n, [`|−${n}| = ${n} e |${n}| = ${n}.`, `${n} + ${n} = ${2*n}`]); },
    ],
  },
  exponencial:{
    facil:[
      ()=>{ const [b,x]=pick([[3,2],[3,3],[5,2],[4,2],[10,3],[2,5]]);
        return mkSingle(`Resolva: ${b}ˣ = ${Math.pow(b,x)}`, x, [`Escreva ${Math.pow(b,x)} como potência de ${b}.`, `${Math.pow(b,x)} = ${b}^${x} → x = ${x}`.replace(/\^(\d)/,(m,d)=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d])]); },
      ()=>{ const v=pick([1000,2000,4000,8000]), n=randInt(1,3);
        return mkSingle(`Um carro de R$ ${v*10} perde metade do valor a cada 5 anos. Quanto vale depois de ${5*n} anos? (em reais)`, v*10/Math.pow(2,n), [`Em ${5*n} anos o valor cai pela metade ${n} ${n>1?'vezes':'vez'}.`, `${v*10} ÷ ${Math.pow(2,n)} = ${v*10/Math.pow(2,n)} reais`]); },
    ],
    dificil:[
      ()=>{ const x=randInt(1,4), sup=n=>String(n).split('').map(d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).join('');
        return mkSingle(`Resolva: 4ˣ = ${Math.pow(2,2*x)} (dica: escreva tudo como potência de 2)`, x, [`4ˣ = 2²ˣ e ${Math.pow(2,2*x)} = 2${sup(2*x)}.`, `2x = ${2*x} → x = ${x}`]); },
    ],
  },
  functrig:{
    dificil:[
      ()=>{ const a=randInt(1,5), b=randInt(1,4);
        return mkSingle(`Quantos números inteiros há na imagem de f(x) = ${a} + ${b}·sen x?`, 2*b+1, [`sen x vai de −1 a 1: f vai de ${a-b} a ${a+b}.`, `Inteiros de ${a-b} até ${a+b}: ${2*b+1}`]); },
      ()=>{ const b=randInt(2,6);
        return mkSingle(`Qual é a amplitude (metade da distância entre máximo e mínimo) de f(x) = 1 + ${b}·cos(2x)?`, b, [`Máximo: 1 + ${b} = ${1+b}. Mínimo: 1 − ${b} = ${1-b}.`, `Amplitude: (${1+b} − (${1-b})) ÷ 2 = ${b}`]); },
    ],
  },
  pa:{
    facil:[
      ()=>{ const a=randInt(1,15), r=randInt(2,8), n=randInt(5,10);
        return mkSingle(`Na PA (${a}, ${a+r}, ${a+2*r}, …), qual é o ${n}º termo?`, a+(n-1)*r, [`aₙ = a₁ + (n − 1)·r.`, `${a} + ${n-1} × ${r} = ${a+(n-1)*r}`]); },
      ()=>{ const a=randInt(2,20), r=randInt(2,6);
        return mkSingle(`${pick(MQ_NOMES)} guardou R$ ${a} na 1ª semana e, a cada semana, R$ ${r} a mais que na anterior. Quanto guardou na 6ª semana?`, a+5*r, [`É uma PA de razão ${r}.`, `a₆ = ${a} + 5 × ${r} = ${a+5*r} reais`]); },
    ],
    medio:[
      ()=>{ const n=randInt(10,50);
        return mkSingle(`Quanto vale a soma 1 + 2 + 3 + … + ${n}?`, n*(n+1)/2, [`Soma da PA: (primeiro + último) × quantidade ÷ 2.`, `(1 + ${n}) × ${n} ÷ 2 = ${n*(n+1)/2}`]); },
      ()=>{ const a=randInt(1,10), r=randInt(2,5), n=pick([4,6,8,10]), an=a+(n-1)*r;
        return mkSingle(`Qual é a soma dos ${n} primeiros termos da PA (${a}, ${a+r}, ${a+2*r}, …)?`, (a+an)*n/2, [`Último termo: a${n<10?'₀₁₂₃₄₅₆₇₈₉'[n]:'₁₀'} = ${a} + ${n-1} × ${r} = ${an}.`, `S = (${a} + ${an}) × ${n} ÷ 2 = ${(a+an)*n/2}`]); },
    ],
  },
  pg:{
    facil:[
      ()=>{ const a=randInt(1,5), q=pick([2,3]);
        return mkSingle(`Qual é o 5º termo da PG (${a}, ${a*q}, ${a*q*q}, …)?`, a*Math.pow(q,4), [`Cada termo é o anterior × ${q}.`, `${a*q*q} × ${q} × ${q} = ${a*Math.pow(q,4)}`]); },
      ()=>{ const d=randInt(1,5);
        return mkSingle(`Uma notícia é contada pra 2 pessoas no 1º dia; cada pessoa conta pra 2 novas no dia seguinte. Quantas pessoas novas ficam sabendo no ${d+1}º dia?`, Math.pow(2,d+1), [`É uma PG de razão 2: 2, 4, 8, …`, `No ${d+1}º dia: 2^${d+1} = ${Math.pow(2,d+1)}`.replace(/\^(\d)/,(m,x)=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[x])]); },
      ()=>{ const a=pick([64,81,128,243,256]), q = a%3===0 ? 3 : 2;
        return mkFrac(`Qual é a razão da PG (${a}, ${a/q}, ${a/q/q}, …)? (responda em fração)`, 1, q, [`Divida um termo pelo anterior: ${a/q} ÷ ${a}.`, `Razão = 1/${q}`]); },
    ],
    medio:[
      ()=>{ const a=randInt(1,5), q=pick([2,3]), n=randInt(4,6);
        return mkSingle(`Numa PG, a₁ = ${a} e a razão é ${q}. Qual é o ${n}º termo?`, a*Math.pow(q,n-1), [`aₙ = a₁ · q^(n − 1).`, `${a} × ${q}^${n-1} = ${a} × ${Math.pow(q,n-1)} = ${a*Math.pow(q,n-1)}`]); },
      ()=>{ const c=pick([100,200,500]), n=randInt(2,5);
        return mkSingle(`Uma cultura começa com ${c} bactérias e dobra a cada hora. Quantas haverá depois de ${n} horas?`, c*Math.pow(2,n), [`PG de razão 2: cada hora multiplica por 2.`, `${c} × 2^${n} = ${c} × ${Math.pow(2,n)} = ${c*Math.pow(2,n)}`]); },
    ],
    dificil:[
      ()=>{ const a=pick([2,4,6,8,10,12]), q=pick([2,3,4]);
        return mkSingle(`Quanto vale a soma infinita ${a} + ${a}/${q} + ${a}/${q*q} + …? (até 2 casas)`, Math.round(a*q/(q-1)*100)/100, [`S = a₁ ÷ (1 − q), com q = 1/${q}.`, `${a} ÷ (1 − 1/${q}) = ${a} × ${q}/${q-1} = ${String(Math.round(a*q/(q-1)*100)/100).replace('.',',')}`]); },
      ()=>{ const a=randInt(1,4), n=randInt(4,7), s=a*(Math.pow(2,n)-1);
        return mkSingle(`Qual é a soma dos ${n} primeiros termos da PG (${a}, ${2*a}, ${4*a}, …)?`, s, [`Sₙ = a₁ · (qⁿ − 1) ÷ (q − 1), com q = 2.`, `${a} × (${Math.pow(2,n)} − 1) ÷ 1 = ${s}`]); },
    ],
  },
  analitica:{
    facil:[
      ()=>{ const x1=randInt(-6,6), y1=randInt(-6,6), x2=x1+2*randInt(-4,4)||x1+2, y2=y1+2*randInt(-4,4);
        return mkSingle(`Qual é a coordenada y do ponto médio entre A(${x1}, ${y1}) e B(${x2}, ${y2})?`, (y1+y2)/2, [`y do ponto médio = (y₁ + y₂) ÷ 2.`, `(${y1} + ${y2}) ÷ 2 = ${(y1+y2)/2}`]); },
      ()=>{ const a=randInt(-5,5)||2, b=randInt(-9,9), x=randInt(-4,4);
        return mkSingle(`O ponto (${x}, k) está na reta y = ${a===1?'':a===-1?'−':a}x${mqT(b,'')}. Quanto vale k?`, a*x+b, [`Troque x por ${x}.`, `k = ${a} · ${x}${mqT(b,'')} = ${a*x+b}`]); },
    ],
    medio:[
      ()=>{ const m=randInt(-4,4)||1, b=randInt(-8,8);
        return mkSingle(`Qual é o coeficiente angular de uma reta paralela a y = ${m===1?'':m===-1?'−':m}x${mqT(b,'')}?`, m, [`Retas paralelas têm o mesmo coeficiente angular.`, `m = ${m}`]); },
      ()=>{ const m=pick([2,3,4,5]);
        return mkFrac(`A reta r tem coeficiente angular ${m}. Qual é o coeficiente angular de uma reta perpendicular a ela? (responda em fração)`, -1, m, [`Perpendiculares: m₁ · m₂ = −1.`, `m₂ = −1/${m}`]); },
    ],
  },
  conicas:{
    medio:[
      ()=>{ const a=randInt(-6,6), b=randInt(-6,6), r=randInt(2,9);
        return mkSingle(`A circunferência tem centro (${a}, ${b}) e raio ${r}. Na equação (x − a)² + (y − b)² = R, quanto vale R?`, r*r, [`R é o raio ao quadrado.`, `${r}² = ${r*r}`]); },
      ()=>{ const p=randInt(1,8);
        return mkSingle(`A parábola y² = ${4*p}x tem foco no ponto (p, 0). Quanto vale p?`, p, [`Na forma y² = 4px, compare: 4p = ${4*p}.`, `p = ${p}`]); },
    ],
    dificil:[
      ()=>{ const [a,b,c]=pick([[5,4,3],[10,8,6],[13,12,5],[13,5,12],[17,15,8]]);
        return mkSingle(`Qual é o comprimento do eixo maior da elipse x²/${a*a} + y²/${b*b} = 1?`, 2*a, [`a² = ${a*a} → a = ${a}.`, `Eixo maior = 2a = ${2*a}`]); },
      ()=>{ const [a,b,c]=pick([[3,4,5],[6,8,10],[5,12,13],[8,6,10]]);
        return mkFrac(`Qual é a excentricidade da hipérbole x²/${a*a} − y²/${b*b} = 1? (responda em fração)`, c, a, [`Na hipérbole: c² = a² + b² = ${a*a} + ${b*b} = ${c*c} → c = ${c}.`, `e = c/a = ${fracStr(c,a)}`]); },
    ],
  },
  trigret:{
    medio:[
      ()=>{ const c=randInt(2,15);
        return mkSingle(`Num triângulo retângulo, um ângulo agudo mede 45° e um cateto mede ${c} cm. Quanto mede o outro cateto? (em cm)`, c, [`Com 45°, tg 45° = 1: os dois catetos são iguais.`, `${c} cm`]); },
      ()=>{ const h=2*randInt(2,12);
        return mkSingle(`Uma pipa está presa por uma linha de ${h} m que faz 30° com o chão. Qual é a altura da pipa? (em m)`, h/2, [`Altura = cateto oposto a 30°: sen 30° = 1/2.`, `${h} × 1/2 = ${h/2} m`]); },
    ],
  },
  ciclo:{
    dificil:[
      ()=>{ const k=randInt(1,3), a=randInt(1,35)*10;
        return mkSingle(`Qual é a menor determinação positiva (entre 0° e 360°) do arco de ${a+360*k}°?`, a, [`Tire voltas completas (360°).`, `${a+360*k} − ${360*k} = ${a}°`]); },
      ()=>{ const [r,g]=pick([['π/6',30],['π/4',45],['π/3',60],['π/2',90],['2π/3',120],['3π/4',135],['5π/6',150],['3π/2',270]]);
        return mkSingle(`Quanto mede, em graus, o arco de ${r} rad?`, g, [`π rad = 180°.`, `${r} = ${g}°`]); },
    ],
  },
  identidades:{
    medio:[
      ()=>{ const [a,b,c]=pick([[3,4,5],[5,12,13],[8,15,17],[7,24,25]]);
        return mkFrac(`Se sen x = ${a}/${c} e cos x = ${b}/${c}, quanto vale cotg x?`, b, a, [`cotg x = cos x ÷ sen x.`, `(${b}/${c}) ÷ (${a}/${c}) = ${b}/${a}`]); },
      ()=>{ const [a,b,c]=pick([[3,4,5],[5,12,13],[8,15,17]]);
        return mkSingle(`Se sen x = ${a}/${c} e cos x = ${b}/${c}, quanto vale sen²x + cos²x?`, 1, [`É a relação fundamental: sempre dá 1.`, `${a*a}/${c*c} + ${b*b}/${c*c} = ${c*c}/${c*c} = 1`]); },
    ],
  },
  leis:{
    facil:[
      ()=>{ const a=randInt(20,70);
        return mkSingle(`Num triângulo isósceles, os ângulos da base medem ${a}° cada. Quanto mede o terceiro ângulo? (em graus)`, 180-2*a, [`Soma dos ângulos: 180°.`, `180 − 2 × ${a} = ${180-2*a}°`]); },
      ()=>{ const a=randInt(2,12);
        return mkSingle(`Num triângulo, o lado oposto a 30° mede ${a} cm. Pela lei dos senos, quanto vale a/sen A? (em cm)`, 2*a, [`sen 30° = 1/2.`, `${a} ÷ 1/2 = ${2*a}`]); },
    ],
    medio:[
      ()=>{ const a=2*randInt(2,10), b=randInt(2,10);
        return mkSingle(`Dois lados de um triângulo medem ${a} cm e ${b} cm e formam um ângulo de 30°. Qual é a área? (em cm²)`, a*b/4, [`Área = (1/2) · a · b · sen 30°.`, `(1/2) × ${a} × ${b} × 1/2 = ${String(a*b/4).replace('.',',')} cm²`]); },
      ()=>{ const R=randInt(2,10);
        return mkSingle(`Num triângulo inscrito numa circunferência de raio ${R} cm, um ângulo mede 30°. Quanto mede o lado oposto a ele? (em cm)`, R, [`Lei dos senos: a/sen A = 2R.`, `a = 2 × ${R} × 1/2 = ${R} cm`]); },
    ],
    dificil:[
      ()=>{ const a=2*randInt(2,8), b=randInt(2,9);
        return mkSingle(`Dois lados de um triângulo medem ${a} cm e ${b} cm e formam um ângulo de 150°. Qual é a área? (em cm²)`, a*b/4, [`Área = (1/2) · a · b · sen 150°, e sen 150° = sen 30° = 1/2.`, `(1/2) × ${a} × ${b} × 1/2 = ${String(a*b/4).replace('.',',')} cm²`]); },
      ()=>{ const k=randInt(2,9);
        return mkSingle(`Num triângulo, o ângulo A mede 30° e o ângulo B mede 90°. O lado oposto a A mede ${k} cm. Quanto mede o lado oposto a B? (em cm)`, 2*k, [`Lei dos senos: a/sen A = b/sen B.`, `${k} ÷ (1/2) = b ÷ 1 → b = ${2*k} cm`]); },
    ],
  },
  condicional:{
    medio:[
      ()=>{ const t=randInt(20,40), f=randInt(5,t-5), fa=randInt(1,f-1);
        return mkFrac(`Numa escola, ${f} de ${t} alunos jogam futebol, e ${fa} desses também jogam vôlei. Sorteando um aluno que joga futebol, qual é a probabilidade de ele jogar vôlei também?`, fa, f, [`Sabendo que joga futebol, o total é ${f}.`, `${fa}/${f}${gcd(fa,f)>1?' = '+fracStr(fa,f):''}`]); },
      ()=>{ const r=randInt(2,6), a=randInt(2,6);
        return mkFrac(`Uma caixa tem ${r} bombons de morango e ${a} de chocolate. ${pick(MQ_NOMES)} comeu um de chocolate. Tirando outro, qual é a probabilidade de ser de morango?`, r, r+a-1, [`Sobraram ${r} de morango num total de ${r+a-1}.`, `${r}/${r+a-1}${gcd(r,r+a-1)>1?' = '+fracStr(r,r+a-1):''}`]); },
    ],
  },
  dispersao:{
    facil:[
      ()=>{ const m=randInt(5,20), d=randInt(1,4);
        return mkSingle(`Os dados ${m-d}, ${m}, ${m+d} têm média ${m}. Qual é o maior desvio (distância de um valor até a média)?`, d, [`Distâncias até ${m}: ${d}, 0 e ${d}.`, `O maior desvio é ${d}`]); },
      ()=>{ const m=randInt(5,20), d=randInt(1,6);
        return mkSingle(`Qual é a variância dos dados ${m-d} e ${m+d}?`, d*d, [`Média: ${m}. Os dois ficam a ${d} da média.`, `Variância = (${d}² + ${d}²) ÷ 2 = ${d*d}`]); },
    ],
  },
  juros:{
    facil:[
      ()=>{ const C=100*randInt(2,20), i=randInt(1,5);
        return mkSingle(`Quanto rende, em 1 mês, um capital de R$ ${C} a ${i}% ao mês? (em reais)`, C*i/100, [`${i}% de ${C}.`, `${C} × ${i} ÷ 100 = ${C*i/100} reais`]); },
      ()=>{ const C=100*randInt(2,20), i=randInt(1,5), t=randInt(2,6);
        return mkSingle(`Um empréstimo de R$ ${C} cobra juros simples de ${i}% ao mês. Quanto se paga de juros em ${t} meses? (em reais)`, C*i*t/100, [`Por mês: ${i}% de ${C} = ${C*i/100}.`, `${t} meses: ${C*i/100} × ${t} = ${C*i*t/100} reais`]); },
    ],
  },
  parcelamento:{
    facil:[
      ()=>{ const n=pick([2,3,4,5,10]), p=randInt(20,150);
        return mkSingle(`Uma compra foi parcelada em ${n} vezes de R$ ${p}. Qual é o valor total? (em reais)`, n*p, [`${n} parcelas iguais: multiplique.`, `${n} × ${p} = ${n*p} reais`]); },
      ()=>{ const V=10*randInt(20,100), E=10*randInt(5,Math.floor(V/20));
        return mkSingle(`Um produto de R$ ${V} foi comprado com R$ ${E} de entrada. Quanto falta pagar? (em reais)`, V-E, [`Falta = preço − entrada.`, `${V} − ${E} = ${V-E} reais`]); },
    ],
    medio:[
      ()=>{ const v = mqTry(()=>{ const V=100*randInt(5,30), E=100*randInt(1,4), n=pick([2,3,4,5,6,8,10]); return {V,E,n,r:(V-E)/n}; }, o=> o.E<o.V && Number.isInteger(o.r));
        const {V,E,n,r} = v;
        return mkSingle(`Uma moto de R$ ${V} foi comprada com R$ ${E} de entrada e o resto em ${n} parcelas iguais sem juros. Qual é o valor de cada parcela? (em reais)`, r, [`Resto: ${V} − ${E} = ${V-E}.`, `${V-E} ÷ ${n} = ${r} reais`]); },
      ()=>{ const p=randInt(50,300), n=pick([3,4,5,6]), d=pick([5,10,15]), V=n*p, av=V*(100-d)/100;
        return mkSingle(`Um curso custa ${n} parcelas de R$ ${p} ou à vista com ${d}% de desconto sobre o total. Quanto custa à vista? (em reais)`, av, [`Total parcelado: ${n} × ${p} = ${V}.`, `Com ${d}% de desconto: ${V} × ${(100-d)/100} = ${av} reais`.replace(/(\d)\.(\d)/g,'$1,$2')]); },
    ],
    dificil:[
      ()=>{ const V=100*randInt(5,20), i=pick([2,5,10]), J=V*i/100;
        return mkSingle(`Um produto de R$ ${V} à vista pode ser pago em 1 parcela de R$ ${V+J} um mês depois. Qual é a taxa de juros desse mês? (em %)`, i, [`Juros: ${V+J} − ${V} = ${J}.`, `${J} ÷ ${V} = ${i/100} = ${i}%`.replace(/(\d)\.(\d)/g,'$1,$2')]); },
      ()=>{ const p=randInt(80,400), n=pick([6,10,12]), V=n*p-10*randInt(5,30), j=n*p-V;
        return mkSingle(`Uma geladeira custa R$ ${V} à vista ou ${n}x de R$ ${p}. Quantos por cento a mais paga quem parcela? (até 2 casas)`, Math.round(j/V*10000)/100, [`A mais: ${n*p} − ${V} = ${j}.`, `${j} ÷ ${V} × 100 ≈ ${String(Math.round(j/V*10000)/100).replace('.',',')}%`]); },
    ],
  },
  descontos:{
    facil:[
      ()=>{ const p=10*randInt(3,40), d=pick([10,20,30,40]);
        return mkSingle(`Uma calça de R$ ${p} está com ${d}% de desconto. De quantos reais é o desconto?`, p*d/100, [`${d}% de ${p}: ${p} × ${d} ÷ 100.`, `= ${p*d/100} reais`]); },
      ()=>{ const p=20*randInt(2,30), a=pick([10,20,25,50]);
        return mkSingle(`Um produto de R$ ${p} teve aumento de ${a}%. Quanto passou a custar? (em reais)`, p*(100+a)/100, [`Aumento: ${a}% de ${p} = ${p*a/100}.`, `${p} + ${p*a/100} = ${p*(100+a)/100} reais`]); },
    ],
    dificil:[
      ()=>{ const a=pick([10,20,25,50]), p=100*randInt(2,10), sobe=p*(100+a)/100, b=Math.round(a/(100+a)*10000)/100;
        return mkSingle(`Um produto subiu ${a}% e foi pra R$ ${sobe}. De quantos por cento deve ser o desconto pra voltar a R$ ${p}? (até 2 casas)`, b, [`Desconto de ${sobe - p} sobre ${sobe}.`, `${sobe-p} ÷ ${sobe} × 100 ≈ ${String(b).replace('.',',')}%`]); },
      ()=>{ const p=100*randInt(2,15), a=pick([10,20,30]), d=pick([10,20,30]), f=p*(100+a)*(100-d)/10000;
        return mkSingle(`Um produto de R$ ${p} teve aumento de ${a}% e, depois, desconto de ${d}%. Qual é o preço final? (em reais)`, f, [`× ${String((100+a)/100).replace('.',',')} e depois × ${String((100-d)/100).replace('.',',')}.`, `${p} × ${String((100+a)/100).replace('.',',')} × ${String((100-d)/100).replace('.',',')} = ${String(f).replace('.',',')} reais`]); },
    ],
  },
  inflacao:{
    facil:[
      ()=>{ const p=10*randInt(5,50), i=pick([5,10,20,25]);
        return mkSingle(`Com inflação de ${i}%, quantos reais a mais custa um produto de R$ ${p}?`, p*i/100, [`${i}% de ${p}.`, `${p} × ${i} ÷ 100 = ${String(p*i/100).replace('.',',')} reais`]); },
      ()=>{ const a=10*randInt(5,30), i=pick([10,20,25,50]), b=a*(100+i)/100;
        return mkSingle(`O preço de um produto foi de R$ ${a} para R$ ${b}. Qual foi o aumento (em %)?`, i, [`Aumento: ${b} − ${a} = ${b-a}.`, `${b-a} ÷ ${a} × 100 = ${i}%`]); },
    ],
    medio:[
      ()=>{ const [i,p]=pick([[25,20],[100,50],[50,33.33],[20,16.67],[10,9.09]]);
        return mkSingle(`Com uma inflação de ${i}%, quanto o dinheiro perde de poder de compra? (em %, até 2 casas)`, p, [`Perda = inflação ÷ (100 + inflação) × 100.`, `${i} ÷ ${100+i} × 100 ≈ ${String(p).replace('.',',')}%`]); },
      ()=>{ const s=100*randInt(10,40), i=pick([5,10,20]);
        return mkSingle(`Um salário de R$ ${s} precisa acompanhar uma inflação de ${i}%. Qual deve ser o novo salário? (em reais)`, s*(100+i)/100, [`${i}% de ${s} = ${s*i/100}.`, `${s} + ${s*i/100} = ${s*(100+i)/100} reais`]); },
    ],
    dificil:[
      ()=>{ const [a,b,c]=pick([[10,10,21],[10,20,32],[20,20,44],[10,30,43],[20,30,56],[50,20,80]]);
        return mkSingle(`A inflação foi de ${a}% num ano e ${b}% no seguinte. Um salário que subiu ${c}% nesses dois anos teve ganho real de quantos %?`, 0, [`Inflação acumulada: ${String((100+a)/100).replace('.',',')} × ${String((100+b)/100).replace('.',',')} = ${String((100+c)/100).replace('.',',')} → ${c}%.`, `O salário subiu exatamente ${c}%: ganho real de 0%`]); },
      ()=>{ const r=pick([10,20]), i=pick([10,20]), s=(100+r)*(100+i)/100-100;
        return mkSingle(`Para ter ganho real de ${r}% num ano com inflação de ${i}%, de quantos % deve ser o aumento do salário?`, s, [`(1 + aumento) = (1 + ganho real) × (1 + inflação).`, `${String((100+r)/100).replace('.',',')} × ${String((100+i)/100).replace('.',',')} = ${String((100+s)/100).replace('.',',')} → ${s}%`]); },
    ],
  },
  determinantes:{
    facil:[
      ()=>{ const a=randInt(1,6), b=randInt(1,6), k=randInt(2,4);
        return mkSingle(`Uma matriz 2×2 tem a 2ª linha igual à 1ª multiplicada por ${k}: (${a}, ${b}) e (${a*k}, ${b*k}). Quanto vale o determinante?`, 0, [`det = ${a} × ${b*k} − ${b} × ${a*k} = ${a*b*k} − ${a*b*k}.`, `= 0 (linhas proporcionais dão determinante zero)`]); },
      ()=>{ const a=randInt(-5,6), b=randInt(-5,6), c=randInt(-5,6), d=randInt(-5,6);
        return mkSingle(`Qual é o determinante da matriz com linhas (${a}, ${b}) e (${c}, ${d})?`.replace(/-/g,'−'), a*d-b*c, [`det = a·d − b·c.`, `${a} × ${d} − ${b} × ${c} = ${a*d} − ${b*c} = ${a*d-b*c}`.replace(/(^|[\s(=:])-(\d)/g,'$1−$2')]); },
    ],
    medio:[
      ()=>{ const d=randInt(-6,6)||3, k=randInt(2,3);
        return mkSingle(`Uma matriz 3×3 tem det A = ${d}. Quanto vale det(${k}A)?`.replace('-','−'), Math.pow(k,3)*d, [`Em 3×3, multiplicar a matriz por ${k} multiplica o det por ${k}³ = ${Math.pow(k,3)}.`, `${Math.pow(k,3)} × ${d} = ${Math.pow(k,3)*d}`.replace(/(^|[\s(=:])-(\d)/g,'$1−$2')]); },
      ()=>{ const d=randInt(-9,9)||4;
        return mkSingle(`det A = ${d}. Trocando duas linhas de lugar, quanto passa a valer o determinante?`.replace('-','−'), -d, [`Trocar duas linhas troca o sinal do determinante.`, `${-d}`.replace('-','−')]); },
    ],
    dificil:[
      ()=>{ const d=randInt(2,6), e=randInt(-4,5)||2;
        return mkSingle(`det A = ${d} e det B = ${e}. Quanto vale det(A · B · A)?`.replace(/= -(\d)/,'= −$1'), d*d*e, [`det(A·B·A) = det A · det B · det A.`, `${d} × ${e} × ${d} = ${d*d*e}`.replace(/(^|[\s(=:])-(\d)/g,'$1−$2')]); },
      ()=>{ const a=randInt(1,5), b=randInt(1,5), c=randInt(1,5);
        return mkSingle(`Qual é o determinante da matriz 3×3 que tem ${a}, ${b} e ${c} na diagonal principal e zero em todo o resto?`, a*b*c, [`Matriz diagonal: o determinante é o produto da diagonal.`, `${a} × ${b} × ${c} = ${a*b*c}`]); },
    ],
  },
  sistlin:{
    facil:[
      ()=>{ const x=randInt(1,10), y=randInt(1,10);
        return mkSingle(`Se x = ${x} e 2x + y = ${2*x+y}, quanto vale y?`, y, [`Troque x por ${x}: ${2*x} + y = ${2*x+y}.`, `y = ${y}`]); },
      ()=>{ const a=randInt(2,9), b=randInt(2,9), c=randInt(2,9);
        return mkSingle(`Três caixas pesam juntas ${a+b+c} kg. A 1ª pesa ${a} kg e a 2ª pesa ${b} kg. Quanto pesa a 3ª? (em kg)`, c, [`a + b + c = ${a+b+c}.`, `c = ${a+b+c} − ${a} − ${b} = ${c} kg`]); },
    ],
    medio:[
      ()=>{ const x=randInt(1,6), y=randInt(1,6), z=randInt(1,6);
        return mkSingle(`Resolva e diga o valor de z:\nx + y + z = ${x+y+z}\ny + z = ${y+z}\nz = ${z}`, z, [`A última equação já dá z.`, `z = ${z}`]); },
      ()=>{ const a=randInt(2,8), m=randInt(2,8), p=randInt(2,8), pa=pick([3,4,5]), pm=pick([6,7]), pp=pick([8,9,10]);
        return mkSingle(`${pick(MQ_NOMES)} comprou ${a} lápis, ${m} canetas e ${p} cadernos. O lápis custa R$ ${pa}, a caneta R$ ${pm} e o caderno R$ ${pp}. Quanto gastou? (em reais)`, a*pa+m*pm+p*pp, [`${a}×${pa} + ${m}×${pm} + ${p}×${pp}.`, `= ${a*pa} + ${m*pm} + ${p*pp} = ${a*pa+m*pm+p*pp} reais`]); },
    ],
    dificil:[
      ()=>{ const x=randInt(1,6), y=randInt(1,6), z=randInt(1,6);
        return mkSingle(`Resolva e diga o valor de y:\nx + y + z = ${x+y+z}\nx − y = ${x-y}\nz = ${z}`.replace(/= -(\d)/g,'= −$1'), y, [`Com z = ${z}: x + y = ${x+y}.`, `Somando com x − y = ${x-y}: 2x = ${2*x} → x = ${x}.`.replace(/= -(\d)/g,'= −$1'), `y = ${x+y} − ${x} = ${y}`]); },
      ()=>{ const t=randInt(2,4), a=randInt(1,4), b=randInt(1,4);
        return mkSingle(`Para qual valor de k o sistema ${a===1?'':a}x + ${b===1?'':b}y = 3 e ${a*t}x + ky = 7 NÃO tem solução única?`, b*t, [`Sem solução única: o determinante dos coeficientes é 0.`, `${a} · k − ${b} · ${a*t} = 0 → k = ${b*t}`]); },
    ],
  },
};

/* mais tipos, com enunciado bem diferente, nos níveis em que quase todas as perguntas
   começavam com a mesma frase e só mudavam os números */
const MQ3_MAIS = (()=>{
  const sup = n=> String(n).split('').map(d=> d==='-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).join('');
  const sub = n=> String(n).split('').map(d=> '₀₁₂₃₄₅₆₇₈₉'[d]).join('');
  const vg = n=> String(n).replace('.',',');
  return {
  inequacoes:{ medio:[
    ()=>{ const c=pick([40,44,50]), n=randInt(c+1,5*c), x=Math.ceil(n/c);
      return mkSingle(`Uma escola vai levar ${n} alunos a um passeio em ônibus de ${c} lugares. Quantos ônibus, no mínimo, precisa alugar?`, x, [`Precisa de ${c} · x ≥ ${n}, ou seja, x ≥ ${vg(Math.round(n/c*100)/100)}.`, `O menor inteiro que serve é ${x} ônibus`]); },
    ()=>{ const lo=randInt(-3,2), w=randInt(3,7), hi=lo+w, b=randInt(1,6);
      return mkSingle(`Quantos números inteiros x satisfazem ${2*lo+b} ≤ 2x + ${b} < ${2*hi+b}?`, w, [`Tire ${b} dos três lados: ${2*lo} ≤ 2x < ${2*hi}.`, `Divida por 2: ${lo} ≤ x < ${hi}.`, `Inteiros de ${lo} até ${hi-1}: ${w} números`]); },
  ]},
  logaritmo:{ facil:[
    ()=>{ const k=randInt(3,10);
      return mkSingle(`Uma colônia de bactérias dobra a cada hora e começou com 1 bactéria. Depois de quantas horas terá ${Math.pow(2,k)} bactérias?`, k, [`Depois de x horas há 2ˣ bactérias: 2ˣ = ${Math.pow(2,k)}.`, `${Math.pow(2,k)} = 2${sup(k)} → x = log₂ ${Math.pow(2,k)} = ${k} horas`]); },
    ()=>{ const L=[[2,8,3],[2,16,4],[2,32,5],[3,9,2],[3,81,4],[10,100,2],[5,125,3],[4,64,3],[2,64,6],[10,10,1]];
      const esc=[]; while(esc.length<3){ const c=pick(L); if(!esc.some(e=>e[2]===c[2])) esc.push(c); }
      const mx=Math.max(...esc.map(e=>e[2]));
      return mkSingle(`Qual destes vale mais: ${esc.map(([b,n])=>`log${sub(b)} ${n}`).join(', ')}? (responda o valor dele)`, mx, [esc.map(([b,n,v])=>`log${sub(b)} ${n} = ${v}`).join(' · '), `O maior é ${mx}`]); },
  ], medio:[
    ()=>{ const [n,v]=pick([[4,0.6],[8,0.9],[16,1.2],[20,1.3],[200,2.3],[40,1.6],[32,1.5]]);
      return mkSingle(`Sabendo que log 2 ≈ 0,3, quanto vale log ${n}?`, v, [n%10===0 ? `${n} = 2${n===40?'²':''} × ${n===40?10:n/2}: log ${n} = ${n===40?'2 · log 2':'log 2'} + ${n===200?2:1}.` : `${n} = 2${sup(Math.round(Math.log2(n)))}: log ${n} = ${Math.round(Math.log2(n))} · log 2.`, `≈ ${vg(v)}`]); },
    ()=>{ const k=randInt(2,11);
      return mkSingle(`O pH de uma solução é pH = −log[H⁺]. Se [H⁺] = 10${sup('-'+k)}, qual é o pH?`, k, [`log 10${sup('-'+k)} = −${k}.`, `pH = −(−${k}) = ${k}`]); },
  ]},
  complexos:{ facil:[
    ()=>{ const n=pick([2,4,6,8,10,12,14,16,18,20]), v=n%4===0?1:-1;
      return mkSingle(`Quanto vale i${sup(n)}? (lembre: i² = −1)`, v, [`As potências de i repetem de 4 em 4: i⁰=1, i¹=i, i²=−1, i³=−i.`, `${n} ÷ 4 deixa resto ${n%4} → i${sup(n)} = ${v===1?'1':'−1'}`]); },
    ()=>{ const [a,b,c]=pick([[3,4,5],[6,8,10],[5,12,13],[8,6,10],[12,5,13],[4,3,5]]);
      return mkSingle(`Qual é o módulo do número complexo z = ${a} + ${b}i?`, c, [`|z| = √(a² + b²).`, `√(${a*a} + ${b*b}) = √${c*c} = ${c}`]); },
  ]},
  pg:{ dificil:[
    ()=>{ const q=pick([2,3]), n=q===3?randInt(4,6):randInt(5,9);
      return mkSingle(`Uma notícia: na 1ª hora ${q} pessoas ficam sabendo, e cada uma conta para ${q} novas na hora seguinte. Quantas pessoas novas ficam sabendo na ${n}ª hora?`, Math.pow(q,n), [`É uma PG de razão ${q}: ${q}, ${q*q}, ${q*q*q}, …`, `aₙ = ${q} · ${q}${sup(n-1)} = ${Math.pow(q,n)}`]); },
  ]},
  espacial:{ medio:[
    ()=>{ const a=randInt(1,3);
      return mkSingle(`Uma caixa d'água em forma de cubo tem ${a} m de aresta. Quantos litros cabem nela?`, a*a*a*1000, [`Volume = ${a}³ = ${a*a*a} m³.`, `1 m³ = 1000 litros → ${a*a*a*1000} litros`]); },
    ()=>{ const a=pick([2,3,4,5]), x=randInt(2,5), y=randInt(2,5), z=randInt(2,4);
      return mkSingle(`Quantos cubinhos de ${a} cm de aresta cabem numa caixa de ${a*x} cm × ${a*y} cm × ${a*z} cm?`, x*y*z, [`Em cada direção: ${a*x}÷${a} = ${x}, ${a*y}÷${a} = ${y}, ${a*z}÷${a} = ${z}.`, `${x} × ${y} × ${z} = ${x*y*z} cubinhos`]); },
  ], dificil:[
    ()=>{ const k=randInt(2,5);
      return mkSingle(`Se a aresta de um cubo for multiplicada por ${k}, o volume fica multiplicado por quanto?`, k*k*k, [`O volume depende de aresta³.`, `${k}³ = ${k*k*k}`]); },
    ()=>{ const a=2*randInt(2,6), b=randInt(3,8), h=randInt(4,12);
      return mkSingle(`Um prisma tem como base um triângulo retângulo de catetos ${a} cm e ${b} cm, e altura de ${h} cm. Qual é o volume? (em cm³)`, a*b/2*h, [`Área da base = ${a} × ${b} ÷ 2 = ${a*b/2} cm².`, `Volume = ${a*b/2} × ${h} = ${a*b/2*h} cm³`]); },
  ]},
  ciclo:{ dificil:[
    ()=>{ const base=pick([30,45,60,120,135,150,210,225,240,300,315,330]), k=randInt(1,3), g=base+360*k, qd=Math.ceil(base/90);
      return mkSingle(`Em que quadrante fica o arco de ${g}°? (responda 1, 2, 3 ou 4)`, qd, [`Tire voltas inteiras: ${g} − ${360*k} = ${base}°.`, `${base}° está no ${qd}º quadrante`]); },
    ()=>{ const n=randInt(1,4), [f,gr]=pick([['um quarto de',90],['meia',180],['três quartos de',270]]);
      return mkSingle(`Uma roda-gigante deu ${n} ${n>1?'voltas completas':'volta completa'} e mais ${f} volta. Quantos graus ela girou?`, 360*n+gr, [`Cada volta tem 360°; ${f} volta = ${gr}°.`, `${n} × 360 + ${gr} = ${360*n+gr}°`]); },
  ]},
  dispersao:{ medio:[
    ()=>{ const d=randInt(2,9);
      return mkSingle(`A variância de um conjunto de dados é ${d*d}. Qual é o desvio padrão?`, d, [`Desvio padrão = √variância.`, `√${d*d} = ${d}`]); },
    ()=>{ const d=randInt(2,6), k=randInt(2,5), soma=Math.random()<0.5;
      return mkSingle(soma ? `Um conjunto de dados tem desvio padrão ${d}. Se somarmos ${k} a todos os dados, qual é o novo desvio padrão?` : `Um conjunto de dados tem desvio padrão ${d}. Se multiplicarmos todos os dados por ${k}, qual é o novo desvio padrão?`, soma ? d : d*k,
        soma ? [`Somar o mesmo número a todos só desloca os dados: a distância até a média não muda.`, `Continua ${d}`] : [`Multiplicar todos por ${k} multiplica as distâncias até a média por ${k}.`, `${d} × ${k} = ${d*k}`]); },
  ]},
  eqtrig:{ medio:[
    ()=>{ const a=randInt(10,80);
      return mkSingle(`Um ângulo agudo x satisfaz sen x = cos ${a}°. Quanto mede x? (em graus)`, 90-a, [`Ângulos complementares: sen x = cos(90° − x).`, `90° − x = ${a}° → x = ${90-a}°`]); },
    ()=>{ const k=pick([1,2,3,5,6]);
      return mkSingle(`Qual é a menor solução positiva, em graus, de sen(${k===1?'':k}x) = 1?`, 90/k, [`sen θ = 1 quando θ = 90°.`, k===1 ? `x = 90°` : `${k}x = 90° → x = ${90/k}°`]); },
  ]},
  angulos:{ dificil:[
    ()=>{ const n=randInt(5,12);
      return mkSingle(`Quantas diagonais tem um polígono de ${n} lados?`, n*(n-3)/2, [`d = n(n − 3) ÷ 2.`, `${n} × ${n-3} ÷ 2 = ${n*(n-3)/2}`]); },
    ()=>{ const e=pick([120,90,72,60,45,40,36,30,24,20]);
      return mkSingle(`O ângulo externo de um polígono regular mede ${e}°. Quantos lados ele tem?`, 360/e, [`Os ângulos externos somam 360°.`, `360 ÷ ${e} = ${360/e} lados`]); },
  ]},
  estatistica:{ dificil:[
    ()=>{ const n=randInt(4,9), m2=randInt(20,40), d=randInt(1,4), m=m2+d, x=m2+n*d;
      return mkSingle(`A média de idade de ${n} pessoas é ${m} anos. Uma pessoa de ${x} anos saiu do grupo. Qual é a nova média? (em anos)`, m2, [`Soma das idades: ${n} × ${m} = ${n*m}.`, `Sem ela: ${n*m} − ${x} = ${n*m-x}, para ${n-1} pessoas.`, `${n*m-x} ÷ ${n-1} = ${m2} anos`]); },
    ()=>{ const n=randInt(3,8), m=randInt(1,3);
      return mkSingle(`Em ${n} jogos um time fez média de ${m} ${m>1?'gols':'gol'} por jogo. Quantos gols precisa fazer no próximo jogo para a média subir para ${m+1}?`, m+n+1, [`Agora: ${n} × ${m} = ${n*m} gols. Para média ${m+1} em ${n+1} jogos: ${(n+1)*(m+1)} gols.`, `${(n+1)*(m+1)} − ${n*m} = ${m+n+1} gols`]); },
  ]},
  condicional:{ dificil:[
    ()=>{ const a=pick([10,20,25,40,50]), c=randInt(1,a-1), v=c+randInt(1,15);
      return mkSingle(`Numa escola, ${a} alunos jogam futebol, ${v} jogam vôlei e ${c} jogam os dois. Sorteando um aluno que joga futebol, qual é a chance de ele também jogar vôlei? (em %)`, Math.round(c*10000/a)/100, [`Só contam os ${a} que jogam futebol; desses, ${c} jogam vôlei.`, `${c} ÷ ${a} = ${vg(Math.round(c*10000/a)/100)}%`]); },
  ]},
  combinatoria:{ medio:[
    ()=>{ const n=randInt(4,12);
      return mkSingle(`Numa festa, ${n} pessoas se cumprimentam com um aperto de mão, cada uma uma vez com cada outra. Quantos apertos de mão acontecem?`, n*(n-1)/2, [`Cada par se cumprimenta uma vez: C(${n}, 2).`, `${n} × ${n-1} ÷ 2 = ${n*(n-1)/2}`]); },
    ()=>{ const n=randInt(4,8);
      return mkSingle(`Numa corrida com ${n} atletas, de quantas maneiras diferentes podem ficar o 1º, o 2º e o 3º lugares?`, n*(n-1)*(n-2), [`1º lugar: ${n} opções; 2º: ${n-1}; 3º: ${n-2}.`, `${n} × ${n-1} × ${n-2} = ${n*(n-1)*(n-2)}`]); },
  ]},
  potenciacao:{ facil:[
    ()=>{ const a=randInt(2,6);
      return mkSingle(`Um prédio tem ${a} andares; cada andar tem ${a} apartamentos e cada apartamento tem ${a} janelas. Quantas janelas tem o prédio?`, a*a*a, [`${a} × ${a} × ${a} = ${a}³.`, `${a}³ = ${a*a*a} janelas`]); },
    ()=>{ const b=randInt(2,9), n=randInt(3,7);
      return mkSingle(`Escrevendo ${Array(n).fill(b).join(' × ')} como uma potência de base ${b}, qual é o expoente?`, n, [`O expoente conta quantas vezes o ${b} se repete na multiplicação.`, `São ${n} fatores → ${b}${sup(n)}, expoente ${n}`]); },
  ]},
  padroes:{ facil:[
    ()=>{ const n=randInt(4,9), tri=Math.random()<0.5;
      return tri ? mkSingle(`Com palitos, a figura 1 é um triângulo (3 palitos), a figura 2 são 2 triângulos lado a lado (5 palitos), a figura 3 são 3 triângulos (7 palitos). Quantos palitos tem a figura ${n}?`, 2*n+1, [`A cada figura entram 2 palitos: 3, 5, 7, 9, …`, `Figura ${n}: 3 + 2 × ${n-1} = ${2*n+1} palitos`])
        : mkSingle(`Com quadradinhos, a figura 1 tem 1, a figura 2 é um quadrado 2×2 (4) e a figura 3 é um quadrado 3×3 (9). Quantos quadradinhos tem a figura ${n}?`, n*n, [`A figura n é um quadrado n × n.`, `${n} × ${n} = ${n*n} quadradinhos`]); },
  ]},
  porcentagem:{ facil:[
    ()=>{ const p=randInt(3,20)*10, a=pick([10,20,50]);
      return mkSingle(`Um brinquedo custava R$ ${p} e o preço aumentou ${a}%. Qual é o novo preço? (em reais)`, p*(100+a)/100, [`${a}% de ${p} = ${p*a/100}.`, `${p} + ${p*a/100} = ${p*(100+a)/100} reais`]); },
  ]},
  };
})();
Object.entries(MQ3_MAIS).forEach(([id,o])=>{ const d = MAIS_QUESTOES_3[id] || (MAIS_QUESTOES_3[id] = {});
  Object.entries(o).forEach(([lv,l])=> d[lv] = (d[lv]||[]).concat(l)); });

/* acabamento dos textos do lote 3: sinal de menos (−) e vírgula decimal (igual ao lote 2) */
(function(){
  const arruma = t=> typeof t!=='string' ? t : t.replace(/(^|[\s(=:\[{,/])-(\d)/g, '$1−$2').replace(/(\d)\.(\d)/g, '$1,$2');
  Object.values(MAIS_QUESTOES_3).forEach(o=> ['facil','medio','dificil'].forEach(lv=>{
    if(o[lv]) o[lv] = o[lv].map(fn=> ()=>{ const ex = fn(); ex.question = arruma(ex.question); if(ex.steps) ex.steps = ex.steps.map(arruma); return ex; });
  }));
})();
