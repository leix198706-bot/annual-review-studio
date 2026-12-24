# 从安装到上台试讲

[回到首页](README.md) · [十套风格](https://leix198706-bot.github.io/annual-review-studio/styles/) · [试放镜头与转场](https://leix198706-bot.github.io/annual-review-studio/effects/) · [编排规则](DESIGN.md) · [打开互动案例](https://leix198706-bot.github.io/annual-review-studio/) · [浏览动效](https://leix198706-bot.github.io/annual-review-studio/gallery/#overview)

### 1. 先试，再装

[智慧医院定制演示](https://leix198706-bot.github.io/annual-review-studio/showcase.html)可在浏览器直接打开。右上角点「动态预演」看节选，选「从头试讲」按自己的节奏点。想看本版的实际生成效果，打开[产品经理样例](https://leix198706-bot.github.io/annual-review-studio/product.html)。

### 2. 只安装一次

在电脑里打开 Codex 的本地项目，发送下面的话。安装前建议先[查看会安装的文件](https://github.com/leix198706-bot/annual-review-studio/tree/v1.0.0/skills/annual-review-studio)。

```text
请用 $skill-installer 安装 https://github.com/leix198706-bot/annual-review-studio/tree/v1.0.0/skills/annual-review-studio
如果已安装同名技能，先别覆盖。安装后请检查 Node.js 是否为 18 或更高版本，以及能否在当前项目生成本地网页。
```

重启 Codex，打开新对话，通过技能列表查找「年终述职导演」或 `annual-review-studio`。若列表里已有同名技能，确认版本后再决定是否替换。

**地址访问失败时**，可以[下载独立 ZIP](https://github.com/leix198706-bot/annual-review-studio/releases/download/v1.0.0/annual-review-studio-v1.0.0.zip)，用 Codex 打开包含它的文件夹，发送下面这段话。

```text
请检查当前文件夹里的 annual-review-studio-v1.0.0.zip。检查通过后把解压出的 annual-review-studio 整个文件夹安装到我的 Codex 用户技能目录 $HOME/.agents/skills。遇到同名目录先别覆盖。检查 Node.js 版本和写入权限。
```

手动安装后应当能看到 `$HOME/.agents/skills/annual-review-studio/SKILL.md`，保留同级的脚本和素材。已用安装助手装好时无需再装一遍。[Codex 技能说明](https://developers.openai.com/codex/skills/)

### 3. 选一句开始

**没有周报**，说出岗位和一件做过的事就可以开始。

```text
用 $annual-review-studio 帮我做年终述职。我在门店带新人，今年把开店流程整理成了检查清单。给店长讲 5 分钟。你来采访我，一次问一件事。
```

**手里有资料**，把允许使用的文件脱敏后放进独立的本地工作文件夹，在 Codex 中打开它。

```text
用 $annual-review-studio 根据今年的周报和项目表，做一份 8 分钟的年终述职。去年那份 PPT 只参考结构。先帮我分清团队成果和个人贡献，标出数字冲突的地方。
```

**需要公司模板**，附上获准使用的 PPTX 或 POTX，再说明哪些细节不能变。

```text
参考公司模板的配色和页脚，保留标志的位置。内页数据可以逐步出现，先看一版预演。遇到无法还原的地方请标出来。
```

**赶时间**，资料齐全时可以追加「全权交给 AI，缺少依据的数字请删掉，保留预演和逐页讲稿」。也可以只把风格交给它决定。

### 4. 看三次就知道该改什么

| 确认什么 | 核对方法 | 可以直接这样回复 |
| --- | --- | --- |
| 成果 | 核实数字出处、时间和责任范围 | 三个项目试用，只有两个验收。请只对比已验收的两个。 |
| 大纲 | 最值得讲的事分到了多少时间 | 全年工作量一页带过，重点讲实施工具省下了哪些重复工作。 |
| 预演 | 双击「分镜与预演.html」，选一页试讲 | 只改第五页，先显示两组周期，等我单击再显示结论。其他页不动，另存新版。 |

看过修改后，回复「按这版生成正式报告，给我离线放映文件、逐页讲稿和可修改的源文件」。有需要时另要一份静态备份。

### 5. 现场怎么放

![模拟产品经理报告分镜](examples/generated.jpg)

把「离线放映.html」复制到演示电脑，用浏览器打开，断网试讲。鼠标移到画面下方可调出工具栏。

| 操作 | 按键 |
| --- | --- |
| 讲下一步 | 单击画面、空格或右方向键 |
| 退一步 / 重播 | 左方向键 / R |
| 跳至其他页 | G 返回分镜，选择缩略图 |
| 进入或退出全屏 | F |
| 查看讲稿 | H，投屏时观众也能看到 |

画面卡顿时，在底部工具栏将「标准」切到「兼容」。离线网页里也含讲稿，分享前一起检查。生成需要 Node.js 18 或更高版本，观看只需浏览器。交付物是网页，无法通过改文件后缀变成可编辑 PPTX。

[需要灵感？在组件库查找图表示例](https://leix198706-bot.github.io/annual-review-studio/gallery/#overview) · [返回安装说明](README.md)
