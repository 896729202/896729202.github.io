# 896729202 · 知识手记

一个简洁的个人学习网站，仅设 **内窥镜三维重建** 和 **八股文** 两个内容板块。

网站地址：[896729202.github.io/juyan/](https://896729202.github.io/juyan/)

## 页面与功能

- 首页、内窥镜三维重建、八股文目录、LoRA 独立文章与 404 页面。
- 浅色 / 深色阅读、手机适配、本地全文搜索、文章目录、阅读进度、原文下载、复制链接与打印。
- 文章公式在构建时转为原生 MathML，不依赖远程字体或运行时 CDN。
- 内窥镜三维重建保持待补充状态，不添加虚构论文或个人履历。

LoRA 正文保留作者提供的复习笔记，仅调整 Markdown 标记与网页排版。文中显存数字基于特定假设，不是对任意训练配置的保证；页面有单独的原文收录提示。

## GitHub Pages 发布

站点使用已生成的静态 HTML。仓库设置：**Settings → Pages → Deploy from a branch → main → / (root)**。保留根目录 `.nojekyll` 文件。

提交成功与网站发布成功不是同一回事，部署状态以仓库 Actions / Pages 设置页及实际网站为准。

## 修改内容

**更新早期方法复现（2026-11-17）：** 数值源在 `content/experiments/legacy-20261117/`。运行 `python3 scripts/legacy_reproductions.py` 只重建复现页，再运行 `python3 scripts/check_legacy_reproductions.py` 核对逐帧均值、42 个指标单元格和下载文件。完整站点构建也会收录本批结果。组织块／LPIPS-Alex 留出帧、SCARED 立体重投影与原全图／LPIPS-Squeeze 主表分开；3000 步初筛、10 万步终点和 EndoSurf 中间检查点分别标注。

**大疆真实面试复盘（2026-11-12）：** 编辑 `content/interviews/dji-2026-11-12.json`，运行 `python scripts/interview_recap.py` 只重建该专题；完整构建也会生成它。目录条目在 `scripts/build_core.py` 的 `INTERVIEWS`。保留原题回忆与名称待确认标记，答案附原论文或官方资料。考前清单 `interviews/dji-image-algorithms.html` 是直接维护的独立页面。

**更新 LoRA：** 编辑 `content/notes/lora.md`。需要时更新 `content/notes/index.json` 的日期与摘要，然后重新构建并提交生成页面。

**新增八股文：** 在 `content/notes/` 新建 Markdown 文件，并在 `content/notes/index.json` 添加条目。字段格式如下，示例不会自动发布：

```json
{
  "slug": "your-topic",
  "label": "文章简称",
  "title": "文章完整标题",
  "summary": "列表摘要",
  "date": "2026-09-29",
  "tags": ["大模型"],
  "modules": 2,
  "questions": 6
}
```

`slug` 仅使用小写字母、数字和短横线。模块和问答数量请填写实际值。Markdown 用一个一级标题、二级模块标题和三级章节标题组织内容。

**添加内窥镜三维重建：** 将准备公开的论文文件放入 `assets/papers/`，在 `content/theses.json` 添加真实条目后重新构建：

```json
[
  {
    "title": "真实论文题目",
    "year": "2026",
    "summary": "真实论文摘要",
    "url": "assets/papers/your-thesis.pdf"
  }
]
```

`url` 也可填写已公开论文的 HTTPS 地址。本地文件不存在时构建会报错。此网站和仓库是公开的，不要上传未获准公开的论文、个人敏感信息、密钥或其他项目资料。

**修改网站名称：** 编辑 `site.config.json`，重新构建。布局和首页文案在 `scripts/build.py` / `site-src/base.html`，样式在 `assets/site.css`。

**更新 D4RT 实验：** 来源在 `content/d4rt/`，页面由 `scripts/d4rt_experiments.py` 生成，完整构建会自动调用。已有站点只更新此专题时，可运行 `python3 scripts/d4rt_experiments.py`。保留冻结网格、冻结新渲染器、测试目标微调和外观记忆四组口径；下载文件与摘要中的 SHA-256 需同步。运行 `python3 scripts/check_d4rt_experiments.py` 可从逐目标数据核对序列聚合、汇总指标和公开页面。公开结果不包含原始影像、权重或工作区路径。

## 本地构建与预览

需要 Python 3.10+；新增数学公式时还需要 Node.js 20+。建议用虚拟环境安装 Python 依赖。

```bash
python3 -m pip install -r requirements.txt
npm install
python3 scripts/build.py
python3 -m http.server 4173 --bind 127.0.0.1
```

然后打开 `http://127.0.0.1:4173`。Windows 可以将 `python3` 换成 `python`。

仅浏览现有成品无需安装依赖，直接打开 `index.html` 即可。已收录公式缓存在 `scripts/math-cache.json`，没有新增公式时，安装 Python 依赖即可构建。

**重要：仅修改 Markdown 不会自动更新已生成的 HTML。必须运行构建并提交相应 HTML、元数据及公式缓存。** 当前没有配置云端 Markdown 自动构建流程。

## 隐私与维护

搜索在浏览器本地执行；深色偏好保存在本地存储。未接入追踪、广告、评论或外部 API。构建器允许 Markdown 内嵌 HTML，因此只应收录可信内容。

GitHub 官方发布说明：
- https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## USEIT 全品类测试

入口：`useit/index.html`；测试日期 2026-11-13 至 14 日，12 品类、15 次尝试。
公开数据维护于 `content/useit/2026-11-13.json`，图片位于 `useit/tests/2026-11-13/images/`。
运行 `node scripts/build-useit.cjs` 重建专题，再运行 `python scripts/check-useit.py` 校验覆盖、时间异常和本地链接。完整构建也会调用该专题构建器。
原始失败、取消和补测独立保留；B01 云端缺失规划轮，B10 父子计时异常。图片中的二维画稿和补充三维核验明确标注，不代表制造验收。
公开快照仅保留必要的调用 ID、起止时间、失败回执及内部阶段耗时，不包含凭据、完整模型输入输出或本机目录。

无报错估算采用失败工具起止区间的并集扣减，成功重试与无法独立归因的重新规划保留。取消与异常任务仅展示观察区间净耗时，不预测成功完成时间。运行 `node scripts/check-useit-timing.cjs` 检查去重、时间缺失和特殊案例。
