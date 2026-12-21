/* ============================================================
 * data.js —— 葛雪峰 · AIGC 视觉设计师 作品集「内容层」
 * 四个能力板块 + 九条案例线（含「白菜 · 数字人口播流水线」「商业海报 · 氛围与字体」
 * 「菠萝啤卡点广告 · 50 秒五幕叙事」）。
 * ============================================================ */
window.PORTFOLIO = {

  /* ---------- 1. 基本信息 ---------- */
  profile: {
    name: "葛雪峰",
    nameEn: "GE XUEFENG",
    role: "AIGC 视觉设计师",
    tagline: "AIGC 视觉设计 · 品牌 / 电商 / 短视频<br><span class=\"grad\">从需求到成套交付</span>",
    sub: "7 年+ 视觉设计 · 3 年+ AIGC 生产链路。公司第一批 AIGC 工具落地推动者，独立完成从 ComfyUI 工作流搭建、提示词工程到 Photoshop 精修合成的完整链路——把「会生成」做成「能交付」，也把视觉叙事与镜头语言做成可复用的方法。",
    avatar: "assets/img/avatar.svg",
    aboutTitle: "从工作流搭建到 PS 精修，一条链路走完",
    about: [
      "长期负责游戏宣传 Banner、海报与活动视觉的全流程设计，服务过多款已上线游戏项目。环境设计专业出身，具备扎实的空间构成、色彩与光影审美功底。",
      "深度使用 ComfyUI、Stable Diffusion、Midjourney、ChatGPT 等 AIGC 工具，能独立完成从工作流搭建、模型选型、提示词工程到 Photoshop 精修合成的完整 AI 视觉生产链路。",
      "作为公司第一批 AIGC 工具落地推动者，把 ComfyUI / SD 引入宣传物料生产，并推动 AI 视频（MiniMax H3 / 即梦）用于广告物料；近两年在业务端推动 AI 落地，让工具真正服务交付。",
      "持续产出 AI 生图测评内容，对流行游戏风格与 AIGC 最新玩法保持高敏感度——下面四个板块，每一块都是一次完整的「需求 → 控制 → 生成 → 精修 → 落地」。"
    ],
    meta: ["汕头大学 · 环境设计 · 本科", "7 年+ 视觉设计经验", "3 年+ AIGC 生产链路", "长沙"]
  },

  /* ---------- 2. Hero 数据 ---------- */
  stats: [
    { num: "4",    label: "能力板块 · 12 条案例线" },
    { num: "7年+", label: "视觉设计经验" },
    { num: "3年+", label: "AIGC 生产链路" }
  ],

  /* ---------- 3. 专注方向 ---------- */
  focus: [
    "配色构成",
    "光影把控",
    "ComfyUI 工作流",
    "游戏视觉落地",
    "AI 视频",
    "数字人与一致性",
    "详情页全案"
  ],

  /* ---------- 3.5 首屏精选轮播 ---------- */
  showcase: [
    {
      type: "image",
      src: "assets/video/car_tvc_sof_poster.jpg",
      title: "雨夜跑车 TVC · 三版迭代到可用",
      note: "同一镜头从背景崩、轮毂崩到成片：降运动幅度 + ControlNet 锁结构 + 局部重绘。每一步为什么改，案例页有完整判断链",
      tag: "AI VIDEO"
    },
    {
      type: "image",
      src: "assets/lumia/m2/lumia_m2_00_master.jpg",
      title: "LUMIA 光研 · 电商详情页全案",
      note: "虚构护肤品牌 7 屏详情长图：单屏出图 + HTML/CSS 精确排版，中文与数字 100% 可控。附规格书、可复现配方与 v3→v5 迭代对照",
      tag: "E-COMMERCE"
    },
    {
      type: "image",
      src: "assets/guofeng/ruixue_kv.jpg",
      title: "瑞雪迎新 · 春节活动主 KV",
      note: "横版活动 KV：Q 版国风角色 + 龙 / 灯笼，含 Logo 与 slogan 位。同一国风语言下，横版 KV 与竖版海报的构图逻辑分开处理",
      tag: "GAME KV"
    },
    {
      type: "image",
      src: "assets/fashion/lumiere_quad.jpg",
      title: "LA LUMIÈRE PARIS · 四联时装大片",
      note: "四张拼成一组杂志跨页：光线方向、色调温度、人物比例先锁参数再逐张生成。成组统一比单张好看更难",
      tag: "FASHION"
    },
    {
      type: "image",
      src: "assets/img/g3-tshoot.jpg",
      title: "ComfyUI · CUDA 显存不足排障实录",
      note: "真实报错 → 定位 KSampler → 切换 sdxl_turbo + 降权 → 重跑成功。不是套模板，是能拆节点重跑的流程记录",
      tag: "WORKFLOW"
    },
    {
      type: "image",
      src: "assets/baicai/seg1_poster.jpg",
      title: "白菜 · 数字人口播流水线",
      note: "自训角色 LoRA 锁脸 + 音频驱动口型 + 置换检验判同步：三段接力口播 55.6s，竖屏 768×1008",
      tag: "DIGITAL HUMAN"
    },
    {
      type: "image",
      src: "assets/posters/final_p1.png",
      title: "商业海报 · 氛围与字体",
      note: "6 张竖版海报跨时尚 / 服装 / 酒店 / 餐饮：AI 只出氛围底图，0 张 AI 出字，全部 HTML/CSS 精确排版",
      tag: "POSTER"
    },
    {
      type: "image",
      src: "assets/pineapple/pineapple_50s_poster.jpg",
      title: "菠萝啤卡点广告 · 五幕叙事",
      note: "48.7s 竖版广告（1080×1920 / 30fps）：暗室→城市巨罐→河谷→南极→喝一口→定格。五幕单镜头连续运动、硬切方向对齐，逐段独立质检",
      tag: "AI VIDEO"
    }
  ],

  /* ---------- 4. 工具矩阵 ---------- */
  tools: [
    {
      icon: "🎨", title: "图像生成", level: "CORE",
      items: ["Midjourney", "Stable Diffusion", "ComfyUI", "Flux", "Seedream"]
    },
    {
      icon: "🧩", title: "工作流与控制", level: "CORE",
      items: ["ComfyUI 复杂工作流", "ControlNet", "LoRA 训练与权重控制", "Wan 2.1 InfiniteTalk 口型驱动", "提示词工程"]
    },
    {
      icon: "🖌️", title: "后期精修与短视频成片", level: "ADVANCED",
      items: ["Photoshop 精修合成", "Illustrator 矢量与版式", "剪映成片", "MiniMax H3 文生视频 / 图生视频", "即梦 Seedance 2.5", "IndexTTS2 情感配音", "ffmpeg 硬切与分层混音"]
    },
    {
      icon: "🤖", title: "文本与大模型", level: "DAILY",
      items: ["ChatGPT", "Claude", "DeepSeek", "Kimi"]
    }
  ],

  /* ---------- 5. 精选作品（四个能力板块） ---------- */
  works: [
    {
      cover: "assets/img/poster-color-cold.png",
      kicker: "COLOR",
      title: "同一题材 · 四套配色海报",
      desc: "同一题材场景（山、月、水面）走四套配色，各出一张完整海报：冷冽蓝调 / 暖金剧场 / 莫兰迪灰 / 高饱和游戏风。每套对应一类游戏气质——配色不是感觉，是先定情绪再推色相、明度、纯度。",
      tags: ["配色海报", "色彩构成", "Midjourney", "HTML 排版"],
      process: [
        ["基调", "先定情绪：科技冷 / 史诗暖 / 文艺灰 / 竞技艳"],
        ["推导", "按明度 / 纯度 / 色相结构推导主色与辅色"],
        ["生成", "同题材无字底图分别出图，色彩关键词与氛围词双轨"],
        ["排版", "HTML/CSS 精确排大字标题、副标、情绪标签与色卡条，文字 100% 可控"]
      ],
      gallery: [
        { img: "assets/img/poster-color-cold.png",    cap: "深蓝序曲 · 冷冽蓝调 / 科技克苏鲁" },
        { img: "assets/img/poster-color-gold.png",    cap: "鎏金史诗 · 暖金剧场 / 史诗国风" },
        { img: "assets/img/poster-color-morandi.png", cap: "雾灰诗篇 · 莫兰迪灰 / 文艺策略" },
        { img: "assets/img/poster-color-game.png",    cap: "霓虹竞技 · 高饱和 / 二次元竞技" }
      ],
      note: "方法论来自环境设计专业的色彩构成训练——先定基调与情绪，再按明度 / 纯度 / 色相推导整套配色。四张是同一题材下四种配色判断的海报化呈现：图像只负责质感底图，标题、副标、色卡条全部 HTML/CSS 精确排版，文字与 hex 100% 可控。",
    },
    {
      cover: "assets/img/work-light.jpg",
      kicker: "LIGHTING",
      title: "同场景 · 五时辰光影控制",
      desc: "同一场景跑通清晨柔光 / 正午硬光 / 黄昏金调 / 蓝调时刻 / 霓虹夜景 5 种光照时段。光照词 + 氛围词双轨控制，PS 后期补光收尾——光影是可以被精确指挥的。",
      tags: ["光照词控制", "氛围词", "PS 补光"],
      process: [
        ["光照", "光照词定时段：soft morning light / golden hour / blue hour / neon"],
        ["氛围", "haze / glow / contrast 控制空气感与画面对比"],
        ["后期", "PS 分层补光：暗部提亮、高光压制、冷暖对比强化"]
      ],
      gallery: [
        { img: "assets/img/g2-morning.jpg",  cap: "清晨柔光 · soft morning light" },
        { img: "assets/img/g2-noon.jpg",     cap: "正午硬光 · noon harsh sunlight" },
        { img: "assets/img/g2-dusk.jpg",     cap: "黄昏金调 · golden hour" },
        { img: "assets/img/g2-bluehour.jpg", cap: "蓝调时刻 · blue hour" },
        { img: "assets/img/g2-night.jpg",    cap: "霓虹夜景 · neon" }
      ],
      note: "同一场景验证光影可被精确指挥：光照词定时段、氛围词控空气感，PS 分层补光收尾——五张图的色温与光位差异即控制力证明。"
    },
    {
      cover: "assets/img/g3-tshoot.jpg",
      kicker: "WORKFLOW",
      title: "ComfyUI · 节点排障实录",
      desc: "一次 CUDA 显存不足的完整排障链路：从真实报错截图开始，定位到 KSampler，切换底模并降权，重新分配显存后重跑成功。能拆节点重跑，而不是只会套模板。",
      tags: ["ComfyUI", "节点排障", "显存管理", "参数调优"],
      process: [
        ["报错", "CUDA out of memory，先看报错落在哪个节点"],
        ["定位", "追到 KSampler，确认是采样阶段爆显存"],
        ["调整", "切 sdxl_turbo + 降 LoRA 权重，重新分配显存"],
        ["重跑", "同参数重跑通过，前两版作为对照保留"]
      ],
      gallery: [
        { img: "assets/img/g3-tshoot.jpg", cap: "真实报错截图 · CUDA out of memory 定位到 KSampler" }
      ],
      note: "排障思路：先看报错落在哪个节点，再判断是采样阶段还是加载阶段；采样阶段爆显存就降权重或切轻量底模，不盲目减分辨率。"
    },
    {
      cover: "assets/img/work-kv.jpg",
      kicker: "GAME VISUAL",
      title: "花火祭 · 游戏活动视觉落地",
      desc: "自建日式手绘世界观「花火祭」，围绕一个运营活动做成套视觉：活动主 KV、横竖版 Banner、弹窗、Icon 系列。同一世界观同一视觉语言，成套一致、可直接进游戏 UI。",
      tags: ["世界观设定", "活动 KV", "成套交付", "PS 精修"],
      process: [
        ["设定", "世界观文案：仲夏夜神社祭典、狐灵出没、御守兑换的故事线"],
        ["生成", "AI 出概念场景与 KV 骨架：鸟居 + 花火 + 标题位"],
        ["精修", "PS 修型调色，统一靛蓝夜幕 + 暖金主色"],
        ["成套", "延展横 / 竖 Banner、弹窗与御守 / 狐面 / 灯笼 Icon"]
      ],
      gallery: [
        { img: "assets/img/g4-scene.jpg",    cap: "概念场景 · 夏夜祭典鸟居" },
        { img: "assets/img/g4-banner-h.jpg", cap: "横版 Banner · 商店大图" },
        { img: "assets/img/g4-banner-v.jpg", cap: "竖版 Banner · 开屏投放" },
        { img: "assets/img/snip-popup.jpg",  cap: "活动弹窗 · 限时活动视觉" },
        { img: "assets/img/g4-delivery.jpg", cap: "成套交付 · 同世界观同视觉语言" }
      ],
      note: "KV 构图公式：鸟居 + 花火 + 标题位，视觉中心明确；配色锁定靛蓝夜幕 + 暖金主色。Icon（御守/狐面/灯笼）统一样式，可直接进游戏 UI——从世界观到成套物料一条链路交付。"
    }
  ],

  /* ---------- 5.5 深度案例（二级详情页） ---------- */
  caseStudies: [
    {
      num: "01",
      kicker: "E-COMMERCE DETAIL PAGE",
      title: "LUMIA 光研 · 详情页全案",
      desc: "虚构护肤品牌 7 屏竖版详情长图，配 Design Show 标题页、手机 mockup、规格书、设计判断、三段式配方与迭代对照。",
      cover: "assets/lumia/m2/m2_s0.jpg",
      href: "case-lumia.html",
      tags: ["详情页全案", "手机 mockup", "可复现配方"]
    },
    {
      num: "02",
      kicker: "AI VIDEO & MODEL SELECTION",
      title: "AI 视频 · 变形修复与模型选型",
      desc: "雨夜跑车 TVC 从背景崩、手崩到可用成片的三版迭代，另附 5 条多模型视频成片：宠物广告 / 竖版微缩 / 2D 动画 / 电影感对峙 / 水墨剪影。",
      cover: "assets/video/car_tvc_sof_poster.jpg",
      href: "case-video.html",
      tags: ["视频成片", "迭代对照", "多模型对比"]
    },
    {
      num: "03",
      kicker: "GUOFENG FESTIVAL KV",
      title: "国风节庆 KV · 四时流转",
      desc: "覆盖春节 / 夏日祭 / 中秋 / 秋景四个节令的国风视觉，从完整活动 KV 到节日海报，再加国风角色与装饰海报延展——展示国风美学在商业活动、艺术表达与角色插画间的切换。",
      cover: "assets/guofeng/ruixue_kv.jpg",
      href: "case-guofeng.html",
      tags: ["国风节庆", "活动 KV", "Q 版 / 写实"]
    },
    {
      num: "04",
      kicker: "FASHION EDITORIAL",
      title: "时尚大片 · 四联时装与人像",
      desc: "LA LUMIÈRE PARIS 四联时装大片，加潮流插画 / 情绪时尚 / 油画质感 / 森系角色 / 雪地情绪 / 概念剪影 / 楼梯光影七张人像，展示成组调性统一与人物、光影质感两种高难度能力。",
      cover: "assets/fashion/lumiere_quad.jpg",
      href: "case-fashion.html",
      tags: ["时尚大片", "四联成组", "人物质感"]
    },
    {
      num: "05",
      kicker: "VISUAL CATEGORY EXPANSION · EYROVE ARCHIVE",
      title: "风格图库 · 六类视觉补全",
      desc: "本人使用即梦、Seedream、GPT Image 等 AI 工具批量生成并筛选、去重、分类的视觉参考库：UI 信息、3D 艺术、动物萌宠、产品设计、绘本插画、海报人像六类，补全现有能力板块未覆盖的视觉类型。作为风格参考与选型判断依据，是 AI 生成能力 breadth 的展示，非商业项目的对外成品。",
      cover: "assets/3dart/rv-jimeng-3761cda9d26887bd6de14b981e07.webp",
      href: "case-categories.html",
      tags: ["六类补全", "筛选去重", "风格参考"]
    },
    {
      num: "06",
      kicker: "SECOND-PASS CURATION · EYROVE ARCHIVE",
      title: "美术性复筛 · 74 张二次入库精选",
      desc: "从 26814 条备选池中按设计性与美术性二次复筛出的 74 张代表作，覆盖国风美学、写实人像、动漫游戏、未来科幻、插画 CG 等 14 类视觉类型。尺寸不再是硬门槛，好看、可借鉴才是入库标准。",
      cover: "assets/inspiration/secondpass/eyrove2-038-rv-jimeng-e15fcb3ddd4edf.webp",
      href: "case-curation.html",
      tags: ["二次精选", "美术性复筛", "14 类目"]
    },
    {
      num: "07",
      kicker: "DIGITAL HUMAN · LoRA · LIPSYNC",
      title: "白菜 · 数字人口播流水线",
      desc: "自训 Qwen-Image-2.1 角色 LoRA 锁定同一主播，再用 Wan 2.1 InfiniteTalk 音频驱动口型出三段接力口播（55.6s，竖屏 768×1008）；口型同步用 MediaPipe 关键点 + 置换检验做客观验收。",
      cover: "assets/baicai/jiugongge.jpg",
      href: "case-baicai.html",
      tags: ["自训 LoRA", "口型驱动", "客观 QC"]
    },
    {
      num: "08",
      kicker: "COMMERCIAL POSTER · TYPOGRAPHY & MOOD",
      title: "商业海报 · 氛围与字体",
      desc: "6 张竖版商业海报，覆盖人物时尚、服装促销、酒店暗调与餐饮暖铜。AI 只出氛围底图，文字 0 张由 AI 生成、全部用 HTML/CSS 精确排版：穿插遮挡、三层字级、暗调留黑，逐张经本地多模态模型四问验收。",
      cover: "assets/posters/final_p1.png",
      href: "case-posters.html",
      tags: ["穿插遮挡", "三层字级", "0 张 AI 出字"]
    },
    {
      num: "09",
      kicker: "COMMERCIAL AD · FIVE-ACT BEAT-SYNC NARRATIVE",
      title: "菠萝啤卡点广告 · 五幕叙事",
      desc: "48.7s 竖版卡点广告（1080×1920 / 30fps 精剪定稿）：暗室低音炮→城市巨罐→金色河谷→南极企鹅→手接罐喝一口→产品定格。五幕各走一条连续镜头运动，段间硬切且运动方向对齐；MiniMax H3 Ref2VA + Pika Flex 6 步生成、ffmpeg 硬切混音，逐段独立质检。另附 21s 九镜版（每镜 2.333s = 128BPM 的 5 拍）。",
      cover: "assets/pineapple/pineapple_50s_poster.jpg",
      href: "case-pineapple.html",
      tags: ["五幕叙事", "运动方向对齐", "逐段 QC"]
    },
    {
      num: "10",
      kicker: "E-COMMERCE DETAIL PAGE · HOME STORAGE",
      title: "Classic Bear 收纳箱 · 详情页全案",
      desc: "虚构家居收纳产品详情页：从一张白底母版出发，PIL 洗图做纯白底主图、arena 母版法生成淘宝场景主图与结构特写，再以 HTML/CSS 精确排版成 7 屏超长详情长图（790×6190）。暖米白单主色贯穿，尺寸与材质如实标注，中文与数字 100% 可控。",
      cover: "assets/storage/storage_hero.png",
      href: "case-storage.html",
      tags: ["详情页全案", "白底洗图", "母版法一致性"]
    },
    {
      num: "11",
      kicker: "COLOR SYSTEM POSTERS",
      title: "同一题材 · 四套配色海报",
      desc: "同一片山水月色走四套配色——冷冽蓝 / 暖金 / 莫兰迪灰 / 高饱和紫黄，各出一张完整商业海报。先定情绪再推色相明度纯度，AI 出无字底图，标题/副标/文案/色卡全部 HTML/CSS 精确排版。含配色推导、字体系统、网格系统与可复现配方。",
      cover: "assets/img/poster-color-cold.png",
      href: "case-palette.html",
      tags: ["配色海报", "色彩系统", "HTML 排版"]
    },
    {
      num: "12",
      kicker: "POSTER REWORK · THREE STYLES",
      title: "海报复刻 · 三种风格",
      desc: "从美学库 39 张版式海报参考里精选 3 张，复刻中式极简 / 超现实大字 / 趣味手写三种风格：参考拆解→手法提取→AI 出无字底图→HTML/CSS 精确排字。不做像素级临摹，保留手法重画画面，证明排版能力可迁移。",
      cover: "assets/posters_rework/rework-escape.png",
      href: "case-posters-rework.html",
      tags: ["海报复刻", "版式拆解", "三种风格"]
    }
  ],

  /* ---------- 6. 作品片段 ---------- */
  snippets: [
    { img: "assets/img/snip-cold.jpg",     cap: "冷冽蓝调 · 科技 / 克苏鲁" },
    { img: "assets/img/snip-game.jpg",     cap: "高饱和游戏风 · 二次元竞技" },
    { img: "assets/img/snip-morandi.jpg",  cap: "莫兰迪灰 · 文艺 / 策略" },
    { img: "assets/img/snip-bluehour.jpg", cap: "蓝调时刻 · 城市灯光" },
    { img: "assets/img/snip-popup.jpg",    cap: "活动弹窗 · 花火祭" },
    { img: "assets/img/g2-morning.jpg",    cap: "清晨柔光 · 同场景五时段" },
    { img: "assets/img/g2-night.jpg",      cap: "霓虹夜景 · 同场景五时段" },
    { img: "assets/img/g2-dusk.jpg",       cap: "黄昏金调 · 同场景五时段" }
  ],

  /* ---------- 6.5 灵感库（参与项目精选图） ---------- */
  inspiration: [
    { img: "assets/inspiration/white-dress-flow.jpg", cap: "白裙飞扬 · 动态服装大片", tag: "人像 / 服装" },
    { img: "assets/inspiration/outdoor-fitness.jpg", cap: "户外运动 · 山野人像", tag: "人像 / 户外" },
    { img: "assets/inspiration/window-reading.jpg", cap: "窗边合书 · 静谧氛围", tag: "人像 / 氛围" },
    { img: "assets/inspiration/pocket-watch-city.jpg", cap: "怀表齿轮 · 微缩机械都市", tag: "微缩 / 机械" },
    { img: "assets/inspiration/red-dress-sunset.jpg", cap: "红裙日落 · 民俗户外写真", tag: "人像 / 民俗" },
    { img: "assets/inspiration/neon-triptych.jpg", cap: "霓虹光影 · 未来科技人像三联", tag: "电影感 / 三联" },
    { img: "assets/inspiration/miniature-painter.jpg", cap: "指尖微观 · 迷你画师创作", tag: "微缩 / 创意" },
    { img: "assets/inspiration/low-angle-architecture.jpg", cap: "大透视仰拍 · 建筑光影", tag: "建筑 / 透视" },
    { img: "assets/inspiration/blue-cable-car.jpg", cap: "蓝调缆车 · 滑雪制服写真", tag: "人像 / 制服" },
    { img: "assets/inspiration/candle-product.jpg", cap: "香薰蜡烛 · 产品静物", tag: "产品 / 静物" },
    { img: "assets/inspiration/pool-morning-light.jpg", cap: "泳池晨光 · 柔雾人像", tag: "人像 / 光影" },
    { img: "assets/inspiration/sand-dune-telescope.jpg", cap: "沙丘战损 · 科幻望远镜", tag: "场景 / 科幻" },
    { img: "assets/inspiration/deep-sea-diving.jpg", cap: "深海夺珠 · 废墟航行", tag: "场景 / 水下" },
    { img: "assets/inspiration/warm-red-hair.jpg", cap: "窗外暖光 · 红发人像", tag: "人像 / 暖光" },
    { img: "assets/inspiration/orange-still-life.jpg", cap: "橙子场景 · 商业静物", tag: "静物 / 商业" }
  ],

  /* ---------- 7. 服务能力 ---------- */
  services: [
    {
      num: "01", title: "AI 游戏视觉落地",
      desc: "从世界观到成套活动物料，一条链路交付。",
      points: ["活动主 KV / 横竖版 Banner", "弹窗与 Icon 成套设计", "PS 精修合成与风格统一"]
    },
    {
      num: "02", title: "ComfyUI 工作流搭建",
      desc: "把单张创作变成可复用的流水线。",
      points: ["154 个工作流 · 最大 99 节点 / 78 连线", "单张出图中位 37 秒 · 累计 453 图 / 541 条短视频", "LoRA 训练 + ControlNet 批量出图", "角色 LoRA 与数字人口型驱动", "节点排障与参数模板化"]
    },
    {
      num: "03", title: "配色与光影控制",
      desc: "把「感觉」拆成可复用的参数。",
      points: ["情绪定调 → 色相 / 明度 / 纯度推导", "光照词 + 氛围词分轨控制", "PS 分层补光与调色收尾"]
    },
    {
      num: "04", title: "电商视觉与详情页",
      desc: "从产品母版到成套详情页，文字与数据 100% 可控。",
      points: ["产品母版定稿 → 全套以母版为参考出图", "HTML / CSS 精确排版做详情长图", "主图 / 活动页 / 卖点数据卡"]
    },
    {
      num: "05", title: "AI 短视频与数字人",
      desc: "分镜到成片一条链路，口型与配音可控。",
      points: ["分镜脚本 → 出图 → 图生视频", "50s 五幕卡点广告：连续运动 + 硬切方向对齐 + 逐段 QC", "音频驱动口型 + 本地情感配音", "剪映成片与音画同步客观验收"]
    },
    {
      num: "06", title: "品牌视觉成套交付",
      desc: "从品牌调性到成套物料，统一视觉语言。",
      points: ["品牌调性拆解 → 主视觉 → 延展物料", "同一母题多版式延展（KV / 海报 / 长图）", "跨图一致性与色彩管理"]
    }
  ],

  /* ---------- 8. 联系方式 ---------- */
  contact: {
    title: "有品牌 / 电商 / 短视频需求？<br>或者想聊聊 AIGC 工作流。",
    desc: "求职 AIGC 视觉设计师岗位，也接受游戏活动视觉、成套物料的合作。加微信或发邮件，发我一句需求，我判断能不能做、大概多久。",
    items: [
      { k: "微信", v: "15313630679" },
      { k: "邮箱", v: "1578758776@qq.com" },
      { k: "电话", v: "153-1363-0679" },
      { k: "城市", v: "长沙" },
      { k: "求职意向", v: "AIGC 视觉设计师" },
      { k: "背景", v: "7 年+ 视觉 / 3 年+ AIGC" }
    ]
  },

  footer: "GE XUEFENG · AIGC VISUAL DESIGNER · PORTFOLIO"
};
