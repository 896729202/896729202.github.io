// Playback is a sanitized, read-only export of the selected staging traces.
// Service offsets never share an axis with the browser's submission clock.
window.mountUseitReplays=({root,el,node,paint,graphs,observer,byID,showCDPlan,explainChoices})=>{
 const data=window.useitCaseData;
 if(!Array.isArray(data)||!data.length)return;
 const picker=document.getElementById('case-picker'),kind=document.getElementById('case-family');
 const select=document.getElementById('case-name'),reset=document.getElementById('case-reset');
 const pin=document.getElementById('case-pin'),head=el('report');
 const timing=document.getElementById('case-time');
 const families={P:'手机壳',S:'亚克力立牌',C:'抽拉式 CD',G:'手机气囊支架',K:'亚克力挂环'};
 const stages=['接单','安全审核','规划','匹配','制作','交付'];
 const family=id=>id.startsWith('F')?'P':id[0];
 const historyCase=d=>d.id.startsWith('F');
 const batch=d=>d.cd?'2027.01.01 · CD 复测':'2026.12.31 · '+(historyCase(d)?'手机壳历史对照':'串行实测');
 const ids=['intake','safety','planner','route','exec','end'];
 const panels=ids.map(id=>el(id).closest('details,section'));
 const option=(key,label)=>{const opt=node('option',label);opt.value=key;return opt};
 const time=n=>n==null?'未单计':n===0?'< 0.001 秒':(n/1000).toFixed(n<1000?3:2)+' 秒';
 const exact=n=>(n/1000).toFixed(3)+' 秒';
 const sum=a=>a.reduce((t,s)=>t+s.ms,0);
 const isPlan=s=>s.op==='llm.plan';
 const isGen=s=>['tool.tool_product_image_gen','tool.tool_image_gen'].includes(s.op);
 const holeError=s=>['hole_sides','hole_mode'].includes(s.reason);
 const isWrite=s=>/^tool\.(canvas_product_add(_batch|_status)?|dieline_cut|canvas_white_ink)$/.test(s.op);
 // The elapsed-time bar and the flow must use the same classification.
 function category(s){
   if(isPlan(s))return 'plan';
   if(isGen(s))return 'image';
   if(/^tool\.canvas_product_add(_batch|_status)?$/.test(s.op))return 'place';
   if(s.op==='tool.dieline_cut'||s.op==='tool.canvas_white_ink')return 'craft';
   if(['tool.canvas_render','tool.canvas3d_render','tool.canvas_product_inspect','tool.canvas3d_read','tool.canvas_read'].includes(s.op))return 'check';
 }
 const held=d=>d.steps.some(s=>s.blocked);
 const hasError=d=>d.steps.some(s=>s.error||s.blocked)||d.client.requests?.some(q=>q.status>=400&&![422,428].includes(q.status))||d.planError||d.uiErrors||['error','failed','failure','timeout'].includes(d.outcome);
 const saved=d=>d.version&&(historyCase(d)||d.master)&&['saved','placed','visible','source_intact'].every(k=>d.checks?.[k]);
 const review=d=>d.steps.some(s=>s.warning||s.warningChecks?.length);
 const delivered=d=>saved(d)&&d.receipt&&!review(d)&&d.outcome==='success'&&!d.question;
 const checkNames={review:'工艺复查',fit:'图案适配',acrylic_assembly:'亚克力装配',saved:'保存',source_intact:'图源完整性',visible:'可见性',placed:'上版',white_ink:'白墨',other:'其他检查'};
 const faceNames={front:'正面',back:'背面',base:'底座',insert:'插片',cover:'封面'};
 const names={
   'tool.ls':'列出可用目录或文件',
   'tool.canvas_read':'读取画布内容',
   'tool.canvas_list':'列出画布内容',
   'tool.canvas_product_history':'核对制品版本历史',
   'tool.canvas3d_read':'读取 3D 场景信息',
   'tool.plan_write':'更新任务进度',
   'tool.project_plan_write':'校验并保存计划，匹配制作规则',
   'tool.canvas_product_add':'把画稿放上制品，等待网页回执',
   'tool.canvas_product_add_batch':'批量上版，等待网页回执',
   'tool.canvas_product_add_status':'查询原上版任务',
   'tool.tool_product_image_gen':'制品生图工具',
   'tool.tool_image_gen':'图像生成工具',
   'tool.canvas_render':'读取画布平面预览',
   'tool.canvas3d_render':'渲染 3D 预览',
   'tool.canvas_product_inspect':'核查制品与已保存图层',
   'tool.load_pack':'加载工具包',
   'tool.read':'读取资料或素材',
   'tool.dieline_cut':'按画稿轮廓处理刀线',
   'tool.canvas_white_ink':'处理白墨层',
   'tool.ask_user':'请用户补充信息',
   'tool.respond_to_user':'发送最终答复',
   'tool.respond':'发送答复'
 };
 const subnames={
   'stage.product_image_request':'图像生成请求',
   'image_gen.upload':'保存原画',
   'storage.upload.put':'其中写入云存储',
   load_source:'加载图源',prepare_placement_asset:'准备上版素材',save:'保存母版',record_version:'记录版本',receipt_checks:'回执检查',
   source_listed_image:'其中 · 从列表读取封面',source_exact_download:'其中 · 按项目路径取图',
   source_exact_sign:'↳ 获取签名',source_exact_get:'↳ 下载方图',vinyl_sync_cloud_master:'同步云端母版',
   vinyl_print_convert:'印刷色处理',prepare_version_asset:'其中 · 准备版本资源'
 };
 function planTitle(next){
   if(!next)return '本轮后未记录工具调用';
   if(isGen(next))return '决定调用生图工具';
   if(next.op==='tool.project_plan_write')return '确定制品、款式和计划';
   if(next.op==='tool.canvas_product_add')return '决定把画稿放上制品';
   if(next.op==='tool.canvas_product_add_status')return '决定核查上版进度';
   if(next.op==='tool.canvas_render')return '决定查看平面预览';
   if(next.op==='tool.respond_to_user'||next.op==='tool.respond')return '整理结果，准备回复';
   if(next.op==='tool.read'&&next.kinds?.includes('catalog'))return '决定补读目录或制品规格';
   if(next.op==='tool.read'&&next.kinds?.includes('image'))return '决定读取图片';
   if(next.op==='tool.dieline_cut')return '安排'+(faceNames[next.face]||'')+'切边';
   if(next.op==='tool.canvas_white_ink')return '决定处理白墨';
   if(next.op==='tool.load_pack')return '决定加载工具包';
   if(next.op==='tool.canvas_product_inspect')return '决定检查当前母版';
   if(next.op==='tool.canvas3d_render')return '决定生成 3D 预览';
   if(next.op==='tool.read')return '选择下一步要读取的资料';
   return '决定下一步操作';
 }
 function measured(t,s,ms,k='item',f='程序自动执行',bad=false,parts=[]){
   return {t,s,time:typeof ms==='string'?ms:time(ms),k,f,bad,parts};
 }
 function requests(d){
   const c=d.client;
   if(d.cd){
     // Separate clocks. This residual includes both startup and delivery of the placement command.
     const transfer=c.placement-d.steps.find(s=>s.op==='tool.canvas_product_add').at;
     return {label:'约 '+exact(transfer),rounds:0,detail:'启动与指令传递估算',
       note:'从发送到网页启动上版共 '+exact(c.placement)+'，减去 Agent 启动至派发上版的时间。差值含启动和指令传递，无法单独拆出排队时间。',
       rows:[measured('发送新建抽拉式 CD 的文字需求','从测试端发起到发送接口受理。此处还没有收到后端入队时间。',exact(c.sendReady),'item','测试端 · 发送准备'),
         measured('确认空项目，提交制作请求','网页核对本地状态和云端项目记录。没有独立记录目录提交、鉴权和入队耗时。',null,'item','程序执行 · CD 新建')]};
   }
   if(c.startBounds){
     const [a,b]=c.startBounds;
     return {label:'约 '+(a/1000).toFixed(2)+'–'+time(b),rounds:0,
       note:'旧案例没有网页提交明细。按上版指令与回执校准时钟，只能估算发送至 Agent 启动的范围。',
       rows:[measured('用户发送制作要求','这次没有为目录、鉴权和排队分别计时。',null,'common','网页端'),
         measured('任务到达 Agent','实际执行记录从 agent.run 开始。',null,'item','后端接单')]};
   }
   const rows=[measured('网页准备请求并开始提交','从本次测试发起到第一条提交请求。',c.submit)];
   c.requests.forEach((q,i)=>{
     const retry=q.status===428||q.status===422;
     const status=retry?'需要补交目录':q.status===202?'后端受理':q.status?'检查响应状态':'没有完整回包';
     const payload=q.bytes?' · '+(q.bytes/1e6).toFixed(2)+' MB':'';
     rows.push(measured(q.ref?'提交目录指纹和校验信息':q.ref===false?'提交完整目录':'提交制作任务',
       (q.status?'HTTP '+q.status+' · ':'')+status+payload,q.ms,i?'item again':'item',i?'↺ 程序重新提交':'网页与后端',!!q.status&&q.status>=400&&!retry));
   });
   return {label:time(c.admitted),rounds:0,rows,
     note:'从发起至收到入队响应。'+(c.requests.length>1?'本例提交了 '+c.requests.length+' 次。':'本例只提交一次。')+'鉴权、快照读取和排队没有独立计时。'};
 }
 // A review event is an instant, not a span. Only review_ms is timed.
 // These exports contain a single review before the first planning call.
 function initialReview(d){
   const r=d.safety;
   const first=d.steps.find(s=>s.op.startsWith('tool.')||s.op.startsWith('llm.')||s.error);
   if(!Number.isInteger(r?.ms)||r.ms<0||r.ms>(first?.at??d.run)||!r.attempts)return null;
   return r;
 }
 const reviews=data.map(initialReview).filter(Boolean);
 function safetyBlock(d,r){
   if(!r)return {label:'未单计',rounds:0,note:'没有可独立扣除的首轮审核计时，启动准备时间保留在 03。',
     rows:[measured('审核时间未单独记录','无法判断本次审核耗时。',null,'common','缺少计时')]};
   const pass=r.decision==='allow';
   const verdict={allow:'放行，绑定本轮授权',ask:'暂停，等待用户澄清',deny:'拒绝本次请求',blocked:'缺少授权',error:'审核异常'};
   const share=(100*r.ms/d.run).toFixed(2);
   const mean=time(Math.round(sum(reviews)/reviews.length));
   return {label:exact(r.ms),rounds:0,detail:'轻量审核 '+r.attempts+' 次 · 占 Agent 全程 '+share+'%',
     note:(r.attempts===1&&pass?'首次审核通过，无重试。':r.attempts>1?'本次耗时包含重试。':'')+'本页 '+reviews.length+' 个案例审核平均用时 '+mean+'。审核不增加 Agent 规划轮次。',
     rows:[
       {work:'safety',...measured('审核用户意图与操作范围','Langfuse 安全事件中的 review_ms，包含模型调用和结果解析。',exact(r.ms),
         r.attempts>1?'model again':'model',r.attempts>1?'↺ 轻量审核 · 含重试':'轻量审核模型')},
       measured(verdict[r.decision]||'审核结果待核实',pass?'程序按授权限定可用操作。绑定授权没有独立计时，留在 03 的准备时间中。':'本轮未获放行。',
         null,pass?'item':'halt','程序核对授权',!pass&&r.decision!=='ask')
     ]};
 }
 function analyse(d){
   const client=d.client;
   const events=d.steps.filter(s=>s.op.startsWith('tool.')||s.op.startsWith('llm.')||s.error);
   const model=events.filter(isPlan),generation=events.filter(isGen);
   const firstPlan=events.findIndex(s=>s.op==='tool.project_plan_write'&&!s.error);
   const lastWrite=events.findLastIndex(isWrite);
   const answer=events.findLastIndex(s=>s.op==='tool.respond_to_user'||s.op==='tool.respond');
   const planningStart=firstPlan>=0?events[firstPlan].at:events.find(s=>isGen(s)||isWrite(s))?.at??d.run;
   const planEnd=firstPlan>=0?planningStart+events[firstPlan].ms:planningStart;
   const last=events[lastWrite];
   const verifyStart=Math.max(planEnd,last?last.at+last.ms:answer>=0?(model.at(-1)?.at??d.run):d.run);
   const audit=initialReview(d);
   const reviewMs=audit?.ms??0;
   // Keep original offsets. Deduct the review once from the former startup + planning interval.
   const segment=ms=>({label:exact(ms),rounds:0,rows:[],note:''});
   const planning=segment(planningStart-reviewMs),route=segment(planEnd-planningStart);
   const make=segment(verifyStart-planEnd),verify=segment(d.run-verifyStart);
   const blocks=[requests(d),safetyBlock(d,audit),planning,route,make,verify];
   const product=byID.get((family(d.id)==='P'?'phone-case':'merchandise')+'/'+d.product);
   const target=product?.[2]||families[family(d.id)];
   const automatic=d.execution?.startsWith('host_');
   const kind={host_from_prompt:'程序按计划中的画稿要求直接生图和装配',host_from_upload:'程序复用已确认的上传图',host_after_artwork:'程序获授权在画稿就绪后接手',planner:'由 Agent 选择后续工具'}[d.execution]||'未记录执行方式';
   let round=0;
   if(events[0]?.at>reviewMs)planning.rows.push(measured('启动与上下文准备',audit?
     '首轮规划前共 '+exact(events[0].at)+'，扣除 02 审核的 '+exact(reviewMs)+'。右侧为审核前后其余准备时间的合计。':
     '从 Agent 启动到第一条模型或工具记录，包含未单独计时的步骤。',exact(events[0].at-reviewMs),'item','程序准备 · 合计'));
   if(d.cd)planning.rows.push(measured('首轮只开放写入制品计划','空项目首次纯文字新建，审核通过且目录、权限符合要求。可选工具 '+d.cd.tools+' 个。',null,'item','程序筛选工具 · 已含在准备中'));
   events.forEach((s,i)=>{
     const block=i===firstPlan?route:firstPlan>=0&&i<firstPlan?planning:i<=lastWrite?make:s.at>=verifyStart?verify:s.at<planningStart?planning:make;
     const next=events.slice(i+1).find(e=>e.op!=='tool.plan_write');
     const duration=d.cd?exact:time;
     const parts=Object.entries(s.parts||{}).map(([k,v])=>[subnames[k]||k,duration(v)]);
     let title=names[s.op]||s.op,detail=s.op,role='item',flag='程序执行',error=s.error;
     if(isPlan(s)){
       round++;block.rounds++;
       title=planTitle(next&&!isPlan(next)?next:null);
       detail='llm.plan'+(s.inputImages?' · 本轮附带 '+s.inputImages+' 张图':'');
       role='agent';flag='Agent 第 '+round+' 轮规划';
       if(d.cd){
         title='确定抽拉式 CD 和方形封面创意';
         detail='本轮返回 '+d.cd.calls+' 条计划写入指令，目标为一件抽拉式 CD 和共用封面。';
       }
       if(i>0&&(isPlan(events[i-1])||events[i-1].error)){role+=' again';flag='↺ '+flag}
     }else if(holeError(s)){
       title='生图前，挂孔参数校验失败';
       detail=s.reason==='hole_mode'?'只有在图案内打孔时才能指定孔位方向。本次在调用图像模型前被退回。':'孔位方向列表不符合约束。只能填写顶部、底部，每个位置最多一次。未调用图像模型。';
     }else if(isGen(s)){
       title=family(d.id)==='P'?'生成手机壳背面插画':family(d.id)==='C'?'生成共用方形封面':'生成制品画稿';
       flag='图像工具 · 含模型与保存';role='model';
       if(d.cd)detail='程序按计划生成 1 张 '+d.cd.size+' × '+d.cd.size+' 封面，供封套、背盖和唱片共用。';
       if(events.slice(0,i).some(e=>isGen(e)&&e.error)){
         flag='↺ 重新请求生图';role+=' again';
       }
       for(const x of d.steps){
         if(subnames[x.op]&&x.at>=s.at&&x.at<=s.at+s.ms&&!x.error)parts.push([subnames[x.op],duration(x.ms)]);
       }
     }else if(s.op.startsWith('llm.')){role='model';flag='其他模型'}
     else if(i===firstPlan){
       flag='程序执行 · '+(d.workflow?product?.[9]||'匹配':'计划校验');
       detail=d.workflow?target+' · '+d.workflow+' · '+kind:'没有读到成功匹配的工作流。';
     }else if(s.op==='tool.project_plan_write'&&s.error){
       title='计划校验未通过';
       detail=s.reason==='wrong_target'?'工作流请求未指向当前确认的制品。程序退回计划，由 Agent 重新提交。':'本次计划被退回，尚未匹配制作规则。';
     }else if(s.op==='tool.canvas_product_add'){
       detail=d.receipt?'上版和保存检查通过。下方是回执中单独计时的部分。':'查看网页回执和最终核验结果。';
       if(automatic)flag='程序自动装配';
       if(d.cd){
         const direct=s.parts.source_exact_download!=null;
         title='读取本次生成的封面，装配并保存';
         detail=(direct?'文件列表未命中，按项目内的准确路径取回原图。':'文件列表直接命中，读取已生成的方图。')+'本次只上版一次。子项含嵌套计时。';
         if(direct){role+=' again';flag='↺ 程序切换取图路径'}
       }
     }else if(s.op==='tool.canvas_product_add_status'||s.op==='tool.canvas_render'){
       role+=' again';flag='↺ 程序执行';
     }else if(s.op==='tool.plan_write')detail='与制品计划写入是不同操作，可与其他工具并行。';
     if(['tool.dieline_cut','tool.canvas_white_ink'].includes(s.op)){
       const cut=s.op==='tool.dieline_cut';
       const again=events.slice(0,i).some(e=>e.op===s.op&&e.error&&(!cut||e.face===s.face));
       title=(again?'重新处理':'处理')+(faceNames[s.face]||'')+(cut?'刀线':'白墨');
       if(again){role+=' again';flag='↺ 再次执行';if(!error)detail='这次操作返回成功，前一次报错仍保留。'}
       if(s.reason==='base_no_artwork')detail='底座没有图案，无法沿图案轮廓切割。';
       if(s.reason==='white_face')detail='这款挂件没有独立部件，白墨工具不接受指定面的参数。';
     }
     if(s.op==='tool.respond_to_user'&&automatic&&block.rounds===0)flag='按授权自动回复';
     if(s.op==='tool.read'&&s.kinds?.includes('catalog'))title='读取目录或制品规格';
     if(s.op==='tool.read'&&s.kinds?.includes('image'))title='读取图片';
     if(s.op==='tool.load_pack'&&s.pack)detail=s.pack+' · '+detail;
     if(s.op==='tool.canvas_product_add'&&d.version&&!d.receipt)detail='上版版本已保存，仍有检查项未通过。';
     if(s.warningChecks?.length)detail+=' 提醒需核对'+s.warningChecks.map(k=>checkNames[k]).join('、')+'。';
     if(s.errorChecks?.length)detail+=' 未通过'+s.errorChecks.map(k=>checkNames[k]).join('、')+'。';
     if(s.warning)detail+=' · 记录有警告';
     const unit=measured(title,detail,d.cd?exact(s.ms):s.ms,role,flag,error,parts);
     if(s.blocked){
       unit.bad=true;unit.blocked=true;
       unit.t='自动上版被拦截';
       unit.s='原画未通过制作检查，程序保留了原画。没有收到上版保存回执，最终母版放置数为 0。';
     }
     unit.offset=s.at;
     unit.work=category(s);
     block.rows.push(unit);
     if(d.cd&&isPlan(s)){
       const merged=d.cd.calls>1;
       block.rows.push(measured(merged?'合并相同的计划，只保留一份':'校验唯一一份计划',
         merged?'两份参数完全一致。程序去重后只写入一次，没有重试或增加规划轮次。':'程序核对新建目标和封面要求后再写入。',
         null,merged?'item again':'item',merged?'↺ 程序自动去重':'程序自动校验'));
     }
   });
   const delay=sum(model),image=sum(generation);
   const renders=events.filter(e=>['tool.canvas_render','tool.canvas3d_render'].includes(e.op)&&e.at>=verifyStart);
   const lookups=events.filter(e=>e.at<planningStart&&['tool.read','tool.ls'].includes(e.op));
   const cutsMade=events.filter(e=>e.op==='tool.dieline_cut');
   const high=model.reduce((a,b)=>!a||a.ms<b.ms?b:a,null);
   planning.note=planning.rounds>1?'写入制品计划前，Agent 已规划 '+planning.rounds+' 轮。':'包含启动准备和写入制品计划前的规划。';
   if(audit)planning.note+='本段已扣除安全审核的 '+exact(reviewMs)+'。';
   if(lookups.length)planning.note+='这期间查找或读取资料 '+lookups.length+' 次，工具合计 '+time(sum(lookups))+'。';
   if(d.planError)planning.note+='首次计划未通过校验，本例额外调用了规划模型。';
   if(firstPlan<0)planning.note='没有找到写入制品计划的记录。';
   if(firstPlan<0)route.label='未记录';
   route.note=d.workflow?'查表本身不调用规划模型。这里计的是 project_plan_write 整次调用，包含计划校验、保存和规则匹配。':'没有工作流回执，无法确认命中了哪条规则。';
   make.note=(generation.length?'生图工具调用 '+generation.length+' 次，共 '+(d.cd?exact(image):time(image))+'。':'没有制品生图调用记录。')+
     (last?'本段计到最后一次上版或工艺写入返回。':'未见上版写入记录。');
   const failed=d.steps.filter(s=>s.error);
   const rejects=failed.filter(holeError).length;
   const imageRequests=d.steps.filter(s=>s.op==='stage.product_image_request').length;
   if(rejects)make.note+='其中 '+rejects+' 次在参数校验时退回，记录到 '+imageRequests+' 次图像请求。';
   const retried=failed.filter(s=>d.steps.some(t=>t.op===s.op&&(t.face===s.face||s.op==='tool.canvas_white_ink')&&t.at>s.at&&!t.error));
   const baseErr=failed.some(s=>s.reason==='base_no_artwork');
   const validation=held(d)?'原画未通过制作检查，自动上版被拦截。已核对母版，实际放置 0 张图。':delivered(d)?'保存、上版、图源和可见性核验通过。':saved(d)?'已确认母版和保存版本，工艺结果仍需核对。':'未确认完整交付，不能只看 Agent 的终态。';
   const firstLayout=events.find(s=>s.op==='tool.canvas_product_add');
   if(automatic&&!make.rounds)make.note+='程序直接接手，制作阶段没有再次调用规划模型。';
   if(d.cd){
     planning.note+=d.cd.calls>1?'首轮返回两份相同计划，程序合并后只执行一次。':'首轮提交一份有效计划。';
     route.note='写入 1 次，精确命中抽拉式 CD。计划校验、写入与规则匹配合并计时，后续按计划自动生图和上版。';
     make.rows.push({work:'place',...measured('从网页启动上版到首次截到完整 3D 成品',
       '截图是采样时刻。预览出现后仍要等待保存确认。这段网页计时与上版工具重叠。',exact(client.first3d-client.placement),'common','网页观测 · 与上版重叠',false,
       [['发送至启动上版',exact(client.placement)],['发送至完整 3D 截图',exact(client.first3d)],['截图至保存确认',exact(client.saved-client.first3d)]])});
   }
   if(cutsMade.length)make.note+='其中刀线调用 '+cutsMade.length+' 次，共 '+time(sum(cutsMade))+'。';
   if(firstLayout){
     const later=events.filter(e=>e.at>=firstLayout.at+firstLayout.ms-1&&isWrite(e));
     if(later.length)make.note+='首次上版返回后，距离最后一次工艺写入返回还有 '+time(verifyStart-firstLayout.at-firstLayout.ms)+'。';
   }
   if(failed.some(s=>s.at>=planEnd&&s.at<verifyStart))make.note+=(baseErr?'底座没有图案，沿图案切边失败。':'')+(retried.length?'同一步骤后来执行成功，保留原错误。':'');
   verify.note=(renders.length?'上版后另取了 '+renders.length+' 次预览，工具耗时 '+time(sum(renders))+'。':'')+
     validation;
   if(held(d))verify.note+='上版被拦截后，核查与答复又用了 '+time(d.run-verifyStart)+'。';
   if(d.cd)verify.rows.push(measured('从保存确认到对话结束','从网页观察到的时间，含轮询等待。未重复计入第 06 段。',exact(client.observed-client.saved),'common','网页观测 · 保存后等待',false,
     [['保存至检测到答复',exact(client.reply-client.saved)],['答复至退出加载',exact(client.observed-client.reply)]]));
   if(client.card_visible&&client.terminal){
     verify.rows.push({work:'card',...measured('从 Agent 回复到聊天卡片显示',
       '网页端单独计时，不计入上方 Agent 交付阶段。',client.card_visible-client.terminal,'item','网页端 · 额外等待',false,
       [['等待云端历史确认',time(client.history_ready-client.terminal)],['确认后显示卡片',time(client.card_visible-client.history_ready)]])});
   }
   if(!hasError(d)&&d.question)verify.note='本轮停在追问，等待用户补充信息。';
   if(!verify.rows.some(r=>r.bad)&&(d.uiErrors||['error','failed','failure','timeout'].includes(d.outcome))&&!blocks.some(b=>b.rows.some(r=>r.bad))){
     verify.rows.push(measured('运行或网页端报告错误','记录没有定位到更细的步骤，保留在终态处。',null,'halt','异常结束',true));
   }
   for(const b of blocks){
     if(!b.rows.length){
       b.label='无记录';
       b.rows.push(measured('没有独立执行记录','不计为 0 秒。',null,'common','未观测'));
     }
   }
   const summary=high?'全程 '+model.length+' 轮规划模型调用合计 '+time(delay)+'，占 Agent 全程 '+Math.round(100*delay/d.run)+'%。'+(model.length>1?'第 '+(model.indexOf(high)+1)+' 轮最久，耗时 '+time(high.ms)+'。':''):'未记录规划调用。';
   const note=(d.cd?(d.cd.calls>1?'同一轮返回两份相同计划，程序合并后写入一次。':'首轮仅开放计划写入，程序接手制作。')+'规划 '+exact(delay)+'，生图 '+exact(image)+'。生图、上版各一次。':
     summary+(image?'生图工具用时 '+time(image)+'。':''))+
     (client.saved?'首次上版保存'+(client.saved<=60000?'在 60 秒内完成。':'超过 60 秒目标 '+time(client.saved-60000)+'。'):'没有可核实的首次保存时间。')+
     (client.card_visible&&client.saved?'从保存到聊天卡片出现又用了 '+time(client.card_visible-client.saved)+'。':'');
   const issue=(failed.some(s=>s.reason==='white_face')?'白墨工具退回了指定面参数。':'')+(rejects?'挂孔参数校验退回 '+rejects+' 次。':baseErr?'底座切边失败。':d.planError?'首次计划校验未通过。':'')+(retried.length?'后续同类操作成功。':'')+(hasError(d)||review(d)?validation:'');
   return {blocks,target,note,issue,rounds:round};
 }
 // The bar covers elapsed client time. Only top-level calls consume time here.
 // Child spans, receipt breakdowns, screenshots and chapter totals are never added.
 function workload(d){
   const c=d.client;
   const card=c.card_visible!=null&&c.terminal!=null;
   const end=card?c.card_visible:c.observed;
   const where=card?'发送至卡片可见':d.cd?'发送至对话结束':'发起至观察到结束';
   const total=end??d.run;
   const times={plan:0,image:0,place:0,check:0,craft:0,safety:initialReview(d)?.ms??0,card:card?end-c.terminal:0};
   let until=0;
   const calls=d.steps.filter(category).sort((a,b)=>a.at-b.at);
   for(const s of calls){
     const stop=Math.min(s.at+s.ms,d.run);
     times[category(s)]+=Math.max(0,stop-Math.max(until,s.at));
     until=Math.max(until,stop);
   }
   times.other=total-Object.values(times).reduce((a,b)=>a+b,0);
   const placement=calls.find(s=>category(s)==='place');
   const plans=calls.filter(isPlan);
   const before=placement?sum(plans.filter(s=>s.at<placement.at)):0;
   const read=placement?.parts?.load_source;
   const images=d.steps.filter(s=>s.op==='stage.product_image_request').length;
   const rejections=calls.filter(holeError).length;
   const renderCount=calls.filter(s=>['tool.canvas_render','tool.canvas3d_render'].includes(s.op)).length;
   const checkCount=calls.filter(s=>category(s)==='check').length;
   const subtitle=placement?'首次上版请求前 '+exact(before)+'，之后 '+exact(times.plan-before):'汇总各阶段的规划调用';
   const items=[
     ['plan','#2d68c7','Agent 模型调用',plans.length+' 轮规划。'+subtitle],
     ['image','#f58b38','生图请求',(images?images+' 次图像请求，含工具内的原画保存':'按生图工具调用计时')+(rejections?'。另有 '+rejections+' 次参数退回':'')],
     ['place','#5aca78',held(d)?'上版请求被拦截':'画布上版与保存往返',held(d)?'未放置画稿，未确认保存':read!=null?'含网页回执等待，其中读取原画 '+exact(read):'包含上版请求和网页回执等待'],
     ['other','#eb76ac','接入、调度和其他衔接','扣除已列项目后的剩余时间，含启动、读资料、其他工具和等待。'+(c.submit!=null?'其中发出请求前 '+exact(c.submit):card?'':'含客户端轮询等待。')],
     ['check','#9675ed',checkCount===renderCount?'另取复核图':'画布核查与预览',renderCount+' 次取预览图'+(checkCount>renderCount?'，另有 '+(checkCount-renderCount)+' 次读取或检查画布':'，按渲染工具调用计时')],
     ['card','#3bb8b1','云端历史确认与出卡',card&&c.history_ready!=null?'等待历史确认 '+exact(c.history_ready-c.terminal)+'，确认后出卡 '+exact(end-c.history_ready):'从收到答复到聊天卡片显示'],
     ['craft','#bd823f','刀线与白墨处理','按实际工艺工具调用计时，包括中途退回和再次执行。'],
     ['safety','#556887','Agent 安全审核','轻量审核 '+(d.safety?.attempts??0)+' 次，单独计时，不计入规划轮次。']
   ].filter(([key])=>times[key]>0).map(([key,color,label,desc])=>({key,color,label,desc,ms:times[key]}));
   return {items,total,where:end==null?'Agent 全程':where};
 }
 let clearWork;
 function timeChart(d){
   const {items,total,where}=workload(d);
   const title=node('span',null,'rail-title');
   const headingText=node('strong','耗时分布');
   const clear=node('button',null,'rail-clear');
   clear.type='button';
   clear.hidden=true;
   clear.setAttribute('aria-live','polite');
   title.append(headingText,clear,node('b',exact(total)));
   const mini=node('span',null,'rail-bar');
   const peek=node('button',null,'rail-preview');
   peek.type='button';
   const details=node('button',null,'rail-more');
   details.type='button';
   details.append('耗时',node('span','明细'));
   details.setAttribute('popovertarget','case-time-panel');
   details.setAttribute('aria-haspopup','dialog');
   details.setAttribute('aria-label','查看耗时明细并选择要高亮的步骤');
   timing.setAttribute('aria-label',d.title+'，'+where+' '+exact(total)+'，点击色块高亮对应步骤');
   timing.replaceChildren(title,node('span',where,'rail-end'),mini,peek,details);
   const figure=node('figure',null,'time-chart');
   figure.id='case-time-panel';
   figure.setAttribute('popover','auto');
   figure.setAttribute('role','dialog');
   figure.setAttribute('aria-label',d.title+'耗时明细');
   const caption=node('figcaption');
   const close=node('button','×','time-close');
   close.type='button';
   close.setAttribute('aria-label','关闭耗时明细');
   close.setAttribute('popovertarget',figure.id);
   close.setAttribute('popovertargetaction','hide');
   caption.append(node('strong',d.id+' · '+d.title+' · 耗时明细'),node('span',where+' · '+exact(total)),close);
   const bar=node('div',null,'time-bar');
   bar.setAttribute('role','group');
   bar.setAttribute('aria-label','按工作内容查看耗时占比');
   const more=node('div',null,'time-details');
   const preview=node('span',null,'time-preview');
   const table=node('table');
   table.setAttribute('aria-label',d.title+'各项工作耗时与占比');
   const header=table.createTHead().insertRow();
   for(const title of ['工作内容','秒','占比']){
     const cell=node('th',title);
     cell.scope='col';
     header.append(cell);
   }
   const body=table.createTBody();
   const swatch=color=>{
     const square=node('i');
     square.style.backgroundColor=color;
     return square;
   };
   const longest=items.reduce((a,b)=>a.ms>=b.ms?a:b);
   const expanded=new Set();
   const controls=new Map();
   let selected=null,shown=longest;
   function focusWork(item){
     selected=selected===item?null:item;
     if(figure.matches(':popover-open'))figure.hidePopover();
     const key=selected?.key;
     const matches=[];
     for(const box of root.querySelectorAll('.measured .unit')){
       const hit=box.dataset.work===key;
       box.classList.toggle('work-match',hit);
       if(hit)matches.push(box);
     }
     for(const panel of panels){
       const hit=!!panel.querySelector('.work-match');
       panel.classList.toggle('work-chapter',hit);
       if(hit&&!panel.open){
         expanded.add(panel);
         panel.open=true;
       }else if(!hit&&expanded.delete(panel))panel.open=false;
     }
     root.classList.toggle('work-filtered',!!selected);
     timing.classList.toggle('work-filtered',!!selected);
     if(selected)root.style.setProperty('--work-color',selected.color);
     else root.style.removeProperty('--work-color');
     for(const [id,control] of controls){
       for(const button of control.buttons)button.setAttribute('aria-pressed',String(key===id));
       control.row.classList.toggle('picked',key===id);
     }
     headingText.hidden=!!selected;
     clear.hidden=!selected;
     clear.textContent='高亮 '+matches.length+' 步 ×';
     clear.setAttribute('aria-label','取消高亮，恢复全部步骤');
     controls.get((selected||shown).key).show();
     // Leave the reader in place when a matching step is already on screen.
     const visible=matches.some(box=>{
       const rect=box.getBoundingClientRect();
       return rect.bottom>132&&rect.top<innerHeight-32;
     });
     if(!visible&&matches.length)matches[0].scrollIntoView({block:'center',behavior:'instant'});
   }
   clearWork=()=>{if(selected)focusWork(null)};
   clear.addEventListener('click',clearWork);
   peek.addEventListener('click',()=>focusWork(shown));
   for(const item of items){
     const {key,color,label,ms,desc}=item;
     const ratio=ms/total*100;
     const percent=ratio<.05?'<0.1%':ratio.toFixed(1)+'%';
     const segment=node('button');
     segment.type='button';
     segment.dataset.part=key;
     segment.style.flexGrow=String(ms);
     segment.style.backgroundColor=color;
     segment.setAttribute('aria-label',label+'，'+exact(ms)+'，占 '+percent);
     const slice=segment.cloneNode();
     const row=body.insertRow();
     const heading=node('th');
     heading.scope='row';
     const selectRow=node('button',null,'time-pick');
     selectRow.type='button';
     selectRow.dataset.part=key;
     selectRow.append(swatch(color),node('span',label));
     heading.append(selectRow,node('small',desc));
     row.append(heading,node('td',(ms/1000).toFixed(3)),node('td',percent));
     const show=()=>{
       preview.replaceChildren(swatch(color),node('span',label),node('b',exact(ms)+' · '+percent));
       if(!selected||selected===item){
         shown=item;
         peek.replaceChildren(swatch(color),node('span',label),node('b',exact(ms)+' · '+percent));
         peek.setAttribute('aria-pressed',String(!!selected));
         peek.title=selected?'再次点击恢复全部步骤':'点击高亮对应步骤';
       }
       for(const el of body.rows)el.classList.toggle('highlight',el===row);
     };
     const buttons=[slice,segment,selectRow];
     controls.set(key,{buttons,row,show});
     for(const button of buttons){
       button.setAttribute('aria-pressed','false');
       button.addEventListener('focus',show);
       button.addEventListener('pointerenter',show);
     }
     for(const target of [slice,segment,row])target.addEventListener('click',()=>focusWork(item));
     mini.append(slice);
     bar.append(segment);
     if(item===longest)show();
   }
   figure.addEventListener('beforetoggle',event=>{
     if(event.newState==='open')controls.get((selected||shown).key).show();
   });
   const hint=node('p','点选色块或下方一行，高亮对应步骤。再选一次恢复全部。','trace-meta');
   const note=node('p','按工作内容汇总，色块宽度表示耗时占比。并行区间只计一次，工具内部步骤不重复相加。占比四舍五入后合计可能略有差异。','trace-meta');
   more.append(preview,hint,table,note);
   figure.append(caption,bar,more);
   return figure;
 }
 function report(d,a){
   const c=d.client;
   head.replaceChildren();
   const card=node('div',null,'trace-card');
   const top=node('div',null,'trace-top');
   const err=hasError(d),ok=delivered(d);
   const status=held(d)?'✖ 上版拦截 · 未交付':err?(ok?'✖ 中途报错 · 已交付':saved(d)?'✖ 出现错误 · 母版已保存':'✖ 出现错误'):ok?'✓ 已核实交付':d.question?'等待补充':saved(d)?'母版已保存 · 待复查':'交付待核实';
   top.append(node('h2',d.id+' · '+d.title),node('span',status,'trace-result'+(err?' error-label':'')));
   const meta=node('p','Langfuse · staging · '+batch(d)+'　/　'+a.target+'　/　运行状态 '+d.outcome,'trace-meta');
   const links=node('span',null,'trace-actions');
   const peer=family(d.id)==='C'&&data.find(x=>family(x.id)==='C'&&x.title===d.title&&!!x.cd!==!!d.cd);
   if(peer){
     const compare=node('button',(d.cd?'对照原案例 ':'对照复测 ')+peer.id+' →','trace-compare');
     compare.type='button';
     compare.addEventListener('click',()=>activate(peer.id));
     links.append(compare);
   }
   if(d.cd){
     const explain=node('button','CD 流程分支 →','trace-compare cd-branches');
     explain.type='button';
     explain.addEventListener('click',()=>{
       activate('');
       showCDPlan(d.cd.calls>1,d.steps.some(s=>s.parts?.source_exact_download!=null));
     });
     links.append(explain);
   }
   if(links.childElementCount)meta.append(links);
   const strip=node('div',null,'trace-values'+(d.cd?' cd-values':''));
   const metrics=[['Agent 全程',exact(d.run)],['Agent 规划',a.rounds+' 轮']];
   if(d.cd)metrics.push(['发送至完整 3D 截图',exact(c.first3d)],['发送至保存',exact(c.saved)],['发送至对话结束',exact(c.observed)]);
   else metrics.push([family(d.id)==='P'?'发送至保存':'发起至首次上版保存',c.saved?time(c.saved):'未记录'],
     c.card_visible?['发送至卡片可见',time(c.card_visible)]:['发起至观察到结束',time(c.observed)]);
   for(const [label,v] of metrics){
     const metric=node('span',label);metric.append(node('strong',v));strip.append(metric);
   }
   const nav=node('div',null,'trace-nav');
   a.blocks.forEach((b,i)=>{
     const jump=node('button','0'+(i+1)+' '+stages[i]);
     jump.type='button';
     jump.setAttribute('aria-controls',panels[i].id);
     if(b.rows.some(r=>r.bad)){jump.prepend(node('span','✖ ','error-label'))}
     jump.append(node('b',b.label));
     jump.addEventListener('click',()=>{
       const part=panels[i];
       if(part.tagName==='DETAILS')part.open=true;
       part.scrollIntoView({block:'start',behavior:'instant'});
     });
     nav.append(jump);
   });
   const descriptions=[
     d.cd?'从页面上版开始时间反推启动与指令传递的合计，包含排队等待，无法单独拆分。':c.startBounds?'旧案例没有完整提交记录，按网页指令与回执估算从发送到 Agent 启动的范围。':'从测试发起到网页收到入队响应，包含提交、鉴权和可能的补交。',
     '轻量模型审核用户意图和操作范围。审核单独计时，不占用 Agent 规划轮次。',
     '从启动到首次有效计划写入前，包含准备、理解需求和可能的补查。已扣除第 02 段。',
     '程序校验并写入计划，为目标制品选择制作规则。这里统计整次写入调用。',
     '从计划写入完成到最后一次上版或工艺写入返回。可能包含生图、再次规划和工具等待。',
     'Agent 核查成果并结束本轮。还要看保存与交付结果才能确认制作成功，网页显示卡片另计。'
   ];
   const help=explainChoices('六段流程','stages',stages.map((label,i)=>['0'+(i+1)+' '+label,descriptions[i]]));
   const navLine=node('div',null,'choice-line trace-line');
   navLine.append(nav,help.button);
   const foot=node('p',(d.cd?'01 为启动与传递估算，3D 截图取首次完整采样。':'01 为网页计时。')+'02–06 合计为 Agent 全程，03 已扣除单独计时的安全审核。右侧粗体为单步耗时，+ 秒数为距 Agent 启动的时间。工具可能并行或包含子步骤，请勿累加各框。','trace-meta');
   const end=node('p','蓝框按 llm.plan 计轮次。红色 ✖ 表示报错或拦截，60 秒目标按首次上版保存衡量。'+
     (c.card_visible?'聊天卡片可见与保存是两个时间点。':'结束时间来自客户端轮询，含观测等待。')+'下方只展开实际记录，返回推演可查看其他分支。','trace-meta');
   card.append(top,meta,strip,node('p',a.note,'trace-comment'),navLine,help.panel,foot,end);
   if(a.issue){
     const issue=node('p',a.issue,'trace-comment');
     if(err){
       const errors=a.blocks.flatMap(b=>b.rows).filter(r=>r.bad);
       errors.forEach((_,i)=>{
         const text=errors.length>1?'报错 '+(i+1)+' ↓':'定位报错 ↓';
         const jump=node('button',text,'trace-error-link');
         jump.type='button';
         jump.addEventListener('click',()=>{
           clearWork?.();
           const bad=root.querySelectorAll('.measured .step-error')[i];
           if(!bad)return;
           const details=bad.closest('details');
           if(details)details.open=true;
           bad.scrollIntoView({block:'center',behavior:'instant'});
         });
         issue.append(jump);
       });
     }
     card.insertBefore(issue,navLine);
   }
   head.append(card,timeChart(d));
   pin.textContent='Agent 全程 '+exact(d.run)+' · '+a.rounds+' 轮';
   if(err)pin.prepend(node('b','✖ ','error-label'));
 }
 function section(b,i){
   const box=node('div',null,'trace-section');
   const title=panels[i].querySelector('h3,summary');
   const bad=b.rows.some(r=>r.bad);
   title.append(node('span',(bad?'✖ ':'')+b.label,'stage-total'+(bad?' error-label':'')));
   const facts=node('div',null,'stage-facts');
   facts.append(node('strong',b.label+'　·　'+(b.detail||'Agent 规划 '+b.rounds+' 轮')),node('p',b.note));
   const host=node('div',null,'diagram measured');
   box.append(facts,host);
   el(ids[i]).before(box);
   paint(host,b.rows);
   observer.observe(host);
 }
 let original=null;
 function show(d,scroll=true){
   clearWork?.();
   clearWork=null;
   for(const host of root.querySelectorAll('.measured')){observer.unobserve(host);graphs.delete(host)}
   root.querySelectorAll('.trace-section,.stage-total').forEach(e=>e.remove());
   if(d&&!original){
     original={title:el('title').textContent,states:[el('shared'),...panels].map(e=>[e,e.hidden,e.open])};
   }
   root.classList.toggle('is-replay',!!d);
   head.hidden=reset.hidden=timing.hidden=!d;
   if(d){
     const a=analyse(d);
     el('shared').hidden=false;
     for(const panel of panels){panel.hidden=false;if(panel.tagName==='DETAILS')panel.open=true}
     el('title').textContent='制作与保存 · '+a.target;
     report(d,a);a.blocks.forEach(section);
   }else if(original){
     head.replaceChildren();pin.replaceChildren();timing.replaceChildren();
     el('title').textContent=original.title;
     for(const [element,hidden,open] of original.states){
       element.hidden=hidden;
       if(element.tagName==='DETAILS')element.open=open;
     }
     original=null;
   }
   requestAnimationFrame(()=>{
     graphs.forEach(draw=>draw());
     if(scroll)root.scrollIntoView({block:'start',behavior:'instant'});
   });
 }
 function list(key){
   const records=data.filter(d=>family(d.id)===key);
   select.replaceChildren(option('','选择实测案例'));
   for(const label of new Set(records.map(batch))){
     const group=node('optgroup');group.label=label;
     for(const d of records.filter(x=>batch(x)===label)){
       group.append(option(d.id,(hasError(d)?'✖ ':'')+d.id+' · '+d.title));
     }
     if(group.childElementCount)select.append(group);
   }
   return records[0];
 }
 function activate(id,updateLink=true){
   const d=data.find(x=>x.id===id);
   if(d&&kind.value!==family(d.id)){
     kind.value=family(d.id);list(kind.value);
   }
   select.value=d?.id||'';
   if(updateLink){
     const url=new URL(location.href);
     url.searchParams.delete('case');url.hash='';
     if(d)url.searchParams.set('case',d.id);
     history.replaceState(null,'',url);
   }
   show(d);
 }
 for(const [key,title] of Object.entries(families)){
   if(data.some(d=>family(d.id)===key))kind.append(option(key,title));
 }
 list(kind.value);
 picker.hidden=false;
 kind.addEventListener('change',()=>activate(list(kind.value)?.id));
 select.addEventListener('change',()=>activate(select.value));
 reset.addEventListener('click',()=>{activate('');select.focus({preventScroll:true})});
 const start=new URL(location.href).searchParams.get('case');
 if(start&&data.some(d=>d.id===start))activate(start,false);
};
