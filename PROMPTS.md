# 巨构幻想 · AI 生图提示词

页面已预留好图片位置。你只需按下面的提示词生图，把图片按**指定文件名**放进 `public/images/` 目录，刷新页面即可自动生效（不放图也不影响页面，会显示代码绘制的兜底图形）。

## 通用风格关键词（每张图都建议带上）

- 中文：暖色调、古铜金经典配色（金铜、米白、尘玫瑰、深棕，克制不艳俗）、黄昏金色光线、巨构建筑、巨大沉默物体（BDO）、粗野主义混凝土、厚重雾气、画面中有一个极小的人影剪影、强烈的尺度对比、胶片颗粒、电影感、史诗感
- 英文：warm tone, classic bronze-gold palette (bronze, cream, dusty rose, deep brown, restrained and elegant), golden hour light, megastructure, big dumb object (BDO), brutalist concrete, dense fog, a tiny lone human silhouette for scale, overwhelming sense of scale, film grain, cinematic, epic

---

## 1. `hero-bg.jpg` —— 首页背景（可选）

- 用途：Hero 区底层的远景氛围图（低透明度叠加）
- 建议比例：21:9 或 16:9（横版宽幅）

> 中文提示词：暖色调黄昏下的巨构城市群全景，无数粗野主义混凝土巨塔向地平线延伸，厚重橙棕色雾气，天空悬挂一轮巨大的暖色月亮，画面下方有一个微小的人影剪影，巨大沉默物体美学，胶片颗粒，电影感宽幅构图，低饱和琥珀色调

> English prompt: Panoramic megastructure cityscape at warm dusk, endless brutalist concrete towers stretching to the horizon, thick orange-brown haze, a huge warm moon hanging in the sky, one tiny lone human silhouette at the bottom, big dumb object aesthetic, film grain, cinematic wide shot, muted amber palette --ar 21:9

---

## 2. `gate.jpg` —— 「巨门」场景主图（重点）

- 用途：巨门章节整屏场景，会保留页面的雾层和小人剪影叠加在上面
- 建议比例：16:9（横版）
- 注意：构图请**居中对称**，门洞开在画面中央偏下，方便叠加文字

> 中文提示词：一座 400 米高的巨型石门，两根无比粗大的混凝土门柱与一块沉重门楣，对称构图，门洞透出温暖金色光芒，黄昏雾气弥漫，门前站着一个极其渺小的人影剪影，巨构美学，粗野主义，胶片颗粒，电影感，暖棕与琥珀色调，史诗感

> English prompt: A 400-meter colossal stone gate, two massively thick brutalist concrete pillars and one heavy lintel, perfectly symmetrical composition, warm golden light glowing through the gate opening, dusk fog, an extremely tiny lone human silhouette standing before it, megastructure aesthetic, film grain, cinematic, warm brown and amber palette, epic --ar 16:9

---

## 3. `sanctum.jpg` —— 结构档案 S-01「圣龛」

- 建议比例：4:3 或 3:2

> 中文提示词：一座巨大的阶梯金字塔，层层收分的粗野主义混凝土结构，顶端燃烧着一团长明火光，999 级台阶上有一个正在攀登的微小身影，黄昏暖光从侧面照射，雾气，巨构美学，胶片颗粒，电影感，暖色调

> English prompt: A colossal stepped ziggurat, tiered brutalist concrete structure, an eternal flame burning at the summit, a tiny figure climbing the 999 steps, warm dusk side light, fog, megastructure aesthetic, film grain, cinematic, warm tone --ar 4:3

---

## 4. `ladder.jpg` —— 结构档案 S-02「天梯」

- 建议比例：4:3 或 3:2（竖向构图感更佳）

> 中文提示词：一根刺破云层的巨型混凝土高塔，垂直构图，塔身布满维修平台与钢索，底部仰拍视角，塔底有一个仰头观望的微小身影，黄昏金色云层环绕塔身，巨构美学，强烈垂直纵深感，胶片颗粒，暖色调

> English prompt: A colossal concrete tower piercing through the clouds, vertical composition, maintenance platforms and steel cables on its surface, extreme low-angle shot from the base, a tiny figure looking up, golden dusk clouds wrapping the tower, megastructure aesthetic, strong vertical depth, film grain, warm tone --ar 4:3

---

## 5. `cloister.jpg` —— 结构档案 S-03「回廊」

- 建议比例：4:3 或 3:2

> 中文提示词：一条无限延伸的巨型拱廊，数十个 88 米跨度的混凝土拱门向地平线重复排列，一点透视构图，暖色夕阳光从拱门侧面斜射进来形成光柱，走廊中央有一个行走的微小身影，雾气，巨构美学，胶片颗粒，电影感，暖色调

> English prompt: An endless colonnade of giant arches, dozens of 88-meter-span concrete arches repeating toward the horizon, one-point perspective, warm sunset light shafts cutting through the arches, a tiny walking figure in the center, fog, megastructure aesthetic, film grain, cinematic, warm tone --ar 4:3

---

## 6. `ring.jpg` —— 结构档案 S-04「环墟」

- 建议比例：4:3 或 3:2

> 中文提示词：一个半截埋入荒漠大地的巨型混凝土圆环，直径 500 米，黄昏落日恰好穿过圆环中心，沙尘雾气，圆环下站着一个微小的人影剪影，巨构美学，废墟感，粗野主义，胶片颗粒，电影感，暖棕琥珀色调

> English prompt: A colossal concrete ring half-buried in desert ground, 500 meters in diameter, the setting sun passing exactly through the ring's center, dusty haze, a tiny human silhouette standing beneath it, megastructure aesthetic, ruin atmosphere, brutalism, film grain, cinematic, warm brown amber palette --ar 4:3

---

## 生图工具建议

- **即梦 / 可灵 / 通义万相**：直接贴中文提示词
- **Midjourney**：用英文提示词，结尾可加 `--style raw` 提升写实感
- 生成后统一导出为 `.jpg`，文件名与上面完全一致（区分大小写），放入 `public/images/`
