# 个人学术主页使用说明

本仓库同时保留 GitHub 个人资料 README 与纯静态学术主页，无需 npm 安装或前端构建。

## 本地查看

直接打开 `index.html`，或在仓库根目录执行 `python -m http.server 8080 --bind 127.0.0.1`，访问 `http://127.0.0.1:8080`。中英文切换、研究分类、BibTeX 展开和复制均可使用；没有 JavaScript 时仍可阅读全部英文内容。

## 发布到 GitHub Pages

当前 Git remote 是 `Rtwotwo/Rtwotwo`。启用后的默认地址为 **https://rtwotwo.github.io/Rtwotwo/**。

1. 提交并推送本次文件到 `main`。
2. 在 GitHub 仓库的 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。
3. 在 Actions 中运行 **Deploy academic homepage**。以后主页、样式或简历文件的变更推送到 `main` 后将自动部署。

原有贡献图动画 workflow 保持独立，Pages 部署只打包主页、配图与简历，不包含本地备份、脚本、阅读笔记或 Git 元数据。

如果要使用不带 `/Rtwotwo/` 的地址 `https://rtwotwo.github.io/`，应另建或使用 `Rtwotwo/rtwotwo.github.io` 仓库。请保留当前 `Rtwotwo/Rtwotwo`，它用于 GitHub 个人资料展示。将网站文件复制到根域名仓库、开启同一 Pages workflow，并修改 README 的主页地址即可；页面资源均使用相对路径。

## 目录与日常维护

以下路径都相对于仓库根目录。

- `index.html`：个人介绍、动态、论文、项目、教育信息。中英文本分别标有 `lang="en"` 和 `lang="zh-CN"`。
- `assets/site/style.css`：桌面、手机和打印样式。首屏图的位置和渐隐由 `.hero::before` 控制。
- `assets/site/main.js`：导航高亮、语言切换、研究分类与引用复制。
- `assets/site/fonts/` 保存本地 WOFF2 字体和对应的 OFL 许可。英文使用 [Source Serif 4](https://fontsource.org/fonts/source-serif-4) 和 [Source Sans 3](https://fontsource.org/fonts/source-sans-3) 的 Latin 可变字体。中文姓名使用 [Ma Shan Zheng](https://fonts.google.com/specimen/Ma+Shan+Zheng)，栏目标题使用 [Noto Serif SC](https://fonts.google.com/noto/specimen/Noto+Serif+SC) 600 字重。中文字体由 Google Fonts 按用字提供子集，修改姓名或栏目标题时可同步更新对应的字体文件，缺字会回退到系统字体。
- `assets/site/images/` 保存网页使用的 WebP 图片。背景是 `nanjing.webp`，头像是 `portrait.webp`，论文图对应 `drivesta.webp`、`drivetto.webp` 和 `spark.webp`。替换图片时同步更新 HTML 中的宽高。
- `assets/originals/` 保留头像和论文图的原始 JPG、PNG，便于再次导出。Pages 不打包这个目录。
- `assets/site/favicon.svg` 同时用作浏览器标签图标和导航栏标识。
- `README.md` 与 `READING.md` 分别供 GitHub 个人资料和阅读清单使用。两处都从仓库根目录链接。
- `docs/` 保存本站维护说明和[简历取舍与来源](RESUME_NOTES.md)。
- `assets/cv.pdf`：英文单页投递版。
- `assets/resume.html`：可在线阅读、打印的简历。
- `scripts/build_resume.py`：简历内容的单一维护入口，生成 HTML 与 Markdown。运行后需从 HTML 重新导出 PDF（A4、100% 比例、关闭浏览器页眉页脚）。

在仓库根目录执行以下检查，核对页面本地链接、样式表图片、内部锚点、JSON-LD 和脚本语法。

```sh
python scripts/check_site.py
node --check assets/site/main.js
```

## 素材与内容来源

头像使用本人提供的照片；DriveSTA 配图取自本人项目仓库。Spark-H3 与 DriveTTO 缩略图截取自原始论文中的方法图/概览图。论文作者、状态与链接见 arXiv 页面；DriveTTO 使用本人提供的论文稿件核对贡献与作者，仅展示论文介绍和项目链接，不上传稿件 PDF；正式 arXiv 链接为 https://arxiv.org/abs/2611.29205。

本地的 `.local-backups/`、`clones/` 与旧版 `assets/resume.pdf` 已忽略，不参与 Pages 发布。简历下载使用 `assets/cv.pdf`。

## 设计参考

参考 [Jon Barron](https://jonbarron.info/) 的横向论文条目、完整作者和独立资源链接，参考 [Yang Song](https://yang-song.net/) 的简洁个人介绍与精选成果层级。主页保留横向论文条目和蓝色链接。首屏采用南京山水与沿湖公路主题的水彩插画，手机上将风景移到姓名上方。动态旁的研究桌插画呼应具身智能与 LLM Harness，联系区以湖面和纸飞机收尾。打印时隐藏装饰图。

Google Scholar 与小红书链接由本人提供，保留原始 URL。主页图像均存放于本地，访问时不依赖图床。

## 插画与标识

- `assets/site/images/lab.webp` 和 `paper-plane.webp` 分别用于动态与联系区。`projects.webp` 将四幅水彩画放在同一张方形图片中，按左上、右上、左下、右下对应自动驾驶、视觉定位、三维重建与阅读笔记。样式表用 `--art-position` 选取各个位置。水彩画均由内置 imagegen 生成。
- `assets/site/icons/` 存放本地图标。品牌资源来自 [Hugging Face](https://huggingface.co/brand)、[小红书官网的触屏图标](https://picasso-static.xiaohongshu.com/fe-platform/f43dc4a8baf03678996c62d8db6ebc01a82256ff.png) 和 [Google Scholar 标识](https://commons.wikimedia.org/wiki/File:Google_Scholar_logo.svg)。
- 校徽参考[南京大学标识](https://www.nju.edu.cn/ndgk/ndbs.htm)和[西北工业大学校标介绍](https://news.nwpu.edu.cn/info/1210/46709.htm)。透明图片取自中国大学矢量校徽大全的[南京大学校徽](https://www.urongda.com/images/normal/medium/nanjing-university-logo-1024px.png)和[西北工业大学校徽](https://www.urongda.com/images/normal/medium/northwestern-polytechnical-university-logo-1024px.png)。标识仅用于识别链接平台与就读院校，权利归各自所有者。

<details>
<summary>首屏背景初稿提示词（内置 imagegen，2026-12-12）</summary>

```text
Create a beautiful original panoramic fine-art landscape illustration. This is a finished BACKGROUND PAINTING ONLY, no text and no UI elements. Very wide landscape aspect ratio 2.5:1 if possible. Inspired by a luminous early morning drive along a lakeside highway in Nanjing, China. An airy, sophisticated, beautiful Chinese watercolor sketchbook travel illustration in sky blue, cobalt, ultramarine blue, misty teal and emerald green on warm white watercolor paper. Subtle granulation and translucent paint washes with energetic fine ink brush details, crisp edges interplaying with soft edges. Contemporary, joyous and poetic. Not photographic, not 3D, not a flat geometric vector.
CRUCIAL ASYMMETRIC COMPOSITION: Leave the ENTIRE LEFT HALF of this wide artwork almost empty near-white paper with whisper-soft light blue airy washes of cloud, no objects, no detail. Composition opens into a big area of white on the left. Sweeping and expansive. Put all the beautiful detailed scenery in the RIGHT HALF only. The sky takes the top 42 percent and is pale blue with big luminous white fluffy summer cumulus, and a few fine dark small swifts high above the city on the right. On the RIGHT side a fine distant Nanjing city skyline with one distinctive tall slender spired Zifeng tower and a traditional small ancient pagoda on a green hillside among trees on the far right, rising from layers of hazy distant blue mountains. A thin graceful arched bridge at mid distance extends toward the city, crossing a wide shimmering turquoise blue expanse of lake with sparkling white sun glints. Filmic perspective. In the lower RIGHT quadrant, a curving elevated lakeside asphalt highway with guardrails and clean white dashed lane markings, sweeping from the bottom right corner away into the blue landscape toward the vanishing point around x=68% y=64%. A SINGLE small but clear vivid vermilion red modern compact car seen from behind driving away on this winding road, located at x=80%, y=78%, its width approx 4.5% of total panorama, noticeable red accent. Electric blue shadows across the road, rich green trees framing right edge, small touches of yellow wildflowers in foreground. Make the road and vehicle very well drawn and beautiful. The painting trails away with lively dry-brush edges into clean white paper toward the left and bottom. Beyond the left side of the road the lake fades smoothly into luminous mist and the left half completely blank white. Deep saturated blue and viridian pigment for the shadows on the right. Absolutely no writing, no typography, no stamps, no signature, no watermarks, no labels, no portraits, no frames or borders, no traffic signs, no gradients overlaid. Edge to edge art.
```

</details>

<details>
<summary>水彩插画与首屏右侧行车修订提示词（内置 imagegen，2026-12-13）</summary>

动态配图

```text
An enchanting airy research desk still life, wide 2.35:1 horizontal composition. A sophisticated hand-painted watercolor spot illustration on bright white. Intended for an academic website about embodied intelligence, language model orchestration and world models. In the foreground at the center-right: a beautifully engineered small white robotic manipulator arm with rounded articulated cobalt blue joints on a lab table, crisp mechanical structure with a single two-finger gripper delicately picking up a bright coral red toy cube; below it a sky blue cube and yellow cylinder. To the LEFT of this robot, a stylish open laptop, tilted at a slight three quarter view towards us. Its screen shows a clean diagram of interconnected nodes like an LLM tool-use graph with a few small teal, golden and blue colored circles connected by thin navy lines on a dark indigo display and a tiny white >_ terminal symbol, no lettering. A small stack of indigo books and a potted little green plant at far left of the laptop, a pen and open notebook in front of the computer. The two main objects, laptop and robot arm, rendered LARGE, roughly equal in size; keep all objects grounded in the same perspective and fully visible. In the very distant background a poetic very faint misty wash of pale blue Nanjing mountains and lake, tiny ink swifts flying up, a few very soft suggestions of trees and a traditional pagoda, mostly white. Emphasis is on the research objects. White areas entirely white, loose expressive wet-on-wet and some dry brush edges softly trailing to pure white on ALL FOUR SIDES of the illustration. Sparkling airy morning light. Fine confident blue ink sketch details, visible watercolor granulation. Sky blues, cobalt and deep navy with small accents of lively spring green, warm golden yellow, and vermilion. Elegant, beautifully observed industrial design, playful yet scholarly. No characters, no people, no humanoid, no faces, no logos, no signatures, no lettering or written words, no text, no cars, no frames, no 3D renders, no vector art. Wider than tall.
```

开源项目

```text
A polished illustration sheet on pure blank white: exactly FOUR SEPARATE equally sized vivid watercolor spot illustrations arranged in an invisible evenly spaced two by two square grid. Square canvas, 1:1. Each illustration is precisely centered at the middle of its own quadrant and has an IDENTICAL size and visual weight, each about 37 percent of the total canvas width. Extra unpainted white on every side of each object. Absolutely NO overlap, no shadows extending between cells. Keep at least 10 percent of canvas pure empty white as a cross between the four objects. No actual lines or separators, borders, no panels. No lettering, words or numbers anywhere, no icons containing letters, no logos, no humans.
The style is gorgeous, luminous Chinese travel sketchbook watercolors with a few fine confident ink details, a little gouache for the highlights, and broken dry brush color edges that open onto the white page. Clear readable small silhouettes. A harmonious palette of cobalt blue, cerulean, turquoise, jade, natural greens, touches of coral orange or sunflower yellow. Sophisticated, vivid and friendly with an airy fresh summer light. Native watercolor editorial spot illustrations, not 3D renders or flat vector art. Each is a small isolated open edged vignette of paint with white around it on all sides, no box or circle.
UPPER LEFT centered at (25%, 25%): a lovely small vermilion red modern car SEEN FROM BEHIND in three quarter view, on a curving blue road with tiny white dashed lane markings sweeping left among swaths of leafy bright green trees and hints of blue hills. Car is the star, taking half of this vignette width.
UPPER RIGHT centered at (75%, 25%): A modern clean white and midnight blue aerial quadcopter drone with four propellers and a small gimbal camera beneath, three-quarter front view flying just above a small folded paper cartographic map with green land and blue river, a small upright bright red map pin on the map. Drone silhouette stands out against white.
LOWER LEFT centered at (25%, 75%): An elegant isometric tiny architectural model of a cluster of geometric blue buildings, a 3D reconstruction point cloud. Some glassy solid cobalt and periwinkle volumes and some buildings with delicate visible turquoise wireframe contours and little blue dots along the edges. Blue and teal. A little tree near the base. Top-down three quarter isometric view. Make the perspective clear.
LOWER RIGHT centered at (75%, 75%): A beautiful open ivory book with blue binding and a single vermilion ribbon bookmark, propped on two closed stacked books with deep teal and ochre covers and a graceful small green leafy sprig. Warm touches. No legible writing whatsoever.
White space in the middle and at edges is essential. No labels or lettering.
```

联系区

```text
Wide, aspect ratio 2:1 horizontal. Standalone small and delicate watercolor spot illustration on pure white paper. A luminous breezy sketchbook scene of a blue paper airplane in flight above a calm lake near Nanjing, China. Only this little picture, no lettering or typography. The illustration fades into pure white negative space with graceful loose broken brush edges on all four sides, especially the LEFT edge, like an isolated editorial watercolor vignette. No rectangular edges, no frame, no UI. Airy light contemporary Chinese watercolor illustration. Poetic sense of curiosity and forward motion.
One handsome sharply folded origami paper plane in fine blue-and-white paper with deep cobalt blue undersides, nose pointing up and to the right, placed slightly right of center, at 65% x and 28% y. It should be the striking vivid focal point, its width about 24% of image width. It trails a thin dark cerulean DASHED flight path that loops once in a flowing curl from the left, suspended in the white sky behind it. A tiny flock of dark ink swifts off in the distance. In the lower third of the image, a very light wash of three delicate receding layers of hazy little blue mountains, a bright glistening turquoise-blue lake with white reflections. A single tiny graceful sailboat with a small vermilion sail on it. On the far right a little outcrop of leafy verdant trees, hints of a slender traditional pagoda peeking through in the distance. Lively luminous cobalt, sky blue and touches of jade and warm green in translucent washes with granulating pigments; detailed fine ink sketch marks, cool shadow accents. A lot of white airy negative space. Finely crafted and sophisticated, NOT cartoony, not vector, not photorealistic. No yellow tint or paper texture in the white areas. No stamps, no labels, no watermark, no writing at all.
```

首页背景，以上一版整幅画为输入

```text
Very precise edit of this watercolor panorama, only the car and its small shadow need to change position. Keep the exact same ultra-wide 2.5:1 frame, colors, composition, trees, sky, mountain, lake, city, railings, and empty white paper. Important: Change the red car's lane. A single red car is driving AWAY FROM US in the lane on the viewer's RIGHT, on the tree side of the road. Currently the red car is on the left of the white broken center line and must be moved sideways to the RIGHT by about 1.25 times its own width. Put the car's center at about 88.5% of total image width, at the same depth (71% from the top), completely to the RIGHT of the dashed white center line, halfway between the dashed white line on the LEFT of the vehicle and the solid white shoulder line on its RIGHT. A clearly visible gap between the car's left tires and the white dashes. The water-side lane (left lane) is entirely EMPTY. Behind the car there is clearly a dashed center line extending into foreground to the LEFT of the red vehicle, and a solid edge line on the right. Leave just ONE small red car, same size, rear view, following the road away from viewer. Fill the previous car area with empty asphalt and continue the dashes. Preserve the delicate original luminous airy watercolor texture and all other details exactly. Absolutely no text, no UI, no arrows, no extra vehicles, do not flip or zoom or crop.
```

</details>
