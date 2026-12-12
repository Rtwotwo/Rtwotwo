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
- `assets/site/images/` 保存网页使用的 WebP 图片。背景是 `nanjing.webp`，头像是 `portrait.webp`，其余三张图对应论文。替换图片时同步更新 HTML 中的宽高。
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

参考 [Jon Barron](https://jonbarron.info/) 的横向论文条目、完整作者和独立资源链接，参考 [Yang Song](https://yang-song.net/) 的简洁个人介绍与精选成果层级。主页保留横向论文条目和蓝色链接。首屏采用南京山水与沿湖公路主题的水彩插画，手机上将风景移到姓名上方。联系区使用同一图像的局部，打印时隐藏装饰图。

Google Scholar 与小红书链接由本人提供，保留原始 URL。主页图像均存放于本地，访问时不依赖图床。

<details>
<summary>首屏背景生成提示词（内置 imagegen，2026-12-12）</summary>

```text
Create a beautiful original panoramic fine-art landscape illustration. This is a finished BACKGROUND PAINTING ONLY, no text and no UI elements. Very wide landscape aspect ratio 2.5:1 if possible. Inspired by a luminous early morning drive along a lakeside highway in Nanjing, China. An airy, sophisticated, beautiful Chinese watercolor sketchbook travel illustration in sky blue, cobalt, ultramarine blue, misty teal and emerald green on warm white watercolor paper. Subtle granulation and translucent paint washes with energetic fine ink brush details, crisp edges interplaying with soft edges. Contemporary, joyous and poetic. Not photographic, not 3D, not a flat geometric vector.
CRUCIAL ASYMMETRIC COMPOSITION: Leave the ENTIRE LEFT HALF of this wide artwork almost empty near-white paper with whisper-soft light blue airy washes of cloud, no objects, no detail. Composition opens into a big area of white on the left. Sweeping and expansive. Put all the beautiful detailed scenery in the RIGHT HALF only. The sky takes the top 42 percent and is pale blue with big luminous white fluffy summer cumulus, and a few fine dark small swifts high above the city on the right. On the RIGHT side a fine distant Nanjing city skyline with one distinctive tall slender spired Zifeng tower and a traditional small ancient pagoda on a green hillside among trees on the far right, rising from layers of hazy distant blue mountains. A thin graceful arched bridge at mid distance extends toward the city, crossing a wide shimmering turquoise blue expanse of lake with sparkling white sun glints. Filmic perspective. In the lower RIGHT quadrant, a curving elevated lakeside asphalt highway with guardrails and clean white dashed lane markings, sweeping from the bottom right corner away into the blue landscape toward the vanishing point around x=68% y=64%. A SINGLE small but clear vivid vermilion red modern compact car seen from behind driving away on this winding road, located at x=80%, y=78%, its width approx 4.5% of total panorama, noticeable red accent. Electric blue shadows across the road, rich green trees framing right edge, small touches of yellow wildflowers in foreground. Make the road and vehicle very well drawn and beautiful. The painting trails away with lively dry-brush edges into clean white paper toward the left and bottom. Beyond the left side of the road the lake fades smoothly into luminous mist and the left half completely blank white. Deep saturated blue and viridian pigment for the shadows on the right. Absolutely no writing, no typography, no stamps, no signature, no watermarks, no labels, no portraits, no frames or borders, no traffic signs, no gradients overlaid. Edge to edge art.
```

</details>
