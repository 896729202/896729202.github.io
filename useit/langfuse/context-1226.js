// Static, public field summaries only. Reuse the article's two draggable notes per exchange.
(() => {
  const root = document.getElementById('c26-flow');
  const message = document.getElementById('c26-prompt').textContent;
  const title = '卡卡西粘贴款手机气囊支架';
  const item = 'kakashi-phone-grip';
  const relativeAsset = 'assets/working/〈会话〉/cutout-〈主体〉.png';
  const asset = 'project/'+relativeAsset;
  const workflow = {
    grip_subject: 'figurine', faces: ['front'], whole_object_class: 'action figure',
    operation: 'create_and_assemble', attached_detail: '', deliverable_id: item
  };
  const plan = {
    goal: '基于用户上传的手办照片制作一枚粘贴款滴胶亚克力手机气囊支架（正面单面，默认尺寸与工艺）：完整抠出角色主体及随身配件（腰包、腿包等），去除背景与任何展示底座，沿外轮廓切形并保留透明边（无孔），完成装配后在画布中显示可旋转的 3D 预览。',
    active_deliverable_id: item, mode: 'create',
    deliverables: [{id:item, category_id:'merchandise', crafts:[], product_id:'acrylic-phone-grip', title}],
    title, status:'active', workflow_request:workflow
  };
  const toolArgs = {image_path:'user_attachment[0]', method:'sam3', prompt:'figurine',
    op:'keep', crop:true, refine:'contour', preview:false, output_intent:{usage:'project_asset'}};
  const cut = {deliverable_id:item, pieces:'one', style:'rim', fitting:'none', outline_shape:'artwork'};
  const place = {type:'tool_call', id:'〈调用编号〉', target:'app', name:'canvas_product_add',
    args:{deliverable_id:item,face:'front',source:asset}, grip_cut:cut};
  const checks = ['saved','placed','source_intact','visible','review'].map(name=>({name,pass:name!=='review'}));
  const result = {task_id:'〈上版任务编号〉', master_path:'〈主稿路径〉', source_id:asset, task_status:'completed', version_saved:true,
    placed:[{layer:'artwork',source:asset},{layer:'CUT',source:'generated:artwork-cut'}],
    grip_cut:{status:'needs_review',bounds_mm:{x:17.02,y:0.383,width:21.199,height:53.978},version_saved:true},
    receipt:{status:'applied',checks}};
  const answer = '粘贴款手机气囊支架已保存。按图案外轮廓切成一片，留透明边、无挂孔，外框约 21.2 × 54.0 mm。可在本项目画布查看 3D，预览加载状态以画布为准。刀线仍需人工复核。尺寸和底座粘接范围请在打样前确认。';
  const usage = {cache_read_input_tokens:20352, cache_creation_input_tokens:0, input:20654, output:1917, total:42923};
  const txt = s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  const json = o=>'<pre><code>'+txt(typeof o==='string'?o:JSON.stringify(o,null,2))+'</code></pre>';
  const field = (k,v)=>'<div class="af-field"><strong>'+k+'</strong><p>'+v+'</p></div>';
  const io = (summary,body)=>'<p class="af-focus">'+summary+'</p>'+body;
  const diagrams = {
    model:['发给模型','模型返回'], api:['发给 API','API 返回'], tool:['工具输入','工具返回'],
    state:['读取状态','判断结果'], web:['发给画布','画布返回'], render:['渲染输入','渲染结果']
  };
  const trace='实测摘录', spec='接口示意', both='实测＋接口示意', side='条件分支';
  function exchange(key, kind, label, route, name, info, incoming, outgoing, metric='') {
    const labels=diagrams[kind];
    const pairs=labels.map((text,i)=>{
      const dir=i?'out':'in', id='c26-'+key+'-'+dir;
      return '<button class="af-open af-'+dir+'" type="button" aria-haspopup="dialog" aria-controls="'+id+'" aria-expanded="false">'+text+'<span aria-hidden="true"> ↗</span></button>'+
        '<div class="draggable-note af-note c26-note" role="dialog" id="'+id+'" aria-labelledby="'+id+'-name" hidden>'+
        '<div class="note-handle" tabindex="0"><strong id="'+id+'-name">'+name+' · '+text+'</strong>'+
        '<button class="pseudo-trigger note-close" type="button" aria-label="关闭'+text+'">×</button></div>'+
        '<div class="note-content"><div class="af-count">'+label+'　·　'+(i?route.split(' → ').reverse().join(' → '):route)+'</div>'+
        (i?outgoing:incoming)+'</div></div>';
    });
    return '<div class="c26-step c26-'+kind+'" id="c26-'+key+'">'+
      '<div class="c26-body"><div class="c26-route">'+route+' <small>'+label+'</small></div><h4>'+name+
      (metric?'<span>'+metric+'</span>':'')+'</h4><p>'+info+'</p></div><div class="af-actions">'+pairs.join('')+'</div></div>';
  }
  const arrow = (label='')=>'<div class="c26-arrow"><span aria-hidden="true">↓</span>'+label+'</div>';
  const chain = (...steps)=>steps.join(arrow());
  const phase = (id,number,name,note)=>'<div class="c26-phase" id="c26-'+id+'"><b>'+number+'</b><h3>'+name+'</h3><span>'+note+'</span></div>';
  const fold = (name,body,id='')=>'<details class="c26-fold"'+(id?' id="c26-'+id+'"':'')+'><summary>'+name+'</summary><div class="c26-inner">'+body+'</div></details>';
  const plain=(title,note)=>'<div class="c26-decision"><strong>'+title+'</strong><p>'+note+'</p></div>';
  const fork=(l,a,r,b)=>'<div class="c26-fork"><div><b>'+l+'</b>'+a+'</div><div><b>'+r+'</b>'+b+'</div></div>';
  const join='<div class="c26-join" aria-hidden="true"></div>';
  const upload = exchange('attach','api',spec,'浏览器 → 附件存储','上传原始照片',
    '本地文件先取得附件引用。若已经有可用地址，可以直接沿用。',
    io('上传的是图片文件。用户原话和项目目录稍后随任务提交。',field('附件','文件字节、文件名和内容类型。本例原图为 857 × 1,200 px。')),
    io('上传成功后，工作区得到可供本轮使用的图片引用。',field('附件引用','有可用地址时传地址。普通上传失败可回退到内联数据。图中统一用 user_attachment[0] 指代第一张图。')));
  const run = exchange('run','api',spec,'Web 工作区 → 后端任务 API','创建持久化任务',
    '把话、图和当前项目绑定。后端先登记任务，再交给 Worker 领取。',
    io('POST /api/v2/agent/runs · 项目、会话、触发消息和机器人占位消息一起登记。',json({
      bot_message_id:'〈回复消息〉',payload:{message,project_id:'〈当前项目〉',chat_id:'〈当前会话〉',
      trigger_message_id:'〈本条消息〉',attachments:['〈手办照片〉'],deliverables_catalog:'〈制品目录〉',
      product_state:'〈项目制品状态〉',app_tools:'〈可用画布工具〉',client_capabilities:'〈客户端能力〉'},
      user_message:{content:message,hidden:false,attachments:['〈手办照片〉']}})+field('边界','任务请求还有执行端凭证，页面已省略。这里的字段不会整体原样交给规划模型。')),
    io('HTTP 202 代表后端已受理。浏览器使用任务编号跟踪进度。',json({id:'〈任务〉',state:'〈任务状态〉',seq:'〈序号〉',project_id:'〈当前项目〉',chat_id:'〈当前会话〉',trigger_message_id:'〈本条消息〉',bot_message_id:'〈回复消息〉'})+field('下一步','Worker 补齐历史、目录、图片和项目上下文。浏览器可从上次游标继续取事件。')));
  const first = exchange('round1','api',both,'后端 Worker → Agent','第 1 次调用 Agent',
    '带上初始项目快照。下面的审核、规划、抠图都发生在这次调用内，直到画布接手。',
    io('POST /agent · 下面是请求字段示意。后端会剔除历史中与本轮重复的消息。',json({
      query:message,round_index:1,task_id:'〈同一任务〉',trace_id:'〈本次链路〉',project_id:'〈当前项目〉',
      chat_id:'〈当前会话〉',attached_images:['〈手办照片〉'],chat_history:[],
      deliverables_catalog:'〈可选制品及规格〉',project_goal:'〈项目目标，若有〉',
      product_state:'〈制品状态〉',app_tools:'〈画布工具〉',client_capabilities:'〈运行能力〉'
    })+field('按需补充','还可附带当前制品、品牌视觉资料、非图附件、模型选择和支出约束。')),
    io('这是事件流（SSE）。Agent 先报告进度，做完服务端步骤后发出画布命令，停下来等回执。',json(place)+field('谁发出的命令','这是程序在主模型规划之后生成的上版指令。模型本轮直接返回的函数名是 project_plan_write。')+
      field('时间范围','本次 agent.round 持续 13.052 秒，包含模型和工具时间。画布等待跨越两次 Agent 调用。')),'13.052 s');
  const guard = exchange('guard','model',both,'Agent → 轻量审核模型','判断本轮允许做什么',
    '只看用户原话、短历史和附件提示。通过后，程序继续核对操作范围。',
    io('审核模型收到分类规则和一小段文本，附件只用编号表示。以下为字段示意。',json({
      context:{history:[],hints:['本轮有上传的附件'],current_image_refs:['user_attachment[0]']},message
    })+field('历史截取','从最近 6 条中取最多 3 条用户或助手文本，每条最多 350 字。增强模式还可带上次运行状态及最多 16 个本轮图片引用。')+
    field('没有发过去的内容','图片像素、完整项目、全套工具定义和执行凭证。普通工具回调直接恢复上下文，不重复审核同一条指令。')),
    io('本单审核通过，允许在当前范围内新建制品。以下是服务端记录的判定字段。',json({
      intent:'make',resource_scope:'current',output_kind:'product_create',decision:'allow',reason_code:'turn_authorized'
    })+field('如何理解','模型给出意图、资源范围、目标和决策等结构化结果，服务端再校验。reason_code 来自最终决策事件。审核 token 未单独列入这单的主规划统计。')));
  const planner = exchange('plan','model',trace,'Agent → 主规划模型','选品并写出制作计划',
    '读入 41,006 token 和 1 张图，只返回 1 个工具调用。可选工具共 3 个。',io(
    'gemini-helium · 第 1 轮规划。实测输入 41,006 token，其中 20,352 命中缓存，20,654 未命中。以下按记录中的消息顺序展开。',
    field('① system → systemInstruction · 63,206 字符','系统角色、操作约束、制品选择和制作规则、如何使用工具、如何核实保存后再回复。完整指令省略。')+
    field('② user → contents · 62 字符',message)+
    field('③ 临时 user 环境 → contents · 54,378 字符 ＋ 1 张图','包含本轮授权范围、交付计划上下文、双插立牌、平面卡、CD、气囊支架和手机壳等候选资料、回复语言、图片引用及附件。此时没有历史工具回执。')+
    json([{role:'system',content:'〈系统规则摘要见上〉'},{role:'user',content:message},
      {role:'user',content:[{type:'text',text:'〈Current Environment State 等〉'},{type:'image_url',image_url:{url:'〈照片引用〉'}}]}])+
    field('④ tools → functionDeclarations','传入 3 个函数的描述和参数约束。下方只列必填参数，模型从中选 1 个。')+
    json('ask_user(prompt, kind)\nproject_plan_write(mode, title, goal, status, deliverables, active_deliverable_id, workflow_request)\nrespond_to_user(message)')+
    field('计数口径','max_tokens 为 24,576，是输出上限。字符数来自标准化记录，无法按字符比例换算每一段的真实 token 或定位缓存命中了哪一句。')),
    io('输出 1,917 token。没有聊天正文，只有一次 project_plan_write。点开下一步可以核对程序实际写入的参数。',json({
      role:'assistant',content:'',tool_calls:[{id:'〈调用编号〉',name:'project_plan_write',args:plan}]
    })+field('关键字段','grip_subject 是首选抠图词。whole_object_class 是受限重试用的同类词。本次 attached_detail 为空，不触发第二个配件概念。')+
    field('Langfuse 用量明细','input 是未命中的部分。20,654 ＋ 20,352 ＋ 1,917 共 42,923 token。')+json(usage)),'8.793 s');
  const writePlan = exchange('write','tool',trace,'Agent → 计划工具','核对计划并绑定工作流',
    'project_plan_write 成功后才能接续。附图、正面、制品编号和制作范围都必须匹配。',
    io('程序把模型给出的参数交给计划工具，先校验再写入。',json(plan)),
    io('项目计划第 1 版已激活。execution 表明程序可以接手已授权的后续动作。',json({ok:true,revision:1,status:'active',deliverable_count:1,active_deliverable_id:item,
    workflow:{workflow_id:'acrylic-phone-grip',product_id:'acrylic-phone-grip',category_id:'merchandise',deliverable_id:item,operation:'create_and_assemble',execution:'host_after_artwork'}})+field('随后发生什么','登记待执行的抠图步骤，回到循环顶部。本次不需要再发一轮长上下文。')),'0.013 s');
  const resume = exchange('pending','state',both,'Agent 主循环 → 品类工作流','接着执行已授权的步骤',
    '有待办时优先走 run_pending。抠图提交后继续上版，画布回执到达后再核验。',
    io('每次循环先检查预算和执行状态。本例在写计划后，以下信息已经齐备。',json({operation:workflow.operation,deliverable_id:item,faces:['front'],grip_subject:'figurine',image:'user_attachment[0]'})+
    field('同时核对','计划归属、上传图是否来自当前用户、操作范围和步骤上限。用步骤记录区分抠图、上版、刀线、保存和待复核。')),
    io('程序决定下一步。这个判断在进程内完成，没有给主模型发送请求。',field('本单的顺序','提取主体 → 提交透明图 → 合并上版与切边 → 等待回执 → 复核并回复。')+
    field('其他结果','没有可继续的固定步骤时才进入普通规划。待画布回执时暂停。预算用尽或无权限时可以直接停止。')));
  const history = exchange('history','state',spec,'会话状态 → 上下文构造器','长对话怎样进入下一次模型请求',
    '旧消息保持顺序，工具调用和结果按编号配对。每次规划重新生成一份当前环境。',
    io('初次恢复，从传入聊天历史最后 50 条中选非空的用户和助手文本，图片关系另行恢复。',field('同一任务继续','保留用户与助手消息、工具调用、对应结果。首次渲染后冻结已形成的消息，尽量保持稳定前缀。')+
    field('动态输入','语言、当前选区、计划、制品、可用工具、图片和临时提示可随步骤改变。新任务和同一任务的工具回调走不同的恢复路径。')),
    io('只有需要再次规划才构造这一步。下方是后续轮次的字段示意。本次支架实测没有第二轮规划。',json([
      {role:'user',content:'〈原始需求〉'},{role:'assistant',tool_calls:[{id:'A',name:'read',args:{path:'〈选中规格〉'}}]},
      {role:'tool',tool_call_id:'A',content:'〈对应规格或清理后的占位〉'},{role:'user',content:'〈本步临时环境和图片〉'}
    ])+field('保持配对','按 id 和 tool_call_id 对齐。临时环境只放在本轮末尾，下一次根据当前状态重建。')+
    field('压缩默认值','对话估算达到 187,000 token，或达到 8,000 且工具集有变化或闲置达到 900 秒时，才尝试清理。保留最近 10 条工具结果和受保护记录，只把允许清理的旧长结果（至少 400 字符）换成占位，保留调用关系。这里没有摘要模型请求。')));
  const cache = exchange('cache','api',side,'模型适配器 → 显式缓存服务','可选的前缀缓存',
    '支持显式缓存的模型才会走这里。卡卡西这单只统计模型报告的命中量。',
    io('支持且满足阈值时，缓存可复用的系统规则和工具定义。',json({
      model:'〈支持缓存的模型〉',system_instruction:'〈稳定规则〉',tools:['〈函数声明〉'],ttl:'600s'
    })+field('仅为可选路径','普通请求仍可以由服务商自动命中前缀。不能从缓存用量反推发生过本次建缓存请求。')),
    io('成功后返回缓存资源名和用量，后续规划可引用它。',json({name:'〈缓存引用〉',usage_metadata:{total_token_count:'〈缓存长度〉'}})+
    field('命中时','以 cached_content 引用稳定前缀并附上当前消息，省去重复的系统指令和工具表。缓存失效时可以改走普通请求。')+
    field('没有复用的部分','当次模型生成、SAM3、画布装配、保存和 3D 绘制仍需完成。')));
  const ask = exchange('ask','web',side,'Agent → Web 工作区','需求不清时先问用户',
    '型号、结构或要用的素材没有确定时，暂停等待。用户回答后再决定是否重做规划。',
    io('例如双亚克力可能有多种结构，Agent 可通过 ask_user 让用户选。',json({name:'ask_user',args:{prompt:'你要哪一种结构？',kind:'〈选择题〉',options:['〈双插立牌〉','〈单层立牌〉','〈挂件〉']}})+field('分支条件','有些缺项也可以由程序在主规划前直接提问。这里展示字段示意，不复用旧实验的轮数。')),
    io('工作区提交选项或用户补充的自由文本。',field('回执','当前请求编号、选择结果或 answer_text。后端携带 execution_result 继续。若用户新写了指令，需要重新判断范围。')+
    field('回到哪一步','重建当前环境、开放允许使用的工具，再进入主循环。')));
  const matting = exchange('matting','tool',trace,'支架工作流 → 抠图工具','提取整个人物',
    'tool_image_matting 只取第一张附件。主规划返回的 figurine 变成分割提示词。',
    io('程序补齐方法、保留区域、裁剪、边缘精修和交付方式。',json(toolArgs)+field('这一步谁在做','这些是工具实参。主模型上一轮只选好了品类、主体概念和制作范围。')),
    io('工具返回处理摘要和素材引用。主体蒙版经过轮廓精修、裁剪和透明化后才成为项目 PNG。',json({
      method:'sam3',selection_canvas_size:[857,1200],image:'〈透明 PNG〉',width:350,height:1054,size_bytes:351599
    })+field('交给下一步','工作流核对来源、主体和已提交素材，取到唯一的可上版引用。出错或主体不唯一时不得继续自动贴图。')),'2.345 s');
  const sendImage = exchange('sam-file','api',both,'抠图工具 → 图像文件服务','提交分割用的 PNG',
    '本次编码后 1,379,245 字节，单独上传，后续分割请求用文件引用。',
    io('输入是用选区图像像素编码的 PNG。',json({png_bytes:1379245,inline:false,encode_ms:59})+
    field('何时可以内联','部署的图像工具对不超过 950,000 字节的 PNG 可直接内联。本例走 files.create。')),
    io('取得临时图像地址，供这次分割读取。',json({urls:{get:'〈临时图片地址〉'}})+field('实测','上传 539 毫秒。这里的图片引用还没有经过抠图。')),'0.539 s');
  const sam = exchange('sam','model',both,'抠图工具 → SAM3','按概念分割主体',
    '发出图片引用和 figurine，找到 1 个实例。服务端排队 9 ms，推理 512 ms。',
    io('分割模型只收到图、概念词和分割参数。本单的提示词与耗时来自记录，固定参数按图像工具实现列出。',json({
      wait:true,input:{image:'〈已上传图片引用〉',prompt:'figurine',threshold:0.3,return_zip:true,mask_only:true}
    })+field('没有发送','聊天历史、整份项目计划、产品目录、底座参数都留在上游。')),
    io('预测成功返回掩膜文件引用。下载解码后得到一个实例。',json({
      status:'succeeded',output:'〈掩膜文件引用〉'
    })+field('工具实测','整段 SAM3 1.615 秒（包含编码、上传、提交等待和下载解码）。下方时间存在包含关系，排队和执行都在服务等待内。')+json({
      submit_wait_ms:835,queue_ms:9,execution_ms:512,download_decode_ms:180,found:1
    })),'1.615 s 含传输');
  const getMask = exchange('mask','api',both,'抠图工具 → 掩膜文件服务','下载并验证掩膜',
    '解包、核对宽高，再由本地工具处理透明边缘。',
    io('工具读取预测返回的文件对象或临时下载地址。',field('输入','只读取该预测的输出。无需再上传原图或生成一段新提示。')),
    io('收到 PNG 或内含 PNG 的 ZIP。',field('解码','掩膜需能解码且尺寸与分割图一致。这里得到 1 张有效掩膜，下载与解码合计 180 毫秒。')),'0.180 s');
  const commit = exchange('asset','api',both,'抠图工具 → 项目存储','提交透明素材',
    '透明图为 350 × 1,054 px。下一步引用已落盘的源文件。',
    io('写入本项目资产位置。',json({path:asset,content_type:'image/png',bytes:351599})+field('数据','上传的是抠图工具生成的透明图字节，行内只展示元数据。')),
    io('存储写入完成。工具登记可引用的项目素材，后续上版时还会校验文件。',field('实测','storage.upload.put 记录 102 毫秒。上版回执确认源文件完整，大小为 351,599 字节。')),'0.102 s');
  const retry = exchange('retry','model',side,'支架工作流 → SAM3','首轮没有检出时怎么办',
    '仅在明确未检出单个完整主体且范围不变时，允许用同一主体的类别词再试一次。',
    io('这是条件示意。卡卡西第一次就成功了。',json({image:'〈同一张图片〉',prompt:'action figure',threshold:0.3,return_zip:true,mask_only:true})+
    field('约束','只允许一次同义重试，须在激活后 45 秒内发起并预留 $0.001。网络故障、已检出多件或局部选择不走这条回退。')),
    io('仍返回掩膜。只有得到可信的同一完整主体，才能提交透明素材。',field('成功','校验通过后沿用原计划，继续上版和切边。')+
    field('未解决','停止自动装配，提示用户确认主体。不会放宽到整张背景。')));
  const add = exchange('add','web',both,'Agent 工作流 → Web 画布','同一次上版写入图案和刀线',
    'canvas_product_add 取已提交的透明图。程序另行确认切边权限，把 grip_cut 放在指令外层。',
    io('发给执行端的工具命令示意。args 是本次上版参数，grip_cut 是程序在核对授权后附加的同级字段。',json(place)+
    field('切边要求','沿图案轮廓切成一片，保留透明边，不打孔。主规划模型没有直接设置这个切边开关。')),
    io('同一版主稿包含 artwork 和 CUT 两层。版本保存成功，刀线复核项未通过。',json(result)+field('等待范围','19.854 秒是整段工具耗时，涵盖命令交接、取图、算刀线、写入、记版本与回传等。下方步骤有嵌套，不可重复相加。')),'19.854 s');
  const events = exchange('events','api',spec,'Web 工作区 → 后端事件流','按游标取事件和待办命令',
    '任务执行中可以反复读取。浏览器断开后从已有游标继续。',
    io('GET /api/v2/agent/runs/{run_id}/events?after={cursor}',field('发出','同一次运行的编号和上次已消费的事件位置。')),
    io('返回任务快照、增量事件和可以领取的命令。',json({
      run:'〈任务状态〉',events:['〈进度或工具事件〉'],cursor:'〈最新位置〉',has_more:'〈是否还有下一页〉',commands:['〈可领取的画布命令〉'],supports_background_poll:'〈是否可后台轮询〉'
    })+field('重要区别','回放历史进度不会自动重做画布动作。只有成功领取的命令才进入执行。')));
  const claim = exchange('claim','api',spec,'Web 工作区 → 后端命令服务','领取这次画布操作',
    '允许提前只读预取素材。只有领取成功的执行端可以动手写入。',
    io('POST …/runs/{run_id}/commands/{request_id}/claim',json({client_id:'〈执行端〉',local_engine:'〈客户端执行环境〉'})+field('授权','执行端另附授权信息，此处省略。')),
    io('领取成功返回命令和提交回执所需的凭证，若不可领取则可能为空。',json({request_id:'〈命令编号〉',state:'claimed',event:place})+field('恢复','若命令已由其他执行端领取或完成，本端不能再次写入。')));
  const presign = exchange('sign','api',spec,'Web 画布 → 项目文件 API','为已知素材取下载地址',
    '优先按已确认的文件标识精准取图，避免为一张图列出整个目录。',
    io('POST /api/v2/files/download/batch-presign',json({files:[{s3_key:'〈目标 PNG 对象标识〉'}]})),
    io('返回对应文件的短期下载地址。',json({files:[{s3_key:'〈同一对象〉',download_url:'〈已省略〉'}]})+field('使用范围','仅用于读取指定文件，不进入下一轮模型历史。')));
  const fallback = exchange('sync','api',side,'Web 画布 → 文件同步 API','目录同步或按路径补读',
    '常规同步或精确读取需要回退时才走，不能据此认定本单重新下载过。',
    io('POST /api/v2/sync/batch-presign',json({project_id:'〈当前项目〉',local_files:[],exact_paths:[relativeAsset]})),
    io('返回待同步文件列表，核对路径和版本后再读取。',json({files_to_sync:[{path:relativeAsset,size_bytes:'〈长度〉',etag:'〈版本标识〉',download_url:'〈已省略〉'}]})));
  const download = exchange('download','api',both,'Web 画布 → 文件存储','读取已提交的 PNG',
    '等待已有下载，校验文件完整性再解码。本次 load_source 为 1.242 秒。',
    io('GET 目标文件的临时地址，或复用已经开始的同一份读取。',field('读取条件','当前项目、素材路径与目标制品要匹配。只读阶段可与命令领取重叠。')),
    io('返回图像字节。以下是 Web 回执中记录的校验结果。',json({name:'source_intact',pass:true,value:351599,detail:'complete png 350×1054 px, 0.34 MB'})+
    field('时间','source_join_download 为 596 毫秒，包含在本次读图路径内。此处返回文件，不产生规划 token。')),'1.242 s');
  const cutApi=exchange('cut','api',both,'Web 画布 → 刀线 API','按透明图轮廓计算 CUT',
    '输入是主稿几何和工艺参数。算法返回路径、尺寸与风险提示。用户原话留在上游。',
    io('POST /api/v1/ops/dieline.artwork_cut · 以下按接口列出关键字段。',json({
      params:{svg:'〈含图案的 SVG〉',frame_mm:'〈实际框尺寸〉',board_mm:'〈板材尺寸〉',attachment:'none',outset_mm:'〈按工艺留边〉',profile_id:'〈切割配置〉'},activity:'〈操作上下文〉'
    })+field('执行关系','服务端转交几何算法。轮廓路径由算法计算，主规划模型没有返回坐标。')),
    io('刀线服务返回路径和检查报告。画布回执记录本次最终外框约 21.2 × 54.0 mm，状态为 needs_review。',json({success:true,data:{
      status:result.grip_cut.status,paths:[{id:'〈路径编号〉',role:'〈切割角色〉',d:'〈SVG 路径〉'}],
      bounds_mm:result.grip_cut.bounds_mm,report:{warnings:['〈风险提示〉'],steps:['〈算法步骤〉']}}})+
    field('实测口径','cut_service_roundtrip 3.716 秒，包含在 grip_cut 5.229 秒内。路径等字段按接口示意，状态和外框取自最终回执。')),'3.716 s 往返');
  const algorithm = exchange('algo','api',spec,'后端 → 轮廓算法','转发几何参数',
    '后端负责关联任务及校验，算法只处理当前制品几何。',
    io('POST /ops/dieline.artwork_cut',json({params:'〈本次 SVG、画框、板材、附件、留边与工艺参数〉',billing_task_id:'〈任务关联〉'})),
    io('返回可供画布写入的路径与检查信息。',json({success:true,data:{status:'ok 或 needs_review',paths:['〈切割路径〉'],bounds_mm:'〈外框〉',report:'〈警告与步骤〉',timing_ms:'〈可选耗时〉'}})));
  const signWrite = exchange('write-url','api',spec,'Web 画布 → 上传 API','取得主稿写入许可',
    '写主稿与保存版本可能使用多次文件操作。此处合并展示相同类型的请求。',
    io('POST /api/v2/upload/batch-presign',json({project_id:'〈当前项目〉',files:[{filename:'〈主稿文件〉',path:'〈目标路径〉',content_type:'image/svg+xml',write_precondition:'〈可选的旧版本前提〉'}]})),
    io('获得限时上传地址和需要携带的请求头。',json({files:[{upload_url:'〈已省略〉',headers:'〈已省略〉'}]})+
    field('下一步','取得许可仅表示可以上传，尚未确认文件写入。')));
  const store = exchange('put','api',both,'Web 画布 → 文件存储','写入主稿字节',
    '主稿同时带图案和刀线。写完文件后还要登记版本。',
    io('PUT 到受限上传地址。',field('正文','序列化的主稿文件，包含图案引用、位置与 CUT 几何。请求带签名约定的文件类型和写入前提。')),
    io('存储端返回 HTTP 状态，可能附带 ETag。',field('实测','画布记录 save 1.433 秒。文件上传成功和版本登记分别核对。')),'1.433 s 保存阶段');
  const version = exchange('version','tool',both,'画布 → 版本记录','登记这次变更',
    '核对主稿状态和来源，再将装配、刀线与同一次变更关联。',
    io('recordMasterChange 按主稿路径和事件记录变更。',json({masterPath:'〈主稿路径〉',event:'〈上版与切边事件〉',sources:{after:'〈变更后主稿〉',parentId:'〈已有父版本，若有〉',afterHash:'〈状态摘要，若有〉'}})),
    io('记录成功后返回版本对象。工具回执再报告 version_saved。',json({task_status:'completed',version_saved:true,grip_cut:{status:'needs_review',version_saved:true}})+
    field('如果登记失败','不能仅凭画布可见或主稿已上传就报告已保存版本。')),'3.319 s');
  const complete = exchange('complete','api',both,'Web 工作区 → 后端命令服务','提交画布执行回执',
    '命令完成后，后端把执行结果交给同一次 Agent 任务。',
    io('POST …/runs/{run_id}/commands/{request_id}/complete · 领取凭证已省略。',json({
      result:{status:'success',result,error:null}
    })+field('字段层次','最外层描述命令执行，内层是画布操作结果。分支还可带 answer_text 或 activity。')),
    io('返回已完成的命令记录。',json({request_id:'〈命令编号〉',state:'completed',result:'〈刚提交的结果〉'})+
    field('不同的完成信号','命令记录 completed、主稿 version_saved、刀线 needs_review 和浏览器 3D 首帧分别判断。')));
  const round2 = exchange('round2','api',both,'后端 Worker → Agent','第 2 次调用 Agent',
    '同一任务带回 execution_result。程序检查两层写入、版本和待复核项，没有再叫主规划模型。',
    io('POST /agent · 回调继续携带原始问题、本轮附件、模型与客户端能力等信息，增加工具执行结果。下面将画布回执按字段层次节选。',json({
      task_id:'〈原任务〉',round_index:2,query:message,attached_images:['〈手办照片〉'],planner_model:'gemini-helium',client_capabilities:'〈运行能力〉',execution_result:{status:'success',result,error:null}
    })+field('省下了什么','进程仍持有会话。通常不再附带整份历史、制品目录、项目目标和工具清单。此处也没有把画布结果重新送进主模型。')),
    io('Agent 恢复挂起的画布动作，核对后发出回复和结束事件。',field('最终回复',answer)+field('计时','第 2 次 agent.round 为 0.092 秒。两次调用之间主要在等待 Web 执行上版。')),'0.092 s');
  const poll = exchange('poll','web',side,'Agent → Web 画布','保存仍在进行时',
    '如果只拿到 running，按原任务编号查状态，避免重复上版。',
    io('画布工具 canvas_product_add_status',json({name:'canvas_product_add_status',args:{task_id:'〈原上版任务编号〉'}})),
    io('回传当前进度或最终回执。',field('判断','仍在运行则受限轮询。成功后再看 version_saved 和 receipt。无法确定写入结果时先核查，不能盲目重做。')));
  const missing = exchange('missing','api',side,'后端 Worker → Agent','换实例后找不到会话',
    '常规回调到达不同实例时，可能无法按任务编号找到进程内状态。',
    io('POST /agent · 继续提交原任务与最新回执。',json({task_id:'〈原任务〉',round_index:'〈当前轮〉',execution_result:'〈最近回执〉'})),
    io('HTTP 428 · 会话上下文缺失。',json({detail:'agent_context_missing'})+field('下一步','后端重建首轮上下文再发一次。此时不重做已提交的画布操作。')));
  const recovery = exchange('recover','api',side,'后端 Worker → Agent','收到 428 后补发上下文',
    '若按 task_id 找不到进程内上下文，后端在收到 428 后补发一次。',
    io('POST /agent · 同一任务追加重建需要的上下文。',json({task_id:'〈原任务〉',round_index:'〈当前轮〉',context_resend:true,execution_result:'〈最近回执〉',chat_history:'〈对话〉',product_state:'〈制品状态〉',deliverables_catalog:'〈制品目录〉',app_tools:'〈画布工具〉'})+
    field('重建边界','可用时带上项目目标、视觉资料和当前制品。进程内每一步临时状态未必能完整还原。')),
    io('重建成功后，Agent 继续通过 SSE 发回进度、待执行命令或完成事件。',
    field('补发后','从提供的上下文和最新回执恢复判断。如果证据不足先核对目标，不能因此重复执行已经提交的写入。')));
  const reply = exchange('reply','tool',trace,'Agent 工作流 → 回复工具','报告保存结果与待复核项',
    '程序调用 respond_to_user，明确提示检查刀线和底座粘接范围。',
    io('程序根据画布回执生成最终文字。',json({message:answer})),
    io('本次回复工具返回的文本如下。',field('回复正文',answer)+field('任务计时','agent.run 为 34.212 秒，从服务端任务开始计。此时的回复没有承诺浏览器已经绘出 3D。')),'0.019 s');
  const frame = exchange('frame','render',trace,'画布状态 → 浏览器渲染器','看到带刀线的 3D 支架',
    '发送后 49.389 秒，预览绘出了含刀线的首帧。渲染发生在浏览器。',
    io('本地读取主稿、图案纹理、轮廓和透明底座结构。',field('如何确认','渲染器绘制后更新 canvas.dataset.gripFrame。blank 是空白，artwork 是有图案，cut 才是带刀线的完整预览。')),
    io('记录到 gripFrame = cut。下图是同一次测试的预览截图。','<img class="c26-shot" loading="lazy" width="266" height="283" src="images/grip-1226.png" alt="卡卡西手办气囊支架 3D 预览">'+
    field('首帧计时','从浏览器发送到完整轮廓首次绘制为 49.389 秒。它和后端 agent.run 起点不同，两数之差不能直接算作渲染耗时。')+
    field('生产结论','已保存、有 3D。刀线与粘接范围仍需打样前复核。')),'49.389 s 首帧');
  // Alternatives share the same task / receipt transport, not the measured run's tokens.
  const cd = exchange('cd','tool',side,'CD 工作流 → 制品生图工具','抽拉式 CD · 一张共用图',
    '用户确认方图后可直接上版。只有需要新设计时才创建一张封面画稿。',
    io('新设计分支调用 tool_product_image_gen。长方形原稿先交用户确认方形裁剪。',json({
      deliverable_id:'〈抽拉式 CD〉',face_id:'cover',n:1,reference_basis:'new_design',prompt:'〈本次主题、配色和中心构图〉'
    })),io('工具成功后登记一份方图引用，封面与唱片共用。',field('上版规则','前后盖使用同一稿，唱片两面取居中圆形区域。取消裁剪时停止。')));
  const gen = exchange('gen','model',side,'图像工具 → 生图模型','生成一张封面原画',
    '按模型适配器传递图稿要求。已有原图直接上版时跳过。',
    io('按选定模型构造图像生成请求，下方是语义字段。',field('内容','画风、主题、色彩、满版方图、中心主体、数量 1。要求输出印刷画稿，避免画出链条、孔位或产品样机。')+field('参考图','需要重绘时才按授权附上参考图。')),
    io('模型返回图像内容，再由工具解码和保存。',field('返回边界','供应商可能返回图片字节或取图引用。工具记录项目素材并传递给画布，后续 3D 由 Web 绘制。')));
  const nameArt = exchange('name','model',side,'图像工具 → 轻量模型','可选的图片命名',
    '有条件时与生图并行。本次支架用原图抠图，没有这次生图调用。',
    io('发送命名要求、回复语言和画稿提示词的前 2,000 字符。',field('限制','只为图稿命名，产品名称可由应用补齐。')),
    io('读取结构化短标题并清理。',json({title:'〈图稿标题〉'})));
  const phone=exchange('phone','tool',side,'手机壳工作流 → 制品图像工具','硬壳手机壳 · 背面适配',
    '机型确定后，按实际背板和镜头位置排版。只有确实缺背景才需要扩图。',
    io('自动适配时调用 tool_product_image_gen。',json({
      deliverable_id:'〈当前手机壳〉',face_id:'back',case_layout:'auto',image_paths:['user_attachment[0]'],prompt:'保留原图主体，按机型延展背景，主体避开镜头。'
    })),io('工具返回适配完成的背面图及布局信息。',field('下一步','核对来源后将目标面设为 back，上版并等待版本结果。')));
  const vision=exchange('vision','model',side,'手机壳图像工具 → 视觉模型','判断要保护的主体区域',
    '发送不超过 640 × 640 的 JPEG 缩略图，原图继续用于成品。',
    io('只发送图像理解所需的采样图和构图问题。',json({content:'Identify the artwork and protected region.',images:['〈JPEG 缩略图〉'],max_tokens:300})),
    io('读取主体类型、构图、主体框和焦点框。',json({kind:'〈人物、宠物、场景、物体或平面图案〉',framing:'〈构图〉',box:'〈0–1000 的四个坐标〉',focus:'〈焦点框〉'})+field('异常处理','无效框不能用来放宽原图保护范围。')));
  const expand=exchange('expand','model',side,'图像工具 → 图片编辑模型','只补需要延展的背景',
    '按布局准备画布和遮罩。返回后再合成受保护的原始像素。',
    io('以下为编辑适配层的参数示意。',json({prompt:'〈延展相邻背景〉',images:['〈编辑画布〉'],mask:'〈可编辑区域〉',model:'〈图像模型〉',quality:'auto',size:'〈编辑尺寸〉',output_format:'png',n:1})),
    io('适配层取出生成的 PNG。',json({data:[{b64_json:'〈图像字节已省略〉'}]})+field('本地处理','解码、对齐并恢复受保护区域。检查衔接后提交可上版的背面图。')));
  const otherPlace = (key,kind,face)=>exchange(key,'web',side,kind+'工作流 → Web 画布','上版到 '+face,
    '沿用相同的命令领取、保存与回执机制，按本品类核对目标面。',
    io('按计划选取唯一素材。',json({name:'canvas_product_add',target:'app',args:{deliverable_id:'〈'+kind+'〉',face,source:'〈确认后的图稿〉'}})),
    io('检查素材来源、目标面、任务状态及版本。',field('保存未结束','按原 task_id 查询 canvas_product_add_status。这里没有支架的 grip_cut 字段。')));
  const compatibility=exchange('compat','web',side,'支架工作流 → Web 画布','旧版只回了上版结果',
    '取得可验证的上版回执后，若需要单独切边则重新校验权限。已合并完成时跳过。',
    io('分步兼容路径才单独发出刀线工具命令。',json({target:'app',name:'dieline_cut',args:cut})),
    io('核对同一制品的轮廓、刀线版本和复核状态。',field('避免重复','如果合并回执已经确认图案与 CUT，本次无需第二次切边。')));
  const memory = fold('长上下文管理 · 历史、工具回执、压缩和前缀缓存',
    history+cache+'<p class="c26-hint">本单的输入为 20,654 个普通 token 加 20,352 个缓存 token，命中率 49.63%。命中量来自生成记录，只能说明模型读取了多少缓存输入。</p>','memory');
  const comparison = fold('对照旧记录 · 犬夜叉双插立牌的四轮规划还适用吗？',
    '<div class="c26-compare"><div><b>12 月 9 日 · 犬夜叉双插立牌</b><p>先问结构，再读目录、写计划、安排两片生图。实测 4 轮规划共输入 52,980 token，另有 2 次生图。<a href="#ds-archive">查看当时的逐轮输入与返回 →</a></p></div>'+
    '<div><b>12 月 26 日 · 卡卡西支架</b><p>已有原图，用户明确要求一件粘贴款支架。主模型选品、写计划后，程序按回执接续。实测 1 轮规划、1 次 SAM3，没有重新生图。</p></div></div>'+
    '<p class="c26-hint">两次需求和制品不同，不能据此推算同一任务的加速倍数。现在做双插立牌仍需按实际插片和底座分别处理，遇到结构不明也仍会提问。</p>','compare');
  root.innerHTML = comparison+
    phase('start','01','工作区发起任务','后端持久化任务，浏览器订阅事件')+
    fold('附件怎样传入工作区',upload)+
    chain(run,first)+
    phase('loop','02','Agent 怎样决定下一步','新指令先审核，已有回执则恢复当前任务')+
    guard+arrow('本单允许新建制品')+
    plain('预算与权限允许后，有没有可继续的固定步骤？','每一步都先检查待办。无权限或预算耗尽时停止。')+
    fork('没有待办 · 交给模型',planner+arrow('模型选中 project_plan_write')+writePlan,
         '已有授权 · 程序接续',resume+
         '<div class="c26-path"><b>本单经过的状态</b><span>等待抠图 → 等待上版 → 等待回执 → 已保存</span><p>工具提交结果后回到循环顶部。遇到画布动作先暂停，收到回执再继续。</p></div>')+
    join+'<div class="c26-loopback">↺　首次写好计划后，重新检查待办，转到程序接续</div>'+
    memory+fold('需求不完整时怎样提问',ask)+
    phase('art','03','程序按品类处理素材','本单走支架路径，其他品类见下方分支')+
    matting+arrow('从工具内部调用 SAM3')+sam+
    fold('分割的文件往返与一次受限重试',sendImage+getMask+retry)+
    arrow('掩膜精修、裁剪和透明化')+commit+
    fold('换成抽拉式 CD 或硬壳手机壳，哪些调用会改变？',
      fork('抽拉式 CD · 共用方图',chain(cd,gen,nameArt,otherPlace('cd-place','CD','cover')),
          '硬壳手机壳 · 按机型适配',chain(phone,vision,expand,otherPlace('case-place','手机壳','back')))+
      '<p class="c26-hint">这里列出可选调用。图片命名可以与生图并行。确认过的 CD 方图可以直接上版，手机壳按素材决定是否扩图。两个分支都不计入本次支架用量。</p>','other')+
    phase('web','04','Web 接手画布命令','第 1 次 Agent 调用在此交出执行权')+
    add+fold('事件拉取与命令领取',chain(events,claim))+
    arrow('取回透明图')+download+fold('精确下载与目录补读',presign+fallback)+
    arrow('图案与刀线写入同一版主稿')+cutApi+fold('刀线算法与兼容分步',algorithm+compatibility)+
    arrow('写主稿，再记版本')+version+fold('文件上传的两次请求',chain(signWrite,store))+
    phase('result','05','分别确认保存与 3D','两条路径的完成顺序可以不同')+
    fork('回执路径 · 后端核验',complete+arrow()+round2+arrow()+reply,
      '预览路径 · 浏览器绘制',frame+
      '<figure class="c26-preview"><img src="images/grip-1226.png" width="266" height="283" loading="lazy" alt="透明边气囊支架与伸缩底座"><figcaption>本单实测 · <a href="https://otakumode.com/shop/55a85eec65f2dbef352df053/S-H-Figuarts-Naruto-Shippuden-Hatake-Kakashi-Action-Figure" target="_blank" rel="noopener">原图出处 ↗</a></figcaption></figure>')+
    join+plain('版本已保存，带刀线的 3D 已显示，打样前仍需复核','Agent 运行 34.212 秒，浏览器从发送到首帧 49.389 秒。两者起点不同。外框约 21.2 × 54.0 mm，需检查轮廓和底座粘接范围。')+
    fold('还在保存，或 Agent 会话中断时怎样恢复',poll+chain(missing,recovery),'recoveries');
})();
