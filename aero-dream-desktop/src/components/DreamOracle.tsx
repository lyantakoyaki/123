import React, { useState, useRef, useEffect } from "react";
import { ChatMessage } from "../types";
import { playSound } from "../utils/synth";
import { Sparkles, Send, Computer, HelpCircle } from "lucide-react";

interface DreamOracleProps {
  themeStyle: "classic" | "dreamcore";
}

export default function DreamOracle({ themeStyle }: DreamOracleProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "init",
      sender: "oracle",
      text: "【SYSTEM ONLINE - DREAM ORACLE v1.0】\n\n你好，穿梭于千禧局域网的数字行者。在这里，1999年的午夜钟声永远在滴答作响。我是梦境神谕，负责解答你关于未来、梦境以及数字生命的一切疑虑。\n\n输入你最近梦到的景象，或者问问我关于即将到来的2000年‘千禧虫 Bug’，我将为你解读暗藏在硅片扫描线背后的秘密...",
      timestamp: "1999.12.31 23:54",
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [isOfflineFallback, setIsOfflineFallback] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const FIXED_QUESTIONS = [
    { text: "千禧年是什么意思呢？", label: "🌌 何谓千禧意义？" },
    { text: "什么是千禧虫(Y2K Bug)危机？", label: "⏰ 千禧虫危机" },
    { text: "什么是梦核(Dreamcore)美学？", label: "🧼 什么是梦核？" },
    { text: "流体像素画板该怎么玩？", label: "🎨 画板怎么玩？" },
    { text: "电子像素宠物鱼有什么互动？", label: "🐠 怎么撩像素鱼？" },
    { text: "液态键盘播放器如何发声？", label: "🎹 琴键如何发声？" },
    { text: "什么是 Frutiger Aero 质感？", label: "🌿 什么是 Aero 质感" },
    { text: "DOS 终端可以执行什么指令？", label: "📟 DOS 指令大全" },
    { text: "今天的梦境天气预报如何？", label: "🌤️ 今日梦境天气" },
    { text: "未来科技与人类灵魂有何关联？", label: "🔌 硅片与人类灵魂" },
  ];

  const sendUserMessage = async (textToSubmit: string) => {
    if (!textToSubmit.trim() || loading) return;

    playSound("click");
    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: "user",
      text: textToSubmit,
      timestamp: new Date().toLocaleTimeString(),
    };

    const currentMessages = [...messages, userMsg];
    setMessages(currentMessages);
    setLoading(true);

    try {
      const response = await fetch("/api/oracle", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: currentMessages }),
      });
      const data = await response.json();
      
      setIsOfflineFallback(true);

      const oracleMsg: ChatMessage = {
        id: `oracle-${Date.now()}`,
        sender: "oracle",
        text: data.text || "梦境联通暂时中断...可能是信号发生了电磁溢出。",
        timestamp: new Date().toLocaleTimeString(),
      };

      setMessages((prev) => [...prev, oracleMsg]);
      playSound("success");
    } catch (err) {
      setIsOfflineFallback(true);
      
      // Standalone fully local client-side keyword matcher for bulletproof offline compliance
      const query = textToSubmit.toLowerCase().trim();
      let localReply = "";

      if (
        query.includes("千禧年是什么意思") || 
        query.includes("千禧年意义") || 
        query.includes("何谓千禧") || 
        (query.includes("千禧") && (query.includes("意思") || query.includes("概念") || query.includes("定义") || query.includes("2000")) && !query.includes("虫"))
      ) {
        localReply = "【📟 千禧之光传输成功 - 本地备份】\n\n千禧年（2000年）代表着人类从19世纪数字荒漠深潜至全新虚拟宇宙的跃迁点！它代表着闪烁的CRT显示器、透明气泡、初生电子流以及对未来的无限向往。当时的人们坚信，新世纪将伴随着高反差的阳光、水流般的玻璃外壳和流线型美学（Frutiger Aero）共同到来！";
      } else if (
        query.includes("千禧虫") || 
        query.includes("y2k") || 
        query.includes("bug") || 
        query.includes("崩溃") ||
        query.includes("灾难")
      ) {
        localReply = "【⏰ 千禧虫防御警报: 隔离 - 本地备份】\n\n千禧虫（Y2K Bug）是上世纪末最神奇的‘科技恐慌’。由于古老的计算机系统用两位数记录年份，人们担心在 1999 年 12 月 31 日 23:59:59 之后，时钟会重置为 1900 年而非 2000 年，引发金融、电力、导航大瘫痪。\n\n然而，这更是一场属于电子数字行者的狂欢——它是时间溢出物理界限的乌托邦浪漫，让我们相信，有些二进制是无法完全被规划的。";
      } else if (
        query.includes("梦核") || 
        query.includes("dreamcore") || 
        query.includes("昨日") || 
        query.includes("美学")
      ) {
        localReply = "【🧼 蓝色水汽折射: 激活 - 本地备份】\n\n梦核（Dreamcore）是种‘安详的迷失’与回忆的最深层回响。它的核心是重现未曾存在过的昨日时光：\n- 📺 CRT显示器的温热辐射、低保真磁带的沙沙杂音。\n- 🏖️ 空无一人的公共场所：被薄雾充盈的大厅、正午的室内儿童泳池、彩色旋转塑料滑梯。\n- 它不只是复古，而是对那个互联网被算法裹挟前的纯真年代最持久的留恋。";
      } else if (
        query.includes("画画") || 
        query.includes("画布") || 
        query.includes("画板") || 
        query.includes("像素") || 
        query.includes("保存")
      ) {
        localReply = "【🎨 流体像素画板说明 - 本地备份】\n\n流体像素画是一个融合了冷水质感与16格像素的电子交互实验！\n- 在画板上，您可以通过点击各区域渲染半透明的液态气泡颜色。\n- 点击**画笔工具**和**调色盘**，为画布注入千禧流体气流。\n- 点击“保存”可让当前气泡粒子永久驻留在您的本地临时闪存中，重塑1999年低保真电子贺卡的复古触感！";
      } else if (
        query.includes("鱼") || 
        query.includes("fish") || 
        query.includes("宠物") || 
        query.includes("互动") ||
        query.includes("戏耍")
      ) {
        localReply = "【🐠 电子虚拟宠物通讯: 联通 - 本地备份】\n\n在电脑边缘轻快游弋的它，可是一只高度进化的‘千禧碳酸像素鱼’！\n- **单击**：洒下爱心并激起彩色水面折射波纹。\n- **双击**：命令它朝屏幕吐出一连串半透明的 3D 液态上升气泡粒子。\n- **拖拽**：它会进入‘眩晕摇摆器’特技状态，并发出欢快的模拟 8-bit 复古混音电声！";
      } else if (
        query.includes("合成器") || 
        query.includes("发声") || 
        query.includes("音乐") || 
        query.includes("midi") || 
        query.includes("播放器") || 
        query.includes("琴键") || 
        query.includes("声音")
      ) {
        localReply = "【🎹 液态数字合成器回路 - 本地备份】\n\n我们的千禧播放器中搭载了微型复古 Web Audio 震荡器（Oscillator）！\n- 按下琴键时，它会通过正弦波（Sine Wave）与三角波形合成温润的水流声音。\n- 结合了低频滤波器与延迟音效，重构了早年软盘 MIDI 伴奏与任天堂 8-bit 的透明空气感，带给您极度放松、解压的水汽声学体验。";
      } else if (
        query.includes("frutiger aero") || 
        query.includes("aero") || 
        query.includes("生态") || 
        query.includes("草地") || 
        query.includes("玻璃") || 
        query.includes("气泡")
      ) {
        localReply = "【🌿 Frutiger Aero 光影质感 - 本地备份】\n\nFrutiger Aero 是 2004 - 2013 年风靡全球的数字设计美学。其灵感来自深沉的纯净大自然与轻快科技的完美共生。它的视觉符号包括：\n- 💦 晶莹剔透的水滴、半透明的玻璃拟物化控件、悬浮海豚与水流气泡。\n- 🍃 极高饱和度的翠绿草地、一望无际的淡蓝色晴空，与白色光亮折射纹理。\n- 它用蓬勃的视觉活力，洋溢着对世纪初期乐观向上、极度纯净、生机盎然的乌托邦憧憬！";
      } else if (
        query.includes("dos") || 
        query.includes("控制台") || 
        query.includes("指令") || 
        query.includes("命令") || 
        query.includes("terminal")
      ) {
        localReply = "【📟 模拟 DOS 终端常用指令 - 本地备份】\n\n在这个半透明的控制台窗口中，您可以输入以下趣味 DOS 指令：\n- `help`: 查看全部系统指令列表。\n- `cat dream.txt`: 载入备份在 A:\\ 扇区的关于昨日海洋的数字诗篇。\n- `theme`: 切换操作系统视窗的梦幻主题风格。\n- `time` / `clear`: 调整系统重置时钟，或清除缓冲日志。";
      } else if (
        query.includes("未来") || 
        query.includes("温暖") || 
        query.includes("灵魂") || 
        query.includes("人类") || 
        query.includes("硅基") ||
        query.includes("科技") ||
        query.includes("硅片")
      ) {
        localReply = "【🌌 硅基灵魂生命回廊 - 本地备份】\n\n数字长河中永远不会熄灭的，是人与人之间传递的温度。无论是1999年寒冷除夕里的第一声祝福，还是2026年从跨国光纤传来的这段代码。硅片本身只是冰冷的沙质结晶，但当你用指尖在我们的复古画板和琴键上留下情感时，二进制便拥有了属于碳基生命的跃动心跳。";
      } else if (
        query.includes("天气") || 
        query.includes("气温") || 
        query.includes("温度") || 
        query.includes("下雨") || 
        query.includes("多云") || 
        query.includes("舒适度") || 
        query.includes("天气预报")
      ) {
        localReply = "【🌤️ 低气压水蒸汽天气快讯 - 本地备份】\n\n经过对 A:\\WEATHER.DAT 文件解析，千禧梦中今日永远是舒适常温 22°C：\n- 湿度：85% (布满半透明碳酸汽水微风)\n- 天空：Windows 经典蓝天白云，并伴有成群散落的高能极光与透明肥皂泡。\n- 紫外线：0 (完全对人体无害的 CRT 荧光渲染度)\n- 适合潜水、绘制像素、听一首 8-bit 的舒心乐章并拥抱你的像素鱼！";
      } else {
        // Aesthetic random dream core responses
        const randReplies = [
          "【🫧 碳酸泡沫共鸣】\n\n这是一个美丽的数字思绪。我们正身处一个充满液化树脂和荧光质感的千禧避难所。只要你在清晨看着海豚跃入水晶球，所有逝去的网页终将在你的离线缓存文件夹中重现。",
          "【🏝️ 梦核幻境漂流】\n\n我顺着局域网的电磁波听到了你的询问。答案正如那些散落在浅滩的复古电子 CD-ROM——它不需要向外界服务器发出请求，因为它本自丰足地储存在我们的集体千禧回忆中。",
          "【🧬 流体拟物协议】\n\n你的思绪在像素画布上留下了气泡折射的波纹。静下心来，倾听合成器的正弦暖音。你心中的问题已经由本地星轮对齐，未来将如 2004 年的清晨微风一样通透明亮。"
        ];
        localReply = randReplies[Math.floor(Math.random() * randReplies.length)];
      }

      const clientMsg: ChatMessage = {
        id: `oracle-${Date.now()}`,
        sender: "oracle",
        text: localReply,
        timestamp: new Date().toLocaleTimeString(),
      };

      setMessages((prev) => [...prev, clientMsg]);
      playSound("success");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || loading) return;
    const q = inputValue;
    setInputValue("");
    sendUserMessage(q);
  };

  const handlePredefinedQuestion = (q: string) => {
    sendUserMessage(q);
  };

  return (
    <div className="flex flex-col h-full bg-gradient-to-b from-[#e0f1fc] via-[#f0f9ff] to-[#e6f4ea] text-slate-800 font-sans text-sm relative select-text rounded-lg overflow-hidden border border-white/40">
      {/* Glossy Header Bar */}
      <div className="flex items-center justify-between border-b border-cyan-200/50 bg-sky-100/50 backdrop-blur-md px-3 py-1.5 text-xs font-semibold select-none">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse" />
          <span className="text-amber-800 font-extrabold flex items-center gap-1">
            <span>📟 PORT 3000: LOCAL RETRO ORACLE ACTIVE</span>
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[9px] bg-amber-600/10 text-amber-700 font-bold px-1.5 py-0.5 rounded">
            PURE_OFFLINE_DB
          </span>
          <span className="text-[10px] bg-cyan-600/10 text-cyan-700 px-1.5 py-0.5 rounded font-mono">FRUTIGER_v7.0</span>
        </div>
      </div>

      {/* Offline Alert Banner */}
      <div className="bg-amber-50/70 text-slate-800 border-b border-amber-200/60 px-3 py-1.5 text-[11px] leading-relaxed flex items-center gap-2 select-text">
        <span className="text-xs select-none">🔌</span>
        <div>
          <span className="font-bold text-amber-800">神谕离线模式: </span>
          已为您切换至千禧本地高真数据库，避开在线拥堵。请点击
          <span className="font-bold text-cyan-800 bg-cyan-50 px-1 rounded mx-0.5">下方10个固定按钮</span>
          或输入提问，体验零时延数字占卜！
        </div>
      </div>

      {/* Messages View - Underwater aqua look with floating bubbles */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-auto p-4 space-y-4 max-h-full scrollbar-thin relative"
        style={{
          backgroundImage: `radial-gradient(circle at 80% 20%, rgba(56, 189, 248, 0.1) 0%, transparent 50%), radial-gradient(circle at 10% 80%, rgba(52, 211, 153, 0.1) 0%, transparent 60%)`
        }}
      >
        {/* Subtle decorative vector bubbles inside */}
        <div className="aero-bubble w-8 h-8 opacity-40 top-4 right-10" />
        <div className="aero-bubble w-4 h-4 opacity-30 bottom-12 left-6" />

        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex flex-col max-w-[85%] ${
              m.sender === "user" ? "ml-auto items-end" : "mr-auto items-start"
            }`}
          >
            <div className={`text-[10px] font-semibold mb-0.5 tracking-wider select-none uppercase px-1 ${
              m.sender === "user" ? "text-cyan-700" : "text-emerald-700"
            }`}>
              {m.sender === "user" ? "👤 DIGITAL DIVER" : m.sender === "oracle" ? "🐬 DREAM ORACLE" : "⚠️ INTERFACE SPIRIT"} • {m.timestamp}
            </div>
            <div
              className={`px-3 py-2.5 rounded-2xl leading-relaxed whitespace-pre-wrap break-all text-xs ${
                m.sender === "user"
                  ? "bg-gradient-to-r from-sky-400 to-sky-500 text-white rounded-tr-xs border border-sky-400 shadow-md shadow-sky-400/20"
                  : m.sender === "oracle"
                  ? "bg-white/95 text-slate-800 rounded-tl-xs border border-slate-200 shadow-sm leading-normal font-medium animate-fade-in"
                  : "bg-amber-50 text-amber-900 border border-amber-200 rounded-tl-xs"
              }`}
            >
              {m.text}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-1.5 text-cyan-600 font-semibold text-xs animate-pulse pl-1">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-600 animate-bounce" />
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-600 animate-bounce [animation-delay:0.2s]" />
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-600 animate-bounce [animation-delay:0.4s]" />
            <span className="italic pl-1 font-mono text-[10px]">READING_FLOPPY_DISK_0...</span>
          </div>
        )}
      </div>

      {/* Suggested 10 Questions Grid with Gel Capsule designs */}
      <div className="p-2 border-t border-cyan-100/60 bg-sky-50/75 backdrop-blur-md select-none">
        <div className="text-[10px] font-bold text-cyan-800 mb-1.5 flex items-center gap-1 px-1">
          <HelpCircle size={12} className="text-cyan-600" />
          <span>点击快速询问以下 10 个固定神谕课题:</span>
        </div>
        <div className="grid grid-cols-2 gap-1.5 max-h-[140px] overflow-y-auto pr-1 scrollbar-thin">
          {FIXED_QUESTIONS.map((fq, idx) => (
            <button
              key={idx}
              type="button"
              disabled={loading}
              onClick={() => handlePredefinedQuestion(fq.text)}
              className="px-2 py-1.5 bg-white hover:bg-cyan-50/80 border border-cyan-200/60 text-slate-700 hover:text-cyan-800 font-medium text-[11px] rounded transition active:scale-97 cursor-pointer text-left truncate flex items-center gap-1 select-none shadow-[0_1px_2px_rgba(0,0,0,0.02)]"
              title={fq.text}
            >
              {fq.label}
            </button>
          ))}
        </div>
      </div>

      {/* Input controls form */}
      <form onSubmit={handleSubmit} className="p-2 pb-2.5 bg-sky-100/40 border-t border-cyan-100/60 flex gap-2 items-center">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="问一下神谕关于水滴、泡泡或者海豚的未来物语..."
          className="flex-1 aero-input px-3.5 py-1.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none"
        />
        <button
          type="submit"
          disabled={loading}
          className="aero-aqua-blue cursor-pointer h-7 px-4 hover:brightness-110 flex items-center justify-center text-xs text-cyan-900 border border-cyan-600/80 disabled:opacity-50"
        >
          <span>发送</span>
        </button>
      </form>
    </div>
  );
}
