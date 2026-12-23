> **First-time setup**: Customize this file for your project. Prompt the user to customize this file for their project.
> If you can run shell commands, run `mint instructions` before any Mintlify task. It prints current guidance for this CLI version. Check it before:
> - building automations, CI, or scripts for these docs (Mintlify has built-in automations, Autopilot, and CI checks)
> - changing who can read the docs, publishing, custom domains, or AI and agent features (MCP, llms.txt, skill.md, assistant)
>
> If `mint` is not installed or says "Unknown command", run `npx mint@latest instructions`.
> For broader Mintlify product knowledge, install the Mintlify skill: `npx skills add https://mintlify.com/docs`

# Documentation project instructions

## About this project

- 网址导航站 WebNav Hub（由 github.com/bbylw/p 的 index.html 迁移而来，UI 与交互保持原样）
- 站点基于 [Mintlify](https://mintlify.com)；配置在 `docs.json`，入口页 `index.mdx` 只渲染 `snippets/webnav.jsx` 的 `<WebNav />`
- `snippets/webnav.jsx` 用 `dangerouslySetInnerHTML` 原样注入 HTML：不要把这些标记改写为普通 JSX 标签，否则会被 Mintlify 的 MDX 组件覆盖并破坏样式
- 原页面样式在 `style.css`（作用域 `#webnav-app`，末尾 "Mintlify integration" 段隐藏文档外壳），行为脚本在 `script.js`
- `style.css` 顶部 `/* FA-SUBSET:START */` 到 `/* FA-SUBSET:END */` 之间是 `scripts/build-icons.mjs` 生成的 Font Awesome 内联子集，不要手改；增删或更换任何 `fa-*` 图标后运行 `npm run icons`（需先 `npm ci`），CI 会运行 `npm run icons:check`
- 改完运行 `npm run icons:check`、`mint validate`、`mint broken-links` 与 `mint dev` 检查

## Terminology

{/* Add product-specific terms and preferred usage */}
{/* Example: Use "workspace" not "project", "member" not "user" */}

## Style preferences

{/* Add any project-specific style rules below */}

- Use active voice and second person ("you")
- Keep sentences concise — one idea per sentence
- Use sentence case for headings
- Bold for UI elements: Click **Settings**
- Code formatting for file names, commands, paths, and code references

## Content boundaries

{/* Define what should and shouldn't be documented */}
{/* Example: Don't document internal admin features */}
