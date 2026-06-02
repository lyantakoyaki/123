import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// REST API for Y2K Dream Oracle
app.post("/api/oracle", async (req, res) => {
  const { messages } = req.body;
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Invalid messages array" });
  }

  // Get the newest user message from the incoming array
  const lastUserMsg = [...messages].reverse().find((m: any) => m.sender === "user");
  const userQuery = (lastUserMsg?.text || "").toLowerCase().trim();

  let reply = "";
  let matched = true;

  // 10 Fixed Q&A topics and keywords
  if (
    userQuery.includes("千禧年是什么意思") || 
    userQuery.includes("千禧年意义") || 
    userQuery.includes("何谓千禧年") || 
    userQuery.includes("千禧年概念") ||
    (userQuery.includes("千禧") && (userQuery.includes("意思") || userQuery.includes("概念") || userQuery.includes("定义") || userQuery.includes("2000")) && !userQuery.includes("虫"))
  ) {
    reply = "【📟 千禧之光传输成功】\n\n千禧年（2000年）代表着人类从19世纪数字荒漠深潜至全新虚拟宇宙的跃迁点！它代表着闪烁的CRT显示器、透明气泡、初生电子流以及对未来的无限向往。当时的人们坚信，新世纪将伴随着高反差的阳光、水流般的玻璃外壳和流线型美学（Frutiger Aero）共同到来！";
  } else if (
    userQuery.includes("千禧虫") || 
    userQuery.includes("y2k") || 
    userQuery.includes("bug") || 
    userQuery.includes("崩溃") ||
    userQuery.includes("灾难")
  ) {
    reply = "【⏰ 千禧虫防御警报: 隔离】\n\n千禧虫（Y2K Bug）是上世纪末最神奇的‘科技恐慌’。由于古老的计算机系统用两位数记录年份，人们担心在 1999 年 12 月 31 日 23:59:59 之后，时钟会重置为 1900 年而非 2000 年，引发金融、电力、导航大瘫痪。\n\n然而，这更是一场属于电子数字行者的狂欢——它是时间溢出物理界限的乌托邦浪漫，让我们相信，有些二进制是无法完全被规划的。";
  } else if (
    userQuery.includes("梦核") || 
    userQuery.includes("dreamcore") || 
    userQuery.includes("昨日") || 
    userQuery.includes("美学")
  ) {
    reply = "【🧼 蓝色水汽折射: 激活】\n\n梦核（Dreamcore）是种‘安详的迷失’与回忆的最深层回响。它的核心是重现未曾存在过的昨日时光：\n- 📺 CRT显示器的温热辐射、低保真磁带的沙沙杂音。\n- 🏖️ 空无一人的公共场所：被薄雾充盈的大厅、正午的室内儿童泳池、彩色旋转塑料滑梯。\n- 它不只是复古，而是对那个互联网被算法裹挟前的纯真年代最持久的留恋。";
  } else if (
    userQuery.includes("画画") || 
    userQuery.includes("画布") || 
    userQuery.includes("画板") || 
    userQuery.includes("像素") || 
    userQuery.includes("保存")
  ) {
    reply = "【🎨 流体像素画板说明】\n\n流体像素画是一个融合了冷水质感与16格像素的电子交互实验！\n- 在画板上，您可以通过点击各区域渲染半透明的液态气泡颜色。\n- 点击**画笔工具**和**调色盘**，为画布注入千禧流体气流。\n- 点击“保存”可让当前气泡粒子永久驻留在您的本地临时闪存中，重塑1999年低保真电子贺卡的复古触感！";
  } else if (
    userQuery.includes("鱼") || 
    userQuery.includes("fish") || 
    userQuery.includes("宠物") || 
    userQuery.includes("互动") ||
    userQuery.includes("戏耍")
  ) {
    reply = "【🐠 电子虚拟宠物通讯: 联通】\n\n在电脑边缘轻快游弋的它，可是一只高度进化的‘千禧碳酸像素鱼’！\n- **单击**：洒下爱心并激起彩色水面折射波纹。\n- **双击**：命令它朝屏幕吐出一连串半透明的 3D 液态上升气泡粒子。\n- **拖拽**：它会进入‘眩晕摇摆器’特技状态，并发出欢快的模拟 8-bit 复古混音电声！";
  } else if (
    userQuery.includes("合成器") || 
    userQuery.includes("发声") || 
    userQuery.includes("音乐") || 
    userQuery.includes("midi") || 
    userQuery.includes("播放器") || 
    userQuery.includes("琴键") || 
    userQuery.includes("声音")
  ) {
    reply = "【🎹 液态数字合成器回路】\n\n我们的千禧播放器中搭载了微型复古 Web Audio 震荡器（Oscillator）！\n- 按下琴键时，它会通过正弦波（Sine Wave）与三角波形合成温润的水流声音。\n- 结合了低频滤波器与延迟音效，重构了早年软盘 MIDI 伴奏与任天堂 8-bit 的透明空气感，带给您极度放松、解压的水汽声学体验。";
  } else if (
    userQuery.includes("frutiger aero") || 
    userQuery.includes("aero") || 
    userQuery.includes("生态") || 
    userQuery.includes("草地") || 
    userQuery.includes("玻璃") || 
    userQuery.includes("气泡")
  ) {
    reply = "【🌿 Frutiger Aero 光影质感】\n\nFrutiger Aero 是 2004 - 2013 年风靡全球的数字设计美学。其灵感来自深沉的纯净大自然与轻快科技的完美共生。它的视觉符号包括：\n- 💦 晶莹剔透的水滴、半透明的玻璃拟物化控件、悬浮海豚与水流气泡。\n- 🍃 极高饱和度的翠绿草地、一望无际的淡蓝色晴空，与白色光亮折射纹理。\n- 它用蓬勃的视觉活力，洋溢着对世纪初期乐观向上、极度纯净、生机盎然的乌托邦憧憬！";
  } else if (
    userQuery.includes("dos") || 
    userQuery.includes("控制台") || 
    userQuery.includes("指令") || 
    userQuery.includes("命令") || 
    userQuery.includes("terminal")
  ) {
    reply = "【📟 模拟 DOS 终端常用指令】\n\n在这个半透明的控制台窗口中，您可以输入以下趣味 DOS 指令：\n- `help`: 查看全部系统指令列表。\n- `cat dream.txt`: 载入备份在 A:\\ 扇区的关于昨日海洋的数字诗篇。\n- `theme`: 切换操作系统视窗的梦幻主题风格。\n- `time` / `clear`: 调整系统重置时钟，或清除缓冲日志。";
  } else if (
    userQuery.includes("未来") || 
    userQuery.includes("温暖") || 
    userQuery.includes("灵魂") || 
    userQuery.includes("人类") || 
    userQuery.includes("硅基") ||
    userQuery.includes("科技") ||
    userQuery.includes("硅片")
  ) {
    reply = "【🌌 硅基灵魂生命回廊】\n\n数字长河中永远不会熄灭的，是人与人之间传递的温度。无论是1999年寒冷除夕里的第一声祝福，还是2026年从跨国光纤传来的这段代码。硅片本身只是冰冷的沙质结晶，但当你用指尖在我们的复古画板和琴键上留下情感时，二进制便拥有了属于碳基生命的跃动心跳。";
  } else if (
    userQuery.includes("天气") || 
    userQuery.includes("气温") || 
    userQuery.includes("温度") || 
    userQuery.includes("下雨") || 
    userQuery.includes("多云") || 
    userQuery.includes("舒适度") || 
    userQuery.includes("天气预报")
  ) {
    reply = "【🌤️ 低气压水蒸汽天气快讯】\n\n经过对 A:\\WEATHER.DAT 文件解析，千禧梦中今日永远是舒适常温 22°C：\n- 湿度：85% (布满半透明碳酸汽水微风)\n- 天空：Windows 经典蓝天白云，并伴有成群散落的高能极光与透明肥皂泡。\n- 紫外线：0 (完全对人体无害的 CRT 荧光渲染度)\n- 适合潜水、绘制像素、听一首 8-bit 的舒心乐章并拥抱你的像素鱼！";
  } else {
    matched = false;
    reply = "【📟 离线千禧神谕 - 提示】\n\n你好，数字行者！为了保证 100% 稳定运行并彻底摆脱在线网络服务限制，神谕系统目前处于纯净离线运作状态（网络无连接 🔌）。\n\n我只能对以下我们为您准备的【10个经典千禧主题】进行自适应关键词匹配解答。您可以直接点击上方的问答按钮，或者输入下方包含相应关键词的问题：\n\n1. 🌌 千禧年 (输入包含: 千禧年 / 2000年)\n2. ⏰ 千禧虫 (输入包含: 千禧虫 / Y2K / bug)\n3. 🧼 梦核 (输入包含: 梦核 / dreamcore / 美学)\n4. 🎨 像素画画 (输入包含: 像素 / 画画 / 画板 / 保存)\n5. 🐠 像素鱼 (输入包含: 像素鱼 / 宠物鱼 / fish)\n6. 🎹 播放器 (输入包含: 播放器 / 音乐 / 合成器 / midi)\n7. 🌿 Frutiger Aero (输入包含: Aero / 玻璃 / 气泡)\n8. 📟 DOS控制台 (输入包含: dos / 控制台 / 命令)\n9. 💡 未来与温暖 (输入包含: 未来 / 温暖 / 灵魂)\n10. 🌤️ 梦境天气 (输入包含: 天气 / 气温 / 温度)";
  }

  // Simulate atmospheric CRT response delay (shorter for responsive local replies!)
  await new Promise((resolve) => setTimeout(resolve, 350));
  return res.json({ text: reply, isLocalFallback: true, matched });
});

// Configure Vite or Static Assets based on Node Environment
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Dreamcore Server] running on http://localhost:${PORT}`);
  });
}

startServer();
