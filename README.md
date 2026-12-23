# WebNav Hub（Mintlify 版）

由 [bbylw/p](https://github.com/bbylw/p) 的 `index.html` 迁移而来的网址导航站：**界面与交互 1:1 保持原样**，由 [Mintlify](https://mintlify.com) 承载、校验与发布。

- 仓库：<https://github.com/bbylw/navmintlify>
- 复刻来源：<https://github.com/pusvsimg/minnav>
- 原站：<https://github.com/bbylw/p>
- 部署：仓库已绑定 Mintlify，`main` 分支推送后自动发布

## 功能与还原度

- **6 个分类、198 个链接**：Ai搜索 55、托管社交 24、实用工具 95、科技资讯 9、云存储 7、电子邮箱 8
- **原版外观**：深色 + 橙色（`#ff9000`）主题、黑底页头、吸顶胶囊分类导航、响应式卡片网格、FontAwesome 7.3.1 图标、页脚与 3 个原生 `<dialog>` 信息弹窗（隐私政策 / 使用条款 / 联系我们）
- **原版交互**：点击分类平滑滚动并写入 URL hash、滚动自动高亮当前分类（`scroll-target-group`，不支持时回退 `IntersectionObserver`）、支持 `#ai-search` 这类锚点深链、弹窗支持 `commandfor` / `closedby="any"` 并提供旧浏览器回退、`prefers-reduced-motion` 降级
- **响应式**：适配桌面 / 平板 / 手机（已对比 1440、1920、1024、768、390 视口）

## 目录结构

| 文件 | 作用 |
| --- | --- |
| `docs.json` | Mintlify 站点配置：名称、描述、橙色主题（`#ff9000`）、强制深色外观、favicon、单页导航 `["index"]`、清空默认 contextual 菜单 |
| `index.mdx` | 入口页，只负责 `import { WebNav } from "/snippets/webnav.jsx"` 并渲染 `<WebNav />` |
| `snippets/webnav.jsx` | 整页 HTML 与全部链接数据（来自原站 `index.html`，放在 `webnavHtml` 模板字符串中，通过 `dangerouslySetInnerHTML` 原样注入） |
| `style.css` | 原页面 CSS（全部规则作用域化到 `#webnav-app`）+ 末尾 “Mintlify integration” 段落负责隐藏文档外壳、还原原站布局 |
| `script.js` | 原页面行为脚本（滚动高亮、平滑滚动、弹窗兼容等），已适配 Mintlify 的客户端路由 |
| `favicon.svg` | 与原站一致的站点图标 |
| `.mintignore` | Mintlify 构建忽略项 |
| `AGENTS.md` | 给 AI 编码代理的项目说明（记录关键坑位与约束） |
| `LICENSE` | 原始项目的许可证 |

## 本地开发与校验

```bash
npm i -g mint        # 需要 Node.js 26（当前 LTS；Mintlify 要求 >= 22.20.0）；已安装可跳过
mint dev             # 本地预览 http://localhost:3000
mint validate        # 严格构建检查（内容、OpenAPI、MDX 等）
mint broken-links    # 内部链接检查
```

> 建议在项目根目录（`docs.json` 所在目录）执行以上命令。

## 部署与发布

按站点是否已归属自己的 Mintlify 账号，分为“不认领”和“认领”两种状态，选择其中一种即可。

### 不认领（当前仓库的绑定方式）

- **适用场景**：仓库已通过 Mintlify GitHub 集成绑定站点，例如本仓库线上地址 <https://nav.mintlify.app/>。
- **操作方式**：直接推送到 `main` 即自动构建发布，不需要 `mint deploy`、`mint claim`，也不需要额外的 GitHub Actions 工作流或仓库密钥。
- **状态特点**：站点已归属你的 Mintlify 工作区，长期有效；发布状态、自定义域名和部署记录都在 Mintlify 后台管理。

### 认领（匿名站点转入账号）

- **适用场景**：通过 `mint deploy --github --subdomain <name>` 或 `mint deploy --subdomain <name>` 创建的是未归属账号的匿名站点（例如 `https://<name>.mintlify.site/`），有效期为 24 小时。
- **操作方式**：在项目目录运行 `mint claim` 生成认领链接，由站点归属人打开链接、用任意 Mintlify 账号登录后点 **Confirm** 即可；首次部署时也可以加 `--email you@example.com` 预填邮箱。
- **状态特点**：认领后站点转入自己的 Mintlify 账号长期保留，可继续配置自定义域名；不认领则 24 小时后自动回收。

> 仓库已经绑定 Mintlify 时走“不认领”方式即可；只有使用匿名 `mint deploy` 创建的站点才需要“认领”。本地改完先执行 `mint validate` 校验。

## 迁移过程与技术重点

### 1. 原站结构分析

原站是一个自包含的 `index.html`：内联样式 + 内联脚本，结构为 `header`（站点标题）→ 吸顶 `nav`（6 个分类胶囊）→ `main`（6 个 `section`，共 198 个 `li.link-card`）→ `footer`（年份 + 3 个弹窗入口）→ 3 个 `<dialog class="info-dialog">`。原站使用了较新的浏览器能力：

- CSS `scroll-target-group` 实现滚动高亮（配合 `:target-current`）
- HTML Invoker Commands：`commandfor` / `command="show-modal"`
- `<dialog closedby="any">` + `<form method="dialog">` 原生关闭

这些能力在旧浏览器中需要 JS 回退，迁移时全部保留。

### 2. 关键坑一：不能把原 HTML 直接写成 JSX / MDX

- 把原 HTML 以普通 JSX 写进 `index.mdx` 时，Mintlify/MDX 编译后**子元素会被丢弃**；
- 把 JSX 放进 `snippets/webnav.jsx` 也会被 Mintlify 的 MDX 组件映射接管：`li` / `a` / `ul` 的 `class` 被覆盖，页面上出现多余的小圆点和链接箭头，原样式被破坏。

**最终方案**：`snippets/webnav.jsx` 中把原 HTML 原封不动存进 `const webnavHtml = \`...\``，组件只返回：

```jsx
export const WebNav = () => {
  return <div id="webnav-app" dangerouslySetInnerHTML={{ __html: webnavHtml }} />;
};
```

这样绕过 MDX 组件映射，浏览器拿到的 DOM 与原站逐字节一致。`index.mdx` 只留 frontmatter、import 和 `<WebNav />`。

### 3. 关键坑二：CSS 作用域与 Mintlify 样式泄漏

- 原 CSS 的每条选择器都加上 `#webnav-app ` 前缀，避免污染 Mintlify 页面；
- 原自定义属性 `--text-color` 等与 Mintlify/Folium 变量冲突，统一改名为 `--wn-primary`、`--wn-bg`、`--wn-card-bg`、`--wn-text`、`--wn-ui-scale`；
- `style.css` 末尾 “Mintlify integration” 段落：
  - 隐藏 Mintlify 外壳：`[data-layout-item=header|page-bar|sidebar|page-header|page-footer|footer|skip-link|right-rail]`；
  - 让 `[data-layout-item=layout]`、`main[data-layout-item=content]`、`article` 全宽无边距；
  - `html { scrollbar-gutter: auto !important }`；
  - 在 `#webnav-app` 内恢复 `font-size: 16px`、`content-box`、`margin: 0`（`button` 保持 `border-box`）；
  - 清除 Mintlify 排版向导航区泄漏：`> header/nav/main/footer` 与 `.link-grid > li` 的 `margin`、`nav li` 的 `padding-inline`、`a` 的 `border-bottom`/`padding-bottom`、标题的 `letter-spacing`/`text-wrap`/`font-family`/`line-height`、`footer p` 的 `margin-block`、按钮 `line-height`、`dialog.info-dialog[open] { margin: auto }` 等。

### 4. 关键坑三：脚本要适配 Mintlify 客户端路由

- 原 IIFE 包装成 `initWebNav()`，用 `#webnav-app` 上的 `data-webnav-ready` 标记保证幂等；
- 在 `DOMContentLoaded`、Mintlify 的 `mintlify:navigate` 事件触发时初始化，并以 250ms × 20 次重试兜底（页面内容可能晚于脚本渲染）；
- 初始化时同步 `document.documentElement.lang = "zh-CN"` 与 `document.title = "WebNav Hub"`；
- 滚动高亮优先用原生 `scroll-target-group`（监听 `scrollend` 同步 `aria-current`），不支持时回退 `IntersectionObserver`（`rootMargin: "-20% 0px -70% 0px"`）；
- 点击分类时 `preventDefault` + `scrollIntoView` + `focus({ preventScroll: true })` + `history.pushState` 更新 hash，同时监听 `hashchange` 支持深链；
- 弹窗分别对 `commandfor`（Invoker Commands）和 `closedby="any"`（点击遮罩关闭）做特性检测与回退；
- 页脚年份 `#year` 动态填充当前年份。

### 5. Mintlify 配置调整

- 重写 `docs.json`：`name: "WebNav Hub"`、`theme: "mint"`、`version: 2`、`colors` 统一 `#ff9000`、`favicon: "/favicon.svg"`、`appearance: { default: "dark", strict: true }`、`navigation.pages: ["index"]`、`contextual.options: []`；
- 删除 Starter Kit 的 `quickstart.mdx` 与 `logo/`，用原站 `favicon.svg` 替换默认图标；
- 保留 `style.css` / `script.js` 在根目录，Mintlify 会自动把它们作为全站样式和脚本加载，无需在 `docs.json` 里引用。

### 6. 验证方式与结果

- `mint validate` 通过、`mint broken-links` 通过；
- 原站 vs Mintlify 预览在 1440 / 1920 / 1024 / 768 / 390 视口下对比计算样式：`body`、`header`、`h1`、`nav`、`nav a`、`.category-title`、`.link-grid`、`.link-card`、`i`、`main`、`footer`、`footer p` 等关键元素完全一致，仅存在 0.0156px 级的文字宽度舍入差；
- 截图像素差约 0.4%–1.4%，仅来自字体抗锯齿；
- 198 个链接、导航、页脚、弹窗文案逐项相等；
- 导航点击跳转（`#tools`、`#tech-news`）、滚动高亮、弹窗开关 / 按钮 / 点击遮罩、`/#tools` 深链、198 个 FontAwesome 图标均正常，无 JS 报错；
- 干净重启 `mint dev` 后复验通过，Mintlify 部署后线上页面复验通过。

## 修改指南

- **增删链接 / 改分类**：编辑 `snippets/webnav.jsx` 里的 HTML。每张卡片是 `<li class="link-card">`，图标用 Font Awesome 类名（如 `fa-solid fa-comment-dots`），链接在 `<h3><a href="...">` 中；分类是 `<section id="...">`，顶部导航 `nav` 里的链接同步修改。
- **调整配色 / 尺寸**：编辑 `style.css` 顶部的自定义属性（`--wn-primary`、`--wn-bg`、`--wn-card-bg`、`--wn-text`、`--wn-ui-scale`）。
- **调整交互**：编辑 `script.js` 里的 `initWebNav()`。
- **重要**：不要把 `snippets/webnav.jsx` 里的 HTML 改写成普通 JSX 标签——会被 Mintlify 的 MDX 组件映射覆盖并破坏样式。必须保持 `dangerouslySetInnerHTML` 的原样注入方式。
- 改完执行 `mint validate`、`mint broken-links` 和 `mint dev` 预览；提交后 push 到 `main` 会自动部署。

## 迁移到 Mintlify 的优劣

### 优势

- **部署与托管省心**：GitHub 仓库绑定 Mintlify 后，push 到 `main` 即自动构建发布，自带 HTTPS、CDN、构建日志与发布记录，不用自己买服务器或配 CI。
- **配置集中**：`docs.json` 统一管理站点名、配色、强制深色、favicon、导航；改主题配置不用动页面代码。
- **本地工具链完善**：`mint dev` 热更新预览、`mint validate` 严格构建校验、`mint broken-links` 链接检查，迁移和后续修改都有反馈。
- **仍保留深度定制能力**：根目录 `style.css`、`script.js` 会自动全站加载，`snippets/*.jsx` 可写 React 组件，因此才能在 Mintlify 上做到原站 UI/交互 1:1 还原。
- **附带文档站与 AI 能力**：Mintlify 自动提供 `llms.txt`、`/skill.md`、Markdown 导出和 `/mcp` 文档 MCP 端点（对导航类站点是加分项）；免费计划就包含自定义域名、网页编辑器、搜索、认证等能力。
- **后续扩展方便**：以后如果想加"关于本站 / 提交网址 / 使用说明"等子页面，可以直接复用 Mintlify 的 MDX、导航与搜索体系。

### 代价与风险

- **平台是为文档站设计的，不是通用静态托管**：Mintlify 的 MDX 编译器和组件映射会改写 `li` / `a` / `ul` 等原生标签，直接写 HTML/JSX 会被"改造"；本站只能通过 `dangerouslySetInnerHTML` 注入整段 HTML 来绕开，属于 hack，后续 Mintlify 升级如果调整实现，存在回归风险。
- **外壳样式覆盖量大**：为了只显示原站页面，`style.css` 里有一大段隐藏 navbar / sidebar / footer、重置 margin / padding / 字体的 `!important` 规则，并处理了 Mintlify/Folium 的排版泄漏。这部分是维护成本最高、也最容易随主题升级失效的地方。
- **网页编辑器无法预览自定义组件**：后台会提示 `<WebNav /> could not be rendered`，非技术成员不能可视化编辑页面；改导航内容得改 `snippets/webnav.jsx` 里的 HTML 字符串并 push。
- **Mintlify 的多数内建优势用不上**：侧边栏、文档导航、搜索 UI、右侧目录、页脚等都被隐藏了，实际只用到了它的构建、托管和部署流水线。
- **首屏与 SEO 不如纯静态页**：自定义组件主要在客户端挂载，198 张卡片不在初始 HTML 里；页面还要加载 Mintlify 运行时和 Font Awesome CDN，比单文件 `index.html` 的静态托管更重，弱网或禁用 JS 时体验会打折。
- **平台限制与锁定**：自定义响应头、路由、构建流程受限于平台；离线导出 `mint export`、回滚等属于企业版能力；工作流用的是 `npx mint@latest`，CLI 版本漂移也可能带来不确定性。
- **多一层账号/仓库依赖**：部署依赖 Mintlify 站点归属（未认领 24 小时过期）与 GitHub 仓库信任关系；换平台或迁移回纯静态托管时，这层适配（隐藏外壳的 CSS、注入方案）基本要全部拆掉。

### 结论

如果只是维护一个 198 个链接的静态导航页，直接丢到 Cloudflare Pages / Vercel / GitHub Pages 上会更轻、更简单；选 Mintlify 的收益在于**自动部署、后台管理和后续向文档站扩展**，代价是**持续承担一层"对抗文档站外壳"的适配成本**。当前项目为了线上还原度选择了 Mintlify + `dangerouslySetInnerHTML` 的现状，后续每次升级 Mintlify 或改主题都应先跑一遍 `mint validate` 并对照原站检查样式。

## 已知事项

- **Mintlify 网页编辑器里会看到 `<WebNav /> could not be rendered`**：网页编辑器的预览器不支持渲染自定义 React 组件（`snippets/webnav.jsx`）。这只影响后台编辑器的预览区，不影响 `mint dev` 和线上正式构建。为保证线上体验与原站一致，项目决定保持现有 `dangerouslySetInnerHTML` 方案；要改页面请本地编辑并 push，不要在网页编辑器里改这个组件。
- 自定义组件主要在客户端渲染，首屏 HTML 中不直接包含 198 张卡片（内容以 RSC 数据形式下发后由浏览器挂载）；对网址导航站来说不影响使用体验。
- 匿名创建的未认领站点有效期为 24 小时，认领后会转入你的 Mintlify 账号长期保留；已绑定 Mintlify 的仓库不受此限制。

## 致谢与许可

- 原项目：[bbylw/p](https://github.com/bbylw/p)，版权与许可归原作者所有（见 `LICENSE`）。
- 图标：[Font Awesome Free](https://fontawesome.com/) 7.3.1（CDN 引入）。