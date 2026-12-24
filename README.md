# 年终述职导演 · 设计工程

[十套连续运镜报告](https://leix198706-bot.github.io/annual-review-studio/styles/) · [组件库](https://leix198706-bot.github.io/annual-review-studio/gallery/#overview) · [特效试放](https://leix198706-bot.github.io/annual-review-studio/effects/) · [编排规范](https://github.com/leix198706-bot/annual-review-studio/blob/main/DESIGN.md) · [安装 Skill](https://github.com/leix198706-bot/annual-review-studio)

本分支提供演示工程，包含用于兼容播放的 65 段静音动画及两组缩略图。仅制作个人述职时，请用主分支的 Skill。演示工程独立开发，素材和定制镜头不会自动装入 Skill。

## 修改十套报告

在本分支根目录执行以下命令。使用 Node.js 18+，首次安装依赖需要网络。建议使用带中文字体的环境。

```sh
cd styles
npm install
npm run build
```

输出在根目录的「交付」中。打开「00-打开这里.html」。每次构建会更新同名文件，先保留你修改过的版本。

- [九套报告内容](styles/stories.cjs)和[配色及素材表](styles/catalog.json)决定标题、数据、画面与讲稿。[构建入口](styles/bundle.cjs)负责图片和封面摘要。数字改完要同时核对摘要和讲稿。
- [连续运镜](styles/flight.js)按相邻页面记录出发点、落点、推进幅度、转场和倾角。[放映时序](styles/player.js)与[交互](styles/controls.js)分别处理停留动画和翻页。
- [三维模型](styles/model.js)、[图表](styles/plots.js)、[场景](styles/scenes.js)、[结尾](styles/finale.js)各自维护。
- 第 03 套使用独立的[销售复盘工程](styles/sales)。数据、成图和转场分别查看 launch.js、deep.js 和 travel.js。修改后仍用上面的构建命令。

## 修改组件样片

从本分支根目录执行 `node components/build.cjs`，生成单文件「述职动效组件库-8大类65款.html」。构建会刷新 [catalog.json](components/catalog.json)。不需要另装 npm 包。

- 查 [catalog.json](components/catalog.json) 的 id、名称与 fn，在 [components](components) 里找同名函数。[engine.js](components/engine.js) 负责分组，[player.js](components/player.js) 负责筛选、播放和对比。示例 [orbitBars.js](components/orbitBars.js) 是光纤环柱。
- `clips/<id>.mp4` 用于兼容和默认同组对比，`proof/<id>-2.jpg` 和 `proof/<id>-3.jpg` 是两组模拟数据的预览图。修改绘图后需要另行更新对应素材，构建脚本只做打包。为实际述职替换数据时，使用 [Skill 的数据驱动版本](https://github.com/leix198706-bot/annual-review-studio/tree/main/skills/annual-review-studio)，核对实际视觉差异。
- [直接下载两套离线成品](https://github.com/leix198706-bot/annual-review-studio/releases/tag/design-v1.0.0)。案例和数字为模拟数据，地理示意图不作精确定位。

## 素材与许可

原创代码采用 [MIT](LICENSE)，署名徐大头讲 AI。第三方素材沿用原许可。乌镇照片在报告中经缩放、裁切及文字叠加，作者、来源、适用的各项 Creative Commons 许可和变更说明见 [CREDITS](styles/CREDITS.txt)。assets 中 w0 至 w7 对应 [photos](styles/catalog.json) 的顺序。使用或再分发照片时请一并保留原始署名、修改说明和对应许可。

[Three.js 许可](components/THREE.LICENSE) · [Natural Earth 陆地数据](https://www.naturalearthdata.com/downloads/110m-physical-vectors/110m-land/) · [Natural Earth 使用说明](https://www.naturalearthdata.com/about/terms-of-use/)。
