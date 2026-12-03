'use strict';

const report = require('../content/useit/b04-retests-2026-11-19.json');
const workflow = require('../content/useit/b04-rounds-2026-11-13.json');
const cutComparison = require('../content/useit/b04-cut-2026-11-20.json');
const whiteComparison = require('../content/useit/b04-white-2026-11-20.json');
const placementDate = '2026-11-24';
const localRetestDate = '2026-12-01';
const interrupted = report.interrupted_attempts || [];
const dates = [...new Set([...report.cases, ...interrupted].map(run => run.date).filter(Boolean))].sort();
const latestDate = dates.at(-1) || report.date;
const dateRange = dates.length > 1 ? `${dates[0]} 至 ${latestDate}` : latestDate;

const tabs = `<nav class="tabs" aria-label="立牌测试记录">
  <a href="#b04-stage-routing">选款与上下文优化</a>
  <a href="#b04-local-retest">12 月 1 日复测</a>
  <a href="#b04-production">正式站双插片排查</a>
  <a href="#b04-placement">三插片装配修复</a>
  <a href="#b04-results">实测对比</a><a href="#b04-cut">切线耗时</a><a href="#b04-white">白墨耗时</a><a href="#b04-changes">流程改动</a>
  <a href="#b04-rounds">逐轮对照</a>
  <a href="#b04-previews">三维成品</a><a href="#b04-original">原始记录</a>
</nav>`;

function duration(value) {
  if (!Number.isFinite(value)) return '未记录';
  const seconds = Math.round(value);
  return `${Math.floor(seconds / 60)} 分 ${String(seconds % 60).padStart(2, '0')} 秒`;
}

function productionRecord(table, external) {
  const trace = 'https://us.cloud.langfuse.com/project/cmsgw7p3q0q0qad0iev67p7zd/traces/';
  return `<section id="b04-production">
    <p class="eyebrow"><time datetime="2026-11-30">2026.11.30</time> / Studio 正式站 · 五档路飞双插立牌</p>
    <h2>两片都保存了，为什么还显示“未完整交付”？</h2>
    <p>用户说“给我做一个海贼王主题的 双亚克力牌子”，随后选了共用底座的双插层景立牌和五档路飞。14:22 首次运行生成了路飞前片和满月后片，<strong>两片都已装进画稿并保存版本</strong>，流程在核对回执时提前结束。16:26 用同一句话再试，流程复用已有画稿，最终停在后片切线。</p>
    ${table(['环节', '正式站当时怎么做', '当时遇到的问题与改法'], [
      ['<strong>装配与保存</strong>',
        '前后片并行生图，素材一起提交装配。程序按原任务编号查进度，逐片核对素材、位置和保存版本，通过后接着做切线、白墨和三维。',
        '<p><strong>两片实际保存成功，程序却认成装错了图。</strong>以前片为例，发送装配时用的是以 <code>e19bf6.png</code> 结尾的文件路径。编辑器找到图片后，在回执里用它的素材编号 <code>art_…e19bf6</code> 表示同一张图。程序拿路径和编号直接比较，判为不一致，没接着做后续工序。</p><p><strong>改法</strong>　装配回执和最终画稿都用已登记的素材编号核对，同时保留面片、项目、版本和可见性检查。用这次回执复跑，对齐标识后两片都通过，故意把前片换成后片的编号仍会被拦。</p>'],
      ['<strong>判断款式和弹选择题</strong>',
        '第一轮已预载双插立牌规格。模型又读了整个周边品类目录，再用一次 <code>ask_user</code> 同时问“哪种结构”和“哪位角色”，前端把问题显示成按钮。',
        '<p><strong>值得问的是结构，拖长请求的是目录。</strong>“双亚克力牌子”可能指前后两片插在同一个底座上，也可能指两层板夹印。模型只需区分这几种做法，这次却收到 <strong>62,170 字符</strong>的分类回执。选完款之后，这份回执还被带到写生图指令的那一轮。第二次模型请求的总输入从 <strong>44,627 增至 67,732 token</strong>。</p><p><strong>改法</strong>　先给少量相关款式和一句结构区别，用户选定后，才给模型该款的具体规格。角色可给一个可更换的推荐。</p>'],
      ['<strong>失败后续做</strong>',
        '同一次装配还在跑时，程序查询原任务。第一次运行已经结束，再发同一句话会启动新任务。双插自动流程面向新建制品，已有制品的续做由模型重新判断。',
        '<p><strong>画稿已保存，但续做先花时间重新找了一遍。</strong>项目已显示两张画稿和前片白墨，模型却先试了网页端不支持的画布工具，接着找文件、读图、找工具包，到第六次才调用制品状态检查。前六次模型请求共 <strong>58.4 秒</strong>。</p><p><strong>改法</strong>　先看每片实际保存了什么，只跑缺的工序。这次续做补存了后片白墨，前片切线已保存、待审核。后片切线两次超时合计 <strong>370.5 秒</strong>，两次运行均未生成三维。切线超时需单独查服务。</p>']
    ])}
    <p>${external(trace + 'f49df6211691edf012c14b4ec09de35d', '14:22 首次制作 Trace')} · ${external(trace + '70006485607b8013f067c3ae2dacf541', '16:26 续做 Trace')}</p>
    <p class="sub"><strong>版本核对 · 2026.12.01</strong>　排查时，<code>staging</code> 和 <code>main</code> 的代码都能复现素材误判，正式站 Trace 未记录部署提交编号。新版本已在本地用同一份正式站回执回放通过，换错插片或缺少保存版本仍会被拦住。<a href="#b04-local-retest">查看两款本地复测</a></p>
  </section>`;
}

function stageRoutingRetest(table) {
  return `<section id="b04-stage-routing">
    <p class="eyebrow"><time datetime="2026-12-02">2026.12.02</time> / 本地复测</p>
    <h2>按款式和工序加载资料与工具</h2>
    <p>原流程先预载普通卡和多插立牌资料，再由模型查周边目录。新版先确认结构，选定双插后只给这一款的规格和当前步骤需要的工具。程序继续从完整目录校验毫米尺寸和工艺。</p>
    ${table(['案例', '模型轮数', '模型等待', '累计输入 token', '本地制作步骤合计'], [
      ['百变小樱', '<strong>4 → 3</strong>', '79.8 → <strong>54.2 秒</strong>', '25.9 万 → <strong>6.8 万</strong>（−74%）', '3 分 02 秒 → <strong>2 分 10 秒</strong>'],
      ['海贼王', '3 → 3', '74.6 → <strong>56.0 秒</strong>', '18.4 万 → <strong>6.9 万</strong>（−63%）', '3 分 04 秒 → <strong>2 分 19 秒</strong>']
    ])}
    <p class="sub">本地分段计时。整件耗时也受新画稿的切线和渲染时间影响。两款均核验了两片画稿、切线、白墨和底座槽位。</p>
    <div class="gallery b04-shots">
      <figure><a href="images/B04-20261202-sakura-3d.png"><img src="images/B04-20261202-sakura-3d.png" alt="百变小樱双插立牌三维预览" loading="lazy"></a><figcaption><strong>百变小樱 · 新版三维预览</strong></figcaption></figure>
      <figure><a href="images/B04-20261202-onepiece-3d.png"><img src="images/B04-20261202-onepiece-3d.png" alt="海贼王双插立牌三维预览" loading="lazy"></a><figcaption><strong>海贼王 · 新版三维预览</strong></figcaption></figure>
    </div>
  </section>`;
}

function localRetest(table) {
  return `<section id="b04-local-retest">
    <p class="eyebrow"><time datetime="${localRetestDate}">2026.12.01</time> / 本地复测</p>
    <h2>双插立牌从选款到三维预览，用了多久？</h2>
    <p>两句原话都触发了一次款式确认。测试时均选择“前后两片，共用底座”。两款各生成两张新画稿，重新读取保存结果后，两片切线、白墨和两个底座槽均通过核验。</p>
    ${table(['用户输入', '模型规划', '两片并行生图', '装配、切线及保存核验', '白墨', '三维预览', '实测步骤合计'], [
      ['弄个百变小樱主题的 双亚克力 制品', '94.9 秒', '36.7 秒', '15.2 秒', '5.4 秒', '<a href="images/B04-20261201-sakura-3d.png">11.6 秒 · 看成品</a>', '<strong>2 分 44 秒</strong>'],
      ['给我做一个海贼王主题的 双亚克力牌子', '109.5 秒', '37.9 秒', '14.4 秒', '4.9 秒', '<a href="images/B04-20261201-onepiece-3d.png">11.0 秒 · 看成品</a>', '<strong>2 分 58 秒</strong>']
    ])}
    <p class="sub">合计为本地各制作步骤的实测时间之和，不含用户点选、测试环境启动和最终聊天回复。两款耗时最长的都是模型规划，约占六成。</p>
  </section>`;
}

function placementRecord(table, external) {
  const session = 'https://us.cloud.langfuse.com/project/cmibav1u900atad07zqbj6cx0/sessions/f5fd6f96-3420-4f9d-9052-328638025d86';
  return `<section id="b04-placement"><p class="eyebrow"><time datetime="${placementDate}">2026.11.24</time> / staging 故障 · 本地修复验证</p>
    <h2>三张图都生成了，为什么只装好一片？</h2>
    <p>七武海立牌装配到 <strong>20.9 秒</strong>时返回“进行中”。编辑器结束这次回复时，误发了取消信号。第 1 片已保存，第 2、3 片分别排队 <strong>24.8 秒、22.0 秒</strong>后被取消，切线、白墨和三维预览都没开始。 ${external(session, '查看本次 Langfuse 回执')}</p>
    ${table(['原来如何', '现在如何', '避免了什么问题'], [
      ['回复“进行中”时，连排队的插片也一起取消。', '<strong>后台继续原任务</strong>，逐片保存。用户点“停止”后不再写下一片。', '保存慢时可以做完三片，主动停止时保留已完成的片。'],
      ['装配进度只在原网页里，关页就丢失任务记录。', '<strong>任务和逐片回执存入账号项目</strong>。回执丢失时先核对已保存的画稿和版本。', '关页后仍能装完，重新登录能看到画稿，恢复时也不会重复保存。'],
      ['请求按文件路径指定原图，编辑器有时按素材编号回报，核验只认路径。', '<strong>逐片核对生图时登记的路径或编号</strong>，同时检查目标产品、保存版本和可见性。', '同一张图不会被误判为错图，错片的编号仍会被拒绝。']
    ])}
    <p class="sub"><strong>本地复测</strong>　三张已有 B04 原图完成装配、保存和核验共 <strong>7.8 秒</strong>。模拟关页后用同一测试账号重新登录，三片均可见；第一片保存后主动停止，只留下第一片。计时仅含装配阶段，使用本地模拟存储。</p>
  </section>`;
}

function cutResults(table) {
  const seconds = s => (Math.round(Math.round(s * 1000) / 10) / 100).toFixed(2);
  const samples = Object.values(cutComparison.samples);
  const rows = samples.map(run => {
    const editor = run.editor_disk_s;
    const saved = editor.old - editor.new;
    return [run.title, `${seconds(editor.old)} 秒`, `<strong>${seconds(editor.new)} 秒</strong>`,
      `${saved > 0 ? '快' : '慢'} ${Math.abs(saved).toFixed(1)} 秒`];
  });
  return `<section id="b04-cut"><p class="eyebrow">2026.11.20 / 同图本地复测</p><h2>切线优化前后，做完前后两片用了多久？</h2>
    <p><strong>原来</strong>每调一次尺寸，编辑器就要重新发送画稿。<strong>现在</strong>每片只发一次，由切线服务完成复算，编辑器核对尺寸和位置后再保存。三款合计从 <strong>13 次请求降到 6 次</strong>。</p>
    ${table(['本地实测 · 前后两片切线并保存', '改前', '改后', '变化'], rows)}
    <p>六片的切线路径、插脚尺寸和对应底座槽位均与旧版一致，工艺状态仍为待审核。以上耗时仅覆盖切线和保存。</p>
    <p><strong>适用范围</strong>　每片一次请求已进入 staging，针对 B04 中带底部插脚、用单张图片制作的常规插片。遇到多图层或缩放核对不一致时，编辑器沿用逐轮计算。底层直接读取像素的优化也可供满足相同输入条件的其他插脚制品使用。</p>
    <details><summary>查看切线接口耗时与回执</summary>
      ${table(['样本', '切线请求（旧 → 新）', '切线接口（旧 → 新）'], samples.map(run => [run.title, `${run.old_calls} → ${run.new_calls} 次`, `${seconds(run.API_old_s)} → ${seconds(run.API_new_s)} 秒`]))}
      <p>女帝旧版的两份回执生成后，客户端合计等了 <strong>23.1 秒</strong>才发出。新版让桌面窗口持续运行到回执发出，并记录后台收件时间。新版完整对话的回执提速仍待实测。</p>
      <p class="sub">接口与编辑器分别用相同原稿测量，两张表的耗时不能相加。<a href="../../../content/useit/b04-cut-2026-11-20.json">查看切线实测数据</a></p>
    </details>
  </section>`;
}

function whiteResults(table) {
  const { before, verified } = whiteComparison.front_ms;
  const seconds = ms => `${(Math.round(ms / 10) / 100).toFixed(2)} 秒`;
  const stages = [['生成白墨图形', 'generate'], ['等待母版保存完成', 'save'], ['记录可回退的版本', 'version'], ['回执生成到测试端收到', 'delivery'], ['前片白墨命令总用时', 'total']];
  const original = whiteComparison.original_two_face_rounds_ms;
  const twoFaceStages = [['生成白墨图形', 'generate'], ['切换目标插片', 'focus'], ['保存母版、记录版本', 'save_and_version'], ['其他处理与命令往返', 'other'], ['两片白墨命令总用时', 'total']];
  return `<section id="b04-white"><p class="eyebrow">2026.11.20 / 索隆与海港 · 同图本地复测</p><h2>白墨优化前后，索隆前片从 ${seconds(before.total)}降到 ${seconds(verified.total)}</h2>
    <p><strong>原来</strong>，白墨画好后，客户端还要等母版保存、记录版本，再重新读取多片画稿来整理回执。<strong>改后</strong>，后台窗口在白墨命令执行期间保持运行，保存时直接取回文件修改时间，整理回执时复用已读取的插片数据，同时核对底座槽位。</p>
    ${table(['索隆前片 · 同一张原画', '改前（第二轮排查）', '改后（已核验底座）'], stages.map(([label, key]) => [label, seconds(before[key]), `<strong>${seconds(verified[key])}</strong>`]))}
    <p>主要省在<strong>等待保存和返回结果</strong>。生成白墨图形这一步反而多花了 ${seconds(verified.generate - before.generate)}。两次都在本机按画稿透明度生成白墨，保留 600 DPI。复测核对白墨轮廓与原稿一致，覆盖率一致，版本已保存，两个底座槽位均有效。</p>
    <p><strong>适用范围</strong>　按画稿生成白墨、保存母版和记录版本是支持白墨的品类共用的流程。按插片检查白墨、核对底座槽位属于 B04。本表记录的是本地优化版；截至 11 月 24 日，上次推送到 staging 的是切线优化。</p>
    <details><summary>查看改前两轮排查 · 前后两片合计</summary>
      ${table(['环节', '第一轮', '第二轮'], twoFaceStages.map(([label, key]) => [label, ...original.map(run => key === 'total' ? duration(run.total / 1000) : `${(run[key] / 1000).toFixed(1)} 秒`)]))}
      <p>两轮均使用同一份原稿。第二轮生成图形更快，保存和记录版本却用了 99.0 秒。上表的改后复测仅测前片，两片合计的改后耗时尚无同口径数据。</p>
    </details>
    <p class="sub">命令总用时含切换插片、生成、保存、校验和往返，表内列出主要阶段。<a href="../../../content/useit/b04-white-2026-11-20.json">查看白墨分步计时</a></p>
  </section>`;
}

function flowComparison(baseline, esc) {
  const observations = baseline.observations;
  const failures = new Set(baseline.failures.map(failure => failure.observation_id));
  const kakashi = report.cases.find(run => run.id === 'kakashi' && run.status === 'completed');
  const planning = kakashi?.plan_seconds;
  const latest = planning?.length === 2 && planning.every(Number.isFinite) && Number.isFinite(kakashi.groups?.images)
    ? `<p class="b04-flow-latest"><strong>${esc(kakashi.title)} · ${esc(kakashi.date)}</strong>　第一次等模型 ${planning[0].toFixed(1)} 秒，确定产品并提交制作计划。第二次等 ${planning[1].toFixed(1)} 秒，一次写好两片的创意。随后生图服务并行生成两张图，整段 ${kakashi.groups.images.toFixed(1)} 秒，代码接手装配、工艺检查与三维截图。</p>` : '';
  function originalRound(round) {
    const model = observations.find(obs => obs.id === round.observation_id && obs.name === 'llm.plan');
    if (!model) throw new Error(`B04 找不到第 ${round.number} 轮的模型观测`);
    const tool = observations.find(obs => obs.name.startsWith('tool.') && obs.traceId === model.traceId
      && obs.parentObservationId === model.parentObservationId && obs.step === model.step);
    if (!tool) throw new Error(`B04 找不到第 ${round.number} 轮随后的工具回执`);
    const toolSeconds = tool.duration_ms / 1000;
    return `<li id="b04-round-${round.number}">
      <div class="b04-round-heading"><strong>第 ${round.number} 轮</strong><span>主模型 API · ${round.seconds.toFixed(1)} 秒</span></div>
      <p>${esc(round.purpose)}</p>
      <p class="b04-tool-action"><strong>随后</strong> ${esc(round.action)}</p>
      <small><code>${esc(tool.name.slice(5))}</code> · 工具 ${toolSeconds.toFixed(toolSeconds < 1 ? 3 : 1)} 秒${failures.has(tool.id) ? ' · <b>报错</b>' : ''}</small>
    </li>`;
  }
  const groups = workflow.groups.map((group, index) => {
    const rounds = workflow.rounds.filter(round => round.number >= group.start && round.number <= group.end);
    const wait = rounds.reduce((seconds, round) => seconds + round.seconds, 0);
    const range = group.start === group.end ? group.start : `${group.start}–${group.end}`;
    return `<details class="b04-flow-stage"${index === 0 ? ' open' : ''}>
      <summary><strong>${esc(group.title)}</strong> <span>原第 ${range} 轮 · 等模型 ${wait.toFixed(1)} 秒</span></summary>
      <div class="b04-flow-pair" tabindex="0" role="region" aria-label="${esc(group.title)}新旧流程对照">
        <div class="b04-flow-before"><h3>旧版 · 逐轮执行</h3><ol start="${group.start}">${rounds.map(originalRound).join('')}</ol></div>
        <div class="b04-flow-after"><h3>新版 · 怎样接续</h3><p>${esc(group.after)}</p>
          <h4>为什么能替代</h4><p>${esc(group.reason)}</p></div>
      </div></details>`;
  });
  return `<section id="b04-rounds"><h2>旧版 ${workflow.rounds.length} 轮主模型调用，逐轮对照新版</h2>
    <p class="sub">旧版分两段执行，用户确认前 5 轮、确认后 27 轮，<strong>共等主模型 ${baseline.groups['llm.plan'].seconds.toFixed(1)} 秒</strong>。展开阶段，左栏逐轮列出等模型和随后执行工具的时间，右栏说明新版由谁完成同一组工作。<span class="b04-flow-mobile">向左滑动可看右栏。</span></p>
    ${latest}
    ${groups.join('')}
    <p class="sub">模型等待取自 Langfuse 的 <code>llm.plan</code>。工具耗时另列，等待用户确认的时间单独计算。<a href="../../../content/useit/b04-rounds-2026-11-13.json">查看逐轮记录</a> · <a href="#b04-original">查看原始测试证据</a></p>
  </section>`;
}

function render(baseline, { esc, table, external }) {
  const runs = report.cases;
  const initial = {
    id: 'original', title: '旧版 B04', date: baseline.sent_at.slice(0, 10), wall_seconds: baseline.submitted_to_finish_seconds,
    agent_seconds: baseline.agent_seconds, model_calls: baseline.groups['llm.plan'].count,
    tool_errors: baseline.failures.length, reference_usd: baseline.cost.reference_total_usd
  };
  const count = n => Number.isInteger(n) ? `${n} 次` : '未记录';
  const showDate = value => `<time datetime="${esc(value)}">${esc(value)}</time>`;
  const rows = [initial, ...runs].map(run => {
    const title = `<a href="#b04-${esc(run.id)}">${esc(run.title)}</a>`;
    const complete = run.status === 'completed';
    const stopped = run.status === 'incomplete';
    const attempts = interrupted.filter(attempt => attempt.case_id === run.id);
    const status = stopped ? ' · 未完成' : complete ? ' · 已完成' : '';
    const history = attempts.length ? `<small><a href="#b04-interrupted">查看 ${attempts.length} 次中止记录</a></small>` : '';
    return [
      `${title}<small>${showDate(run.date)}${status}</small>${history}`,
      complete ? `<strong class="b04-duration">${duration(run.wall_seconds)}</strong>` : duration(run.wall_seconds) + (stopped ? '<small>到中止</small>' : ''),
      duration(run.agent_seconds), `<strong>${count(run.model_calls)}</strong>`, `<strong>${count(run.tool_errors)}</strong>` + (run.image_request_timeouts ? `<small>子请求超时 ${run.image_request_timeouts} 次</small>` : ''),
      Number.isFinite(run.reference_usd) ? '$' + run.reference_usd.toFixed(4) : '未记录'
    ];
  });
  const stages = [
    ['model', '等主模型'], ['images', '并行生图'], ['place', '装配与保存'], ['cut', '切线'],
    ['white', '白墨工具'], ['inspect', '检查母版'], ['render', '三维渲染'], ['other', '其他']
  ];
  const breakdown = runs.filter(run => run.groups);
  const stageTable = table(['案例', ...stages.map(([, title]) => title)], breakdown.map(run =>
    [esc(run.title), ...stages.map(([key]) => {
      const value = run.groups[key];
      return Number.isFinite(value) ? value.toFixed(1) : '—';
    })]
  ));
  function sample(run) {
    const title = esc(run.title);
    if (!run.image) {
      return `<p id="b04-${esc(run.id)}"><strong>${title}</strong> · ${showDate(run.date)} · ${esc(run.notes)} ${external(run.langfuse_url, 'Langfuse 链路')}</p>`;
    }
    const image = run.image ? `<a href="${esc(run.image)}"><img src="${esc(run.image)}" width="800" height="800" loading="lazy" decoding="async" alt="${title}的双插片亚克力立牌三维截图"></a>` : '';
    const dimensions = [...new Set(run.image_sizes || [])];
    const artwork = dimensions.length ? `<small>插片 ${esc(run.size_mm)} · 原图 ${esc(dimensions.join('、'))} 像素</small>` : '';
    const status = [run.status === 'incomplete' ? '本次流程未完成' : '', run.review_required > 0 ? `${run.review_required} 片切线待审核` : ''].filter(Boolean).join(' · ');
    return `<figure id="b04-${esc(run.id)}">${image}<figcaption>
      <strong>${title}</strong><small>${showDate(run.date)}</small><p>“${esc(run.prompt)}”</p>
      ${run.notes ? `<p>${esc(run.notes)}</p>` : ''}${artwork}${status ? `<small>${esc(status)}</small>` : ''}${run.langfuse_url ? external(run.langfuse_url, 'Langfuse 链路') : ''}
    </figcaption></figure>`;
  }
  return `${stageRoutingRetest(table)}
  ${localRetest(table)}
  ${productionRecord(table, external)}
  ${placementRecord(table, external)}
  <section id="b04-results" class="b04-results">
    <h2>从发送需求到运行结束，实际用了多久？</h2>
    ${table(['实测', '发送到完成', 'Agent 执行', '主模型调用', '工具报错', '参考费用'], rows)}
    <p>索隆只用了 <strong>2 次主模型调用</strong>，整轮仍花了 <strong>8 分 15 秒</strong>。其中切线占 3 分 33 秒，白墨占 1 分 40 秒。</p>
    <p class="sub">原始测试为 ${esc(initial.date)}，优化复测为 ${esc(dateRange)}。主模型调用和生图请求分别计数，参考费用按记录用量和本地费率折算为美元。</p>
    ${interrupted.length ? `<details id="b04-interrupted"><summary>查看中止的 ${interrupted.length} 次尝试与费用</summary>
      ${interrupted.map(attempt => `<p><strong>${esc(attempt.title)}</strong> · ${showDate(attempt.date)} · ${esc(attempt.reason)}${Number.isFinite(attempt.wall_seconds) ? '从发送到中止 ' + duration(attempt.wall_seconds) : 'Agent 执行 ' + duration(attempt.agent_seconds)}，主模型 ${count(attempt.model_calls)}，外层工具报错 ${count(attempt.tool_errors)}${attempt.image_request_timeouts ? `，生图请求超时 ${count(attempt.image_request_timeouts)}` : ''}，参考费用 $${attempt.reference_usd.toFixed(4)}。${external(attempt.langfuse_url, '查看链路')}</p>`).join('')}
    </details>` : ''}
    ${breakdown.length ? `<details><summary>查看优化版 Agent 分步耗时（秒）</summary>${stageTable}</details>` : ''}
  </section>
  ${cutResults(table)}
  ${whiteResults(table)}
  <section id="b04-changes" class="b04-changes"><h2>原来慢在哪里，新版怎么做？</h2>
    ${table(['环节', '旧版遇到的问题', '新版怎么做，保留了什么'], [
      ['理解与计划', `模型逐步查规格、填计划、选工具，默认规格也要等用户确认。整次运行<strong>共请求主模型 ${initial.model_calls} 次，等待 ${baseline.groups['llm.plan'].seconds.toFixed(1)} 秒</strong>。`,
        '<strong>模型选款、设计画面</strong>。程序保留用户指定的尺寸、片数和层距，缺项用所选款式的默认值补齐。模型据此决定每片画什么、前后怎么摆。'],
      ['生图与装配', '前景做完才生背景，两张画稿也要先后读取和装入。',
        '<strong>两片共用画风，并行生成两张透明原图</strong>。两张原图一起提交，程序并行读取、依次写入同一母版，按插片编号核对原图和保存版本。'],
      ['切线与白墨', '切线写回时遇到母版版本变化，白墨工具也拒绝过面片和来源参数。旧母版最后仍显示白墨过期。',
        '<strong>按插片分别切线和检查白墨</strong>。沿画面轮廓生成切线与插脚，底座按插脚生成槽位。已有白墨有效就复用，缺失或过期才重做，再读母版核对。'],
      ['三维展示', '两次截图都失败，旧记录只能看到二维画稿，前后遮挡无从检查。',
        '<strong>从保存的母版渲染三维图</strong>。沿用软件预览的结构和贴图，等两片纹理加载完成，并核对截图与已检查母版的版本。']
    ])}
  </section>
  ${flowComparison(baseline, esc)}
  <section id="b04-previews"><h2>实测三维成品</h2>
    <p class="sub">点击截图可放大检查前后遮挡和底座。标为「待审核」的切线仍需工艺复核。</p>
    <div class="gallery b04-shots">${runs.filter(run => run.image).map(sample).join('')}</div>${runs.filter(run => !run.image).map(sample).join('')}
    <p><a href="../../../content/useit/b04-retests-2026-11-19.json">查看各例实测数据</a></p>
  </section>
  <section id="b04-original"><p class="eyebrow">2026.11.13 / 原始测试</p><h2>旧版 B04 的画稿、耗时与报错记录</h2></section>`;
}

module.exports = { render, tabs, date: '2026-12-02' };
