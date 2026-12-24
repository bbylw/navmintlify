// WebNav Hub markup — migrated 1:1 from bbylw/p index.html.
// Rendered as raw HTML so Mintlify's MDX component overrides cannot alter the
// navigation's element structure or classes.
const webnavHtml = `
  <header>
    <a href="#main-content" class="skip-link">跳到主内容</a>
    <h1>WebNav Hub</h1>
    <div class="search-shell" role="search">
      <div class="search-field">
        <i class="fa-solid fa-magnifying-glass search-icon" aria-hidden="true"></i>
        <label class="sr-only" for="site-search">搜索站点名称</label>
        <input id="site-search" class="search-input" type="search" placeholder="Freedom Is the Default Setting." autocomplete="off" spellcheck="false" aria-controls="main-content" />
        <span class="search-count" aria-hidden="true"></span>
        <button type="button" class="search-clear" aria-label="清空搜索" hidden>
          <i class="fa-solid fa-xmark" aria-hidden="true"></i>
        </button>
      </div>
      <p class="search-status sr-only" role="status" aria-live="polite"></p>
    </div>
  </header>
  <nav aria-label="主要">
    <ul>
      <li><a href="#ai-search">Ai搜索</a></li>
      <li><a href="#social">托管社交</a></li>
      <li><a href="#tools">实用工具</a></li>
      <li><a href="#tech-news">科技资讯</a></li>
      <li><a href="#cloud-storage">云存储</a></li>
      <li><a href="#email">电子邮箱</a></li>
    </ul>
  </nav>
  <main id="main-content" tabindex="-1">
    <section id="ai-search" tabindex="-1">
      <h2 class="category-title">Ai搜索</h2>
      <ul class="link-grid" role="list">
        <li class="link-card">
          <i class="fa-solid fa-comment-dots" aria-hidden="true"></i>
          <h3><a href="https://chatglm.cn/" target="_blank" rel="noopener noreferrer">智谱清言</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-mobile-retro" aria-hidden="true"></i>
          <h3><a href="https://mimo.xiaomi.com/" target="_blank" rel="noopener noreferrer">mimo小米AI</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-brands fa-openid" aria-hidden="true"></i>
          <h3><a href="https://openrouter.ai/" target="_blank" rel="noopener noreferrer">openrouter</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
          <h3><a href="https://www.qianwen.com/" target="_blank" rel="noopener noreferrer">千问国内版</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-brands fa-google" aria-hidden="true"></i>
          <h3><a href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer">chatgpt</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-paw" aria-hidden="true"></i>
          <h3><a href="https://www.doubao.com/chat/" target="_blank" rel="noopener noreferrer">豆包</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-rocket" aria-hidden="true"></i>
          <h3><a href="https://antigravity.google" target="_blank" rel="noopener noreferrer">Google Antigravity</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-brands fa-rocketchat" aria-hidden="true"></i>
          <h3><a href="https://chat.qwen.ai/" target="_blank" rel="noopener noreferrer">通义千问</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-regular fa-moon" aria-hidden="true"></i>
          <h3><a href="https://kimi.moonshot.cn/" target="_blank" rel="noopener noreferrer">kimi</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-otter" aria-hidden="true"></i>
          <h3><a href="https://capy.ai/" target="_blank" rel="noopener noreferrer">capy.ai</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-robot" aria-hidden="true"></i>
          <h3><a href="https://hunyuan.tencent.com/" target="_blank" rel="noopener noreferrer">腾讯混元</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-minimize" aria-hidden="true"></i>
          <h3><a href="https://www.minimax.io/" target="_blank" rel="noopener noreferrer">minimax</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-z" aria-hidden="true"></i>
          <h3><a href="https://chat.z.ai/" target="_blank" rel="noopener noreferrer">z.ai</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-robot" aria-hidden="true"></i>
          <h3><a href="https://aistudio.google.com/" target="_blank" rel="noopener noreferrer">google AIstudio</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-brands fa-google-plus" aria-hidden="true"></i>
          <h3><a href="https://gemini.google.com/" target="_blank" rel="noopener noreferrer">gemini</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-brands fa-google-plus" aria-hidden="true"></i>
          <h3><a href="https://labs.google/" target="_blank" rel="noopener noreferrer">labs.google</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-brands fa-google-plus" aria-hidden="true"></i>
          <h3><a href="https://jules.google.com/" target="_blank" rel="noopener noreferrer">jules.google</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-brands fa-square-google-plus" aria-hidden="true"></i>
          <h3><a href="https://stitch.withgoogle.com/" target="_blank" rel="noopener noreferrer">stitch.withgoogle</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-brands fa-windows" aria-hidden="true"></i>
          <h3><a href="https://copilot.microsoft.com/" target="_blank" rel="noopener noreferrer">copilot</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-microchip" aria-hidden="true"></i>
          <h3><a href="https://build.nvidia.com/" target="_blank" rel="noopener noreferrer">nvidia</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-robot" aria-hidden="true"></i>
          <h3><a href="https://yuanbao.tencent.com/" target="_blank" rel="noopener noreferrer">腾讯元宝</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-robot" aria-hidden="true"></i>
          <h3><a href="https://www.firecrawl.dev/" target="_blank" rel="noopener noreferrer">firecrawl</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-brain" aria-hidden="true"></i>
          <h3><a href="https://mistral.ai/" target="_blank" rel="noopener noreferrer">mistral</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-group-arrows-rotate" aria-hidden="true"></i>
          <h3><a href="https://groq.com/" target="_blank" rel="noopener noreferrer">groq</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-key" aria-hidden="true"></i>
          <h3><a href="https://www.skills.sh/" target="_blank" rel="noopener noreferrer">skills</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-brands fa-rocketchat" aria-hidden="true"></i>
          <h3><a href="https://ollama.com/" target="_blank" rel="noopener noreferrer">ollama</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-mask" aria-hidden="true"></i>
          <h3><a href="https://zenmux.ai/" target="_blank" rel="noopener noreferrer">zenmux</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-chalkboard" aria-hidden="true"></i>
          <h3><a href="https://chutes.ai/" target="_blank" rel="noopener noreferrer">chutes.ai</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-face-rolling-eyes" aria-hidden="true"></i>
          <h3><a href="https://huggingface.co/" target="_blank" rel="noopener noreferrer">huggingface</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-robot" aria-hidden="true"></i>
          <h3><a href="https://lmarena.ai/" target="_blank" rel="noopener noreferrer">lmarena</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-robot" aria-hidden="true"></i>
          <h3><a href="https://is-agentic.com/" target="_blank" rel="noopener noreferrer">is-agentic</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-brands fa-codepen" aria-hidden="true"></i>
          <h3><a href="https://freeinference.org/" target="_blank" rel="noopener noreferrer">freeinference</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-brands fa-x-twitter" aria-hidden="true"></i>
          <h3><a href="https://grok.com/" target="_blank" rel="noopener noreferrer">grok</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-box" aria-hidden="true"></i>
          <h3><a href="https://instabox.sh/" target="_blank" rel="noopener noreferrer">instabox</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-code" aria-hidden="true"></i>
          <h3><a href="https://agnes-ai.com/" target="_blank" rel="noopener noreferrer">agnes-ai</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-v" aria-hidden="true"></i>
          <h3><a href="https://v0.dev/" target="_blank" rel="noopener noreferrer">v0</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-dove" aria-hidden="true"></i>
          <h3><a href="https://duck.ai/" target="_blank" rel="noopener noreferrer">Duck.ai</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-brands fa-rocketchat" aria-hidden="true"></i>
          <h3><a href="https://www.deepseek.com/" target="_blank" rel="noopener noreferrer">deepseek</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-brands fa-rocketchat" aria-hidden="true"></i>
          <h3><a href="https://ying.baichuan-ai.com/" target="_blank" rel="noopener noreferrer">百小应医疗大模型</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-brands fa-rocketchat" aria-hidden="true"></i>
          <h3><a href="https://www.genspark.ai/" target="_blank" rel="noopener noreferrer">genspark.ai</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-code-branch" aria-hidden="true"></i>
          <h3><a href="https://firebase.google.com/" target="_blank" rel="noopener noreferrer">firebase.google</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-brands fa-google-plus" aria-hidden="true"></i>
          <h3><a href="https://flow.google.com/" target="_blank" rel="noopener noreferrer">Google Flow</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-code" aria-hidden="true"></i>
          <h3><a href="https://www.404s.design/" target="_blank" rel="noopener noreferrer">404s.design</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-code" aria-hidden="true"></i>
          <h3><a href="https://www.streamlake.ai/" target="_blank" rel="noopener noreferrer">streamlake.ai</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-robot" aria-hidden="true"></i>
          <h3><a href="https://freebuff.com/" target="_blank" rel="noopener noreferrer">freebuff</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-code" aria-hidden="true"></i>
          <h3><a href="https://ampcode.com/" target="_blank" rel="noopener noreferrer">ampcode</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-brain" aria-hidden="true"></i>
          <h3><a href="https://deepai.org/" target="_blank" rel="noopener noreferrer">DeepAI</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-brands fa-confluence" aria-hidden="true"></i>
          <h3><a href="https://siliconflow.cn/" target="_blank" rel="noopener noreferrer">硅基流动</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-code-branch" aria-hidden="true"></i>
          <h3><a href="https://www.modelscope.cn/" target="_blank" rel="noopener noreferrer">魔塔社区</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-bolt" aria-hidden="true"></i>
          <h3><a href="https://maas.xfyun.cn/" target="_blank" rel="noopener noreferrer">讯飞星辰MaaS</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-camera" aria-hidden="true"></i>
          <h3><a href="https://youmind.com/" target="_blank" rel="noopener noreferrer">youmind</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-file-image" aria-hidden="true"></i>
          <h3><a href="https://www.lovart.ai/zh/home" target="_blank" rel="noopener noreferrer">lovart</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-bolt" aria-hidden="true"></i>
          <h3><a href="https://bolt.new/" target="_blank" rel="noopener noreferrer">bolt.new</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-chart-line" aria-hidden="true"></i>
          <h3><a href="https://artificialanalysis.ai/" target="_blank" rel="noopener noreferrer">Artificial Analysis</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-crow" aria-hidden="true"></i>
          <h3><a href="https://www.perchai.app/" target="_blank" rel="noopener noreferrer">perchai.app</a></h3>
        </li>
      </ul>
    </section>

    <section id="social" tabindex="-1">
      <h2 class="category-title">托管社交</h2>
      <ul class="link-grid" role="list">
        <li class="link-card">
          <i class="fa-regular fa-cloud" aria-hidden="true"></i>
          <h3><a href="https://wasmer.io/" target="_blank" rel="noopener noreferrer">wasmer边缘计算</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-brands fa-android" aria-hidden="true"></i>
          <h3><a href="https://f-droid.org/" target="_blank" rel="noopener noreferrer">F-Droid</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-brands fa-x-twitter" aria-hidden="true"></i>
          <h3><a href="https://twitterxz.com/" target="_blank" rel="noopener noreferrer">推特视频下载</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-brands fa-instagram" aria-hidden="true"></i>
          <h3><a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-draw-polygon" aria-hidden="true"></i>
          <h3><a href="https://render.com/" target="_blank" rel="noopener noreferrer">render</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-d" aria-hidden="true"></i>
          <h3><a href="https://deno.com/deploy" target="_blank" rel="noopener noreferrer">deno</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-brands fa-css" aria-hidden="true"></i>
          <h3><a href="https://surge.sh/" target="_blank" rel="noopener noreferrer">surge</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-v" aria-hidden="true"></i>
          <h3><a href="https://vercel.com/" target="_blank" rel="noopener noreferrer">vercel</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-brands fa-n" aria-hidden="true"></i>
          <h3><a href="https://www.netlify.com/" target="_blank" rel="noopener noreferrer">netlify</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-train" aria-hidden="true"></i>
          <h3><a href="https://railway.com/" target="_blank" rel="noopener noreferrer">railway</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-cloud" aria-hidden="true"></i>
          <h3><a href="https://cloudzyro.com/" target="_blank" rel="noopener noreferrer">cloudzyro</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-share-from-square" aria-hidden="true"></i>
          <h3><a href="https://zh.savefrom.net/" target="_blank" rel="noopener noreferrer">savefrom</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-brands fa-android" aria-hidden="true"></i>
          <h3><a href="https://www.apkmirror.com/" target="_blank" rel="noopener noreferrer">apkmirror</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-brands fa-reddit" aria-hidden="true"></i>
          <h3><a href="https://www.reddit.com" target="_blank" rel="noopener noreferrer">Reddit</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-brands fa-youtube" aria-hidden="true"></i>
          <h3><a href="https://www.downloadyoutubesubtitles.com/" target="_blank" rel="noopener noreferrer">油管字幕下载</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-brands fa-github" aria-hidden="true"></i>
          <h3><a href="https://github.com/" target="_blank" rel="noopener noreferrer">GitHub</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-download" aria-hidden="true"></i>
          <h3><a href="https://www.y2mate.com/" target="_blank" rel="noopener noreferrer">油管视频下载</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-download" aria-hidden="true"></i>
          <h3><a href="https://youtube.iiilab.com/" target="_blank" rel="noopener noreferrer">视频下载</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-music" aria-hidden="true"></i>
          <h3><a href="https://suno.com/" target="_blank" rel="noopener noreferrer">suno</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-server" aria-hidden="true"></i>
          <h3><a href="https://appwrite.io/" target="_blank" rel="noopener noreferrer">Appwrite</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-database" aria-hidden="true"></i>
          <h3><a href="https://neon.tech/" target="_blank" rel="noopener noreferrer">Neon</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-database" aria-hidden="true"></i>
          <h3><a href="https://turso.tech/" target="_blank" rel="noopener noreferrer">Turso</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-tv" aria-hidden="true"></i>
          <h3><a href="https://movn.ndjp.net/" target="_blank" rel="noopener noreferrer">电影导航</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-film" aria-hidden="true"></i>
          <h3><a href="https://zhuiju.ndjp.net/" target="_blank" rel="noopener noreferrer">追剧导航</a></h3>
        </li>
      </ul>
    </section>

    <section id="tools" tabindex="-1">
      <h2 class="category-title">实用工具</h2>
      <ul class="link-grid" role="list">
        <li class="link-card">
          <i class="fa-solid fa-location-dot" aria-hidden="true"></i>
          <h3><a href="https://mockaddress.com/" target="_blank" rel="noopener noreferrer">MockAddress地址生成器</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-link" aria-hidden="true"></i>
          <h3><a href="https://privatebin.net/" target="_blank" rel="noopener noreferrer">privatebin在线粘贴板</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-network-wired" aria-hidden="true"></i>
          <h3><a href="https://dynv6.com/" target="_blank" rel="noopener noreferrer">dynv6</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-gauge-high" aria-hidden="true"></i>
          <h3><a href="https://fast.com/" target="_blank" rel="noopener noreferrer">网速测试</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-cloud" aria-hidden="true"></i>
          <h3><a href="https://www.cloudns.net/" target="_blank" rel="noopener noreferrer">Cloudns</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-shield-halved" aria-hidden="true"></i>
          <h3><a href="https://www.cloudflare.com/zh-cn/" target="_blank" rel="noopener noreferrer">Cloudflare</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-user-group" aria-hidden="true"></i>
          <h3><a href="https://ygpy.net/" target="_blank" rel="noopener noreferrer">一个朋友</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-book" aria-hidden="true"></i>
          <h3><a href="https://notebooklm.google/" target="_blank" rel="noopener noreferrer">谷歌笔记</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-envelope" aria-hidden="true"></i>
          <h3><a href="https://unify.light-ai.top/" target="_blank" rel="noopener noreferrer">SenseNova Studio信息图</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-droplet" aria-hidden="true"></i>
          <h3><a href="https://vercel.com/drop" target="_blank" rel="noopener noreferrer">vercel-drop</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-location-dot" aria-hidden="true"></i>
          <h3><a href="https://ip.sb/" target="_blank" rel="noopener noreferrer">IP查询</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-network-wired" aria-hidden="true"></i>
          <h3><a href="https://dns.he.net/" target="_blank" rel="noopener noreferrer">dns.he域名托管</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-right-left" aria-hidden="true"></i>
          <h3><a href="https://www.site.ac/" target="_blank" rel="noopener noreferrer">Site域名转发</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-book-reader" aria-hidden="true"></i>
          <h3><a href="https://zh.go-to-library.sk/" target="_blank" rel="noopener noreferrer">Z-Library</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-globe" aria-hidden="true"></i>
          <h3><a href="https://domain.digitalplat.org/" target="_blank" rel="noopener noreferrer">us.kg域名</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-rocket" aria-hidden="true"></i>
          <h3><a href="https://www.spaceship.com/zh/" target="_blank" rel="noopener noreferrer">Spaceship廉价域名</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-rocket" aria-hidden="true"></i>
          <h3><a href="https://www.namecheap.com/" target="_blank" rel="noopener noreferrer">namecheap廉价域名</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-server" aria-hidden="true"></i>
          <h3><a href="https://www.racknerd.com/" target="_blank" rel="noopener noreferrer">racknerd</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-icons" aria-hidden="true"></i>
          <h3><a href="https://fontawesome.com/" target="_blank" rel="noopener noreferrer">FontAwesome图标</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-regular fa-font-awesome" aria-hidden="true"></i>
          <h3><a href="https://worldvectorlogo.com/" target="_blank" rel="noopener noreferrer">logosvg</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-icons" aria-hidden="true"></i>
          <h3><a href="https://scamalytics.com/" target="_blank" rel="noopener noreferrer">ip清洁度查询</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-ethernet" aria-hidden="true"></i>
          <h3><a href="https://test-ipv6.com/" target="_blank" rel="noopener noreferrer">test-ipv6</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-brands fa-sourcetree" aria-hidden="true"></i>
          <h3><a href="https://html.zone/ip" target="_blank" rel="noopener noreferrer">zone/ip</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-unlock" aria-hidden="true"></i>
          <h3><a href="https://www.lumiproxy.com/zh-hans/online-proxy/proxysite/" target="_blank" rel="noopener noreferrer">免费网络代理</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-location-dot" aria-hidden="true"></i>
          <h3><a href="https://ipcheck.ing/" target="_blank" rel="noopener noreferrer">ipcheck</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-ethernet" aria-hidden="true"></i>
          <h3><a href="https://console.cron-job.org/" target="_blank" rel="noopener noreferrer">定时任务cron-job</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-location-dot" aria-hidden="true"></i>
          <h3><a href="https://uptimerobot.com/" target="_blank" rel="noopener noreferrer">uptimerobot</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-envelopes-bulk" aria-hidden="true"></i>
          <h3><a href="https://forwardemail.net/" target="_blank" rel="noopener noreferrer">forwardemail</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-envelopes-bulk" aria-hidden="true"></i>
          <h3><a href="https://improvmx.com/" target="_blank" rel="noopener noreferrer">improvmx</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-object-group" aria-hidden="true"></i>
          <h3><a href="https://www.objectremover.com/" target="_blank" rel="noopener noreferrer">objectremover去水印</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-clock-rotate-left" aria-hidden="true"></i>
          <h3><a href="https://hostry.com/" target="_blank" rel="noopener noreferrer">hostryDNS域名托管</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-sitemap" aria-hidden="true"></i>
          <h3><a href="https://www.sitelutions.com/" target="_blank" rel="noopener noreferrer">免费域名sitelutions</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-satellite-dish" aria-hidden="true"></i>
          <h3><a href="https://www.changeip.com/" target="_blank" rel="noopener noreferrer">免费域名changeip</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-users" aria-hidden="true"></i>
          <h3><a href="https://dnsexit.com/" target="_blank" rel="noopener noreferrer">免费域名dnsexit</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-users" aria-hidden="true"></i>
          <h3><a href="https://www.gname.com/" target="_blank" rel="noopener noreferrer">免费域名gname</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-arrows-rotate" aria-hidden="true"></i>
          <h3><a href="https://www.nslookup.io/" target="_blank" rel="noopener noreferrer">DNS查找nslookup</a></h3>
        </li>

        <li class="link-card">
          <i class="fa-solid fa-fingerprint" aria-hidden="true"></i>
          <h3><a href="https://ping0.cc/" target="_blank" rel="noopener noreferrer">ping0</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-fingerprint" aria-hidden="true"></i>
          <h3><a href="https://customer.l53.net/" target="_blank" rel="noopener noreferrer">L53免费域名</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-file-pdf" aria-hidden="true"></i>
          <h3><a href="https://tools.pdf24.org/" target="_blank" rel="noopener noreferrer">PDF在线工具</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-brands fa-internet-explorer" aria-hidden="true"></i>
          <h3><a href="https://supabase.com/" target="_blank" rel="noopener noreferrer">supabase免费数据库</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-unlock" aria-hidden="true"></i>
          <h3><a href="https://www.croxyproxy.rocks/_zh/" target="_blank" rel="noopener noreferrer">在线代理croxyproxy</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-regular fa-edit" aria-hidden="true"></i>
          <h3><a href="https://doocs.github.io/md/" target="_blank" rel="noopener noreferrer">微信Markdown编辑器</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-unlock" aria-hidden="true"></i>
          <h3><a href="https://www.proxysite.com/" target="_blank" rel="noopener noreferrer">proxysite</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-server" aria-hidden="true"></i>
          <h3><a href="https://www.serv00.com/" target="_blank" rel="noopener noreferrer">serv00</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-server" aria-hidden="true"></i>
          <h3><a href="https://www.colocrossing.com/" target="_blank" rel="noopener noreferrer">colocrossing云服务vps</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-cloud-arrow-up" aria-hidden="true"></i>
          <h3><a href="https://github.com/Molunerfinn/PicGo" target="_blank" rel="noopener noreferrer">PicGo</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-image" aria-hidden="true"></i>
          <h3><a href="https://smms.app/" target="_blank" rel="noopener noreferrer">SM.MS</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-photo-film" aria-hidden="true"></i>
          <h3><a href="https://freeimage.host/" target="_blank" rel="noopener noreferrer">FreeImageHost</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-brands fa-youtube" aria-hidden="true"></i>
          <h3><a href="https://cobalt.tools/" target="_blank" rel="noopener noreferrer">cobalt</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-code" aria-hidden="true"></i>
          <h3><a href="https://isthisai.com/" target="_blank" rel="noopener noreferrer">AI鉴定isthisai</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-brands fa-free-code-camp" aria-hidden="true"></i>
          <h3><a href="https://tinywow.com/" target="_blank" rel="noopener noreferrer">tinywow</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-key" aria-hidden="true"></i>
          <h3><a href="https://paywallbuster.com/" target="_blank" rel="noopener noreferrer">付费墙</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-unlock" aria-hidden="true"></i>
          <h3><a href="https://paywallhub.ndjp.net/" target="_blank" rel="noopener noreferrer">PaywallHub</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-regular fa-folder-open" aria-hidden="true"></i>
          <h3><a href="https://fmhy.net/" target="_blank" rel="noopener noreferrer">fmhy</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-image-portrait" aria-hidden="true"></i>
          <h3><a href="https://www.remove.bg/" target="_blank" rel="noopener noreferrer">remove</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-regular fa-image" aria-hidden="true"></i>
          <h3><a href="https://picwish.com/" target="_blank" rel="noopener noreferrer">picwish</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-landmark-dome" aria-hidden="true"></i>
          <h3><a href="https://domain.stackryze.com/" target="_blank" rel="noopener noreferrer">免费域名Stackryze</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-fingerprint" aria-hidden="true"></i>
          <h3><a href="https://www.hidoha.net/" target="_blank" rel="noopener noreferrer">免费域名HiDNS</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-brands fa-pix" aria-hidden="true"></i>
          <h3><a href="https://pixabay.com/" target="_blank" rel="noopener noreferrer">pixabay</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-infinity" aria-hidden="true"></i>
          <h3><a href="https://www.infinityfree.com/" target="_blank" rel="noopener noreferrer">InfinityFree</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-microphone" aria-hidden="true"></i>
          <h3><a href="https://anyvoice.net/" target="_blank" rel="noopener noreferrer">anyvoice</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-fish" aria-hidden="true"></i>
          <h3><a href="https://fish.audio/" target="_blank" rel="noopener noreferrer">fish.audio</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-circle-notch" aria-hidden="true"></i>
          <h3><a href="https://noiz.ai/" target="_blank" rel="noopener noreferrer">noizai</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-file-audio" aria-hidden="true"></i>
          <h3><a href="https://design.ndjp.net/" target="_blank" rel="noopener noreferrer">Design Radar设计灵感导航</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-anchor" aria-hidden="true"></i>
          <h3><a href="https://desec.io/" target="_blank" rel="noopener noreferrer">desec免费域名</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-shield-heart" aria-hidden="true"></i>
          <h3><a href="https://lovable.dev/" target="_blank" rel="noopener noreferrer">lovable网站生成</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-globe" aria-hidden="true"></i>
          <h3><a href="https://ndjp.net/" target="_blank" rel="noopener noreferrer">ndjp免费域名</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-globe" aria-hidden="true"></i>
          <h3><a href="https://www.dynu.com/" target="_blank" rel="noopener noreferrer">dynu免费域名</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-id-card-clip" aria-hidden="true"></i>
          <h3><a href="https://zone.id/" target="_blank" rel="noopener noreferrer">zone免费域名</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-id-card-clip" aria-hidden="true"></i>
          <h3><a href="https://my.dnshe.com/" target="_blank" rel="noopener noreferrer">dnshe免费域名</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-ghost" aria-hidden="true"></i>
          <h3><a href="https://x10hosting.com/" target="_blank" rel="noopener noreferrer">x10hosting免费托管</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-brands fa-hashnode" aria-hidden="true"></i>
          <h3><a href="https://www.nodeloc.com/" target="_blank" rel="noopener noreferrer">nodeloc社区</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-copy" aria-hidden="true"></i>
          <h3><a href="https://same.new/" target="_blank" rel="noopener noreferrer">same复制网站</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-cloud" aria-hidden="true"></i>
          <h3><a href="https://katabump.com/" target="_blank" rel="noopener noreferrer">KataBump免费域名</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-cloud" aria-hidden="true"></i>
          <h3><a href="https://zoneabc.net/" target="_blank" rel="noopener noreferrer">免费域名zoneabc</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-cloud" aria-hidden="true"></i>
          <h3><a href="https://nic.gv.uy/" target="_blank" rel="noopener noreferrer">免费域名gv.uy</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-cloud" aria-hidden="true"></i>
          <h3><a href="https://isroot.in/" target="_blank" rel="noopener noreferrer">免费域名isroot</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-closed-captioning" aria-hidden="true"></i>
          <h3><a href="https://www.subeasy.ai/zh-CN" target="_blank" rel="noopener noreferrer">subeasy字幕</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-credit-card" aria-hidden="true"></i>
          <h3><a href="https://cardify.godsbee.com/" target="_blank" rel="noopener noreferrer">知识卡片</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-web-awesome" aria-hidden="true"></i>
          <h3><a href="https://www.webhostmost.com/" target="_blank" rel="noopener noreferrer">webhostmost网站托管</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-brands fa-edge" aria-hidden="true"></i>
          <h3><a href="https://edgeone.ai/" target="_blank" rel="noopener noreferrer">edgeone</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-graduation-cap" aria-hidden="true"></i>
          <h3><a href="https://cyberpanel.net/" target="_blank" rel="noopener noreferrer">cyberpanel免费VPN</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-cloud" aria-hidden="true"></i>
          <h3><a href="https://www.stormkit.io/" target="_blank" rel="noopener noreferrer">Stormkit</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-network-wired" aria-hidden="true"></i>
          <h3><a href="https://1984.hosting/" target="_blank" rel="noopener noreferrer">1984免费DNS托管</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-globe" aria-hidden="true"></i>
          <h3><a href="https://dash.int.yt/" target="_blank" rel="noopener noreferrer">int.yt免费域名</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-globe" aria-hidden="true"></i>
          <h3><a href="https://nssnap.com/" target="_blank" rel="noopener noreferrer">nssnap免费域名</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-laptop-code" aria-hidden="true"></i>
          <h3><a href="https://devs.dev/" target="_blank" rel="noopener noreferrer">devs.dev 免费域名</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-water" aria-hidden="true"></i>
          <h3><a href="https://devs.surf/" target="_blank" rel="noopener noreferrer">devs.surf 免费域名</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-earth-asia" aria-hidden="true"></i>
          <h3><a href="https://yunamo.com/" target="_blank" rel="noopener noreferrer">yunamo  免费域名</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-code" aria-hidden="true"></i>
          <h3><a href="https://devs.li/" target="_blank" rel="noopener noreferrer">devs.li 免费域名</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-network-wired" aria-hidden="true"></i>
          <h3><a href="https://freedns.my/" target="_blank" rel="noopener noreferrer">freedns免费域名</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-globe" aria-hidden="true"></i>
          <h3><a href="https://nic.fj.kg/" target="_blank" rel="noopener noreferrer">Zerexa Domains 免费域名</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-thumbtack" aria-hidden="true"></i>
          <h3><a href="https://pinme.eth.limo/" target="_blank" rel="noopener noreferrer">PinMe</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-comment-sms" aria-hidden="true"></i>
          <h3><a href="https://sms24.me/" target="_blank" rel="noopener noreferrer">sms24免费接码</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-brands fa-creative-commons" aria-hidden="true"></i>
          <h3><a href="https://openverse.org/" target="_blank" rel="noopener noreferrer">Openverse</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-book-bookmark" aria-hidden="true"></i>
          <h3><a href="https://hackerbooks.qiaomu.ai/" target="_blank" rel="noopener noreferrer">黑客书架</a></h3>
        </li>
      </ul>
    </section>

    <section id="tech-news" tabindex="-1">
      <h2 class="category-title">科技资讯</h2>
      <ul class="link-grid" role="list">
        <li class="link-card">
          <i class="fa-solid fa-newspaper" aria-hidden="true"></i>
          <h3><a href="https://www.techcrunch.com" target="_blank" rel="noopener noreferrer">TechCrunch</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-bolt" aria-hidden="true"></i>
          <h3><a href="https://www.wired.com" target="_blank" rel="noopener noreferrer">Wired</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-laptop" aria-hidden="true"></i>
          <h3><a href="https://www.theverge.com" target="_blank" rel="noopener noreferrer">The Verge</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-rocket" aria-hidden="true"></i>
          <h3><a href="https://arstechnica.com" target="_blank" rel="noopener noreferrer">Ars Technica</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-mobile-screen" aria-hidden="true"></i>
          <h3><a href="https://www.engadget.com" target="_blank" rel="noopener noreferrer">Engadget</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-microscope" aria-hidden="true"></i>
          <h3><a href="https://scitechdaily.com/" target="_blank" rel="noopener noreferrer">科技日报</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-satellite" aria-hidden="true"></i>
          <h3><a href="https://techradar.com" target="_blank" rel="noopener noreferrer">TechRadar</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-regular fa-folder-open" aria-hidden="true"></i>
          <h3><a href="https://www.opensourceprojects.dev/" target="_blank" rel="noopener noreferrer">精彩的开源项目</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-circle-info" aria-hidden="true"></i>
          <h3><a href="https://www.cnbeta.com.tw/" target="_blank" rel="noopener noreferrer">cnbeta</a></h3>
        </li>
      </ul>
    </section>

    <section id="cloud-storage" tabindex="-1">
      <h2 class="category-title">云存储</h2>
      <ul class="link-grid" role="list">
        <li class="link-card">
          <i class="fa-brands fa-dropbox" aria-hidden="true"></i>
          <h3><a href="https://www.dropbox.com" target="_blank" rel="noopener noreferrer">Dropbox</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-brands fa-google-drive" aria-hidden="true"></i>
          <h3><a href="https://drive.google.com" target="_blank" rel="noopener noreferrer">Google Drive</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-brands fa-microsoft" aria-hidden="true"></i>
          <h3><a href="https://onedrive.live.com" target="_blank" rel="noopener noreferrer">OneDrive</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-box" aria-hidden="true"></i>
          <h3><a href="https://www.box.com" target="_blank" rel="noopener noreferrer">Box</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-file" aria-hidden="true"></i>
          <h3><a href="https://www.mediafire.com" target="_blank" rel="noopener noreferrer">MediaFire</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-cloud-arrow-up" aria-hidden="true"></i>
          <h3><a href="https://mega.nz" target="_blank" rel="noopener noreferrer">MEGA</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-cloud" aria-hidden="true"></i>
          <h3><a href="https://mypikpak.com/" target="_blank" rel="noopener noreferrer">PikPak</a></h3>
        </li>
      </ul>
    </section>

    <section id="email" tabindex="-1">
      <h2 class="category-title">电子邮箱</h2>
      <ul class="link-grid" role="list">
        <li class="link-card">
          <i class="fa-solid fa-envelope" aria-hidden="true"></i>
          <h3><a href="https://www.zoho.com/mail/" target="_blank" rel="noopener noreferrer">Zoho Mail企业邮箱</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-brands fa-microsoft" aria-hidden="true"></i>
          <h3><a href="https://outlook.live.com" target="_blank" rel="noopener noreferrer">Outlook</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-envelope-open" aria-hidden="true"></i>
          <h3><a href="https://cock.li/" target="_blank" rel="noopener noreferrer">cock邮箱</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-envelope-circle-check" aria-hidden="true"></i>
          <h3><a href="https://disroot.org/" target="_blank" rel="noopener noreferrer">disroot邮箱</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-shield-halved" aria-hidden="true"></i>
          <h3><a href="https://www.protonmail.com" target="_blank" rel="noopener noreferrer">ProtonMail</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-brands fa-qq" aria-hidden="true"></i>
          <h3><a href="https://tinkmail.me/" target="_blank" rel="noopener noreferrer">tinkmail企业邮箱</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-at" aria-hidden="true"></i>
          <h3><a href="https://tuta.com/" target="_blank" rel="noopener noreferrer">tuta 邮箱</a></h3>
        </li>
        <li class="link-card">
          <i class="fa-solid fa-envelopes-bulk" aria-hidden="true"></i>
          <h3><a href="https://edumail.su/" target="_blank" rel="noopener noreferrer">临时教育邮箱</a></h3>
        </li>
      </ul>
    </section>
    <div class="search-empty" hidden>
      <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
      <p>没有找到匹配的站点</p>
      <button type="button" class="search-reset">清除搜索</button>
    </div>
  </main>
  <footer>
    <p>© <span id="year"></span> WebNav Hub. 保留所有权利。</p>
    <div class="footer-links">
      <button type="button" commandfor="privacy-dialog" command="show-modal">隐私政策</button>
      <button type="button" commandfor="terms-dialog" command="show-modal">使用条款</button>
      <button type="button" commandfor="contact-dialog" command="show-modal">联系我们</button>
    </div>
  </footer>

  <dialog id="privacy-dialog" class="info-dialog" closedby="any" aria-labelledby="privacy-dialog-title">
    <form method="dialog">
      <h2 id="privacy-dialog-title">隐私政策</h2>
      <p>WebNav Hub 为纯静态网址导航页，不收集、存储或上传任何个人身份信息，亦不使用第三方追踪 Cookie。</p>
      <p>点击卡片将跳转到对应的第三方网站，外部站点的隐私处理适用其各自政策。</p>
      <div class="dialog-actions">
        <button type="submit">关闭</button>
      </div>
    </form>
  </dialog>

  <dialog id="terms-dialog" class="info-dialog" closedby="any" aria-labelledby="terms-dialog-title">
    <form method="dialog">
      <h2 id="terms-dialog-title">使用条款</h2>
      <p>本站仅整理并索引公开可用的网站与工具入口，不对第三方站点的内容、可用性或服务条款承担担保责任。</p>
      <div class="dialog-actions">
        <button type="submit">关闭</button>
      </div>
    </form>
  </dialog>

  <dialog id="contact-dialog" class="info-dialog" closedby="any" aria-labelledby="contact-dialog-title">
    <form method="dialog">
      <h2 id="contact-dialog-title">联系我们</h2>
      <p>如需提交新站点、反馈失效链接或改进建议，请访问项目仓库：<a href="https://github.com/bbylw/p" target="_blank" rel="noopener noreferrer">GitHub (bbylw/p)</a>。</p>
      <div class="dialog-actions">
        <button type="submit">关闭</button>
      </div>
    </form>
  </dialog>

  
`;

export const WebNav = () => {
  return <div id="webnav-app" dangerouslySetInnerHTML={{ __html: webnavHtml }} />;
};
