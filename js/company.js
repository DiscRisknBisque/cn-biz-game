/* Situations in the player's studio. IDs link to sources and collectibles in
   the casebook. Choices here are business actions, not quiz answers. */
(function(root, factory) {
  if(typeof module==='object' && module.exports) module.exports=factory();
  else root.CompanyStories=factory();
})(typeof self==='undefined'?this:self,function(){
  'use strict';
  const t=(zh,en)=>({zh,en});
  const people={
    lan:['msHan',t('阿岚 · 第一家门店','Lan · Your first store')],
    buyer:['bizplan',t('许总 · 连锁渠道','Xu · Retail partner')],
    wei:['wei',t('小魏 · 你的员工','Wei · Your employee')],
    books:['accountant',t('陈会计 · 工作室财务','Chen · Studio accounts')],
    team:['oldpc',t('工作室 · 发布前夜','Studio · Release night')],
    lawyer:['lawyer',t('顾律师 · 合同审查','Gu · Contract review')],
    agent:['visa',t('成都 · 办事窗口','Chengdu · Service desk')]
  };
  const stories={};
  // Every pair is a concrete decision and the problem it can leave behind.
  function add(id,person,title,story,care,fast,fallout) {
    stories[id]={id,person,title,story,care,fast,fallout};
  }
  add('solo-code/0','lan',t('老东家认出了界面','A familiar screen'),
    t('阿岚转来一张截图。「你前同事说，这个预约页是他们公司的。下周开业，我到底能不能用？」','Lan forwards a screenshot. “Your old team says this booking page is theirs. Can I use it at opening next week?”'),
    t('整理私人电脑上的开发时间线','Document the build on my own laptop'),t('告诉她放心用，先赶开业','Promise delivery and keep building'),t('老东家来函，紧急找人核对代码来源','An ownership letter forced an urgent code review'));
  add('solo-entity/0','lan',t('合同上到底写谁？','Who signs the order?'),
    t('阿岚要把预约系统推广到分店。她传来的合同还留着你接私活时的名字，收款栏却是工作室。','Lan wants more stores. Her contract still names you as a freelancer, but the studio will collect.'),
    t('把合同和收款都改到公司名下','Put the deal and payment in the studio’s name'),t('先沿用个人版合同','Keep the freelance agreement'),t('门店对不上签约方，临时重办供应商手续','The store required emergency supplier registration'));
  add('solo-entity/1','lawyer',t('索赔条款写了你的名字','Your name in the liability clause'),
    t('门店怕系统崩溃，把你和公司都写进了赔偿条款。阿岚说老供应商都是这么签的。','The store wants both you and the studio on the hook for outages. Lan says everyone signs this.'),
    t('谈清由公司履约，改掉个人承诺','Negotiate a company-only commitment'),t('原样签下，别耽误上线','Sign unchanged to launch on time'),t('客户追到你个人名下，另请律师重谈赔偿条款','Personal exposure required a separate negotiation'));
  add('solo-entity/2','books',t('代办又发来一张报价单','Another agency quote'),
    t('你想给预约产品单独开家公司。代办翻出旧手册，说只能挂在朋友名下，还得买他的年审套餐。','You want a second studio for bookings. An agent cites an old handbook to sell a nominee and audit package.'),
    t('核对现行要求，暂用现有公司','Check current requirements and keep one studio'),t('让代办按旧方案占个名额','Reserve the agent’s proposed structure'),t('解除代办安排，重做产品归属文件','Unwinding the agency plan required new ownership papers'));

  add('visa/0','agent',t('股东证能当工牌吗？','An owner’s badge?'),
    t('阿岚把你排进开业培训班。公司已经登记，你在成都的工作手续却还没办完。','Lan puts you on the training rota. Your studio is registered, but your work papers are pending.'),
    t('另排本地讲师，自己先办手续','Arrange a local trainer while papers clear'),t('拿股东登记页去驻场','Use the shareholder record for on-site work'),t('门店核验驻场资格，紧急更换讲师','The store’s check forced an emergency trainer swap'));
  add('visa/1','lan',t('同学能帮忙驻场吗？','A classmate on site'),
    t('阿岚还缺一名双语讲师。一起做过原型的留学生说他能来，只有学习类居留证件。','Lan needs a bilingual trainer. An international student who helped prototype the app offers to work on a student permit.'),
    t('先核对学校和居留手续再排班','Verify school and residence clearance first'),t('先让他做完这一周','Put him on this week’s rota'),t('讲师手续未齐，门店要求重新培训','The store requested replacement training'));
  add('visa/2','buyer',t('驻场名单上还有一位访客','A visitor on the roster'),
    t('海外合作者拿旅游签来成都玩。许总想趁他在，顺便把门店巡访与商务签约都排进去。','Your overseas partner is visiting Chengdu as a tourist. Xu asks for store visits and a signing tour.'),
    t('核对入境事由，把会谈移到线上','Check travel status and meet online'),t('把商务行程塞进旅游日程','Fit the business tour into the holiday'),t('行程临时取消，重排门店签约','A cancelled visit forced new signing arrangements'));
  add('visa/3','lan',t('明早能来驻场吗？','On site tomorrow?'),
    t('阿岚催你本人到店培训。你的工作手续还没办完，她已经把海报印好了。','Lan printed posters promising your appearance before your work papers cleared.'),
    t('委托本地团队，办妥再到店','Arrange local delivery pending clearance'),t('自己先去驻场','Go on site tomorrow'),t('培训被叫停，请本地团队补场','A local team had to repeat the training'));
  add('visa/4','agent',t('加钱就能走快线？','A shortcut for a fee?'),
    t('驻场前，代办说可以把你包装成高端人才，今晚就能交材料。履历表上多了两项你没拿过的奖。','An agent adds two fictional awards to your work application to speed up the store launch.'),
    t('核对类别，按真实履历提交','Check the category and file real credentials'),t('把申请全交给代办赶时间','Leave the rush application to the agent'),t('申请被退回，重新核验材料并改期','Returned paperwork forced new checks and dates'));
  add('visa/5','buyer',t('从远程签字到每周驻场','From remote signing to weekly shifts'),
    t('原本只用你在海外签字。现在许总要你每周到成都门店带班，合同上仍写着远程顾问。','You used to sign from abroad. Xu now wants weekly shifts in Chengdu under the same remote agreement.'),
    t('拆开远程签约和驻场安排','Separate remote signing from on-site duties'),t('沿用远程合同，按时到店','Keep the remote terms and take the shifts'),t('驻场安排被退，重新采购现场服务','Rejected staffing required replacement services'));

  add('labor/1','wei',t('试用期要半年？','Six months on probation?'),
    t('小魏把两年期的入职方案推了回来。「半年试用，工资打五折？我还得交房租呢。」','Wei slides the two-year offer back. “Six months at half pay? I have rent too.”'),
    t('核对期限和待遇，重写试用安排','Review pay and revise the probation terms'),t('先按旧模板排薪，赶紧开工','Start payroll with the old template'),t('小魏追讨试用期待遇，另付差额和协调费','Wei challenged probation pay, requiring back pay and mediation'));
  add('labor/2','wei',t('「能多发一点现金吗？」','“Could I have cash instead?”'),
    t('小魏刚付完房租押金，想把社保折成现金。她把一份自愿放弃声明放到了你桌上。','After a rental deposit Wei asks to take insurance contributions in cash. She hands you a waiver.'),
    t('正常参保，另谈周转安排','Keep coverage and discuss a separate advance'),t('收下声明，直接折现','Accept the waiver and pay cash'),t('小魏的参保记录有缺口，补办并处理争议','A gap in Wei’s coverage required correction and mediation'));
  add('solo-code/1','team',t('隔壁软件连错别字都抄了','Even the typo was copied'),
    t('新模块刚演示，竞品就换上了同款预约页。底图是 AI 画的，交互和排版你反复改了六版。','A rival copied your booking screen. AI drew the background, but you made six rounds of design edits.'),
    t('把设计过程和人工修改整理归档','Archive drafts and human edits'),t('只拿最终截图去投诉','File a complaint using only screenshots'),t('投诉材料不足，重新制作争议页面','Weak design records forced a page rebuild'));
  add('solo-code/2','team',t('交付前，扫描器亮了红灯','A red flag before delivery'),
    t('预约模块准备打包卖给连锁店。AI 补全的一段代码和一个 GPL 项目高度相似，买家要求闭源交付。','Your closed-source store package contains AI-completed code matching a GPL project.'),
    t('隔离这段代码，核对许可再交付','Isolate the code and verify its licence'),t('保留这段代码，按原计划打包','Ship the existing build on schedule'),t('买家要求清理许可争议，紧急替换依赖','Buyer review forced a last-minute dependency replacement'));
  add('chop/0','buyer',t('「章先留在我们这儿」','“Just leave the seal here”'),
    t('模块交付要盖十几份文件。许总的助理说把公章放她抽屉里，缺哪页她自己补。','The module needs a dozen stamped copies. Xu’s assistant offers to keep your company seal in her drawer.'),
    t('按清单逐份盖章，带走公章','Log each document and take the seal back'),t('把章留下，自己赶下一单','Leave the seal and move on'),t('多出一份盖章附件，花钱重新核对承诺','An extra stamped appendix required contract review'));
  add('chop/1','lawyer',t('签名栏留给了你','The last signature'),
    t('刚做完的模块要进连锁店。合同把法定代表人的签字和个人担保挤在同一栏。','The chain’s module agreement puts the legal representative’s signature and a personal guarantee in one box.'),
    t('拆开签约身份，重新确认授权','Separate signing roles and verify authority'),t('在原来的签名栏直接签','Sign in the combined box'),t('收购审查发现个人担保，另付解约成本','A personal guarantee required a release fee'));
  add('chop/2','lan',t('软件订单里多了十台机器','Ten machines in a software order'),
    t('阿岚想让你顺手进口十台取号机。你的工作室一直只做软件，报关和售后都没接触过。','Lan adds ten imported kiosks. Your software studio has never handled customs or hardware support.'),
    t('委托有经验的进口商，分开签约','Separate the hardware with an importer'),t('全部塞进软件报价','Bundle everything into the software quote'),t('设备交付卡住，临时改找进口商','Stalled hardware required an emergency importer'));

  add('solo-ai/0','team',t('三百条私信都在催同一个按钮','Three hundred requests'),
    t('门店想让顾客一键生成探店文案，直接发到公共广场。今晚十点前开通，平台多给一万推广费。','Stores want AI reviews posted to a public feed. The platform pays ¥10,000 for going live by ten.'),
    t('先开私密草稿，核对公开发布要求','Launch private drafts pending review'),t('今晚直接开放广场','Open the public feed tonight'),t('平台要求暂停广场，重新送审','The public feed was suspended for review'));
  add('solo-ai/1','lan',t('海报上那行小字能去掉吗？','Can you remove that label?'),
    t('阿岚想把系统生成的门店海报投到全城。她圈住了「AI 生成」四个字，说影响转化。','Lan wants citywide ads. She circles the AI label and says it hurts conversions.'),
    t('保留标识，重排海报','Keep the label and redesign'),t('按她的要求去掉标识','Remove the label as requested'),t('投放被退，整批海报要重做','The channel rejected the posters and required a reprint'));
  add('solo-ai/2','team',t('注册页只差一份隐私说明','One screen before launch'),
    t('预约小程序突然火了。手机号和邮箱都设成了必填，隐私说明里还写着别家公司的名字。','Your booking app went viral. Both phone and email are mandatory and the privacy notice still names another business.'),
    t('精简字段，逐项核对上架材料','Trim fields and review the listing'),t('保留模板，抢这波流量','Keep the template for the traffic spike'),t('上架审核退件，重做注册流程','Listing review required a new sign-up flow'));
  add('ip/0','buyer',t('大家叫它「约好了」','Everyone calls it Booked'),
    t('新中文名被转发上千次。许总想把名字印在下批门店招牌上，海外注册证上却只有英文名。','Xu wants the viral Chinese name on every sign. Your overseas certificate only shows the English brand.'),
    t('先检索中文名，再安排申请','Search and file for the Chinese name'),t('先印招牌，等销量稳定','Print signs before checking'),t('中文名起了争议，整批招牌重印','A name dispute required new signage'));
  add('ip/1','buyer',t('有人开价三十万','An asking price of ¥300,000'),
    t('产品上了热门。许总查到同类商标已被人抢先申请，对方发来一张转让报价单。','A matching mark surfaced after your viral launch. Its applicant sends Xu a transfer quote.'),
    t('评估异议，先用备用品牌','Review the filing and use a backup brand'),t('无视报价，继续铺原品牌','Roll out the existing name'),t('商标纠纷拖住交付，门店临时换名','A branding dispute required a rushed rename'));
  add('ip/2','team',t('取号机还没发布，展会先来了','A preview before release'),
    t('热门视频里出现了你的取号机。经销商要看软件和外壳设计，展台明早就开放。','Your kiosk appears in a viral clip. A distributor wants the software and casing design on display tomorrow.'),
    t('把源码和外观分开做保护评估','Review the software and design separately'),t('先把全部设计发给经销商','Send all designs to the distributor'),t('仿品先上架，重新设计外壳','A copycat launch forced a new casing'));
  add('ip/3','lan',t('熟人厂先开模','A familiar factory'),
    t('阿岚想配一批扫码支架。厂长说先发图纸，模具归谁等首批卖完再谈。','Lan orders scanner stands. The factory wants your drawings before settling who owns the mould.'),
    t('先约定模具归属和验收标准','Agree on mould ownership and acceptance'),t('先发图开工','Send drawings and start tooling'),t('工厂扣住模具，另开一套','The factory retained the mould and you needed a new one'));

  add('entity/0','lan',t('分店要单独开票','A second billing address'),
    t('阿岚想把系统带到外地。代办建议用当地代表处直接签新店的付费合同。','Lan is expanding. An agent suggests billing new stores through a representative office.'),
    t('核对签约主体，沿用成都公司','Use the existing studio after checking terms'),t('先让代表处签单','Have the representative office sign'),t('新店无法结算，重做签约和开票资料','The branch needed new billing and contract papers'));
  add('entity/1','buyer',t('预约系统要进网校','From bookings to classes'),
    t('许总介绍了一家网校。对方希望你直接运营付费课程，还把租场地的合同发了过来。','Xu introduces a school that wants you to operate paid courses and lease space.'),
    t('先核对准入范围，只谈技术服务','Check market access and scope the software work'),t('先答应运营，锁住场地','Commit to running classes and reserve space'),t('项目范围要调整，损失场地订金','A scope change cost the venue deposit'));
  add('entity/2','agent',t('登记表少了一栏','A missing contact'),
    t('你准备给新门店设服务网点。代办催着提交变更材料，登记联络员那一栏却空着。','Your new service location needs updated records. The agent wants to file with the liaison field blank.'),
    t('确认联络员和材料后提交','Confirm the liaison and documents'),t('按代办清单先提交','Submit the incomplete packet'),t('材料被退，加急补件并改期','Returned filings required expedited resubmission'));
  add('entity/3','books',t('「写一千万，看着有实力」','“Put down ten million”'),
    t('门店准备扩大合作。代办劝你把注册资本改成一千万，陈会计问这笔钱从哪里来。','An agent pitches a higher registered capital figure to impress the chain. Chen asks how you will fund it.'),
    t('按实际出资能力做预算','Budget against real funding capacity'),t('先按一千万做变更方案','Proceed with the ten-million proposal'),t('融资材料对不上，撤回增资方案重做','Funding checks forced a new capital plan'));
  add('boss/2','wei',t('小魏看见了撤岗通知','Wei sees the draft notice'),
    t('门店要求削减驻场预算。小魏看到排班表写着七月撤岗，问你打算怎么交接。','The store cuts staffing. Wei sees her post ending in July and asks how you will handle the change.'),
    t('约她谈交接、通知和补偿','Discuss notice, handover and compensation'),t('让她到时自己写辞职信','Ask her to resign in July'),t('小魏质疑离岗安排，另付交接和协调费','Wei disputed the exit terms, adding handover costs'));
  add('solo-boss/2','lawyer',t('那张截图变成了律师函','The screenshot becomes a letter'),
    t('一月问界面的那位前同事又来了。这次收件人是阿岚，她要你在收购前给个书面答复。','Your former team wrote to Lan about January’s screen. She needs a written answer before the sale.'),
    t('对照岗位职责和提交时间正式回复','Reply with job scope and commit dates'),t('等收购方来问再解释','Wait for the buyer to ask'),t('权属争议悬而未决，临时请人重做界面','An open claim required a new interface'));

  add('solo-veil/0','books',t('你的首付还差一截','A shortfall on your deposit'),
    t('年单谈妥了，房产中介也催你交订金。你打开网银，默认选中的正是工作室账户。','The new deal is agreed and your home deposit is due. Your banking app defaults to the studio account.'),
    t('切回私人账户，另筹订金','Switch accounts and arrange personal funds'),t('把私人订金列进公司垫款清单','List the deposit as a company advance'),t('个人垫款留在账上，加急追查股东往来','An outstanding advance required a shareholder review'));
  add('fx/0','books',t('追加资金往哪儿汇？','Where should the funds go?'),
    t('为了给新门店扩容，你准备从海外追加投入。银行发来两份收款资料，一份是你的个人账户。','You plan overseas funding for more capacity. One of the bank’s two account sheets is personal.'),
    t('向银行核对公司出资路径','Verify the corporate funding route'),t('先把个人账号发过去','Send the personal details first'),t('款项退回，服务器扩容要加急','Returned funds delayed server expansion'));
  add('fx/1','books',t('「这笔钱闲着也是闲着」','“That money is sitting idle”'),
    t('扩容设备下月才付款。合作方想临时借用你的外汇资本金，承诺一周就还。','Equipment is due next month. A partner asks to borrow foreign capital for a week.'),
    t('留足设备款，核对资金用途','Reserve the funds for equipment'),t('答应周转，先维护关系','Offer a short loan to keep the partner happy'),t('资金未按期归位，临时租服务器','Late funds forced a temporary server lease'));
  add('fx/3','books',t('房东又发来了收款码','Another rent request'),
    t('你的私人房租和工作室续租同一天到期。房东说合成一笔公司转账最省事。','Home and office rents coincide. Your landlord wants one transfer from the studio.'),
    t('把两份租约和付款分开','Separate the leases and payments'),t('合并转账，月底再拆','Combine transfers and sort it out later'),t('个人房租混入公司账，重做资金核对','Personal rent in the books required reconciliation'));

  add('data/0','team',t('海外版也要在国内上线','A domestic mirror'),
    t('英文版刚谈完，门店也要一份国内镜像。域名已经指向境内服务器，服务商还在等备案材料。','Stores want a domestic mirror of the English site. The host is waiting for filing documents.'),
    t('先走内测，备齐材料再公开','Test privately while preparing filings'),t('先开放网址抢首发','Make the site public tonight'),t('服务商暂停访问，紧急补办上线手续','Hosting suspension forced an emergency relaunch'));
  add('data/1','buyer',t('演示库里有真人','Real people in the demo'),
    t('许总约了海外客户看后台。预约表里有顾客姓名和手机号，他说直接发原表最快。今晚演示能多拿一万二。','Xu needs an overseas demo. The live schedule contains names and phone numbers. He offers ¥12,000 for the raw file tonight.'),
    t('用虚构预约做演示','Use fictional bookings for the demo'),t('按原样把预约表发过去','Send the live schedule'),t('顾客投诉数据外流，停工排查','A privacy complaint halted delivery for investigation'));
  add('data/2','buyer',t('一万条「精准客源」','Ten thousand leads'),
    t('海外版要找种子客户。渠道发来一万条手机号，问今晚能不能用你的系统群发邀请。','Your launch partner sends an unexplained list of phone numbers for a mass invitation.'),
    t('退回名单，改用主动报名','Return the list and invite opt-ins'),t('先发一轮试试','Send a trial batch'),t('收件人投诉，短信通道停用后重建','Complaints required a new messaging channel'));

  add('solo-tax/0','books',t('利润能全拿回家吗？','Is it all yours?'),
    t('你按个体户时期的算法做了年底预算。陈会计拿起计算器，问公司和个人两边的账都算过没有。','Chen spots a sole-trader formula in your year-end budget. “Did you budget the business and owner separately?”'),
    t('分开测算公司利润和分配','Model company profit and payout separately'),t('沿用原预算继续花','Keep spending against the old budget'),t('预算高估可用现金，临时取消采购','Overestimated cash forced a purchasing cancellation'));
  add('solo-tax/1','buyer',t('推广商承诺税负只要 3%','A pitch for three percent'),
    t('推广商想把合同转去异地空壳，还说全套手续都能包，今晚就能上线。','Your promoter promises a quick campaign through a distant shell company.'),
    t('核对实际服务方再签','Verify who delivers before signing'),t('接受打包方案赶投放','Take the package for a faster launch'),t('服务方无法核实，重新采购推广','An unverifiable supplier forced a campaign restart'));
  add('solo-tax/2','lan',t('报价单漏了一行','A missing line on the quote'),
    t('阿岚说下一单必须开指定税率的专票。报价已经发出，陈会计还没看过。','Lan wants a particular VAT invoice for the next order. Chen hasn’t reviewed your quote.'),
    t('核对能开哪些票，再重谈含税价','Verify invoicing and renegotiate the price'),t('先按原价承诺开票','Promise the invoice at the old price'),t('票种和报价不匹配，承担改价损失','Invoice terms forced a price adjustment'));
  add('solo-boss/1','books',t('六月那笔垫款还挂着','The advance is still open'),
    t('陈会计把六月的订金记录推到你面前。「还有两个月就跨年，怎么处理这笔股东往来？」','Chen points to June’s deposit advance. “How do we close this before year-end?”'),
    t('核销垫款记录，按真实日期核对','Reconcile the advance and verify dates'),t('先把核对推到明年','Postpone the review until next year'),t('年末核账追到个人垫款，另做专项核查','Year-end review required a separate advance check'));
  add('tax/0','books',t('小票掉进了火锅里','The receipt fell in the hotpot'),
    t('客户答谢饭吃完了。陈会计收到一张油乎乎的小票照片，餐厅还没开发票。','Chen gets a greasy photo after a client dinner. The restaurant hasn’t issued an invoice.'),
    t('联系餐厅补齐报销凭证','Request supporting documents'),t('直接用照片报销','Submit the photo alone'),t('报销凭证被退，月底重新核账','Rejected expenses required a second review'));
  add('tax/1','books',t('钱到了，表上还是零','Money in, zero on the form'),
    t('翻到前几个月的到账记录，陈会计发现代账草稿里有一页全是零。今晚就是提交窗口。','Chen spots an all-zero draft despite earlier receipts. Filing closes tonight.'),
    t('按合同和日期逐笔复核','Reconcile receipts and contract dates'),t('先交草稿，过后再核','Submit the draft now'),t('申报记录和到账记录不符，重新核对','Filing mismatches required rework'));
  add('tax/2','books',t('你今年在成都住了多久？','How long in Chengdu?'),
    t('海外房租也到账了。陈会计问你的居住天数，你翻了半天只找到两张机票。','Overseas rent arrived too. Chen asks for your travel dates, but you can only find two tickets.'),
    t('核对出入境记录和境外收入','Check travel records and foreign income'),t('只交国内工资记录','Provide only local payroll'),t('境外收入资料遗漏，另付专项复核费','Missing foreign income records required specialist review'));
  add('boss/0','buyer',t('推广费还能返现？','A campaign kickback?'),
    t('渠道提出开一笔没发生过的咨询费，再把钱返给你。对方催你趁财务下班前点确认。','A channel partner offers a rebate on fictitious consulting. They want an answer before closing.'),
    t('拒绝，留存对方的报价','Decline and retain the proposal'),t('把这份报价交给财务走流程','Send the proposed invoice for processing'),t('异常报价触发查账，暂停渠道合作','An invoice review suspended the channel'));
  add('boss/1','books',t('会计发来三个问号','Three messages from Chen'),
    t('检查通知到了。工作室有几笔推广费只剩聊天截图，原始凭证还在渠道手里。','An inspection is coming. Only screenshots remain for ads billed through your channel.'),
    t('如实说明，向渠道追索原件','Disclose the gap and request originals'),t('先忙客户，查账以后再说','Serve clients and delay the review'),t('凭证迟迟不齐，年底加急查账','Missing documents forced a rush review'));

  add('solo-exit/0','books',t('一月能不能给自己放个长假？','A long January break?'),
    t('最后一单定了，你想暂停接单。陈会计问，放假期间谁处理公司的申报？','You’re pausing new orders. Chen asks who will handle filings while you’re away.'),
    t('安排假期值守和申报日历','Arrange filing cover for the break'),t('今晚就把代账服务停掉','End bookkeeping tonight'),t('交接无人接手，年末加急续约','No one took over, forcing an emergency renewal'));
  add('solo-exit/1','lawyer',t('有人要买下工作室','A proposed studio sale'),
    t('买家发来一份意向书，准备收产品、关原公司。清算负责人一栏写着「代办全权负责」。','A buyer proposes taking the product and closing the studio. The draft leaves the whole wind-down to an agency.'),
    t('列清负责人与清算时点再谈','Specify responsibilities and timing'),t('直接把交接全留给代办','Delegate the entire handover'),t('交接方案被退，另请人重做清算预案','The buyer rejected the wind-down plan'));
  add('solo-exit/2','lan',t('老客户还留着你的承诺','One last promise'),
    t('阿岚发现你在谈转让。「就算明年公司关了，一月那批订单的售后算谁的？」','Lan hears you may sell. “Who handles January’s warranties if you close next year?”'),
    t('列明未结售后，书面确认接手人','List open warranties and agree on cover'),t('把旧工单全归档，不再回复','Archive the old tickets unanswered'),t('客户要求补做售后交接，另付托管费','Unresolved warranties required paid support cover'));
  add('boss/3','books',t('回国机票已经订好','A flight home'),
    t('你要回国过节，也在考虑明年撤掉成都业务。银行和税务的信件还寄往快到期的办公室。','You are flying home and may close the Chengdu operation. Official mail still goes to an expiring office.'),
    t('安排留守联系人和退出流程','Arrange local cover and an exit plan'),t('先退租，回国之后再管','Drop the lease and fly home'),t('文件无人签收，紧急安排本地交接','Unattended mail required emergency local cover'));
  add('fx/2','books',t('年终款要汇到海外','Sending profits home'),
    t('你想把可分配的利润汇回海外。银行要看利润分配材料，陈会计正准备下班。','You want to remit eligible profit overseas. The bank requests distribution records as Chen is leaving.'),
    t('先核对可分配金额和汇款材料','Verify distributable profit and paperwork'),t('直接按账面余额发申请','Apply using the account balance'),t('银行退件，重新准备分配材料','The bank returned the remittance application'));
  add('tax/3','books',t('分红表还是旧版','Last year’s payout template'),
    t('年末分配表把你填成了海外公司股东。你翻出执照，股东明明是你个人。','The payout form lists a foreign company as owner. The registered shareholder is you personally.'),
    t('按个人身份复核当期分配规则','Review current rules for individual owners'),t('沿用旧表赶在放假前提交','Submit the old form before the break'),t('股东身份填错，年底紧急更正申报','Owner details required a last-minute correction'));

  // Only draw situations whose people and documents exist in this run.
  const chapters=(chapter,n)=>Array.from({length:n},(_,i)=>chapter+'/'+i);
  function candidates(r) {
    const solo=r.role==='solo', jan=r.journal[0]?.side, june=r.journal[5]?.side;
    switch(r.month) {
      case 1: return solo?['solo-code/0',...chapters('solo-entity',3)]:chapters('visa',6);
      case 2: return r.team?['labor/1','labor/2']:[];
      case 3: return solo?['solo-code/1','solo-code/2']:chapters('chop',3);
      case 4: return solo?chapters('solo-ai',3):chapters('ip',4);
      case 5:
        if(jan?.id==='solo-code/0') return ['solo-boss/2'];
        return [...(r.team?['boss/2']:[]),...(solo?[]:chapters('entity',4))];
      case 6: return solo?['solo-veil/0']:['fx/0','fx/1','fx/3'];
      case 8: return chapters('data',3);
      case 10:
        if(june?.id==='solo-veil/0' && pending(r,6)) return ['solo-boss/1'];
        return [...chapters(solo?'solo-tax':'tax',3),'boss/0','boss/1'];
      case 12: return solo?chapters('solo-exit',3):['fx/2','tax/3','boss/3'];
      default: return [];
    }
  }
  const schedule={1:[5,28],2:[7,22],3:[9,34],4:[9,38],5:[7,18],6:[11,26],8:[10,42],10:[12,24],12:[12,10]};
  function pending(r,month) {
    return !!r.journal[month-1]?.side?.expose && !r.journal.some(e=>e.work.repair===month || e.side?.settles===month);
  }
  function fork(r) {
    const pool=candidates(r);
    if(!pool.length) return null;
    const n=Math.imul((r.seed^(r.seed>>>16))+r.month*7+r.order[r.month-1]*11,2654435761)>>>0;
    const id=pool[(n>>>5)%pool.length], card=stories[id];
    const [art,speaker]=people[card.person];
    const [due,cost]=schedule[r.month];
    const letter=id==='solo-boss/2', advance=id==='solo-boss/1';
    const ready=letter && !pending(r,1);
    const deadline=letter?9:due;
    const safe={label:card.care,clear:true};
    if(ready) {
      safe.label=t('附上一月存好的材料，当天回复','Reply today with January’s records');
      safe.rep=1;
    } else if(r.energy>0) safe.energy=-1;
    else { safe.cost=8;safe.assisted=true; }
    if(r.month===2) safe.rep=1;
    if(advance) safe.settles=6;
    const rush={label:card.fast,expose:true,energy:1,deadline,loss:cost};
    if(id==='data/1') rush.sale=12;
    if(id==='solo-ai/0') rush.sale=10;
    if(advance) rush.settles=6; // One unresolved review rolls forward to December.
    const options=(n>>>28)%2?[rush,safe]:[safe,rush];
    return {...card,art,speaker,options};
  }
  function aftermath(side) {
    if(!side?.title) return null;
    if(side.id==='solo-code/0') return side.clear?
      t('阿岚把开发记录转给了总部。「这份别删，以后可能还要用。」','Lan forwards the development history. “Keep this. We may need it again.”'):
      t('阿岚发来开业照。那条追问代码出处的消息，你还没回。','Lan sends opening-day photos. Her question about the code remains unanswered.');
    if(side.id==='labor/2') return side.clear?
      t('小魏把参保回执放进了入职文件夹。','Wei adds the insurance receipt to her file.'):
      t('小魏收走了现金。入职文件夹里只有一张放弃声明。','Wei takes the cash. The folder holds a waiver instead of an insurance receipt.');
    if(side.id==='data/1') return side.clear?
      t('演示顺利结束，许总没发现名单上十二个人全叫张三。','The demo goes well. Xu never notices all twelve customers have the same name.'):
      t('演示费到账了。群里有人问：「这个手机号怎么是我的？」','The fee arrives. A message pops up. “Why is my number in there?”');
    if(side.id==='solo-boss/1') return side.clear?
      t('陈会计核销了六月的垫款记录，年底不用再追这笔账。','Chen closes the June item. No year-end follow-up is needed.'):
      t('陈会计把六月的垫款记进年末复核表。','Chen moves the June advance to the year-end review.');
    if(side.clear && side.id==='solo-boss/2') return t('阿岚收到了书面答复，转给了收购方。','Lan forwards the written reply to the buyer.');
    return null;
  }
  const fixes={
    'data/1':t('撤回共享，联系受影响的顾客','Revoke access, assess impact and contact customers'),
    'data/2':t('停发短信，清理名单并处理退订','Stop the campaign and handle opt-outs'),
    'labor/2':t('与小魏核对记录，补办参保手续','Correct the missing insurance records with Wei'),
    'solo-veil/0':t('核对垫款，理清个人与公司往来','Reconcile the advance with personal records'),
    'solo-code/2':t('替换有争议的代码，重新交付','Replace the disputed code and ship a clean build'),
    'solo-ai/1':t('撤下旧海报，补上标识再投放','Replace the posters with labelled editions')
  };
  function repairs(r) {
    const list=[];
    for(const [i,e] of r.journal.entries()) {
      const side=e.side;
      if(!side?.deadline || side.deadline<=r.month || !pending(r,i+1)) continue;
      if(r.entry?.side?.settles===i+1) continue;
      const card=stories[side.id];
      list.push({label:t('补救 · '+card.title.zh,'Resolve · '+card.title.en),detail:fixes[side.id]||card.care,
        repair:i+1,cost:Math.ceil(side.loss/3),energy:-1});
    }
    return list;
  }
  function hits(r) {
    const list=[];
    for(const [i,e] of [...r.journal,r.entry].entries()) {
      const s=e?.side;
      if(!s?.deadline || s.deadline!==r.month || (i<r.journal.length && !pending(r,i+1))) continue;
      list.push({month:i+1,cost:s.loss,reason:stories[s.id].fallout});
    }
    return list;
  }
  return {aftermath,fork,hits,repairs,pending};
});
