# Vicky YANG Portfolio v1.4

## 本地预览
解压后保持 `index.html`、`style.css`、`script.js` 的相对位置，双击 `index.html` 即可预览。建议用 Chrome / Edge。

## v1.4 更新
- 移除侧栏常驻竖线；桌面鼠标靠近侧栏边缘时才淡入分界线。
- 当前导航栏目使用更深的蓝色、浅蓝底和左侧强调线，其他栏目降低对比度。
- 个人经历卡片可点击打开详情弹层，支持右上角关闭、返回按钮及 Esc 键关闭。
- 页脚增加“回到开始”按钮，可返回最初欢迎页。
- 统一调整部分过小字号，减少无意义分隔线。

## v1.3 更新
- Baby Blue 雪色蓝调；增加轻量波点纹理、柔和景深和卡片层次。
- 欢迎页按钮改为“开始了解我”。
- 全站统一字体栈：优先使用自托管思源宋体，英文也使用同一套衬线字体风格；不再逐页跳换。
- 导航固定不换行；四个栏目为单页切换，只显示当前栏目。
- 桌面端自定义圆环鼠标；右下角 ✳ 按钮可点击开关雪花、拖动改变位置。
- 雪花默认关闭，避免影响阅读和性能；移动端隐藏自定义鼠标。

## 字体：推荐自托管（国内访问更稳定）
本项目不依赖 Google Fonts，也不从第三方网站远程加载字体。CSS 已预留以下路径：

- `assets/fonts/SourceHanSerifSC-VF.woff2`
- `assets/fonts/SourceSerif4-Variable.woff2`

将合法获取的思源宋体简体中文可变字体文件命名为 `SourceHanSerifSC-VF.woff2`，将 Source Serif 4 可变字体命名为 `SourceSerif4-Variable.woff2`，放入 `assets/fonts/`。如只放思源宋体文件也可以；缺少字体文件时会使用设备已安装的字体回退。建议使用 Adobe 官方 Source Han Serif 仓库或其官方发行版本获取字体，并遵守字体许可。

## 添加图片
1. 在网站根目录新建 `assets/images/`。
2. 把图片放进去，例如 `portrait.jpg`。
3. 在 `index.html` 找到 `.portrait-placeholder`，替换为：
   `<img class="portrait-image" src="assets/images/portrait.jpg" alt="Vicky 的个人照片">`
4. 在 `style.css` 增加：
   `.portrait-image{width:100%;aspect-ratio:4/5;object-fit:cover;display:block;border:1px solid var(--line);box-shadow:10px 15px 30px #7299b31b;}`

项目封面同理：把对应卡片里的装饰 div 替换为 `<img src="assets/images/project-name.jpg" alt="项目封面">`，并设置 `width:100%;height:100%;object-fit:cover;`。

## 添加视频
将 mp4 放入 `assets/videos/`，在需要的位置插入：
`<video controls playsinline preload="metadata" poster="assets/images/video-cover.jpg"><source src="assets/videos/demo.mp4" type="video/mp4">当前浏览器不支持视频播放。</video>`
建议使用压缩后的 MP4，设置 `preload="metadata"`，不要让视频自动播放，以控制加载速度。

## 修改文字
直接用 VS Code、记事本或 GitHub 网页编辑器打开 `index.html`，搜索对应中文标题或正文替换即可。不要删除页面外层的 `section class="page"` 和对应 `id`，否则栏目切换可能失效。

## GitHub Pages 更新
将解压后的文件和 `assets/` 文件夹完整上传到仓库根目录，覆盖旧版文件并 Commit。GitHub Pages 会自动重新部署。注意不要只上传 HTML；CSS、JS 和字体/图片资源也要一起上传。

## 性能说明
雪花使用少量 CSS 动画，默认关闭；鼠标效果只在支持精细指针的设备启用；无大型动画库。大量图片/视频仍建议压缩后再上传。


V1.5 内容编辑说明
- 个人照片：assets/images/vicky-portrait.webp，可直接替换为自己的图片并保持文件名。
- 关于我：在 index.html 搜索“请填写”，替换学校、专业、电话、邮箱和意向城市。
- 邮箱复制：将按钮的 data-copy 和显示文字替换为真实邮箱。
- 个人经历：script.js 中 experienceDetails 对象编辑弹窗详情；index.html 中 experience-card 编辑标题、时间和关键词。
- Light-bulb：在 index.html 的 journal-gallery 区域增加或修改创作卡片；可把卡片背景替换成图片。


v1.8 更新：欢迎页恢复轨道装饰与上下角标，文字改为渐显；首页增加轻量装饰；关于我更新教育背景、联系方式、城市和兴趣，并加入照片悬停边框及分区线。邮箱可点击复制，电话可点击拨打。


v1.8 新增：
- 行业研究与咨询报告详情：三张横向试阅页自动缓慢移动；鼠标悬停停止，移动鼠标可控制浏览位置，也可拖动。
- 内容运营与短视频创作详情：书本式翻页展示，翻页时随机加载 assets/images/xhs/ 中的图片。
- Light-bulb 三个分类均可单独打开详情弹窗。

小红书图片说明：你提供的短链接无法通过公开访问方式解析，网站已预留 assets/images/xhs/ 文件夹。将你有权使用的图片命名为 work-01.jpg 至 work-06.jpg 放入其中即可。


v1.8 修正：欢迎页移除顶部/底部辅助文字并修复英文渐显；关于我照片缩小、教育背景单行排版、电话与邮箱均可复制；咨询报告改为三篇独立纵向阅读并在底部停止；内容创作与 Light-bulb 分类直接打开书本式详情。
