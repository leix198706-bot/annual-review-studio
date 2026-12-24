# 年终述职导演

**给 AI 一份周报，或者先让它采访你。** 整理工作亮点、确定汇报顺序、预演和改页，最后得到可以用鼠标逐步讲解的离线网页和逐页讲稿。

[十套风格 · 80 页](https://leix198706-bot.github.io/annual-review-studio/styles/) · [65 款组件](https://leix198706-bot.github.io/annual-review-studio/gallery/#overview) · [镜头与转场试放](https://leix198706-bot.github.io/annual-review-studio/effects/) · [四库编排规范](DESIGN.md) · [设计工程源码](https://github.com/leix198706-bot/annual-review-studio/tree/design-resources)

[看全部案例](https://leix198706-bot.github.io/annual-review-studio/) · [试讲智慧医院](https://leix198706-bot.github.io/annual-review-studio/showcase.html) · [使用说明](GUIDE.md) · [下载 Skill 安装包](https://github.com/leix198706-bot/annual-review-studio/releases/download/v1.0.0/annual-review-studio-v1.0.0.zip)

## 先试讲一分钟

[![智慧医院模拟述职的八页分镜，点击打开交互演示](examples/preview.jpg)](https://leix198706-bot.github.io/annual-review-studio/showcase.html)

点上图打开定制演示。选第 5 页，先看蓝色和金色两组交付周期，再单击画面，让图表移到右边、结论出现在左边。按 **G** 回分镜。打开案例只需要浏览器。

## 用地址安装到 Codex

打开 Codex 的本地项目，把下面两行一起复制到对话框发送。也可以在[演示首页一键复制安装指令](https://leix198706-bot.github.io/annual-review-studio/#install)。第一次安装需要能访问 GitHub。

```text
请用 $skill-installer 安装 https://github.com/leix198706-bot/annual-review-studio/tree/v1.0.0/skills/annual-review-studio
如果已安装同名技能，先别覆盖。安装后请检查 Node.js 是否为 18 或更高版本，以及能否在当前项目生成本地网页。
```

重启 Codex，新开对话，复制下面这句。把岗位、经历和时长换成自己的。

```text
用 $annual-review-studio 帮我做年终述职。我在门店带新人，今年把开店流程整理成了检查清单。给店长讲 5 分钟。请先采访我，一次问一件事。
```

想省去逐步确认，可以附上材料，说「全权交给 AI」。[有周报、公司模板、要改某一页或安装失败时怎么办](GUIDE.md)

## 风格、组件和特效

| 资源 | 在线体验 | 下载或修改 |
| --- | --- | --- |
| 10 套风格，每套 8 页 | [按封面选一套试讲](https://leix198706-bot.github.io/annual-review-studio/styles/) | [离线 ZIP](https://github.com/leix198706-bot/annual-review-studio/releases/download/design-v1.0.0/styles-10.zip) · [可编辑源码](https://github.com/leix198706-bot/annual-review-studio/tree/design-resources/styles) |
| 8 大类、18 组、65 款组件 | [查找组件或同组对比](https://leix198706-bot.github.io/annual-review-studio/gallery/#overview) | [离线 ZIP](https://github.com/leix198706-bot/annual-review-studio/releases/download/design-v1.0.0/components-65.zip) · [可编辑源码](https://github.com/leix198706-bot/annual-review-studio/tree/design-resources/components) |
| 20 种镜头与 18 种转场 | [实时切换，复制修改要求](https://leix198706-bot.github.io/annual-review-studio/effects/) | [特效试放源码](https://github.com/leix198706-bot/annual-review-studio/blob/gh-pages/effects/index.html) |
| 四库与编排规则 | [主辅搭配、30 个子风格、40 个布局、120 个动效参数](DESIGN.md) | [选型与编排代码](skills/annual-review-studio/scripts/director.cjs) |

只做自己的报告，安装上面的 Skill 即可。需要自行改造样片时可以[下载整套设计工程](https://github.com/leix198706-bot/annual-review-studio/archive/refs/heads/design-resources.zip)。第 05 套乌镇实景照片保留各自许可，详见[原作者与图片出处](https://leix198706-bot.github.io/annual-review-studio/styles/credits.txt)。

## 选一个场景看效果

| 在线样例 | 适合先看什么 |
| --- | --- |
| [智慧医院 · 蓝橙玻璃光谱](https://leix198706-bot.github.io/annual-review-studio/showcase.html) | 定制样片，点一下再揭示交付结果 |
| [产品经理 · 交付提效](https://leix198706-bot.github.io/annual-review-studio/product.html) | 用本版 Skill 生成的八页报告，[查看可复用的模拟数据](examples/hospital.json) |
| [区域销售 · 从覆盖到成交](https://leix198706-bot.github.io/annual-review-studio/sales.html) | 看增长数据怎么串成一场汇报 |
| [新人带教 · 第一次值班](https://leix198706-bot.github.io/annual-review-studio/training.html) | 没有业绩数字时，怎样用具体工作讲清贡献 |
| [单位汇报 · 窗口服务](https://leix198706-bot.github.io/annual-review-studio/office.html) | 参考统一模板的配色和页脚 |

[组件库总览](https://leix198706-bot.github.io/annual-review-studio/gallery/#overview) 按场景、名称或编号检索，也可以直接看[季度销售额的五种画法](https://leix198706-bot.github.io/annual-review-studio/gallery/#11-all)。这是独立设计样片库。Skill 内置 65 种参数化组件和变体，部分共用绘制逻辑，自动生成时材质、布局和镜头会随内容变化。定制样片展示一种手工打磨的效果。

## 使用前了解

- 生成网页需要能运行脚本、写入文件的 AI 工具和 Node.js 18+。资料提取脚本可选用 Python 3.9+，文字 PDF 另需 PyMuPDF 或宿主读取能力。其他客户端需自行核对安装和执行能力。
- 交付为 HTML，支持断网放映。公司模板可用作视觉参考，若必须提交可编辑 PPTX，仍需另行制作。
- 公开案例均为模拟。请在本地独立文件夹中使用获准处理的脱敏材料，勿把公司文件、讲稿或生成的报告提交到公开仓库。使用 AI 时仍需遵守公司对模型和数据传输的规定。

## 开发者试跑

在仓库根目录运行以下命令，输出到一个新的空目录。可直接使用附带的模拟计划，无需接入模型。

```sh
node skills/annual-review-studio/scripts/build.cjs examples/hospital.json output release
```

打开 `output/分镜与预演.html` 预演，或用 `output/离线放映.html` 试讲。详见[技能入口](skills/annual-review-studio/SKILL.md)、[生产说明](skills/annual-review-studio/references/production.md)和[组件目录](skills/annual-review-studio/references/catalog.md)。

## 许可与署名

徐大头讲 AI · [MIT](LICENSE)。陆地轮廓采用 [Natural Earth 公共领域数据](https://www.naturalearthdata.com/about/terms-of-use/)，仅供示意。独立动效展示页使用 [Three.js](https://leix198706-bot.github.io/annual-review-studio/gallery/THREE.LICENSE.txt)，保留其许可声明。
