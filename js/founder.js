/* Story links between the studio, the original casebook and the two hearings.
   Store choices and evidence in the run. Reading a card never changes the run. */
(function(root, factory) {
  if (typeof module==='object' && module.exports) module.exports=factory(require('./content'));
  else root.Founder=factory(root.Content);
})(typeof self==='undefined'?this:self, function(C) {
  'use strict';
  const t=(zh,en)=>({zh,en});
  const opt=(zh,en,fx)=>({label:t(zh,en),...fx});
  const roles={
    solo:{name:t('AI 独立开发者','Indie AI developer'),art:'oldpc',
      intro:t('你辞掉了工作，用 AI 写出一套预约系统。第一位客户刚下单，老东家也发来了消息。','You quit your job and built a booking app with AI. Your first client and your old employer both have news.')},
    foreign:{name:t('来华创业者','International founder'),art:'arrivals',
      intro:t('你带着海外客户来到成都，独资开了一家软件公司。预约系统有了买家，你的工作手续还没办完。','You opened a wholly owned studio in Chengdu. Your booking app has a buyer, but your work papers are still pending.')}
  };
  const units={};
  for(const camp of C.CAMPAIGNS) for(const u of [...camp.chapters,camp.boss]) units[u.id]=u;
  function scene(id) {
    const [chapter,i]=id.split('/');
    return units[chapter].scenes[Number(i)];
  }

  // Each role's twelve monthly pools jointly cover its entire original route.
  const pools={
    solo:['solo-entity','solo-veil','solo-code','solo-ai','solo-code','solo-veil','solo-tax','solo-ai','solo-boss','solo-tax','solo-boss','solo-exit'],
    foreign:['visa','entity','chop','ip','labor','fx','labor','data','ip','tax','boss','boss']
  };
  function request(r) {
    const chapter=pools[r.role][r.month-1];
    const u=units[chapter];
    const i=(Math.imul((r.seed^(r.seed>>>16))+r.month*7+r.order[r.month-1]*11,2654435761)>>>0)>>>5;
    const id=chapter+'/'+(i%u.scenes.length);
    const sc=scene(id);
    const order=sc.choices.map((_,j)=>j);
    let x=(i^0xa314c725)>>>0;
    for(let n=order.length-1;n>0;n--) {
      x=(Math.imul(1664525,x)+1013904223)>>>0;
      const j=Math.floor((n+1)*x/4294967296);
      [order[j],order[n]]=[order[n],order[j]];
    }
    return {id,order,art:u.monster,topic:u.title};
  }
  function call(r) {
    const q=r.call, sc=scene(q.id);
    return {art:q.art,title:q.topic,story:sc.prompt,options:q.order.map(i=>{
      const c=sc.choices[i];
      return {label:c.text, advice:q.id, answer:i, energy:-1, rep:c.score-1, sale:[0,8,18][c.score]};
    })};
  }

  // A founder-specific scene changes both the books and a later negotiation.
  function fork(r) {
    const overseas=r.role==='foreign';
    if(r.month===1) return overseas ? {
      id:'visa/3',art:'visa',title:t('明早能来驻场吗？','On site tomorrow?'),
      story:t('客户想让你本人到成都门店培训。你的工作手续还没办完，培训费今天就能收。','The buyer wants you to train staff in Chengdu before your work papers are ready. They can pay today.'),
      options:[opt('请本地团队代为交付','Hire a local delivery partner',{cost:8,clear:true}),
        opt('等手续办好再排期','Wait for clearance',{energy:-1,clear:true}),
        opt('自己先去驻场','Go on site now',{sale:16,expose:true})]
    } : {
      id:'solo-code/0',art:'dayjobshadow',title:t('老东家认出了界面','A familiar interface'),
      story:t('前同事发来截图。「这不是我们去年的项目吗？」买家也想知道你用谁的设备、什么时候写的代码。','An ex-colleague recognises the interface. Your buyer asks where and when the booking app was built.'),
      options:[opt('整理私人设备和开发记录','Document your own devices and timeline',{energy:-1,clear:true}),
        opt('请人核对权属材料','Pay for an ownership review',{cost:8,clear:true}),
        opt('先收加急费，回头再解释','Take the rush fee and explain later',{sale:16,expose:true})]
    };
    if(r.month===4) return overseas ? {
      id:'ip/0',art:'squatter',title:t('中文名上了热搜','A name goes viral'),
      story:t('粉丝给产品取了个中文名「约好了」。印着新名字的联名周边明天就要开卖。','Fans named the app “Booked!” in Chinese. A partner wants that name on merchandise tomorrow.'),
      options:[opt('先做检索和申请','Check the name and file first',{cost:9,clear:true}),
        opt('先卖联名款','Launch the merchandise now',{sale:24,expose:true}),
        opt('先用已有授权的品牌','Use a licensed partner brand',{energy:-1,clear:true})]
    } : {
      id:'solo-ai/1',art:'labelmark',title:t('一键生成宣传海报','One-click posters'),
      story:t('客户想用新功能批量生成门店海报。渠道要求说明哪些图片由 AI 生成，今晚就是上线窗口。','Stores want AI posters. The distributor asks how generated images will be labelled before tonight’s launch.'),
      options:[opt('赶在今晚发无标识版','Release without labels tonight',{sale:24,expose:true}),
        opt('先加标识再发','Add labels before launch',{energy:-1,clear:true}),
        opt('委托渠道处理标识','Outsource the labelling',{cost:9,clear:true})]
    };
    if(r.month===8) return {
      id:'data/1',art:'crossborder',title:t('演示库里有真人','Real people in the demo'),
      story:t('海外渠道商要看后台。预约表里有顾客姓名、手机号和到店时间。对方愿意为今晚的演示加钱。','Your overseas reseller offers a premium for a demo tonight. The live database contains names, phone numbers and appointments.'),
      options:[opt('造一套虚构演示数据','Build a synthetic demo',{energy:-1,clear:true}),
        opt('先把原表传过去','Send the raw list now',{sale:30,expose:true}),
        opt('请团队制作离线样片','Commission an offline walkthrough',{cost:8,clear:true})]
    };
    if(r.month===10) return {
      id:'boss/1',art:'audit',title:t('会计发来三个问号','Three messages from accounting'),
      story:t('检查通知到了。几笔推广费缺少原始凭证，会计正在等你拍板。','An inspection is coming. Your accountant is missing receipts for campaign expenses.'),
      options:[opt('停下手头的活，核对原件','Pause to reconcile originals',{energy:-1,clear:true}),
        opt('委托会计整理并说明缺口','Have the accountant document the gaps',{cost:10,clear:true}),
        opt('先把时间留给付费客户','Use the time for a paying client',{sale:18,expose:true})]
    };
    return null;
  }

  const callbacks={
    1:[5,36,t('客户追问交付资格，临时请团队接手','A partner had to cover the on-site training'),t('前东家来函，补做代码溯源','Your old employer challenged the code history')],
    4:[9,52,t('品牌被抢注，买方压价','A trademark dispute cut the offer'),t('海报被退回，渠道要求返工','The distributor rejected unlabelled posters')],
    8:[10,64,t('演示数据引发投诉，停工核查','A complaint about the demo forced a review')],
    10:[12,42,t('凭证没对上，年底加急查账','Missing receipts forced a rush review')]
  };
  function callback(r) {
    const bills=[];
    r.journal.forEach((entry,i)=>{
      const trigger=callbacks[i+1];
      if(entry.side?.expose && trigger && trigger[0]===r.month) {
        bills.push({month:i+1,cost:trigger[1],reason:trigger[r.role==='solo'&&trigger[3]?3:2]});
      }
    });
    return bills;
  }

  function finance(r) {
    return {art:'commingle',title:t('客户想扫你的个人码','“Can I just scan your QR code?”'),
      story:t('门店要续约。财务下月才能对公付款，店长说今天就能转到你的微信。你打算怎么收、怎么记？','A store renews. Corporate payment takes a month, but the manager can pay your personal wallet now. How will you record it?'),
      options:[
        opt('对公收款，委托独立核账','Company transfer with an independent review',{sale:90,wait:1,cost:12,proof:'funds'}),
        opt('对公收款，自己保管流水','Company transfer, keep statements',{sale:90,wait:1,energy:-1,risk:'funds',bank:true}),
        opt('先收个人微信，再转给公司','Route payment through your own wallet',{sale:90,risk:'funds',personal:true})]};
  }
  function offer(r) {
    const own=!r.files.code, ok=r.files.code==='proof';
    return {art:own?'icoStar':'ownershade',title:t('收购方来查源代码','A buyer checks your source code'),
      story:own?t('三月你自己写了精简版。收购方看过提交记录，愿意买下早期版本，不影响你继续运营。','You built the smaller version yourself. The buyer wants the early edition. You retain the ongoing business.'):
        t('三月的外包团队也在出售同一模块。收购方只买权属能说清的旧版代码，付款记录能帮上忙吗？','Your March contractor is selling the same module. A buyer wants the old code only if you can show who owns it.'),
      options:[
        opt(own?'出售自研旧版':'出示权属协议，成交',own?'Sell your original edition':'Show the assignment and close',{sale:own?85:125,energy:-2,locked:!own&&!ok,resolve:own?null:'code',closedSale:true}),
        opt('保留代码，只卖服务','Keep the code and sell support',{sale:46,rep:1,resolve:own?null:'code'}),
        opt('另做一套，年底收款','Build afresh for December payment',{sale:108,cost:40,wait:3,resolve:own?null:'code'})]};
  }

  // The two original battle trees supply responses, gates, meters and outcomes.
  // Adapt facts and awards to this studio's actual dates and saved documents.
  function beginHearing(r) {
    const staff=r.month===7;
    if(!r.role || !(staff?r.team:r.month===11 && r.files.funds)) return;
    const level=staff?1:0, key=staff?'staff':'funds';
    const evidence=staff?['ev-offer-email','ev-payroll','ev-social-insurance']:[];
    const late=staff && r.journal.some((e,i)=>i>1 && e.work.proof==='staff');
    if(staff && r.journal[1].work.refusal) evidence.push('ev-refusal-record');
    if(staff && r.files.staff==='proof') evidence.push('ev-signed-contract');
    if(!staff && !r.journal[5].deal.personal) evidence.push('ev-separate-accounts');
    if(!staff && r.files.funds==='proof') evidence.push('ev-audit-fundflow');
    r.hearing={level,key,evidence,late,round:'round-1',...C.LEVELS[level].battle.start,moves:[]};
    r.phase='hearing';
  }
  function hearingCard(r) {
    const a=r.hearing, level=C.LEVELS[a.level];
    const round=level.battle.rounds.find(o=>o.id===a.round);
    const options=round.options.map((o,index)=>{
      let label=o.text;
      if(a.level && o.requiresEvidence?.includes('ev-signed-contract'))
        label=a.late?t('提交后来补签的合同和实际日期','Show the later contract and its true date'):t('提交二月签署的劳动合同','Show the February contract');
      if(!a.level && o.requiresEvidence?.includes('ev-audit-fundflow'))
        label=t('出示逐笔核对的资金流审计','Submit the reconciled cash-flow audit');
      return {label,index,locked:!(o.requiresEvidence||[]).every(id=>a.evidence.includes(id)),hint:o.lockedHint};
    });
    return {art:a.level?'arbitrator':'judge',title:level.title,story:a.round==='round-1' ?
      (a.level?t('小魏离职，主张入职时没签合同。周先生拿着她的录用邮件走进仲裁庭。你先交哪份证据？','Wei leaves and claims there was no signed contract at hiring. What will you present at arbitration?'):
      t('服务器供应商就争议款起诉。韩律师要求你个人也承担公司债务。法官问，六月那笔续费经过谁的账户？','A server supplier wants you personally liable for a disputed bill. Whose account received the June renewal?')):round.attack, options};
  }
  function argue(r,index) {
    const a=r.hearing,b=C.LEVELS[a.level].battle;
    const card=hearingCard(r);
    if(!card.options[index]||card.options[index].locked) return false;
    const opt=b.rounds.find(x=>x.id===a.round).options[index];
    for(const k of ['credibility','poise','conviction']) a[k]=Math.max(0,Math.min(100,a[k]+(opt[k]||0)));
    let outcome=opt.outcome;
    if(a.credibility<=0) outcome='defeat';
    else if(a.poise<=0) outcome='victory';
    const again=opt.next===a.round;
    if(!outcome && again && (a.moves.some(m=>m.round===a.round) || !card.options.some((o,i)=>!o.locked && i!==index))) outcome='defeat';
    if(outcome==='victory' && a.late) outcome='risky';
    let reply=opt.response;
    if(outcome) {
      if(a.level) reply=outcome==='victory'?t('仲裁员核对了二月签字页，小魏的这项请求未获支持。','The February signature answers Wei’s claim.'):
        outcome==='risky' && opt.requiresEvidence?.includes('ev-refusal-record')?t('你提交了二月的书面催签函和小魏的回复。双方根据记录达成和解。','Your February request and Wei’s reply help the parties settle.'):
        outcome==='risky'?t('合同后来补签，之前的空档仍在。双方就这段争议达成和解。','The later contract left an earlier gap. Both sides settle the disputed period.'):
        t('邮件、工资和社保记录没能回答何时签字。小魏的请求获得支持。','Payroll and emails could not establish a signature. Wei’s claim succeeds.');
      else reply=outcome==='victory'?t('法官逐笔核对了公司和个人往来。本案中，供应商追加你个人承担责任的请求未获支持。','The reconciled records answer the disputed transfers. The claim against you personally fails.'):
        t('账簿说明了赚多少钱，却没说清钱归谁。本局你也要为这笔争议款买单。','The books show earnings but not ownership. You have to contribute personally in this case.');
    }
    a.moves.push({round:a.round,index,label:card.options[index].label,reply,tone:opt.tone});
    a.round=opt.next||a.round;
    if(outcome) {
      a.outcome=outcome;
      a.cost=a.level?({victory:0,risky:24,defeat:60})[outcome] : (outcome==='victory'?6:18);
      a.personal=!a.level && outcome==='defeat'?90:0;
      r.phase='verdict';
    }
    return true;
  }
  const topics={
    receipt:['ip/3','nocontractfrog'],staff:['labor/0','doublewage'],
    code:['solo-code/3','solo-code'],funds:['solo-veil/2','solo-veil']
  };
  // Derive the collection from the journal so reopening a receipt never
  // grants rewards again or downgrades a creature caught in another run.
  function finds(e) {
    const list=[];
    const key=e.deal.proof||e.deal.risk||e.deal.resolve;
    if(key && topics[key]) {
      const [id,monster]=topics[key];
      const caught=!!(e.deal.proof || e.work.proof===key || e.deal.closedSale ||
        (key==='receipt' && e.deal.resolve && !e.deal.cost));
      list.push({id,monster,caught,shiny:!!e.deal.proof});
    }
    if(e.work.proof && e.work.proof!==key) {
      const [id,monster]=topics[e.work.proof];
      list.push({id,monster,caught:true});
    }
    if(e.side) {
      const id=e.side.id;
      list.push({id,monster:scene(id).rare||id.split('/')[0],caught:!!e.side.clear});
    }
    if(e.court) {
      const level=C.LEVELS[e.court.level];
      list.push({id:topics[e.court.key][0],monster:level.dexEntry.id,caught:e.court.outcome==='victory'});
    }
    if(e.work.advice) {
      const id=e.work.advice, sc=scene(id);
      list.push({id,monster:sc.rare||id.split('/')[0],caught:sc.choices[e.work.answer].score===2,advice:true});
    }
    const unique=new Map();
    for(const item of list) {
      const prev=unique.get(item.monster);
      if(!prev || (item.caught && !prev.caught)) unique.set(item.monster,item);
    }
    return Array.from(unique.values());
  }
  const types=[
    ['audit',t('稳健乌龟','Steady turtle'),t('你先保住了公司。下次试着把一部分安全垫换成订单。','You protected the studio. Try putting part of that buffer to work.')],
    ['icoCash',t('商业狐狸','Deal fox'),t('客户说下月付款，你已经把提前回款的条件写好了。','Before a client asks for terms, you already have a cash offer ready.')],
    ['borrowghost',t('亡命型创业家','High roller'),t('你敢抢时间。下次先算算，省下来的时间够不够收拾残局。','You buy speed. Check whether the time saved can cover the cleanup.')],
    ['oldpc',t('牛马型老板','Your own toughest boss'),t('辞职成功。新老板给你排的班，比上一位还满。','You escaped your boss, then gave yourself even longer hours.')],
    ['soloturtle',t('佛系企业家','Off-duty founder'),t('你把休息日也写进了商业计划。记得给现金流留个座。','Rest days made the business plan. Leave room for cash flow too.')],
    ['wei',t('天生领导者','Team builder'),t('你把两个人的配合变成了产能，也给交接留了余地。','You turned teamwork into capacity and planned for the handover.')],
    ['lawyer',t('合规大师','Paperwork pro'),t('你最值钱的资产，可能是按月份排好的文件夹。','Those dated folders might be your most valuable asset.')],
    ['squatter',t('风口追逐者','Trend chaser'),t('你擅长抢窗口。签下一单前，先看上一单哪天到账。','You spot opportunities. Check when the previous one actually pays.')],
    ['capitaldragon',t('商业大亨','Business tycoon'),t('你把订单变成了现金，也守住了公司和自己之间的边界。','You turned sales into cash while keeping the company separate.')]
  ];
  const labels=[t('商业嗅觉','Opportunity'),t('风险意识','Risk control'),t('财务管理','Cash flow'),t('团队管理','Teamwork'),t('谈判能力','Negotiation'),t('冒险倾向','Risk appetite'),t('工作强度','Workload')];
  function profile(r,personal,unpaid) {
    let risks=0,safe=0,repairs=0,rush=0,rest=0,collect=0,credit=0,service=0,wins=0,losses=0,hired=false;
    const moments=[];
    const add=(m,cost,title)=>moments.push({month:m,cost,title});
    r.journal.forEach((e,i)=>{
      if(e.deal.team) hired=true;
      if(e.deal.risk || e.side?.expose) risks++;
      if(e.deal.proof || e.side?.clear) safe++;
      if(e.deal.wait) credit++;
      if(e.work.proof || e.work.refusal) repairs++;
      if(e.work.collect) collect++;
      if(e.work.energy===-2 && e.work.sale) rush++;
      if(e.work.energy===3) rest++;
      if(e.work.rep>0) service++;
      if(e.court) {
        const a=e.court;
        if(a.outcome==='victory') wins++; else losses++;
        const source=a.level?2:6;
        add(i+1,a.cost+a.personal,t(source+' 月「'+r.journal[source-1].deal.label.zh+'」影响了这次'+(a.level?'劳动仲裁':'财产混同庭审')+'。', 'Your month '+source+' decision “'+r.journal[source-1].deal.label.en+'” shaped the hearing.'));
      }
      for(const hit of e.hits||[]) add(i+1,hit.cost,t(hit.month+' 月的决定让你付出代价。'+hit.reason.zh+'。','Month '+hit.month+' came back. '+hit.reason.en+'.'));
      if(e.deal.resolve==='receipt'&&e.deal.cost) add(i+1,e.deal.cost,t('一月的验收纠纷最终花了这笔钱。','The January delivery dispute came at a price.'));
    });
    const n=r.journal.length, last=r.journal[n-1], short=!!last.shortfall;
    const pct=x=>Math.min(100,Math.max(0,Math.round(x)));
    const values=[
      pct(r.sales/n/1.35),pct(55+safe*6+repairs*4-risks*10-losses*8+wins*5),
      pct(100-100*unpaid/Math.max(1,r.sales)-(short?60:0)-r.journal.filter(e=>e.cash<50).length*6),
      hired?pct(50+r.rep*5+service*4+(r.journal[6]?.court?.outcome==='victory'?18:0)-(r.journal[6]?.court?.outcome==='defeat'?30:0)):null,
      pct(30+collect*10+wins*13+service*5+r.rep*4),
      pct(10+risks*16+credit*5),pct((r.hours/n-110)/1.1)
    ];
    const merit=values.slice(0,5).filter(x=>x!==null);
    const score=pct(merit.reduce((a,b)=>a+b,0)/merit.length-(short?12:0));
    const type=losses>=2||risks>=4?2 : personal>=1000 && values[1]>=75?8 :
      rush>=5?3 : rest>=5?4 : hired && wins && r.journal[6]?.court?.outcome==='victory' && service>=2?5 :
      risks===0 && safe>=4?6 : collect>=2?1 : credit>=3||risks>=2?7 : 0;
    const [art,name,description]=types[type];
    const line=short?t('公司没撑到发薪日。下次接单前，先看客户的付款日排在工资日前还是后。','Payroll came first. Check the client’s payment date before taking the next deal.'):description;
    if(short) add(n,last.shortfall,t('发薪日现金缺口。还有 '+(unpaid*1000).toLocaleString('en-US')+' 元销售款没到账。','Payroll shortfall. Outstanding sales ¥'+(unpaid*1000).toLocaleString('en-US')+'.'));
    const moment=moments.sort((a,b)=>b.cost-a.cost)[0];
    return {art,name,line,score,labels,values,moment,rush,rest,risks,repairs,wins,collect};
  }
  return {roles,scene,request,call,fork,finance,offer,beginHearing,hearingCard,argue,callback,callbacks,finds,profile};
});
