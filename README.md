[English](#webnav-hub-mintlify-edition) · [简体中文](#webnav-hubmintlify-版)

# WebNav Hub (Mintlify Edition)

A web navigation site migrated from the `index.html` of [bbylw/p](https://github.com/bbylw/p), keeping the original **UI and interactions 1:1**. It is hosted, validated, and published with [Mintlify](https://mintlify.com).

- Repository: <https://github.com/bbylw/navmintlify>
- Original project: <https://github.com/bbylw/p>
- Deployment: the repository is connected to Mintlify and publishes automatically on every push to `main`

## Screenshots

<p align="center">
  <img src="assets/screenshot-desktop.jpg" alt="Desktop layout: title, capsule search field, sticky category navigation, and card grid" width="880">
</p>

<p align="center"><em>Desktop — title, capsule search field, sticky category navigation, and the card grid</em></p>

<p align="center">
  <img src="assets/screenshot-search.jpg" alt="Live search filtering the 198 sites down to 5 matches for chat" width="880">
</p>

<p align="center"><em>Live search — every keystroke filters the 198 sites; the count badge and clear button sit inside the field</em></p>

<p align="center">
  <img src="assets/screenshot-mobile.jpg" alt="Mobile layout at 390px wide" width="270">
</p>

<p align="center"><em>Mobile — the same layout collapsing to a single column at 390px</em></p>

## Features and Fidelity

- **6 categories, 198 links**: AI Search 55, Hosted & Social 24, Utilities 95, Tech News 9, Cloud Storage 7, Email 8
- **Original appearance**: dark theme with orange accents (`#ff9000`), black header, sticky pill category navigation, responsive card grid, Font Awesome 7.3.1 icons (subsetted and inlined into `style.css`), footer, and 3 native `<dialog>` info modals (Privacy Policy / Terms of Use / Contact Us)
- **Original interactions**: smooth scrolling and URL hash updates when clicking a category; automatic active-category highlighting on scroll (`scroll-target-group`, with an `IntersectionObserver` fallback); deep links such as `#ai-search`; modals powered by `commandfor` / `closedby="any"` with fallbacks for older browsers; `prefers-reduced-motion` support
- **Site search**: a compact capsule field under the title filters all 198 sites live by name, URL, or category; every whitespace-separated term must match. It shows a result-count badge, a clear button, and an empty state with a reset action; `/` focuses the field, `Esc` clears it, and choosing a category resets the filter
- **Responsive**: works on desktop, tablet, and mobile (verified at 1440, 1920, 1024, 768, and 390 viewports)

## Project Structure

| File | Purpose |
| --- | --- |
| `docs.json` | Mintlify site config: name, description, orange theme (`#ff9000`), forced dark appearance, favicon, single-page navigation `["index"]`, and an empty default contextual menu |
| `index.mdx` | Entry page; only imports `WebNav` from `/snippets/webnav.jsx` and renders `<WebNav />` |
| `snippets/webnav.jsx` | Complete page HTML and all link data (from the original `index.html`), stored in the `webnavHtml` template string and injected verbatim with `dangerouslySetInnerHTML` |
| `style.css` | Generated inline Font Awesome subset block at the top, original page CSS (all selectors scoped to `#webnav-app`), and a final "Mintlify integration" section that hides the docs chrome and restores the original layout |
| `script.js` | Original behavior script (scroll highlighting, smooth scrolling, modal compatibility, etc.), adapted for Mintlify client-side routing |
| `scripts/build-icons.mjs` | Scans `snippets/webnav.jsx` for Font Awesome classes, validates them against Font Awesome 7.3.1, and regenerates the inline icon subset in `style.css` (`npm run icons`; `--check` for CI) |
| `package.json` / `package-lock.json` | Dev tooling for the icon subset build (`subset-font`); not part of the Mintlify site |
| `.github/workflows/checks.yml` | CI: icon subset check, `mint validate`, and `mint broken-links` |
| `favicon.svg` | Site icon matching the original site |
| `.mintignore` | Files ignored by the Mintlify build |
| `AGENTS.md` | Project notes for AI coding agents (key pitfalls and constraints) |
| `LICENSE` | License of the original project |

## Local Development and Checks

```bash
npm ci               # Install the icon build dependency (subset-font)
npm run icons        # Regenerate the inline Font Awesome subset in style.css after changing icons
npm run icons:check  # Verify style.css is in sync with the icons used in snippets/webnav.jsx
npm i -g mint        # Requires Node.js 26 (current LTS; Mintlify needs >= 22.20.0); skip if already installed
mint dev             # Local preview at http://localhost:3000
mint validate        # Strict build validation (content, OpenAPI, MDX, etc.)
mint broken-links    # Internal link check
```

> Run these commands from the project root, where `docs.json` is located.

## Deployment and Publishing

There are two states depending on whether the site already belongs to your Mintlify account: **Unclaimed** and **Claimed**. Choose the one that applies.

### Unclaimed (current repository setup)

- **When to use**: the repository is connected to a site through the Mintlify GitHub integration, as with this repository at <https://nav.mintlify.app/>.
- **How it works**: push to `main` and Mintlify builds and publishes automatically. No `mint deploy`, no `mint claim`, and no extra GitHub Actions workflow or repository secrets are needed.
- **Characteristics**: the site already belongs to your Mintlify workspace and stays active long-term; release status, custom domains, and deployment history are managed in the Mintlify dashboard.

### Claimed (moving an anonymous site into your account)

- **When to use**: a site created with `mint deploy --github --subdomain <name>` or `mint deploy --subdomain <name>` is an anonymous site not yet owned by an account (for example `https://<name>.mintlify.site/`), and it expires after 24 hours.
- **How it works**: run `mint claim` in the project directory to generate a claim link. The site owner opens the link, signs in with any Mintlify account, and clicks **Confirm**. You can also pass `--email you@example.com` on the first deploy to prefill the email.
- **Characteristics**: after claiming, the site moves into your Mintlify account and stays active long-term, and you can configure a custom domain. If it is not claimed, it is reclaimed after 24 hours.

> If the repository is already connected to Mintlify, use the Unclaimed flow; the Claimed flow is only needed for sites created by the anonymous `mint deploy` command. Run `mint validate` after local changes.

## Migration Notes and Technical Details

### 1. Analyzing the Original Structure

The original site is a self-contained `index.html`: inline styles + inline scripts, structured as `header` (site title) → sticky `nav` (6 category pills) → `main` (6 `section`s with 198 `li.link-card` items in total) → `footer` (year + 3 modal triggers) → 3 `<dialog class="info-dialog">` elements. The original site uses several modern browser features:

- CSS `scroll-target-group` for scroll highlighting (with `:target-current`)
- HTML Invoker Commands: `commandfor` / `command="show-modal"`
- `<dialog closedby="any">` + `<form method="dialog">` for native closing

All of these need JavaScript fallbacks in older browsers, and the migration preserves them.

### 2. Pitfall 1: Do Not Write the Original HTML as Plain JSX / MDX

- Writing the original HTML as ordinary JSX inside `index.mdx` causes Mintlify/MDX compilation to **drop child elements**;
- Putting JSX in `snippets/webnav.jsx` also lets Mintlify's MDX component mapping take over: `class` on `li` / `a` / `ul` gets overridden, extra bullets and link arrows appear, and the original styles break.

**Final approach**: store the original HTML verbatim in `const webnavHtml = \`...\`` inside `snippets/webnav.jsx`, and have the component return only:

```jsx
export const WebNav = () => {
  return <div id="webnav-app" dangerouslySetInnerHTML={{ __html: webnavHtml }} />;
};
```

This bypasses the MDX component mapping so the browser receives DOM byte-for-byte identical to the original site. `index.mdx` keeps only frontmatter, the import, and `<WebNav />`.

### 3. Pitfall 2: CSS Scoping and Mintlify Style Leakage

- Prefix every original CSS selector with `#webnav-app ` to avoid affecting Mintlify pages;
- Original custom properties such as `--text-color` conflict with Mintlify/Folium variables, so rename them to `--wn-primary`, `--wn-bg`, `--wn-card-bg`, `--wn-text`, and `--wn-ui-scale`;
- The final "Mintlify integration" section of `style.css`:
  - hides the Mintlify chrome: `[data-layout-item=header|page-bar|sidebar|page-header|page-footer|footer|skip-link|right-rail]`;
  - makes `[data-layout-item=layout]`, `main[data-layout-item=content]`, and `article` full-width without margins;
  - sets `html { scrollbar-gutter: auto !important }`;
  - restores `font-size: 16px`, `content-box`, and `margin: 0` inside `#webnav-app` (`button` stays `border-box`);
  - removes typography leaking from Mintlify into the nav: `margin` on `> header/nav/main/footer` and `.link-grid > li`, `padding-inline` on `nav li`, `border-bottom`/`padding-bottom` on `a`, `letter-spacing`/`text-wrap`/`font-family`/`line-height` on headings, `margin-block` on `footer p`, button `line-height`, `dialog.info-dialog[open] { margin: auto }`, etc.

### 4. Pitfall 3: Adapt the Script to Mintlify Client-Side Routing

- Wrap the original IIFE in `initWebNav()` and use a `data-webnav-ready` flag on `#webnav-app` to make it idempotent;
- Initialize on `DOMContentLoaded` and Mintlify's `mintlify:navigate` event, with a `MutationObserver` fallback while waiting for `#webnav-app` to mount (page content may render after the script); global listeners are cleaned up if the app node is replaced;
- On initialization, set `document.documentElement.lang = "zh-CN"` and `document.title = "WebNav Hub"`;
- Prefer native `scroll-target-group` for scroll highlighting (listen to `scrollend` to sync `aria-current`), falling back to `IntersectionObserver` (`rootMargin: "-20% 0px -70% 0px"`);
- On category click, call `preventDefault` + `scrollIntoView` + `focus({ preventScroll: true })` + `history.pushState` to update the hash, and listen to `hashchange` for deep links;
- Feature-detect and fall back for modals using `commandfor` (Invoker Commands) and `closedby="any"` (click outside to close);
- Fill the footer year `#year` dynamically.

### 5. Mintlify Configuration Changes

- Rewrite `docs.json`: `name: "WebNav Hub"`, `theme: "mint"`, `version: 2`, `colors` all set to `#ff9000`, `favicon: "/favicon.svg"`, `appearance: { default: "dark", strict: true }`, `navigation.pages: ["index"]`, and `contextual.options: []`;
- Remove the Starter Kit's `quickstart.mdx` and `logo/`, and replace the default icon with the original `favicon.svg`;
- Keep `style.css` and `script.js` in the project root; Mintlify loads them automatically as site-wide styles and scripts, so they do not need to be referenced in `docs.json`.

### 6. Verification and Results

- `mint validate` and `mint broken-links` both pass;
- Computed styles compared between the original site and the Mintlify preview at 1440 / 1920 / 1024 / 768 / 390 viewports: `body`, `header`, `h1`, `nav`, `nav a`, `.category-title`, `.link-grid`, `.link-card`, `i`, `main`, `footer`, `footer p`, and other key elements match exactly, with only a 0.0156px-level text-width rounding difference;
- Screenshot pixel difference is about 0.4%–1.4%, caused only by font anti-aliasing;
- All 198 links, navigation items, footer copy, and modal copy match item by item;
- Category navigation (`#tools`, `#tech-news`), scroll highlighting, modal open/close via buttons and backdrop click, `/#tools` deep links, and all 198 Font Awesome icons work with no JavaScript errors;
- Verified again after a clean restart of `mint dev`, and verified on the live site after Mintlify deployment.

## Customization Guide

- **Add/remove links or change categories**: edit the HTML in `snippets/webnav.jsx`. Each card is `<li class="link-card">` using a Font Awesome class (such as `fa-solid fa-comment-dots`) for the icon and `<h3><a href="...">` for the link; each category is `<section id="...">`, and the top `nav` links must be updated in sync.
- **Icons**: the page uses a subset of Font Awesome 7.3.1 inlined into `style.css` (the generated block between `/* FA-SUBSET:START */` and `/* FA-SUBSET:END */`). After adding or changing any `fa-*` class, run `npm run icons`; unknown icon names fail the script, and CI runs `npm run icons:check`. Do not edit the generated block by hand.
- **Adjust colors or sizing**: edit the custom properties at the top of `style.css` (`--wn-primary`, `--wn-bg`, `--wn-card-bg`, `--wn-text`, `--wn-ui-scale`).
- **Adjust the search field**: `style.css` holds the geometry — `.search-shell` sets the width (currently a 420px field with a 10:1 capsule ratio at 42px height), while `.search-field` / `.search-input` / `.search-count` / `.search-clear` control height, padding, typography, and states. The placeholder lives on `#site-search` in `snippets/webnav.jsx`; matching rules and the `/` shortcut live in `applySearch()` and `clearSearch()` in `script.js`.
- **Adjust behavior**: edit `initWebNav()` in `script.js`.
- **Important**: do not rewrite the HTML in `snippets/webnav.jsx` as plain JSX tags; Mintlify's MDX component mapping will override them and break the styles. Keep the verbatim injection via `dangerouslySetInnerHTML`.
- After changes, run `mint validate`, `mint broken-links`, and `mint dev` to preview; pushing to `main` deploys automatically.

## Pros and Cons of Moving to Mintlify

### Advantages

- **Hassle-free deployment and hosting**: once the GitHub repository is connected to Mintlify, pushing to `main` triggers automatic builds and publishing, with HTTPS, CDN, build logs, and release history included—no server or CI setup required.
- **Centralized configuration**: `docs.json` manages the site name, colors, forced dark mode, favicon, and navigation in one place; theme changes do not require touching page code.
- **Solid local toolchain**: `mint dev` hot-reload preview, `mint validate` strict build validation, and `mint broken-links` link checking give fast feedback during migration and later edits.
- **Deep customization is still possible**: root-level `style.css` and `script.js` load site-wide automatically, and `snippets/*.jsx` supports React components, which makes a 1:1 UI/interaction restoration possible on Mintlify.
- **Docs site and AI features included**: Mintlify automatically provides `llms.txt`, `/skill.md`, Markdown export, and the `/mcp` docs MCP endpoint (a bonus for a navigation site); the free plan includes custom domains, a web editor, search, and authentication.
- **Easy to extend**: future subpages such as "About / Submit a site / Usage guide" can reuse Mintlify's MDX, navigation, and search system directly.

### Costs and Risks

- **The platform is built for docs, not general static hosting**: Mintlify's MDX compiler and component mapping rewrite native tags such as `li`, `a`, and `ul`, so plain HTML/JSX gets altered. This site can only work around it by injecting the entire HTML with `dangerouslySetInnerHTML`; that is a hack and could regress if Mintlify changes its implementation.
- **Large amount of chrome-overriding CSS**: to show only the original page, `style.css` contains many `!important` rules hiding the navbar, sidebar, and footer and resetting margins, padding, and fonts, along with fixes for Mintlify/Folium typography leakage. This is the most expensive part to maintain and the most likely to break with theme updates.
- **The web editor cannot preview custom components**: the dashboard reports `<WebNav /> could not be rendered`, so non-technical teammates cannot edit the page visually; changing navigation content means editing the HTML string in `snippets/webnav.jsx` and pushing.
- **Most built-in Mintlify features go unused**: sidebar, docs navigation, search UI, right-hand table of contents, footer, and more are hidden; in practice only its build, hosting, and deployment pipeline are used.
- **First paint and SEO are worse than a purely static page**: custom components mount mainly on the client, so the 198 cards are not in the initial HTML; the page also loads the Mintlify runtime (the icon font is subsetted and inlined, so there is no Font Awesome CDN request), which is heavier than static hosting of a single `index.html`, and degrades on slow networks or with JavaScript disabled.
- **Platform limits and lock-in**: custom response headers, routing, and build steps are constrained by the platform; offline export (`mint export`) and rollbacks are enterprise features; and if CI/workflows use `npx mint@latest`, CLI version drift can add uncertainty.
- **One more account/repository dependency**: deployment depends on Mintlify site ownership (unclaimed sites expire after 24 hours) and the GitHub repository trust relationship; moving platforms or back to pure static hosting would mean removing almost all of this adaptation (chrome-hiding CSS and the injection workaround).

### Conclusion

For a static navigation page with 198 links, dropping it on Cloudflare Pages / Vercel / GitHub Pages would be lighter and simpler. The value of choosing Mintlify is **automatic deployment, dashboard management, and room to grow into a docs site**; the cost is **carrying an ongoing layer of adaptation against the docs-site chrome**. This project currently keeps Mintlify + `dangerouslySetInnerHTML` for exact visual fidelity, so run `mint validate` and check the styles against the original after every Mintlify upgrade or theme change.

## Known Notes

- **Mintlify's web editor shows `<WebNav /> could not be rendered`**: the web editor previewer does not support custom React components (`snippets/webnav.jsx`). This only affects the dashboard editor preview, not `mint dev` or the production build. To keep the live experience identical to the original, the project keeps the `dangerouslySetInnerHTML` approach; edit pages locally and push instead of editing this component in the web editor.
- Custom components render mainly on the client, so the initial HTML does not directly contain the 198 cards (content is sent as RSC data and mounted by the browser); for a web navigation site this does not affect usability.
- Anonymous, unclaimed sites created via `mint deploy` expire after 24 hours; claiming moves them into your Mintlify account for long-term use. Repositories already connected to Mintlify are not subject to this limit.

## Credits and License

- Original project: [bbylw/p](https://github.com/bbylw/p); copyright and license belong to the original author (see `LICENSE`).
- Icons: [Font Awesome Free](https://fontawesome.com/) 7.3.1 (subsetted and inlined into `style.css` by `scripts/build-icons.mjs`).

---

[English](#webnav-hub-mintlify-edition) · 简体中文

# WebNav Hub（Mintlify 版）

由 [bbylw/p](https://github.com/bbylw/p) 的 `index.html` 迁移而来的网址导航站：**界面与交互 1:1 保持原样**，由 [Mintlify](https://mintlify.com) 承载、校验与发布。

- 仓库：<https://github.com/bbylw/navmintlify>
- 原站：<https://github.com/bbylw/p>
- 部署：仓库已绑定 Mintlify，`main` 分支推送后自动发布

## 网站截图

<p align="center">
  <img src="assets/screenshot-desktop.jpg" alt="桌面端：标题、胶囊搜索框、吸顶分类导航与卡片网格" width="880">
</p>

<p align="center"><em>桌面端 —— 标题、胶囊搜索框、吸顶分类导航与卡片网格</em></p>

<p align="center">
  <img src="assets/screenshot-search.jpg" alt="站内搜索：输入 chat 后实时筛选出 5 个站点" width="880">
</p>

<p align="center"><em>站内搜索 —— 输入即实时筛选 198 个站点，计数徽标与清空按钮都在框内</em></p>

<p align="center">
  <img src="assets/screenshot-mobile.jpg" alt="移动端 390px 宽布局" width="270">
</p>

<p align="center"><em>移动端 —— 390px 下收为单列布局</em></p>

## 功能与还原度

- **6 个分类、198 个链接**：Ai搜索 55、托管社交 24、实用工具 95、科技资讯 9、云存储 7、电子邮箱 8
- **原版外观**：深色 + 橙色（`#ff9000`）主题、黑底页头、吸顶胶囊分类导航、响应式卡片网格、FontAwesome 7.3.1 图标（按需子集化并内联进 `style.css`）、页脚与 3 个原生 `<dialog>` 信息弹窗（隐私政策 / 使用条款 / 联系我们）
- **原版交互**：点击分类平滑滚动并写入 URL hash、滚动自动高亮当前分类（`scroll-target-group`，不支持时回退 `IntersectionObserver`）、支持 `#ai-search` 这类锚点深链、弹窗支持 `commandfor` / `closedby="any"` 并提供旧浏览器回退、`prefers-reduced-motion` 降级
- **站内搜索**：标题下方的紧凑胶囊输入框，输入即按站点名称、网址或分类实时筛选全部 198 个站点，多个空格分隔的关键词需全部命中；提供结果计数徽标、清空按钮、带重置操作的空状态；`/` 聚焦搜索框，`Esc` 清空，点击分类会自动重置筛选
- **响应式**：适配桌面 / 平板 / 手机（已对比 1440、1920、1024、768、390 视口）

## 目录结构

| 文件 | 作用 |
| --- | --- |
| `docs.json` | Mintlify 站点配置：名称、描述、橙色主题（`#ff9000`）、强制深色外观、favicon、单页导航 `["index"]`、清空默认 contextual 菜单 |
| `index.mdx` | 入口页，只负责 `import { WebNav } from "/snippets/webnav.jsx"` 并渲染 `<WebNav />` |
| `snippets/webnav.jsx` | 整页 HTML 与全部链接数据（来自原站 `index.html`，放在 `webnavHtml` 模板字符串中，通过 `dangerouslySetInnerHTML` 原样注入） |
| `style.css` | 顶部为生成的 Font Awesome 内联子集区块，随后是原页面 CSS（全部规则作用域化到 `#webnav-app`），末尾 “Mintlify integration” 段落负责隐藏文档外壳、还原原站布局 |
| `script.js` | 原页面行为脚本（滚动高亮、平滑滚动、弹窗兼容等），已适配 Mintlify 的客户端路由 |
| `scripts/build-icons.mjs` | 扫描 `snippets/webnav.jsx` 中的 Font Awesome 类名，按 Font Awesome 7.3.1 校验并重新生成 `style.css` 里的内联图标子集（`npm run icons`；CI 用 `--check`） |
| `package.json` / `package-lock.json` | 图标子集构建的开发依赖（`subset-font`），不参与 Mintlify 站点构建 |
| `.github/workflows/checks.yml` | CI：图标子集校验、`mint validate` 与 `mint broken-links` |
| `favicon.svg` | 与原站一致的站点图标 |
| `.mintignore` | Mintlify 构建忽略项 |
| `AGENTS.md` | 给 AI 编码代理的项目说明（记录关键坑位与约束） |
| `LICENSE` | 原始项目的许可证 |

## 本地开发与校验

```bash
npm ci               # 安装图标构建依赖（subset-font）
npm run icons        # 增删或更换图标后，重新生成 style.css 里的内联 Font Awesome 子集
npm run icons:check  # 校验 style.css 与 snippets/webnav.jsx 当前使用的图标是否同步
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
- 在 `DOMContentLoaded`、Mintlify 的 `mintlify:navigate` 事件触发时初始化，并用 `MutationObserver` 等待 `#webnav-app` 挂载兜底（页面内容可能晚于脚本渲染）；若应用节点被替换，会先清理上一实例的全局监听；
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
- **图标**：页面使用按需子集化并内联进 `style.css` 的 Font Awesome 7.3.1（位于 `/* FA-SUBSET:START */` 与 `/* FA-SUBSET:END */` 之间）。新增或更换任何 `fa-*` 类名后运行 `npm run icons`；未知图标名会让脚本报错，CI 会运行 `npm run icons:check`。不要手工编辑生成区块。
- **调整配色 / 尺寸**：编辑 `style.css` 顶部的自定义属性（`--wn-primary`、`--wn-bg`、`--wn-card-bg`、`--wn-text`、`--wn-ui-scale`）。
- **调整搜索框**：尺寸在 `style.css`——`.search-shell` 控制宽度（当前 420px，对应 42px 高度、10:1 的胶囊比例），`.search-field` / `.search-input` / `.search-count` / `.search-clear` 控制高度、内边距、字号与各状态；占位文案在 `snippets/webnav.jsx` 的 `#site-search` 上；匹配规则与 `/` 快捷键在 `script.js` 的 `applySearch()` 和 `clearSearch()` 中。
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
- **首屏与 SEO 不如纯静态页**：自定义组件主要在客户端挂载，198 张卡片不在初始 HTML 里；页面还要加载 Mintlify 运行时（图标字体已子集化内联，不再请求 Font Awesome CDN），比单文件 `index.html` 的静态托管更重，弱网或禁用 JS 时体验会打折。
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
- 图标：[Font Awesome Free](https://fontawesome.com/) 7.3.1（由 `scripts/build-icons.mjs` 子集化并内联进 `style.css`）。