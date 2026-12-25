/* The studio uses the same controls, save and language preference as the quiz. */
(function (global) {
  'use strict';
  const V = global.Venture, F=global.Founder;
  const money = n => (n<0?'−':'')+'¥'+(Math.abs(n)*1000).toLocaleString('en-US');
  const signed = n => (n>0?'+':'')+money(n);
  const delta = n => (n>0?'+':'')+n;
  function today() {
    const d=new Date();
    return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
  }

  function screens({state, h, sprite, T, lv, go, toast, dexEntry, checkSecret, gate}) {
    const z=(zh,en)=>lv(en,zh);
    const text=(cls,value,tag='div')=>h(tag,{class:cls,text:value});
    const box=(cls,...kids)=>h('div',{class:cls},kids);
    const btn=(label,fn,cls='')=>h('button',{class:'btn center '+cls,onclick:fn},[h('strong',{text:label})]);
    const row=(label,value,cls='')=>box('v-line '+cls,text('',label),text('mono',value,'strong'));
    const home=()=>go('title');
    const back=()=>btn(z('回首页','Home'),home,'v-plain');
    const name=z('我只是想赚点钱','I Just Wanted to Make Money');
    const regular='free', daily='daily';
    const runs=state.studio;
    const mode=runs.mode;
    const r=runs[mode];
    const month=n=>z(n+' 月','Month '+n);
    const disclaimer=z('虚构经营模拟，仅供娱乐，不构成法律或财务建议。','Fictional simulation. For fun only. No legal or financial advice.');
    function choose(type) {
      runs.mode=type;
      runs.choice=type===daily ? (Number(today().replace(/-/g,''))%2?'solo':'foreign') : 'solo';
      go('briefing');
    }
    function play(type,retry=false) {
      runs.mode=type;
      const old=runs[type];
      if (!old || retry || (type===daily && old.day!==today() && old.phase==='done')) {
        if (old && !old.role && old.phase!=='done') runs['legacy_'+type]=old;
        const day=type===daily ? today() : null;
        runs[type]=V.start(day ? Number(day.replace(/-/g,'')) : Math.random()*4294967296,day,runs.choice);
      }
      go('studio');
    }
    function menu(type) {
      const saved=runs[type];
      const active=saved && saved.role && saved.phase!=='done';
      const isDay=type===daily;
      const recap=saved && saved.role && !active && (!isDay || saved.day===today());
      let title=isDay ? z('今日创业挑战','Daily challenge') : z('开始创业','Start a business');
      if (active) title=(isDay ? z('继续挑战','Resume daily') : z('继续创业','Resume studio'))+' · '+month(saved.month);
      if (recap) title=isDay ? z('今日战报 · 再挑战','Daily result · Retry') : z('再开一家公司','Start another studio');
      const sub=isDay ? (active ? saved.day : today())+z('  ·  大家同一组行情','  ·  Same market for everyone') :
        (active ? z('公司现金 ','Cash ')+money(saved.cash) : z('选身份，做决策，解锁你的老板画像','Choose a founder and discover your boss type'));
      return h('button',{class:'btn v-start '+(isDay?'':'primary'),onclick:()=>{
        runs.mode=type;
        if (active || (isDay && recap)) play(type);
        else choose(type);
      }},[
        box('',text('',title,'strong'),text('sub',sub,'span')),text('v-chevron','▶')]);
    }
    function title(quiz,canContinue) {
      const profile=state.player && state.player.name;
      return [
        box('logo v-brand',text('v-name',name,'h1'),text('v-motto',z('开一年公司，测测你适不适合当老板','One year. What kind of boss are you?'))),
        box('v-cover',
          box('v-sky',box('v-sun'),box('v-tower t1'),box('v-tower t2'),box('v-tower t3'),box('v-tower t4'),
            box('v-glass'),box('v-worker',sprite(state.hero+'suit',6)),box('v-monitor',sprite('oldpc',5)),
            box('v-gold',sprite('icoCash',4)),box('v-desk'),box('v-plant'),box('v-pot')),
          box('v-tag',text('v-prompt',z('开局 10 万，给你一年','¥100,000 · 12 months')),
            text('v-goal',z('你能赚到第一个 100 万吗？','Can you take home ¥1 million?')))),
        menu(regular),menu(daily),
        ...[regular,daily].map(type=>{
          const key=[type,'legacy_'+type].find(k=>runs[k] && !runs[k].role && runs[k].phase!=='done');
          if(!key) return null;
          const label=type===daily?z('继续旧版每日挑战','Resume previous daily'):z('继续旧版创业','Resume previous studio');
          return btn(label+' · '+month(runs[key].month),()=>{runs.mode=key;go('studio');},'v-plain');
        }),
        runs.daily && runs.daily.role && runs.daily.phase!=='done' && runs.daily.day!==today() ?
          btn(z('放弃旧挑战，开始今天的行情','Replace previous challenge with today’s'),()=>{
            if (confirm(z('将替换未完成的每日挑战，确定继续？','Replace your unfinished daily run?'))) choose(daily);
          },'v-plain') : null,
        box('v-links',btn(z('创业记录','My runs'),()=>go('records')),btn(profile ? z('角色 · ','Edit · ')+profile : z('设置角色','My founder'),()=>go('login'))),
        box('v-links',btn(z('法律图鉴','LAW DEX'),()=>go('dex')),btn(z('关于本游戏','ABOUT'),()=>go('about'))),
        h('details',{class:'v-ledger v-practice',open:canContinue?'open':null},[
          h('summary',{text:z('加练室 · 案例与庭审','Practice room · Cases & hearings')}),
          text('small',z('用独立存档练习完整案例和两场庭审，收集的精灵与主线共用。','Practise both casebooks and hearings separately. Your collection is shared.')),
          box('v-links',quiz,canContinue?btn(z('换条路线','SWITCH ROUTE'),()=>go('routes')):null)])
      ];
    }

    function briefing() {
      const role=F.roles[runs.choice];
      const ids=mode===daily?[runs.choice]:Object.keys(F.roles);
      return [
        text('v-caption',mode===daily?today()+z(' · 今日身份',' · Today’s role'):z('第一章  /  辞职以后','Chapter 1  /  After quitting')),
        text('v-head',z('恭喜，你被自己录用了！','Congratulations, you hired yourself!'),'h2'),
        box('v-links',...ids.map(id=>h('button',{class:'btn center v-role','aria-pressed':runs.choice===id,
          onclick:()=>{runs.choice=id;go('briefing');}},[sprite(id==='solo'?'oldpc':'visa',3),text('',T(F.roles[id].name),'strong')]))),
        box('panel v-ticket',text('v-body',T(role.intro)),
          row(z('公司启动资金','Starting cash'),money(V.capital)),
          row(z('每月开销，含你的工资','Initial bills incl. pay'),money(V.startingBills)),
          row(z('个人年收入目标','Personal goal'),money(V.target),'v-total'),
          text('v-note',z('签过的合同、没收回的钱、偷过的懒，年底都会写进你的老板画像。','Signed contracts, unpaid deals and days off will all shape your founder profile.')),
          text('small',z('订单里遇到麻烦，你来拍板。月底还有一次行动，可以补救、接急单或休息。月底先付账，再给自己发 6,000 元。现金不够，提前停业。','Make the calls on each deal. Keep one monthly action for repairs, rush jobs or rest. Pay bills and a ¥6,000 salary or close early.'))),
        text('small',disclaimer+z(' 纠纷与奖惩按剧情简化。',' Disputes and penalties are scripted.')),
        btn(z('明白了，接第一单','Understood · Take my first order'),()=>play(mode,true),'primary'),back()];
    }
    function status() {
      const top=box('v-line',text('v-caption',(r.day ? r.day+'  ·  ' : '')+month(r.month)+' / 12'),
        h('button',{class:'chip',text:z('存档返回','Save & exit'),onclick:home}));
      const heads=box('v-metrics',
        box('',text('small',z('公司现金','Cash')),text('mono',money(r.cash),'b')),
        box('',text('small',z('未收款','Unpaid')),text('mono',money(V.outstanding(r)),'b')),
        box('',text('small',z('精力','Energy')),text('mono',r.energy+'/5','b')),
        box('',text('small',z('口碑','Trust')),text('mono',r.rep+'/5','b')));
      const flags=Object.keys(r.files).filter(k=>r.files[k]!=='closed').map(k=>{
        const info=V.proofs[k],risk=r.files[k]==='risk';
        const late=k==='staff' && r.journal.some((e,i)=>i>1 && e.work.proof==='staff');
        return box('v-flag '+(risk?'v-risk':''),sprite(risk?info[3]:'icoShield',risk&&info[2]-r.month<=1?2:1),
          text('',risk ? z('缺','Missing ')+T(info[0])+z(' · '+info[2]+' 月',' · M'+info[2]) : (late?z('补签 · ','Late · '):'')+T(info[0])));

      });
      for(const [i,e] of r.journal.entries()) {
        if(!e.side?.expose) continue;
        if(!F.pending(r,i+1) || r.entry?.side?.settles===i+1) continue;
        const deadline=e.side.deadline||F.callbacks[i+1][0];
        if(deadline<r.month || (deadline===r.month && r.phase==='receipt')) continue;
        const item=dexEntry(F.scene(e.side.id).rare||e.side.id.split('/')[0]);
        if(item) flags.push(box('v-flag v-risk',sprite(item.monster,2),text('',T(e.side.title||item.name)+' · '+month(deadline))));
      }
      const earned=V.personal(r);
      return box('v-status',top,
        row((r.role?T(F.roles[r.role].name)+' · ':'')+z('预计到手','Est. take-home'), money(earned)+' / ¥1,000,000'),
        box('v-track',h('i',{style:'width:'+Math.max(0,Math.min(100,earned*100/V.target))+'%'})),heads,
        flags.length?box('v-flags',...flags):null);
    }
    function effects(c) {
      const a=[];
      if (c.locked) return z('未留存这份证据','Missing evidence');
      if(c.assisted) a.push(z('精力不足，委托处理','Outsource at low energy'));
      if(c.detail) a.push(T(c.detail));
      if (c.collect) a.push(z('提前到账 ','Early ')+signed(c.collect-c.cost));
      if (c.sale) a.push((c.wait ? (r.month+c.wait>12 ? z('明年','Next year ') : '')+month((r.month+c.wait-1)%12+1)+z('收 ',' ') : z('现收 ','Cash '))+signed(c.sale));
      if (c.cost && !c.collect) a.push(z('支出 ','Cost ')+money(c.cost));
      if (c.team || c.fixed) a.push(z('月支出','Monthly ')+signed(c.team?12:c.fixed));
      if (c.proof) a.push('✓ '+T(V.proofs[c.proof][0]));
      if (c.risk) a.push(z('缺','No ')+T(V.proofs[c.risk][0]));
      if (c.expose) a.push(c.deadline===r.month ? z('年末处理费 ','Year-end fee ')+money(c.loss) : z('留到','Review in ')+month(c.deadline)+z('复核',''));
      if(c.clear && !c.energy && !c.rep && !c.cost) a.push(z('已有记录','On file'));
      if (c.rep) a.push(z('口碑','Trust ')+delta(Math.min(5,r.rep+c.rep)-r.rep));
      if (c.energy) a.push(z('精力','Energy ')+delta(Math.min(5,r.energy+c.energy)-r.energy));
      return a.join('  ·  ');
    }
    function ledger() {
      return h('details',{class:'v-ledger'},[
        h('summary',{text:z('查看账本与规则','Books & rules')}),
        row(z('累计营业收入','Sales'),money(r.sales)),
        row(z('经营支出','Business expenses'),money(r.costs)),
        row(z('已领工资','Salary paid'),money(r.salary)),
        r.personalLoss?row(z('个人承担','Personal loss'),signed(-r.personalLoss)):null,
        row(z('公司利润','Profit'),money(V.profit(r))),
        ...r.invoices.map(i=>row((i.month>12?z('明年','Next year '):'')+month((i.month-1)%12+1)+z(' 到账',' payment'),money(i.amount))),
        text('small',z('处理订单和交付问题后，月底还有一次行动。未解决的问题可以在标注月份前补救。老客每月贡献 ¥8,000，每星口碑再加 ¥4,000，也能提高急单报价。精力不足时，部分选项会锁定。每月底结账，先付开支，再给自己发 ¥6,000 工资。付不清就停业。','After each deal, take one action. Fix open issues before the displayed month. Clients pay ¥8,000 plus ¥4,000 per trust point. Trust also raises rush rates. Low energy locks options. Cover bills and a ¥6,000 salary at month end or shut down.')),
        payoutNote(),text('small',disclaimer)]);
    }
    function payoutNote() {
      return text('small',z('个人所得 = 实领工资 + 年末分配 − 个人损失。先为公司留足 10 万本金，只分已到账的正利润。金额为简化游戏设定，未单列税费。','Take-home = salary + year-end payout less personal losses. Keep ¥100k in the studio and distribute only positive cash-backed profit. Taxes are omitted in this simulation.'));
    }
    function collect(e) {
      for(const item of F.finds(e)) {
        const id=item.monster;
        if(item.caught) state.dex[id]='caught';
        else if(!state.dex[id]) state.dex[id]='seen';
        if(item.shiny) state.shiny[id]=true;
      }
      checkSecret('solo'); checkSecret('foreign');
    }
    function action(index) {
      const count=r.journal.length;
      if (!V.act(r,index)) return;
      if (r.journal.length>count && r.role) collect(r.journal[count]);
      if (r.phase==='done') {
        runs.history.unshift({date:today(),run:r});
        runs.history.length=Math.min(10,runs.history.length);
        global.Sound.play(r.journal[r.month-1].shortfall?'gameover':'caught');
      } else global.Sound.play(r.phase==='verdict'&&r.hearing.outcome==='defeat'?'bad':'coin');
      go('studio');
    }
    function panelForCase(e) {
      const cards=F.finds(e);
      if(!cards.length) return null;
      return box('v-findings',...cards.map(item=>{
        const d=dexEntry(item.monster),sc=F.scene(item.id);
        const mark=item.shiny?z('闪光','Shiny'):item.caught?z('收服','Caught'):z('遭遇','Seen');
        return h('details',{class:'v-ledger'},[
          h('summary',{},[box('v-flex',sprite(d.monster,2,item.shiny?'shiny':null),
            text('',mark+' · '+T(d.name)),text('small',z('看对策','Read tip')))]),
          text('v-body',T(d.weak)),
          text('small',T(sc.law)),text('small',T(global.Content.AS_OF)+' · '+disclaimer)]);
      }));
    }
    function narrative(run,e) {
      if(!run.role) return null;
      const lines=[];
      if(e.side) {
        if(e.side.title) lines.push(text('v-caption',T(e.side.title)));
        lines.push(text('v-body',T(e.side.label)));
        if(e.side.expose) {
          const start=run.journal.indexOf(e)+1;
          const deadline=e.side.deadline||F.callbacks[start][0];
          const follow=run.journal.findIndex(j=>j.work.repair===start || j.side?.settles===start);
          if(follow>=0) lines.push(text('small',month(follow+1)+z('有后续处理记录。',' follow-up recorded.')));
          else if(deadline<=run.month) lines.push(text('small',month(deadline)+z('已结算，见当月开支。',' settled in the monthly expenses.')));
          else if(deadline>run.month) lines.push(text('small',month(deadline)+z('复核。',' review.')+(e.side.deadline?z('此前可用月底行动补救。',' Use an earlier monthly action to fix it.'):'')));
        } else if(e.side.clear && e.side.title) {
          lines.push(text('small',z('处理记录已归档。','Decision filed.')));
        }
      }
      if(e.work.repair) lines.push(text('v-note',month(e.work.repair)+z('的遗留问题已处理。',' issue resolved. ')+T(e.work.detail)));
      if(e.court) {
        lines.push(text('v-body',T(e.court.moves.at(-1).reply)));
        if(e.court.personal) lines.push(row(z('另计个人损失','Personal loss outside company books'),signed(-e.court.personal),'v-loss'));
      }
      if(e.work.advice) {
        const sc=F.scene(e.work.advice);
        lines.push(text('v-caption',z('旧版记录 · 你的建议','Prior run · Your advice')),
          text('v-body',T(sc.choices[e.work.answer].verdict)),
          h('details',{class:'v-ledger'},[h('summary',{text:z('回看案例与依据','Review case & sources')}),
            text('small',T(sc.prompt)),text('v-body',T(sc.tip)),text('small',T(sc.law))]));
      }
      return box('v-story-end',...lines,panelForCase(e));
    }
    function hearing() {
      const a=r.hearing, staff=!!a.level, last=a.moves.at(-1);
      const origin=r.journal[staff?1:5];
      const repair=r.journal.findIndex(e=>e.work.proof===a.key);
      const caseFile=box('v-budget',text('v-caption',z('从你的账本调取','From your records')),
        text('v-body',month(staff?2:6)+' · '+T(origin.deal.label)),
        staff && origin.work.refusal?text('v-body',month(2)+' · '+T(origin.work.label)):null,
        origin.side?.title?text('v-body',T(origin.side.title)+' · '+T(origin.side.label)):null,
        ...r.journal.flatMap((e,i)=>e.work.repair===(staff?2:6)?[text('v-body',month(i+1)+' · '+T(e.work.detail))]:[]),
        repair>=0?text('v-body',month(repair+1)+' · '+T(r.journal[repair].work.label)):null);
      if(r.phase==='verdict') {
        return [status(),box('panel v-ticket',
          box('v-flex',sprite(staff?'arbitrator':'judge',3),text('v-head',a.outcome==='victory'?z('抗辩成功','Claim defended'):a.outcome==='risky'?z('达成和解','Settlement'):z('抗辩失败','Defence failed'))),
          text('v-body',T(last.reply)),caseFile,
          row(z('公司纠纷支出','Studio costs'),signed(-a.cost)),
          row(z('老板个人损失','Your own loss'),signed(-a.personal)),
          text('small',z('本局剧情结算，金额与结果仅供游戏体验。','Simulated outcome and amounts.'))),
          btn(staff?z('结算，安排七月行动','Settle and plan July'):z('结算，回到十一月订单','Settle and return to orders'),()=>action(0),'primary')];
      }
      const card=V.current(r);
      return [status(),box('panel v-story',
        box('v-flex',sprite(card.art,3),box('',text('v-caption',staff?z('劳动仲裁','Labour hearing'):z('财产混同庭审','Asset hearing')),text('v-head',T(card.title)))),
        row(z('信誉','Credibility')+' '+a.credibility+' · '+z('对方气势','Opponent')+' '+a.poise,z('心证 ','Conviction ')+a.conviction),
        last?text('v-note',T(last.reply)):null,text('v-body',T(card.story))),caseFile,
        ...card.options.map((o,i)=>h('button',{class:'btn choice v-option',disabled:o.locked?'disabled':null,onclick:()=>action(i)},[
          text('idx',i+1,'span'),text('',T(o.label),'strong'),o.locked?text('sub',T(o.hint)||z('证据缺失','Missing evidence')):null])),
        ledger()];
    }
    function portrait(run) {
      if(!run.role) return null;
      const p=V.profile(run);
      return box('panel v-profile',
        text('v-caption',z('测测你适不适合当老板','Your founder profile')+' · '+T(F.roles[run.role].name)),
        box('v-flex',sprite(p.art,4),box('',text('v-head',T(p.name),'h2'),text('v-body',T(p.line)))),
        row(z('创业适配度','Founder fit'),p.score+' / 100','v-total'),
        ...p.labels.map((label,i)=>box('v-rating'+(i>=5?' v-style':''),text('',T(label)),box('v-track',h('i',{style:'width:'+(p.values[i]||0)+'%'})),
          text('mono',p.values[i]===null?z('单干','Solo'):p.values[i]))),
        text('small',z('适配度取前五项平均，未招人时跳过团队管理，停业扣 12 分。后两项只描述风格。','Fit averages the first five measures, omitting teamwork for solo runs. Closure costs 12 points. The last two describe style.')),
        text('v-note',z('你接了 '+p.rush+' 次急单，休息 '+p.rest+' 次。留下 '+p.risks+' 处隐患，主动补救 '+p.repairs+' 次。','Rush jobs '+p.rush+' · Breaks '+p.rest+' · Risks '+p.risks+' · Repairs '+p.repairs)),
        p.moment?box('',text('v-caption',month(p.moment.month)+' · '+(p.moment.cost?z('代价最大的一次','Costliest incident'):z('关键时刻','Decisive moment'))+' · '+money(p.moment.cost)),text('v-body',T(p.moment.title))):null);
    }
    function studio() {
      if (r.phase==='hearing'||r.phase==='verdict') return hearing();
      if (r.phase==='done') return report(r,false);
      if (r.phase==='receipt') {
        const e=r.journal[r.month-1];
        return [status(),box('panel v-ticket',text('v-caption',z('本月对账','Month close')),
          text('v-head',T(e.deal.label)+'  /  '+T(e.work.label)),
          e.deal.wait?row(z('本月新增赊销','New credit sales'),money(e.deal.sale)):null,
          ...cashRows(e),row(z('现金变化','Cash change'),signed(e.cash-e.start),'v-total'),
          disputeRecap(r,e)||text('v-note',remark(e)),row(z('月底现金','Closing cash'),money(e.cash)),narrative(r,e)),
          btn(month(r.month+1)+z('，继续营业',' · Continue'),()=>{V.next(r);go('studio');},'primary'),ledger()];
      }
      const card=V.current(r),work=r.phase==='work',news=V.headline(r);
      const side=r.phase==='fork';
      const follow=work && F.aftermath(r.entry.side);
      const opts=card.options.map((c,i)=>{
        const disabled=!V.enabled(r,c);
        return h('button',{class:'btn choice v-option',disabled:disabled?'disabled':null,onclick:()=>action(i)},[
          text('idx',i+1,'span'),text('',T(c.label),'strong'),
          text('sub',effects(c)+(disabled&&!c.locked?z(' · 精力不足',' · Too tired'):''),'span')]);
      });
      const balance=V.forecast(r);
      return [status(),
        box('panel v-story',box('v-flex',sprite(card.art,3),box('',text('v-caption',side?T(card.speaker):work?z('月底行动','Last action'):z('本月决策','Decision')),text('v-head',T(card.title),'h2'))),
          text('v-body',T(follow||card.story)),follow?text('small',z('本月还可以安排一次行动。','One monthly action remains.')):null,card.context?text('v-note',T(card.context)):null),
        box('v-budget',r.entry?.court?row(z('公司纠纷支出','Hearing costs'),signed(-r.entry.court.cost)):null,
          (work||side) && !r.entry.court?.level?text('v-picked','✓ '+T(r.entry.deal.label)+' · '+effectsAtClose(r.entry.deal)):null,
          work && r.entry.side?text('v-picked','✓ '+T(r.entry.side.label)+(r.entry.side.cost||r.entry.side.sale?' · '+effectsAtClose(r.entry.side):'')):null,
          ...V.hits(r).map(hit=>row(month(hit.month)+' · '+T(hit.reason),signed(-hit.cost),'v-loss')),
          row(z('老客收入','Recurring')+' '+signed(V.base(r))+'  ·  '+(news[1] ? T(news[0]) : z('行情平稳','Steady')),news[1]?signed(news[1]):'—'),
          row(z('到期回款','Due')+' '+signed(V.due(r))+'  ·  '+z('月支出含工资','Bills incl. pay'),signed(-V.bills(r))),
          row(z('行动前预计月底现金','Projected cash before action'),money(balance),'v-total '+(balance<0?'v-loss':''))),
        ...opts,ledger()];
    }
    function effectsAtClose(c) {
      if (c.sale && c.wait) return z('应收 ','On credit ')+money(c.sale)+(c.cost?z(' · 现付 ',' · Paid ')+money(c.cost):'');
      return z('现金 ','Cash ')+signed((c.sale||0)-(c.cost||0));
    }
    function cashRows(e) {
      const net=c=>(c.wait?0:c.sale||0)+(c.collect||0)-(c.cost||0);
      return [row(z('月初现金','Opening cash'),money(e.start)),
        row(z('决策净收支','Decision cash flow'),signed(net(e.deal))),
        e.side && net(e.side)?row(T(e.side.label),signed(net(e.side))):null,
        e.court?row(z('公司纠纷支出','Hearing costs'),signed(-e.court.cost)):null,
        ...(e.hits||[]).map(hit=>row(month(hit.month)+' · '+T(hit.reason),signed(-hit.cost))),
        row(z('行动净收支','Action cash flow'),signed(net(e.work))),
        row(z('老客收入与到期回款','Recurring & collections'),signed(e.recurring+e.due)),
        row(T(e.news[0]),signed(e.news[1])),
        row(z('固定开销与实发工资','Overhead & salary'),signed(-e.bills+V.wage-e.paid))];
    }
    function disputeRecap(run,e) {
      const key=e.deal.resolve;
      if (!key || e.court) return null;
      if (key==='code' && run.role) return text('v-note',e.deal.closedSale?z('你为三月的外包模块留了权属协议，收购方签字了。','Your assignment for the March module closed this deal.'):z('旧版代码留在手里，收购没有成交。','You retained the old version. No buyout this time.'));
      const origin=run.journal.findIndex(j=>j.deal.risk===key || j.deal.proof===key);
      if (origin<0) return null;
      const start=run.journal[origin].deal;
      const repaired=run.journal.findIndex(j=>j.work.proof===key);
      const proof=T(V.proofs[key][0]);
      const missing=start.risk && repaired<0;
      const lines=[text('v-caption',z('翻回旧账','Earlier decisions')),
        text('',month(origin+1)+' · '+T(start.label))];
      if (repaired>=0) lines.push(text('',month(repaired+1)+' · '+T(run.journal[repaired].work.label)));
      if (missing) lines.push(text('',z('没留下'+proof+'，本次无法举证。','Without '+proof+', the evidence option was locked.')));
      else lines.push(text('',z('你留了'+proof+'，本次可以直接出示。','You kept '+proof+' and could present it.')));
      lines.push(text('small',z('本次纠纷支出 ','Dispute costs ')+money(e.deal.cost||0)));
      return box('v-note',...lines);
    }
    function remark(e) {
      if (e.shortfall) return z('月底还差 ','Short by ')+money(e.shortfall)+z('，工作室停业。',' at close. The studio shuts.');
      if (e.work.repair) return z('补救花掉了这次行动，原定复核的额外支出已取消。','You spent your action on a fix and avoided the later charge.');
      if (e.work.collect) return z('少赚一点，把明天的承诺换成了今天的现金。','A smaller margin bought cash today.');
      if (e.work.proof) return z('这次协商成功，证据已收好。','Agreement reached. Evidence filed.');
      if (e.deal.wait) return z('交付就有收入，收到钱才能付房租。','Booked revenue won’t pay the rent until it lands.');
      return e.cash>e.start ? z('月底有结余，今晚可以加个蛋。','A surplus! Get the fancy noodles.') : z('忙了一整月，存款先瘦了。','A busy month on a shrinking balance.');
    }
    function report(run,archive) {
      const [grade,title,blurb]=V.ending(run);
      const last=run.journal[run.month-1];
      const total=V.personal(run);
      const hour='¥'+Math.round(total*1000/run.hours).toLocaleString('en-US');
      const summary=[name+' · '+(run.day||z('自由创业','Free play')),grade+' '+T(title),
        ...(run.role?[T(V.profile(run).name)+' · '+z('创业适配度 ','Founder fit ')+V.profile(run).score+'/100']:[]),
        month(run.month)+' / 12 · '+z('个人所得 ','Take-home ')+money(total),
        z('营业收入 ','Sales ')+money(run.sales)+' · '+z('未收款 ','Unpaid ')+money(V.outstanding(run)),
        z('开局 10 万，你能赚到多少？','What can you earn starting with ¥100k?'),disclaimer].join('\n');
      async function share() {
        try { await navigator.clipboard.writeText(summary); toast(z('战报已复制','Result copied')); }
        catch (_) { window.prompt(z('复制战报','Copy result'),summary); }
      }
      return [box('v-line',text('v-caption',(run.day||z('自由模式','Free play'))+' · '+month(run.month)+' / 12'),text('v-caption',last.shortfall?z('停业','Closed'):z('年终结算','Year end'))),
        box('panel v-ticket',box('v-flex',sprite(last.shortfall?'zombiefirm':total>=V.target?'cashbox':'accountant',4),
          box('',text('v-head',grade+' · '+T(title),'h2'),text('small',T(blurb)))),
          last.shortfall?text('v-loss',remark(last)):null,
          last.shortfall ? disputeRecap(run,last) : null,
          text('v-amount',money(total)),text('center small',z('个人所得 / 目标 ¥1,000,000','Take-home / ¥1,000,000 goal')),
          row(z('营业收入','Sales'),money(run.sales)),row(z('经营支出','Business expenses'),signed(-run.costs)),
          row(z('老板工资','Founder salary'),signed(-run.salary)),
          row(z('公司利润','Company profit'),money(V.profit(run)),'v-total'),
          row(z('未到账的销售款','Unpaid invoices'),money(V.outstanding(run))),
          row(z('分配前现金余额','Cash before payout'),money(run.cash)),
          row(z('实领工资','Salary received'),money(run.salary),'v-total'),
          row(z('利润分配','Payout'),money(V.bonus(run))),
          run.personalLoss?row(z('个人承担','Personal loss'),signed(-run.personalLoss)):null,
          row(z('工作 ','Worked ')+run.hours+z(' 小时 · 时薪',' h · Hourly'),hour),
          payoutNote()),
        portrait(run),
        h('details',{class:'v-ledger'},[h('summary',{text:z('逐月复盘','Review each month')}),
          ...run.journal.map((e,i)=>box('v-review',text('v-head',month(i+1)+' · '+T(e.title)),text('',T(e.deal.label)+' / '+T(e.work.label)),
            e.deal.wait?row(z('本月新增赊销','New credit sales'),money(e.deal.sale)):null,
            ...cashRows(e),row(z('月底现金','Closing cash'),money(e.cash),'v-total'),disputeRecap(run,e)||text('small',remark(e)),narrative(run,e)))]),
        archive ? btn(z('返回记录','Back to history'),()=>go('records'),'primary') :
          btn(run.day && run.day===today()?z('再战今日行情','Retry today'):run.day?z('开始今日挑战','Play today'):z('再开一家公司','Start another studio'),()=>choose(run.day?daily:regular),'primary'),
        btn(z('复制战报','Copy result'),share),back(),text('small center',disclaimer)];
    }
    function records() {
      return [text('v-head',z('创业记录','Studio history'),'h2'),text('small',z('本机保留最近 10 局。点击查看每月的选择和收支。','Last 10 runs on this device. Open one to review the books.')),
        !runs.history.length ? box('panel',text('',z('还没有结算记录。第一家公司会活多久？','No results yet. How long will your first studio last?'))):null,
        ...runs.history.map(({run,date},i)=>{
          const end=V.ending(run);
          return h('button',{class:'btn',onclick:()=>{runs.selected=i;go('review');}},[
            row(end[0]+' · '+T(run.role?V.profile(run).name:end[1]),money(V.personal(run))),text('small',(run.day?z('每日 ','Daily ')+run.day:date)+'  ·  '+month(run.month)+' / 12')]);
        }),back()];
    }
    return {title,briefing,studio,records,review:()=>report(runs.history[runs.selected].run,true)};
  }
  global.StudioUI=screens;
})(window);
