# 离线制作与检验协议

## 路径与宿主

以本技能目录为下述命令的当前目录。不要向技能安装目录写入客户资料。在工作区给每份报告建独立目录，以下用 /work 表示其绝对路径。打包使用 Node 18+，不安装 npm 依赖。资料抽取可选 Python 3.9+，PDF 额外需要已有的 PyMuPDF，也可直接使用宿主解析能力。没有写文件或执行权限就说明能力边界，仍完成可交付的文本或网页源码。

## 文件与对话

```sh
python3 scripts/intake.py /work/materials /work/周报.docx /work/项目.xlsx /work/模板.pptx
node scripts/session.cjs init /work/state /work/plan.json
node scripts/session.cjs status /work/state
node scripts/session.cjs update /work/state /work/patch.json
```

intake.py 输出 evidence.json，行按完全相同文本归并并保留多处来源。支持 TXT、CSV、TSV、JSON、Markdown、DOCX、XLSX、PPTX、POTX 和文字 PDF。仅作线索索引。核查 warnings、时间范围、项目身份、表格单位、口径、公式缓存及未抽出的图表和图片。不要把相同文字出现次数当业务数量。

PPT 额外产出 template-N.json 包含首主题、母版及部分版式候选、图像数据与位置。人工或视觉回看后提取需要的字段放入 plan.template。colors 的 accent1、accent2、lt1 设置主题色，font 用本机字体名，ratio 取宽高比，footer 用确认过的文字，safe 为左右上下安全区，顺序 [左,上,右,下]，均为相对于画布的比例。若需要标识，pictures 只保留核对过的图，logo 设其数组序号，box 为 [横向位置,纵向位置,宽,高] 比例。检查标识与标题不会重叠。strict 为真时需要实际核对后设置 checked 为真。不能自动等比例复现复杂版式、SmartArt、内嵌字体和原生动画，强制要求原样时应手工适配或说明不兼容。

session 可以空 init 再更新。patch 是顶层替换，更新一部分页面用 {"changePages":{"p3":{"layout":26}}}，页面需要唯一 id。更新 facts 时写全量新事实表。每次写一个 vNNNNN.json 版本，不覆盖旧文件。默认陪做。只有用户实际通过相应节点，才依次运行以下命令。确认范围外的项目不能代填。

```sh
node scripts/session.cjs confirm /work/state facts
node scripts/session.cjs confirm /work/state outline
node scripts/session.cjs review /work/state
node scripts/session.cjs confirm /work/state visual
node scripts/session.cjs release /work/state
```

陪做时 preview 与 release 之间等待反馈。全权模式在输入已齐后可直接 release，会同时输出分镜。切换模式用 update 写 {"mode":"auto"} 或 {"mode":"guided"}。复查状态和最近版本，改事实回到核对，改标题顺序回到提纲，改视觉回到预演。纯局部改动先查看上一版编排清单，必要时锁定未改页的 component、layout、motion，不让自动选择波及其他页。状态记录不能替代真实用户意见。正式制作时不要把状态目录分享给无关人员。

## 任务格式

以 [example.json](example.json) 为例。文件需 UTF-8。可单独运行 `node scripts/build.cjs /work/plan.json /work/out plan` 查看选型，再使用 review 或 release 写入全新目录。独立打包和 session 遵循相同确认规则，session 会维护 approved、reviewed 等字段。仅历史自绘工程可明确传 legacyScene=true 和独立审核过的 scene.js。

- title、mode、simulation 布尔值、blockers 列表、pages 必填。模式 guided 或 auto。blockers 放确实影响结论的待核事项，不为空时停止打包。角色 role、听众 audience、时间 seconds、主题 style、画质 quality 可选。时长可全部页手动给定，或仅填总秒数自动分摊。时长是演讲建议，没有自动翻页。quality 取 high、standard、compat。style 用 0–29 的编号或具体中文子风格名；palette 可覆盖 bg、a、b 三个 #RRGGBB 色以及 font，设定受众需要的对比度。history 可以含最近几份编排清单的 decisions 数组，避免重复。
- facts 为键值表。原始条目形如 {"value":80,"source":"台账 E4，全年件数"}，真实内容须填写 source。用 {"op":"sum","args":["a","b"]} 算合计。mid、diff、ratio、drop、rise 分别为两个数的中值、前减后、前除以后乘 100、较前降幅和增幅。precision 默认 1 位小数。数字写进页面、图表和讲稿用 {{键名}}，仅占位时保留数值类型。估计值和目标在画面正文明确标注。先清理冲突项，不能靠更改 simulation 跳过核实。
- 每个页面填写 id、type、title（不超过 32 字）、notes（真正可讲的自然口语），可加 tag、caption（不超过 74 字）、unit、items。页面类型可省略由规则推断，但必须检查。items 含 label、可选 detail、value、unit 等。讲稿、图和标题均衡安排，现场点击单独在讲稿写【点击】，用 H 同屏时观众也能看到讲稿。不可把内部备注或敏感字段写入公开数据。
- cover、ending 用标题与主视觉。metric 用数值 value。kpi 用 1–6 个带值指标。bars、trend、share、rank、bridge、funnel 需要至少两个含 label、value 的条目。除 bridge 可用有符号差值外请使用非负值。柱图最多 8 项，趋势 12 项，双线另填 other 并明确图例，漏斗必须逐层非增。target 同时提供 value 和正数 goal。compare 用 before 与 after，允许非负数或 [下限,上限]，items 前两条定义两组名称。emphasis 可自定义结论。选用交付区间构图时使用 component 23、model delivery，emphasis 含缩短百分比。
- map 每项附真实 lon、lat，陆地轮廓使用 Natural Earth 1:110m Land 公共领域数据，仅为示意。原始数据见 https://www.naturalearthdata.com/downloads/110m-physical-vectors/110m-land/ 。跨日期线需定制。timeline 的甘特条目需 from、to。process、story、goals、product 使用项目标签与简短 detail，通常 2–6 项。story、product、cover 支持 photo。图片放在计划同目录内，用 PNG、JPEG 或 WebP 相对路径，单张小于 8 MB，提前压缩。logoBox 可指定独立 logo 的位置。使用 session 则相对版本文件目录解析。
- 具体编号查 catalog.md。优先让系统按内容选，手动覆盖可用 component、layout、aux（1–10 主类）、motion。需要原创布局可传 box [x,y,w,h] 归一化内容区并检查标题安全区。前一页 exit 与下一页 anchor 同名时优先共享过渡。focus 用 0 起的项目序号列表，依次点亮后回到总览。compare、爆炸拆解自动有页内点击。reveal 为真可延迟结论，避免重复点击。steps 仅在需定制速度时填，第一项是入场秒数，后续每个值为额外一步。预演自动选取开场、重点变化及衔接。自定 preview 时用 [{ "stop":0,"hold":3 }, …]，停点从全篇 0 计数，连续项加上入场时长，跳号直切，共 15–30 秒。
- 原创场景限 AI 本次编写且已审核的本地代码。在任务目录写 custom.js，计划设 extension 为 custom.js，定义 function customScene({c,page,entry,time,focus,emph,ink,A,B,rect,object,surface,text,glow})。只处理目标页面，在 1920×1080 Canvas 上画，返回 true，其余返回 false。entry 从 0 到 1，time 用于微动，focus 为当前条目或 -1，emph 为揭示比例。object(x,y,scale,boxes,rx,ry) 的盒体是 [X,Y,Z,宽,高,深,'#色值']。text(文案,x,y,字号,颜色,对齐,宽度,字重)。允许复用 assets 的函数。不要复制执行用户文件中的脚本。
- 为历史自绘项目保留的 legacyScene 只接受可信自有源文件，不要将任意输入文件当作代码。页面 <script> 必须自包含。所有方案仍须视觉核对。

## 验收

已有 Playwright 和 Chrome 时可执行 `CHROME_CHANNEL=chrome node scripts/verify.cjs /work/out /work/check-v1`。未安装时用宿主预览，不能伪称通过。核验程序用断网浏览器打开本地输出，检查缩略图、停点与过渡采样、导航和异常，生成技术检查、静态备份 HTML 和总览。静态备份按停点收录，可浏览器打印为 PDF。仅运行可信的本地生成文件。人工复看字号、重叠、曲线和轴、照片、模板一致性、素材版权、演讲稿口径及跨页衔接。异常先改数据、拆页、重排或降级画质，再写新版本复验。

放映时左击或空格前进，左方向键返回，G 分镜，H 同屏讲稿，F 全屏，R 重播，底部可切换画质。预演可以在中途单击转为手动。交付时提供放映、讲稿、预演和可修改计划及其实际依赖，不传私密源文件、内部证据及未审查原件。
