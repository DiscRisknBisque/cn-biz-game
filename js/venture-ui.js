/* The studio uses the same controls, save and language preference as the quiz. */
(function (global) {
  'use strict';
  const V = global.Venture;
  const money = n => (n<0?'−':'')+'¥'+(Math.abs(n)*1000).toLocaleString('en-US');
  const signed = n => (n>0?'+':'')+money(n);
  const delta = n => (n>0?'+':'')+n;
  function today() {
    const d=new Date();
    return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
  }

  function screens({state, h, sprite, T, lv, go, toast}) {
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
    function play(type,retry=false) {
      runs.mode=type;
      const old=runs[type];
      if (!old || retry || (type===daily && old.day!==today() && old.phase==='done')) {
        const day=type===daily ? today() : null;
        runs[type]=V.start(day ? Number(day.replace(/-/g,'')) : Math.random()*4294967296,day);
      }
      go('studio');
    }
    function menu(type) {
      const saved=runs[type];
      const active=saved && saved.phase!=='done';
      const isDay=type===daily;
      const recap=saved && !active && (!isDay || saved.day===today());
      let title=isDay ? z('今日创业挑战','Daily challenge') : z('开始创业','Start a business');
      if (active) title=(isDay ? z('继续挑战','Resume daily') : z('继续创业','Resume studio'))+' · '+month(saved.month);
      if (recap) title=isDay ? z('今日战报 · 再挑战','Daily result · Retry') : z('再开一家公司','Start another studio');
      const sub=isDay ? (active ? saved.day : today())+z('  ·  大家同一组行情','  ·  Same market for everyone') :
        (active ? z('公司现金 ','Cash ')+money(saved.cash) : z('自由模式  ·  每局行情不同','Free play · A fresh market each run'));
      return h('button',{class:'btn v-start '+(isDay?'':'primary'),onclick:()=>{
        runs.mode=type;
        if (!runs.briefed && !active && !recap) go('briefing');
        else play(type, !isDay && recap);
      }},[
        box('',text('',title,'strong'),text('sub',sub,'span')),text('v-chevron','▶')]);
    }
    function title(quiz,canContinue) {
      const profile=state.player && state.player.name;
      return [
        box('logo v-brand',text('v-name',name,'h1'),text('v-motto',z('开公司赚钱，怎么就这么难？','Why is it so hard to turn a profit?'))),
        box('v-cover',
          box('v-sky',box('v-sun'),box('v-tower t1'),box('v-tower t2'),box('v-tower t3'),box('v-tower t4'),
            box('v-glass'),box('v-worker',sprite(state.hero+'suit',6)),box('v-monitor',sprite('oldpc',5)),
            box('v-gold',sprite('icoCash',4)),box('v-desk'),box('v-plant'),box('v-pot')),
          box('v-tag',text('v-prompt',z('开局 10 万，给你一年','¥100,000 · 12 months')),
            text('v-goal',z('你能赚到第一个 100 万吗？','Can you take home ¥1 million?')))),
        menu(regular),menu(daily),
        runs.daily && runs.daily.phase!=='done' && runs.daily.day!==today() ?
          btn(z('放弃旧挑战，开始今天的行情','Replace previous challenge with today’s'),()=>{
            if (confirm(z('将替换未完成的每日挑战，确定继续？','Replace your unfinished daily run?'))) play(daily,true);
          },'v-plain') : null,
        box('v-links',btn(z('创业记录','My runs'),()=>go('records')),btn(profile ? z('角色 · ','Edit · ')+profile : z('设置角色','My founder'),()=>go('login'))),
        text('v-divider',z('经典模式  /  测测你适不适合当老板','Classic quiz  /  Can you run a business?')),
        box('v-links',quiz,btn(z('法律图鉴','LAW DEX'),()=>go('dex'))),
        box('v-links',canContinue ? btn(z('换条路线','SWITCH ROUTE'),()=>go('routes')):null,
          btn(z('关于本游戏','ABOUT'),()=>go('about'),'v-plain'))
      ];
    }

    function briefing() {
      return [
        box('panel v-ticket',
          box('v-flex',sprite(state.hero+'suit',4),box('',
            text('v-caption',z('1 月 1 日  /  软件工作室','Jan 1  /  Software studio')),
            text('v-head',z('恭喜，你被自己录用了！','Congratulations, you hired yourself!'),'h2'))),
          text('v-note',z('你的月薪是 6,000 元。想赚到一百万，剩下的得靠年末分利润。','You earn ¥6,000 a month. To take home a million, the rest has to come from year-end profit.')),
          row(z('公司启动资金','Starting cash'),money(V.capital)),
          row(z('每月开销，含你的工资','Starting monthly bills incl. pay'),money(V.startingBills)),
          row(z('个人年收入目标','Personal goal'),money(V.target),'v-total'),
          text('v-body',z('每月做一次经营决策，再安排一次行动。月底钱不够付账就得关门，客户欠你的钱可不能拿来发工资。','Make one deal and one action each month. Cover the bills or close up. You can’t pay wages with unpaid invoices.')),
          payoutNote()),
        box('v-budget',text('small',disclaimer),text('small',z('游戏中的争议结果由剧情决定，实际情况请咨询专业人士。','Dispute outcomes are scripted. Seek professional advice for real situations.'))),
        btn(z('明白了，接第一单','Understood · Take my first order'),()=>{runs.briefed=true;play(mode);},'primary'),back()];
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
        return box('v-flag '+(risk?'v-risk':''),sprite(risk?info[3]:'icoShield',2),
          text('',risk ? z('缺','Missing ')+T(info[0])+z(' · '+info[2]+' 月有争议',' · M'+info[2]) : T(info[0])));
      });
      const earned=V.personal(r);
      return box('v-status',top,
        row(z('预计到手','Est. take-home'), money(earned)+' / ¥1,000,000'),
        box('v-track',h('i',{style:'width:'+Math.min(100,earned*100/V.target)+'%'})),heads,
        flags.length?box('v-flags',...flags):null);
    }
    function effects(c) {
      const a=[];
      if (c.locked) return z('未留存这份证据','Missing evidence');
      if (c.collect) a.push(z('提前到账 ','Early ')+signed(c.collect-c.cost));
      if (c.sale) a.push((c.wait ? (r.month+c.wait>12 ? z('明年','Next year ') : '')+month((r.month+c.wait-1)%12+1)+z('收 ',' ') : z('现收 ','Cash '))+signed(c.sale));
      if (c.cost && !c.collect) a.push(z('支出 ','Cost ')+money(c.cost));
      if (c.team || c.fixed) a.push(z('月支出','Monthly ')+signed(c.team?12:c.fixed));
      if (c.proof) a.push('✓ '+T(V.proofs[c.proof][0]));
      if (c.risk) a.push(z('缺','No ')+T(V.proofs[c.risk][0]));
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
        row(z('公司利润','Profit'),money(V.profit(r))),
        ...r.invoices.map(i=>row((i.month>12?z('明年','Next year '):'')+month((i.month-1)%12+1)+z(' 到账',' payment'),money(i.amount))),
        text('small',z('每月做一次决策，再安排一次行动。老客每月贡献 ¥8,000，每星口碑再加 ¥4,000，也能提高急单报价。精力不足时，部分选项会锁定。每月底结账，先付开支，再给自己发 ¥6,000 工资。付不清就停业。','Make one decision and one action monthly. Clients pay ¥8,000 plus ¥4,000 per trust point. Trust also raises rush rates. Low energy locks options. Cover bills and a ¥6,000 salary at month end or shut down.')),
        payoutNote(),text('small',disclaimer)]);
    }
    function payoutNote() {
      return text('small',z('个人所得 = 实领工资 + 年末分配。先为公司留足 10 万本金，只分已到账的正利润。金额为简化游戏设定，未单列税费。','Take-home = salary + year-end payout. Keep ¥100k in the studio and distribute only positive cash-backed profit. Taxes are omitted in this simulation.'));
    }
    function action(index) {
      if (!V.act(r,index)) return;
      if (r.phase==='done') {
        runs.history.unshift({date:today(),run:r});
        runs.history.length=Math.min(10,runs.history.length);
        global.Sound.play(r.journal[r.month-1].shortfall?'gameover':'caught');
      } else global.Sound.play('coin');
      go('studio');
    }
    function studio() {
      if (r.phase==='done') return report(r,false);
      if (r.phase==='receipt') {
        const e=r.journal[r.month-1];
        return [status(),box('panel v-ticket',text('v-caption',z('本月对账','Month close')),
          text('v-head',T(e.deal.label)+'  /  '+T(e.work.label)),
          e.deal.wait?row(z('本月新增赊销','New credit sales'),money(e.deal.sale)):null,
          ...cashRows(e),row(z('现金变化','Cash change'),signed(e.cash-e.start),'v-total'),
          disputeRecap(r,e)||text('v-note',remark(e)),row(z('月底现金','Closing cash'),money(e.cash))),
          btn(month(r.month+1)+z('，继续营业',' · Continue'),()=>{V.next(r);go('studio');},'primary'),ledger()];
      }
      const card=V.current(r),work=r.phase==='work',news=V.headline(r);
      const opts=card.options.map((c,i)=>{
        const disabled=!V.enabled(r,c);
        return h('button',{class:'btn choice v-option',disabled:disabled?'disabled':null,onclick:()=>action(i)},[
          text('idx',i+1,'span'),text('',T(c.label),'strong'),
          text('sub',effects(c)+(disabled&&!c.locked?z(' · 精力不足',' · Too tired'):''),'span')]);
      });
      const balance=V.forecast(r);
      return [status(),
        box('panel v-story',box('v-flex',sprite(card.art,3),box('',text('v-caption',work?z('02 / 月底行动','02 / Last action'):z('01 / 本月决策','01 / Decision')),text('v-head',T(card.title),'h2'))),
          text('v-body',T(card.story))),
        box('v-budget',work?text('v-picked','✓ '+T(r.entry.deal.label)+' · '+effectsAtClose(r.entry.deal)):null,
          row(z('老客收入','Recurring')+' '+signed(V.base(r))+'  ·  '+(news[1] ? T(news[0]) : z('行情平稳','Steady')),news[1]?signed(news[1]):'—'),
          row(z('到期回款','Due')+' '+signed(V.due(r))+'  ·  '+z('月支出含工资','Bills incl. pay'),signed(-V.bills(r))),
          row(z('行动前预计月底现金','Projected cash before action'),money(balance),'v-total '+(balance<0?'v-loss':''))),
        ...opts,ledger()];
    }
    function effectsAtClose(c) {
      if (c.sale && c.wait) return z('应收 ','On credit ')+money(c.sale);
      return z('现金 ','Cash ')+signed((c.sale||0)-(c.cost||0));
    }
    function cashRows(e) {
      const net=c=>(c.wait?0:c.sale||0)+(c.collect||0)-(c.cost||0);
      return [row(z('月初现金','Opening cash'),money(e.start)),
        row(z('决策净收支','Decision cash flow'),signed(net(e.deal))),
        row(z('行动净收支','Action cash flow'),signed(net(e.work))),
        row(z('老客收入与到期回款','Recurring & collections'),signed(e.recurring+e.due)),
        row(T(e.news[0]),signed(e.news[1])),
        row(z('固定开销与实发工资','Overhead & salary'),signed(-e.bills+V.wage-e.paid))];
    }
    function disputeRecap(run,e) {
      const key=e.deal.resolve;
      if (!key) return null;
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
          row(z('工作 ','Worked ')+run.hours+z(' 小时 · 时薪',' h · Hourly'),hour),
          payoutNote()),
        h('details',{class:'v-ledger'},[h('summary',{text:z('逐月复盘','Review each month')}),
          ...run.journal.map((e,i)=>box('v-review',text('v-head',month(i+1)+' · '+T(e.title)),text('',T(e.deal.label)+' / '+T(e.work.label)),
            e.deal.wait?row(z('本月新增赊销','New credit sales'),money(e.deal.sale)):null,
            ...cashRows(e),row(z('月底现金','Closing cash'),money(e.cash),'v-total'),disputeRecap(run,e)||text('small',remark(e))))]),
        archive ? btn(z('返回记录','Back to history'),()=>go('records'),'primary') :
          btn(run.day && run.day===today()?z('再战今日行情','Retry today'):run.day?z('开始今日挑战','Play today'):z('再开一家公司','Start another studio'),()=>play(run.day?daily:regular,true),'primary'),
        btn(z('复制战报','Copy result'),share),back(),text('small center',disclaimer)];
    }
    function records() {
      return [text('v-head',z('创业记录','Studio history'),'h2'),text('small',z('本机保留最近 10 局。点击查看每月的选择和收支。','Last 10 runs on this device. Open one to review the books.')),
        !runs.history.length ? box('panel',text('',z('还没有结算记录。第一家公司会活多久？','No results yet. How long will your first studio last?'))):null,
        ...runs.history.map(({run,date},i)=>{
          const end=V.ending(run);
          return h('button',{class:'btn',onclick:()=>{runs.selected=i;go('review');}},[
            row(end[0]+' · '+T(end[1]),money(V.personal(run))),text('small',(run.day?z('每日 ','Daily ')+run.day:date)+'  ·  '+month(run.month)+' / 12')]);
        }),back()];
    }
    return {title,briefing,studio,records,review:()=>report(runs.history[runs.selected].run,true)};
  }
  global.StudioUI=screens;
})(window);
