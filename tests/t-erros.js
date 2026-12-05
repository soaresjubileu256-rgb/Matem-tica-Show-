/* Errou 3 seguidas do mesmo assunto: aparece o aviso com a explicação; não fica repetindo; acerto zera.
   Caderno de erros: botão Limpar (de um assunto e do caderno todo), com confirmação. */
const {T, newPage, register, clean, goScreen, run} = require('./lib.js');
run(async b=>{
  const {p} = await newPage(b);
  await register(p, 'Gabi Erra');
  await p.evaluate(()=> startSession('fracoes', 'facil', 12)); await p.waitForTimeout(500);
  const responder = async certo=>{ await clean(p);
    await p.evaluate(certo=>{ const ex = state.session.current, f = document.querySelector('#ans1'), v = x=> String(Math.round(x*100)/100).replace('.',',');
      f.value = certo ? (ex.displayAnswer!==undefined ? String(ex.displayAnswer) : v(ex.answer)) : '98765'; const f2 = document.querySelector('#ans2'); if(f2) f2.value = '98765'; }, certo);
    await p.click('.check-btn'); await p.waitForTimeout(300);
    return p.evaluate(()=> !!document.querySelector('.rep-err')); };
  const proxima = async()=>{ await clean(p); await p.evaluate(()=>{ const n = document.querySelector('.next-btn'); if(n) n.click(); }); await p.waitForTimeout(300); };
  const a = await responder(false); await proxima(); const b2 = await responder(false); await proxima(); const c = await responder(false);
  T('Erro repetido', '1º e 2º erro sem aviso; 3º erro seguido mostra o aviso', !a && !b2 && c);
  await p.click('.rep-go'); await p.waitForTimeout(400);
  T('Erro repetido', '"Ver" abre a explicação por cima', await p.evaluate(()=> !!document.querySelector('.rep-sheet') && document.querySelector('.rep-sheet-c').innerText.length > 100));
  await p.click('.rep-back'); await p.waitForTimeout(300);
  T('Erro repetido', 'fechar volta pra mesma questão', await p.evaluate(()=> state.screen==='exerciseSession' && state.session.checked));
  await proxima(); const d = await responder(false); await proxima(); const e = await responder(false);
  T('Erro repetido', 'logo depois não repete o aviso', !d && !e);
  await proxima(); const f = await responder(false);
  T('Erro repetido', 'depois de mais 3 erros aparece de novo', f);
  await proxima(); await responder(true); await proxima(); const g = await responder(false);
  T('Erro repetido', 'acertou no meio: a sequência zera', !g);
  // caderno de erros: limpar um assunto e depois tudo
  await p.evaluate(async()=>{ const ex = SUBJECTS.find(s=>s.id==='porcentagem').gen.facil(); await noteError({id:'t-pc', subjectId:'porcentagem', difficulty:'facil', ex, ts:Date.now()}); });
  await goScreen(p, 'errors'); await p.waitForTimeout(400);
  const conta = ()=> p.evaluate(async()=>{ const e = await loadErrors(); return {fr: e.filter(x=>x.subjectId==='fracoes').length, pc: e.filter(x=>x.subjectId==='porcentagem').length}; });
  const antes = await conta();
  T('Caderno de erros', 'botão Limpar caderno aparece', await p.evaluate(()=> /Limpar caderno/.test((document.querySelector('.er-clear')||{}).textContent||'')));
  await p.evaluate(()=> [...document.querySelectorAll('.er-chip')].find(b=>/Frações/.test(b.textContent)).click()); await p.waitForTimeout(200);
  await p.evaluate(()=> document.querySelector('.er-clear').click()); await p.waitForTimeout(200);
  await p.evaluate(()=> document.querySelector('.gm-confirm-cancel').click()); await p.waitForTimeout(200);
  T('Caderno de erros', 'cancelar não apaga nada', JSON.stringify(await conta())===JSON.stringify(antes), JSON.stringify(antes));
  await p.evaluate(()=> document.querySelector('.er-clear').click()); await p.waitForTimeout(200);
  await p.evaluate(()=> document.querySelector('.gm-confirm-ok').click()); await p.waitForTimeout(500);
  const depois = await conta();
  T('Caderno de erros', 'com um assunto escolhido, limpa só os erros dele', antes.fr>0 && depois.fr===0 && depois.pc===1, JSON.stringify([antes, depois]));
  await p.evaluate(()=> document.querySelector('.er-clear').click()); await p.waitForTimeout(200);
  await p.evaluate(()=> document.querySelector('.gm-confirm-ok').click()); await p.waitForTimeout(500);
  const fim = await conta();
  T('Caderno de erros', 'Limpar caderno apaga tudo e mostra caderno vazio', fim.fr===0 && fim.pc===0 && await p.evaluate(()=> /Caderno vazio/.test(document.body.innerText)), JSON.stringify(fim));
  T('Geral', 'sem erros JS', p._errs.length===0, p._errs.join(' | '));
});
