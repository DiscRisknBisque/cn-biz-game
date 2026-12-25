/* One year at a small software studio. Monetary amounts are whole thousands
   of yuan. Keep the simulation free of DOM, wall clock and storage access. */
(function (root, factory) {
  const api = factory(typeof module === 'object' && module.exports ? require('./founder') : root.Founder);
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.Venture = api;
})(typeof self === 'undefined' ? this : self, function (F) {
  'use strict';
  const capital = 100, target = 1000, wage = 6, overhead = 22;
  const t = (zh, en) => ({zh, en});
  const choice = (zh, en, fx) => ({label: t(zh, en), ...fx});
  const event = (art, title, story, ...options) => ({art, title, story, options});
  const proofs = {
    funds: [t('资金流审计','Flow audit'),t('财产混同庭审','Asset hearing'),11,'commingle'],
    receipt: [t('验收单', 'Sign-off'), t('验收争议', 'Delivery dispute'), 5, 'nocontractfrog'],
    staff: [t('劳动合同', 'Staff contract'), t('用工争议', 'Staff dispute'), 7, 'doublewage'],
    code: [t('代码权属协议', 'IP agreement'), t('代码权属争议', 'IP dispute'), 9, 'ownershade']
  };
  const events = [
    () => event('msHan', t('首单十万，月底能到账吗？', 'Your first ¥100k deal'),
      t('店长阿岚把开业日期提前了。「预约系统先给我用，验收单过完年再签，行不行？」',
        'Lan moved opening day up. “Can we use the booking system now and sign off after the holidays?”'),
      choice('先上线，验收回头再说', 'Ship now, paperwork later', {sale:100, wait:2, risk:'receipt', energy:-1}),
      choice('让利两万，签字现结', 'Discount for a signed, paid delivery', {sale:80, proof:'receipt', energy:-2}),
      choice('分批验收，隔月收款', 'Get milestones signed, collect next month', {sale:94, wait:1, proof:'receipt', energy:-3})),
    () => event('wei', t('第一位员工', 'Your first hire'),
      t('开业当天，阿岚一个人发了四十条售后消息。小魏说今天就能来帮忙。多一个人，每次接急单能多赚两万，但从本月起每月多花一万二。',
        'Lan sent forty support messages on opening day. Wei can start today. A teammate adds ¥20k to every rush job but costs ¥12k a month starting now.'),
      choice('签好合同，一起开工', 'Sign before starting', {team:1, proof:'staff', energy:-2}),
      choice('先入职，合同以后再说', 'Start now, defer the contract', {team:1, risk:'staff', energy:1}),
      choice('继续单干，推掉部分客户', 'Stay solo and turn clients away', {rep:-1, energy:2})),
    () => event('dayjobshadow', t('朋友写的核心模块', 'A friend wrote the core module'),
      t('阿岚把你介绍给连锁渠道的许总。他要加跨店预约功能，朋友给了两份外包报价，差的两万元买的是源码权属。','Lan introduces you to Xu. His chain needs cross-store booking. Your friend quotes an extra ¥20k to assign ownership of the new code.'),
      choice('付全款，签权属协议', 'Pay for a written assignment', {sale:75, cost:36, proof:'code', rep:1}),
      choice('只买交付，微信谈价', 'Pay for delivery via chat', {sale:75, cost:16, risk:'code'}),
      choice('砍掉功能，自己重写', 'Build a smaller version yourself', {sale:48, energy:-3})),
    () => event('icoStar', t('一夜爆单', 'Overnight success'),
      t('许总发的跨店预约演示上了热门。后台来了三百条私信，其中两百条问能不能免费。','Xu’s viral demo brings 300 messages. Two hundred ask if it’s free.'),
      choice('办线上演示，卖年卡', 'Host a demo and sell annual plans', {sale:96, cost:14, energy:-3, rep:1}),
      choice('只接企业大单', 'Take the corporate offer', {sale:135, wait:2, cost:28, energy:-1}),
      choice('限量接单，留点口碑', 'Cap orders to protect service', {sale:45, rep:2, energy:1})),
    r => dispute(r,'receipt', '阿岚发来语音。「总部换了采购，说一月那套系统没验收，要求退款。我把你拉进会议，你能找到当时的记录吗？」',
      'Lan calls. “The new buyer at HQ is demanding a refund. Can you join the call with the January acceptance records?”', 58, 88),
    r => r.role ? F.finance(r) : event('cashbox', t('半年了，房租也长大了', 'The rent grew up, too'),
      t('房东说看好你的发展，决定分享你的成长。下半年办公室怎么安排？','Your landlord wants a share of your success. Where will you work for the rest of the year?'),
      choice('搬回家，省下场租', 'Move home and cut overhead', {cost:8, fixed:-8, rep:-1, energy:-2}),
      choice('换共享办公室', 'Switch to a coworking space', {fixed:-3, energy:1}),
      choice('租展厅，争取渠道客户', 'Lease a showroom for partner deals', {fixed:6, rep:2, sale:72, wait:1})),
    r => dispute(r,'staff', '小魏离职创业。仲裁通知来了，争议焦点是入职时有没有签合同。下月恢复单干。',
      'Wei is leaving to start a business. At arbitration the question is whether a contract was signed. Back to solo work next month.', 65, 100),
    () => event('crossborder', t('海外订单，国内作息', 'Across time zones'),
      t('凌晨两点，许总拉你进了海外客户群。第一条消息是「早上好」，第二条是「英文版什么时候能交？」','Xu adds you to an overseas client chat at 2 a.m. “Good morning! When can we have the English version?”'),
      choice('熬夜自己做，谈好现结', 'Work nights for immediate payment', {sale:128, energy:-3}),
      choice('请翻译，走客户结算周期', 'Hire a translator and accept terms', {sale:162, cost:32, wait:2, rep:1}),
      choice('只卖现有版本', 'License the current version', {sale:54, energy:2})),
    r => r.role ? F.offer(r) : dispute(r,'code', '三月的合作方质疑你能否转售源码。渠道商暂停了签约，等你说明。','Your March contractor disputes your resale rights. A partner pauses the deal pending clarification.', 74, 120),
    () => event('filingeye', t('平台改了推荐规则', 'The algorithm changed'),
      t('昨天还有两千次访问，今天只剩你和你妈。新客从哪儿来？','Yesterday, 2,000 visitors. Today, you and your mum. Where will you find customers?'),
      choice('买流量冲一波销量', 'Buy traffic for a sales push', {sale:152, cost:60, energy:-1}),
      choice('给老客户做升级', 'Sell upgrades to existing clients', {sale:52, rep:2, energy:-2}),
      choice('渠道代销，明年一月结', 'Sell via partners, paid next January', {sale:176, wait:3, cost:18, energy:1})),
    () => event('bizplan', t('双十一，甲方也要打折', 'Everybody wants a discount'),
      t('大客户愿意包下你的档期，条件是要么打折，要么等他们明年走完付款流程。','A big buyer wants all your time. Offer a discount or wait until next year for payment.'),
      choice('打折现结，包掉整个档期', 'Discount for cash up front', {sale:118, energy:-3}),
      choice('原价交付，明年二月收款', 'Full price, due in February', {sale:210, wait:3, cost:38, energy:-1}),
      choice('拆成小单，十二月收款', 'Split the work, paid in December', {sale:104, wait:1, energy:1, rep:1})),
    () => event('capitaldragon', t('最后一单，跨年吗？', 'One last job'),
      t('最后一个月。明年到账的款能算进今年的营业收入，但今年分不到你口袋里。','It’s December. Work delivered now counts as sales, but next year’s receipts can’t fund this year’s payout.'),
      choice('冲刺交付，当月结清', 'Sprint to a cash settlement', {sale:156, cost:28, energy:-3}),
      choice('接下大单，等明年回款', 'Book a huge sale on credit', {sale:260, cost:46, wait:2, energy:-1}),
      choice('收尾放假，卖标准版', 'Sell the standard edition and take leave', {sale:58, energy:3}))
  ];

  function dispute(r, key, zh, en, fee, loss) {
    const joint = key === 'staff';
    if (!r.files[key]) return event('icoStar', t('省下来的麻烦', 'An open calendar'),
      joint ? t('二月你选择单干。没有离职交接要做，刚好有空接老客户的新单。','You stayed solo in February. No staff handover, so an old client gets your time.') :
        t('三月的模块是自己写的。渠道商看完演示，想直接买一批授权。','You built the module yourself in March. A partner wants licences.'),
      choice('接下整单，隔月收款', 'Take the whole deal on credit', {sale:100, wait:1, energy:-2}),
      choice('先卖一批现货', 'Sell a smaller batch now', {sale:60, energy:1}));
    const safe = r.files[key] === 'proof';
    return event(proofs[key][3], proofs[key][1], t(zh, en),
      choice('出示' + proofs[key][0].zh, 'Show ' + proofs[key][0].en, {locked:!safe, rep:1, energy:-1, resolve:key}),
      choice('谈一笔和解金', 'Negotiate a settlement', {cost:fee, resolve:key, energy:1}),
      choice('交给第三方全程处理', 'Outsource the dispute', {cost:loss, resolve:key, energy:3, rep:-1}));
  }

  const news = [
    [t('老客续订','Renewals'), 0], [t('云服务涨价','Hosting hike'), -10],
    [t('朋友介绍新客','Referral'), 18], [t('设备进水','Laptop flood'), -16],
    [t('插件上架热卖','Plugin sales'), 25], [t('客户暂停续费','Lost renewal'), -8],
    [t('老客户加单','Extra orders'), 12], [t('硬盘抢救','Disk recovery'), -12],
    [t('同行转单','Overflow work'), 20], [t('临时搬机房','Server move'), -18],
    [t('周末讲课','Weekend class'), 8], [t('临时加带宽','More bandwidth'), -6]
  ];
  function start(seed, day, role='solo') {
    let x = seed >>> 0;
    const order = news.map((_,i) => i);
    for (let i = order.length-1; i > 1; i--) {
      x = (Math.imul(x,1664525) + 1013904223) >>> 0;
      const j = 1 + x % i;
      [order[i], order[j]] = [order[j], order[i]];
    }
    return {day, order, role, seed:seed>>>0, personalLoss:0, month:1, phase:'deal', cash:capital, sales:0, costs:0, salary:0, hours:0,
      rep:2, energy:4, team:0, fixed:overhead, files:{}, invoices:[], journal:[]};
  }
  const due = r => r.invoices.filter(i => i.month <= r.month).reduce((a,i) => a+i.amount,0);
  const outstanding = r => r.invoices.reduce((a,i) => a+i.amount,0);
  const profit = r => r.sales - r.costs - r.salary;
  const bonus = r => Math.max(0, Math.min(profit(r), r.cash - capital));
  const personal = r => r.salary + bonus(r) - (r.personalLoss||0);
  const profile = r => F.profile(r,personal(r),outstanding(r));
  const hits = r => r.role ? F.callback(r) : [];
  const bills = r => r.fixed + r.team*12 + wage;
  const base = r => 8 + r.rep*4;
  const headline = r => news[r.order[r.month-1]];
  function market(r) {
    // Each day's clients have a different rush budget.
    return 14 + (r.order[r.month-1] * 7 % 6) * 4;
  }
  const forecast = r => r.cash + due(r) + base(r) + headline(r)[1] - bills(r) - hits(r).reduce((s,h)=>s+h.cost,0);
  const cap = (n,max) => Math.max(0,Math.min(n,max));

  function current(r) {
    if (r.phase==='hearing') return F.hearingCard(r);
    if (r.phase==='verdict') return {options:[{label:t('确认结果','Accept result')}]};
    if (r.phase==='fork') return F.fork(r);
    if (r.phase === 'deal') return events[r.month-1](r);
    if (r.phase !== 'work') return null;
    const ops = [];
    const pending = outstanding(r)-due(r);
    if (pending) {
      const fee = Math.ceil(pending*0.10);
      ops.push(choice('让利约一成，提前收尾款', 'Collect future invoices at about 90%', {collect:pending, cost:fee, energy:-1}));
    }
    for (const key in r.files) {
      if (r.files[key] !== 'risk') continue;
      const title=key==='funds'?t('请会计逐笔核对并审计','Reconcile transfers with an auditor'):
        key==='staff' && r.month>2?t('按今天的日期补签，保留空档记录','Sign now and document the gap'):
        t('协商补齐'+proofs[key][0].zh,'Negotiate '+proofs[key][0].en);
      ops.push(choice(title.zh,title.en,{proof:key,cost:22,energy:-2}));
    }
    if (r.role) {
      if (r.month===2 && r.files.staff==='risk')
        ops.push(choice('小魏暂时不签，发书面催签函并留存回复','Wei wants to wait. Document your request and her reply',{refusal:true,energy:-1}));
      ops.push(...F.repairs(r));
    }
    ops.push(choice('加班接急单', 'Take a rush job', {sale:market(r)+r.rep*4+r.team*20, energy:-2}),
      choice('回访客户，积累口碑', 'Check in with customers', {rep:1, energy:1}),
      choice('关机两天，好好睡觉', 'Switch off and get some sleep', {energy:3}));
    return event('oldpc', t('月底还够发工资吗？','Can you make payroll?'),
      t('本月还可以做一件事。月底自动恢复 2 点精力，最多存 5 点。现金不够付账，公司就停业。','One last action. Recover 2 energy at month end, up to 5. A cash shortfall closes the studio.'), ...ops);
  }
  function enabled(r,c) { return !c.locked && r.energy+(c.energy || 0)>=0; }
  function income(r,n) { r.sales+=n; r.cash+=n; }
  function spend(r,n) { r.costs+=n; r.cash-=n; }

  function act(r, index) {
    const card = current(r);
    const c = card && card.options[index];
    if (!c || !enabled(r,c)) return false;
    if (r.phase==='hearing') return F.argue(r,index);
    if (r.phase==='verdict') {
      const a=r.hearing;
      r.entry={start:r.cash,court:a};
      spend(r,a.cost);
      r.personalLoss=(r.personalLoss||0)+a.personal;
      r.rep=cap(r.rep+(a.outcome==='victory'?1:-1),5);
      r.files[a.key]='closed';
      delete r.hearing;
      if (a.level) {
        r.entry.title=t('小魏的劳动仲裁','Wei’s hearing');
        r.entry.deal=choice('出庭应诉','Defend the claim',{resolve:'staff'});
        r.phase='work';
      } else r.phase='deal';
      return true;
    }
    if (r.phase==='deal') {
      r.entry=Object.assign(r.entry||{start:r.cash},{deal:c,title:card.title});
    } else if (r.phase==='fork') {
      r.entry.side={...c,id:card.id,title:card.title};
    } else if(c.repair) c.restored=r.journal[c.repair-1].side.id;
    if (c.sale && c.wait) {
      r.sales+=c.sale;
      r.invoices.push({month:r.month+c.wait, amount:c.sale});
    } else income(r,c.sale || 0);
    if (c.collect) {
      r.cash+=c.collect;
      r.invoices=r.invoices.filter(i=>i.month<=r.month);
    }
    spend(r,c.cost || 0);
    r.energy = cap(r.energy+(c.energy || 0),5);
    r.hours += Math.max(0,-(c.energy || 0))*22;
    r.rep = cap(r.rep+(c.rep || 0),5);
    if (c.proof) r.files[c.proof]='proof';
    if (c.risk) r.files[c.risk]='risk';
    if (c.resolve) r.files[c.resolve]='closed';
    if (c.team) r.team=c.team;
    r.fixed += c.fixed || 0;
    if (r.phase==='deal') r.phase=r.role && F.fork(r)?'fork':'work';
    else if (r.phase==='fork') r.phase='work';
    else closeMonth(r,c);
    return true;
  }

  function closeMonth(r,work) {
    const e = r.entry;
    Object.assign(e,{work, recurring:base(r), due:due(r), news:headline(r), bills:bills(r)});
    e.hits=hits(r);
    for (const hit of e.hits) spend(r,hit.cost);
    r.cash+=e.due;
    r.invoices=r.invoices.filter(i=>i.month>r.month);
    income(r,e.recurring);
    if (e.news[1]>0) income(r,e.news[1]);
    else spend(r,-e.news[1]);
    spend(r,e.bills-wage);
    // Only salary actually paid goes into the founder's pocket.
    e.paid = Math.min(wage,Math.max(0,r.cash));
    r.salary+=e.paid;
    r.cash-=e.paid;
    r.hours+=132;
    if (r.month===7) r.team=0;
    r.energy=cap(r.energy+2,5);
    e.cash=r.cash;
    e.shortfall = Math.max(0, wage-e.paid-r.cash);
    r.journal.push(e);
    delete r.entry;
    r.phase = e.shortfall || r.month===12 ? 'done' : 'receipt';
  }
  function next(r) {
    if (r.phase!=='receipt') return false;
    r.month++;
    r.phase='deal';
    F.beginHearing(r);
    return true;
  }
  const endings = [
    ['F',t('客户说明天付款','Paid tomorrow, apparently'),t('公司先下班了。客户的财务还在走流程。','The studio closed before accounts payable got back to you.')],
    ['D',t('创业体验卡到期','Trial expired'),t('现金没撑到月底。最后一个关灯的人也是老板。','Cash ran out. The boss was the last one to turn off the lights.')],
    ['C',t('自费上班','Working for peanuts'),t('挺过了一年，你又点开了招聘网站。','You made it to December and reopened the job board.')],
    ['B',t('纸上富贵','Rich on paper'),t('报表看着很暖和，口袋里还在过冬。','The books look warm. Your wallet is still in winter.')],
    ['A',t('自雇也挺香','Making a living'),t('发工资那天，你在群里感谢了自己。','On payday you thanked yourself in the company chat.')],
    ['S',t('小老板，大生意','Small studio, big business'),t('今年终于不用拿存款给自己发工资了。','Your savings finally got a year off.')],
    ['SS',t('第一个一百万','First million'),t('赚够了。自动回复已经改成「人在休假」。','You made it. Your out-of-office reply is finally on.')],
    ['SSS',t('赚钱也能睡好觉','Well rested and rich'),t('赚到一百万，还给自己留了精力过年。','A million earned and enough energy left to celebrate.')]
  ];
  function ending(r) {
    if (r.journal[r.journal.length-1].shortfall) return endings[outstanding(r)?0:1];
    if (personal(r)<250) return endings[2];
    if (personal(r)>=target) return endings[r.energy>=4 ? 7 : 6];
    if (outstanding(r)>bonus(r)) return endings[3];
    return endings[personal(r)>=600 ? 5 : 4];
  }
  return {start,current,act,next,enabled,ending,profile,hits,proofs,capital,target,wage,startingBills:overhead+wage,base,headline,bills,forecast,
    due,outstanding,profit,bonus,personal};
});
