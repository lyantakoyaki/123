import React, { useState } from "react";
import { playSound } from "../utils/synth";
import { Sparkles, RefreshCw, HelpCircle, Compass, Zap, HelpCircle as HelpIcon } from "lucide-react";

interface TarotCardDef {
  id: string;
  name: string;
  engName: string;
  cyberTitle: string;
  sigil: string;
  element: string;
  color: string;
  primaryBg: string;
  uprightMeaning: string;
  reversedMeaning: string;
  philosophy: string;
}

// 17 custom-crafted Y2K-cyberpunk and Dreamcore themed Arcana Tarot Cards
const RETRO_ARCANA_DECK: TarotCardDef[] = [
  {
    id: "debugger",
    name: "愚者",
    engName: "The Fool",
    cyberTitle: "【 0. 寻真除错者 Debugger 】",
    sigil: "🧩",
    element: "空气 / Ether-NET",
    color: "from-amber-400 to-yellow-300",
    primaryBg: "bg-amber-950/40 text-amber-100",
    uprightMeaning: "开启全新零错误进程、盲目却纯净的无限探索。无视堆栈溢出，怀抱对千禧年完美的憧憬起步。",
    reversedMeaning: "草率的初始化语句、潜在越界错误。无视核心错误警告，任性执行不完整分支，陷入阻塞状态。",
    philosophy: "‘每一行未被注释的首段代码，都是写给时间星宿的懵懂情书。’"
  },
  {
    id: "magician",
    name: "魔术师",
    engName: "The Magician",
    cyberTitle: "【 I. 核心编译师 Core Writer 】",
    sigil: "🔮",
    element: "元素 / 硬件寄存器",
    color: "from-sky-500 to-indigo-500",
    primaryBg: "bg-slate-900/50 text-sky-100",
    uprightMeaning: "完美调度数据流与外部接口。技术元素（内存、磁盘、宽带、指令）高度和谐共振，万物皆可重构。",
    reversedMeaning: "编译连接器断开、无效指针引用。拥有技术却流于表象的操守，虚假的网络延迟假象，能量泄露。",
    philosophy: "‘汇编语言是泥土，而指令集是赋予粘土生命的赛博密咒。’"
  },
  {
    id: "high_priestess",
    name: "女祭司",
    engName: "The High Priestess",
    cyberTitle: "【 II. 隐藏数据库 Database Schema 】",
    sigil: "🗄️",
    element: "静默 / 缓存区",
    color: "from-purple-500 to-indigo-400",
    primaryBg: "bg-purple-950/40 text-purple-100",
    uprightMeaning: "直觉与静默缓冲区。只读数据权限解开，潜意识的核心备份在夜深时刻被解压缩，揭示隐藏的命运外键。",
    reversedMeaning: "内部数据库泄露、数据脏读。直觉受到嘈杂的广播包干扰，存储状态失效，系统信任机制受损。",
    philosophy: "‘最好的数据，是那些静静流淌在静默冷备份里、永不被检索的永恒记忆。’"
  },
  {
    id: "empress",
    name: "女皇",
    engName: "The Empress",
    cyberTitle: "【 III. 主控操作系统 Windows.sys 】",
    sigil: "👑",
    element: "丰饶 / 界面呈现",
    color: "from-emerald-500 to-teal-400",
    primaryBg: "bg-emerald-950/40 text-emerald-100",
    uprightMeaning: "丰盈饱满的界面排版、系统资源的充沛配置。创意和生产力高速渲染，宛如春草般繁盛扩散的流体质感。",
    reversedMeaning: "系统过载、桌面溢出、内存碎片化导致流动受阻。空有一副华美外表，核心内核却缺乏实质指令支撑。",
    philosophy: "‘在流动的Frutiger Aero绿荫之下，每一滴荧光液体都在孕育数字的明天。’"
  },
  {
    id: "emperor",
    name: "皇帝",
    engName: "The Emperor",
    cyberTitle: "【 IV. CPU时序芯片 Intel inside 】",
    sigil: "⚙️",
    element: "秩序 / 微架构",
    color: "from-red-500 to-orange-500",
    primaryBg: "bg-rose-950/40 text-rose-100",
    uprightMeaning: "强横的微时钟控制。自上而下的绝对权威、高锁频的执行能力、完美保障千禧危机中局域网的坚冰稳固。",
    reversedMeaning: "时钟信号电平漂移、频率失控导致芯片发热。严苛而不理智的进程强杀，阻碍自由数据流通。",
    philosophy: "‘秩序并非扼杀混沌，而是将杂乱的宇宙噪声驯化为 2.4GHz 的和谐振荡。’"
  },
  {
    id: "lovers",
    name: "恋人",
    engName: "The Lovers",
    cyberTitle: "【 VI. 光纤对称握手 Symmetrical Sync 】",
    sigil: "🔌",
    element: "引力 / 光电共振",
    color: "from-pink-500 to-rose-450",
    primaryBg: "bg-pink-950/40 text-pink-100",
    uprightMeaning: "极高纯度的信号传输。无损全双工传输，心灵和包握手100%成功，抛弃多余冗余校验，直接融为一体。",
    reversedMeaning: "网络不匹配、单向阻抗失真。握手握手超时，频繁重发心跳包，通讯流里充满了孤独的寂静应答。",
    philosophy: "‘两颗电荷穿越千万条同轴电缆而最终相撞，这种概率不叫随机，叫连接。’"
  },
  {
    id: "chariot",
    name: "战车",
    engName: "The Chariot",
    cyberTitle: "【 VII. GPU几何加速渲染器 Accelerated 】",
    sigil: "🚀",
    element: "动能 / 矢量运动",
    color: "from-cyan-500 to-blue-500",
    primaryBg: "bg-cyan-950/40 text-cyan-100",
    uprightMeaning: "强烈的意志驱使硬件光栅化，飞速渲染前进。在面临千禧危机或硬件断代时，凭借极高帧率实现暴力突破。",
    reversedMeaning: "显卡显存溢出、渲染管道锁住、偏离预定路径。毫无目的的矢量移动，方向虽然迅捷但失去坐标参照。",
    philosophy: "‘只要引擎的主频还剩一点余热，光影的长焦就绝不能停止对终点的扫描。’"
  },
  {
    id: "hermit",
    name: "隐士",
    engName: "The Hermit",
    cyberTitle: "【 IX. 离线沙盒 Offline Cache 】",
    sigil: "🕯️",
    element: "冥想 / 深层寻迹",
    color: "from-amber-600 to-amber-500",
    primaryBg: "bg-amber-950/40 text-amber-100",
    uprightMeaning: "自我隔离调试，离线状态下的深刻自省。对内部历史包进行单步诊断，不被外部吵闹的多播网络所惊扰。",
    reversedMeaning: "陷入无限死循环的内部逻辑。与外网脱节导致版本滞后，拒绝接受新的指令包，思维自我禁锢。",
    philosophy: "‘断开网线，你才能听清主机箱温热的电风扇里，正低吟着最古老的千禧预言。’"
  },
  {
    id: "wheel",
    name: "命运之轮",
    engName: "Wheel of Fortune",
    cyberTitle: "【 X. 伪随机数种子 Randomizing 】",
    sigil: "🎲",
    element: "涨落 / 系统熵增",
    color: "from-violet-500 to-fuchsia-500",
    primaryBg: "bg-violet-950/40 text-violet-100",
    uprightMeaning: "时代浪潮的大版本重绘，顺应数字因果律。意外的数据输入带来命运轨迹的正向偏置，开启隐藏进程。",
    reversedMeaning: "变量反复溢出，周期性的负反馈锁死。随机算法陷入周期性假随机，运气暂时在死区波动。",
    philosophy: "‘在宏大的时间调度模型前，哪怕是一连串的Null值，也是齿轮精密旋转的侧写。’"
  },
  {
    id: "justice",
    name: "正义",
    engName: "Justice",
    cyberTitle: "【 XI. 布尔对比逻辑门 Boolean Gate 】",
    sigil: "⚖️",
    element: "均衡 / 判定验证",
    color: "from-blue-600 to-emerald-500",
    primaryBg: "bg-blue-950/40 text-blue-100",
    uprightMeaning: "精准对称，没有半点主观温存的极客真值。善恶有因，逻辑检查全数通过，做出最冷静理性的抉择。",
    reversedMeaning: "偏见参数介入测试。代码不均衡导致的严重内存泄露，指责分配不均，被不公正的代码规范束缚。",
    philosophy: "‘在1与0的冷酷电平中，世界没有模糊的让步，是非曲直，唯有一条真值条件。’"
  },
  {
    id: "hanged_man",
    name: "倒吊人",
    engName: "The Hanged Man",
    cyberTitle: "【 XII. 待定回调 Promise Pending 】",
    sigil: "⏳",
    element: "水 / 管道等待",
    color: "from-orange-400 to-red-400",
    primaryBg: "bg-amber-950/40 text-amber-100",
    uprightMeaning: "以牺牲执行事件为代价去置换异步数据。忍耐等待Promise.resolve()的洗涤，换个视角研究底层源码。",
    reversedMeaning: "因等待超时而被迫挂起。迟迟得不到硬件应答导致的系统假死，无谓的执着和单相思，资源被闲置耗尽。",
    philosophy: "‘悬挂是为了等待最恰当的心跳脉冲，当回调触发，我的整个世界都将颠倒重构。’"
  },
  {
    id: "death",
    name: "死神",
    engName: "Death",
    cyberTitle: "【 XIII. 内存强杀垃圾回收 Force GC 】",
    sigil: "💀",
    element: "转化 / 系统重启",
    color: "from-zinc-700 to-zinc-950",
    primaryBg: "bg-zinc-900/60 text-zinc-100",
    uprightMeaning: "彻底释放死锁的连接与僵尸进程。旧的变量彻底销毁，给千禧年后更宏阔、更新生之系统腾出洁净空间。",
    reversedMeaning: "垂死挣扎的低效进程，拒绝消亡。拖拉累赘，内存严重泄露，让系统整体状态在死亡的边缘痛苦煎熬。",
    philosophy: "‘没有旧文件的无情沉寂，就无法在千禧黎明到来时，写入最耀眼的新卷标。’"
  },
  {
    id: "tower",
    name: "高塔",
    engName: "The Tower",
    cyberTitle: "【 XVI. 异常蓝屏崩溃 BSOD Critical 】",
    sigil: "💥",
    element: "雷电 / 系统灾难",
    color: "from-rose-600 to-purple-800",
    primaryBg: "bg-red-950/40 text-red-100",
    uprightMeaning: "意料之外的毁灭，长久隐藏的底层架构漏洞瞬间坍塌。蓝屏代码赫然惊醒幻梦，但也砸碎了虚妄的安全幻觉。",
    reversedMeaning: "侥幸未崩溃却摇摇欲坠。勉强打上了临时热补丁，假装一切正常，实际上结构深处早已积重难返。",
    philosophy: "‘蓝屏是写给硬件最深切的叹息，但也唯有粉碎，才能解脱伪饰的完美假象。’"
  },
  {
    id: "star",
    name: "星星",
    engName: "The Star",
    cyberTitle: "【 XVII. CRT荧光粉微晕 Pixels Bloom 】",
    sigil: "✨",
    element: "星宿 / 荧光散发",
    color: "from-cyan-400 to-sky-300",
    primaryBg: "bg-[#0b2447]/60 text-cyan-200",
    uprightMeaning: "在黑暗和迷茫中望见微弱却坚定的荧光指引。前方的千禧之门重新浮现绿洲，灵感如数字雨般清甜滑落。",
    reversedMeaning: "视线被杂散的光辐射与伪光晕干扰，信心动摇。无法在斑驳的CRT扫描线中分辨出哪颗才是命运主星。",
    philosophy: "‘即使全网遭遇断电，在真空阴极管寂灭的余晖中，你依然是最美的一颗荧光斑点。’"
  },
  {
    id: "moon",
    name: "月亮",
    engName: "The Moon",
    cyberTitle: "【 XVIII. 伪局域网海市蜃楼 Mirage packet 】",
    sigil: "🌙",
    element: "幻像 / 偏频调制",
    color: "from-violet-600 to-fuchsia-600",
    primaryBg: "bg-purple-950/40 text-fuchsia-100",
    uprightMeaning: "深藏于心底的无端迷茫、虚假的伪包、梦核照片般的失焦恐慌。事情正处于加密包装中，充满未知与魅影。",
    reversedMeaning: "欺骗包被网络防火墙拦截。潜藏的暗黑溢出漏洞渐渐暴露在阳光之下，恐惧消弭，阴霾在解包中散去。",
    philosophy: "‘不要害怕深夜显像管里的沙沙声，那只是逝去的网页，在对孤寂的行者低声倾诉。’"
  },
  {
    id: "sun",
    name: "太阳",
    engName: "The Sun",
    cyberTitle: "【 XIX. 闪亮全通编译 Compile Complete 】",
    sigil: "☀️",
    element: "万物 / 能量溢出",
    color: "from-amber-500 to-rose-500",
    primaryBg: "bg-orange-950/45 text-orange-100",
    uprightMeaning: "千真万确的极高共鸣！无警告、无错误、全网编译成功！耀眼的阳光洒在软驱机盖上，前途一片全白坦途。",
    reversedMeaning: "短暂性局部温漂，虽有小问题但不掩大局。编译成功但有些微的UI瑕疵，能量充沛只是需要微微校准。",
    philosophy: "‘当绿色的SUCCESS编译提示亮起，整个数字星系都将为你献上闪光的赞歌。’"
  },
  {
    id: "world",
    name: "世界",
    engName: "The World",
    cyberTitle: "【 XXI. 全球节点融网 Global Mesh 】",
    sigil: "🌍",
    element: "空 / 全域闭环",
    color: "from-sky-500 via-pink-400 to-indigo-500",
    primaryBg: "bg-blue-950/50 text-sky-100",
    uprightMeaning: "完美的一千零二十四位非对称密钥闭环。时空数据通道全然疏通，网络连通率达致完美的100%，荣光重现。",
    reversedMeaning: "最后一块节点拼图在延迟中未能加载。系统接近无限完美但仍有最后的遗失链，处于破茧而出的临界状态。",
    philosophy: "‘当全球的包总归于同一个梦核环网，你我便在无尽的寻址波里达成了永恒。’"
  }
];

interface DrawnCard {
  def: TarotCardDef;
  isReversed: boolean;
  positionName: string; // 过去, 现在, 未来
  flipped: boolean;
}

export default function CyberDivination() {
  const [question, setQuestion] = useState("");
  const [isReady, setIsReady] = useState(false);
  const [drawnCards, setDrawnCards] = useState<DrawnCard[]>([]);
  const [isShuffling, setIsShuffling] = useState(false);
  const [showDecoding, setShowDecoding] = useState(false);
  const [decodingProgress, setDecodingProgress] = useState(0);
  const [readingText, setReadingText] = useState("");
  const [luckScore, setLuckScore] = useState(0);

  // Initialize of cybernetic matrix shuffle
  const handleDivinationStart = () => {
    if (isShuffling) return;
    playSound("dialup");
    setIsShuffling(true);
    setIsReady(false);
    setShowDecoding(false);
    setReadingText("");
    
    setTimeout(() => {
      // Pick 3 unique cards
      const shuffled = [...RETRO_ARCANA_DECK].sort(() => Math.random() - 0.5);
      const chosen = shuffled.slice(0, 3);
      
      const positions = ["过去 / Cause", "现在 / State", "未来 / Destine"];
      const readyToDraw: DrawnCard[] = chosen.map((card, idx) => ({
        def: card,
        isReversed: Math.random() < 0.35, // 35% chance to be reversed
        positionName: positions[idx],
        flipped: false
      }));

      setDrawnCards(readyToDraw);
      setIsShuffling(false);
      setIsReady(true);
      playSound("success");
    }, 1500);
  };

  const flipCard = (index: number) => {
    if (!isReady || drawnCards[index].flipped) return;
    
    playSound("draw");
    setDrawnCards((prev) =>
      prev.map((card, idx) => (idx === index ? { ...card, flipped: true } : card))
    );

    // If all flipped, launch the cosmic space-time decoder
    const updatedCards = [...drawnCards];
    updatedCards[index].flipped = true;
    
    if (updatedCards.every(c => c.flipped)) {
      triggerDecoder(updatedCards);
    }
  };

  // Decode the combination, generate beautiful cyberpunk text
  const triggerDecoder = (cards: DrawnCard[]) => {
    setShowDecoding(true);
    setDecodingProgress(0);
    
    // Calculate a unique harmonic score based on card identities and positions
    let score = 50;
    cards.forEach(c => {
      score += c.isReversed ? -12 : 16;
      if (c.def.id === "sun" || c.def.id === "world" || c.def.id === "star") score += 10;
      if (c.def.id === "tower" || c.def.id === "death") score -= 8;
    });
    score = Math.max(8, Math.min(99, score + Math.floor(Math.random() * 9)));
    setLuckScore(score);

    // Simulate matrix typing decoding intervals
    const interval = setInterval(() => {
      setDecodingProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          generateSyntheticReport(cards, score);
          return 100;
        }
        return prev + 10;
      });
    }, 150);
  };

  const generateSyntheticReport = (cards: DrawnCard[], score: number) => {
    const q = question.trim() ? `「${question}」` : "「千禧年局域网中我的命运波粒共振」";
    const [c1, c2, c3] = cards;

    const summaryPhrase = 
      score > 75 ? "【千禧系统极高稳相振荡：代码全通，吉星高照】" :
      score > 50 ? "【流体质感温跃层中度平衡：信号良好，探索前行】" :
      score > 30 ? "【阴极射线管发生温漂色差：谨慎校准，避免死锁】" :
      "【异常中断报警：底层架构断代，建议优雅降级】";

    const report = `【2000年跨越之宿命解码报告】
关于你的求索问题: ${q}

⚛️ 命运矩阵系统谐振度（吉凶率）: ${score}%

[1] 起因节点 ➔ ${c1.positionName}: ${c1.def.cyberTitle} (${c1.isReversed ? "逆位 ▽" : "正位 △"})
  ↳ 时空网络痕迹: ${c1.isReversed ? c1.def.reversedMeaning : c1.def.uprightMeaning}

[2] 现状线程 ➔ ${c2.positionName}: ${c2.def.cyberTitle} (${c2.isReversed ? "逆位 ▽" : "正位 △"})
  ↳ 当前粒子组态: ${c2.isReversed ? c2.def.reversedMeaning : c2.def.uprightMeaning}

[3] 终局出口 ➔ ${c3.positionName}: ${c3.def.cyberTitle} (${c3.isReversed ? "逆位 ▽" : "正位 △"})
  ↳ 递归预测产物: ${c3.isReversed ? c3.def.reversedMeaning : c3.def.uprightMeaning}

✨ 系统智能决策解码:
本处求索的最终量子归宿揭示了${summaryPhrase}。
过去，你处于 ${c1.def.name} 的机制中，它的底蕴哲学是：${c1.def.philosophy}。而此刻，${c2.def.name} 提示你数据线程正在重排，这是一种${c2.isReversed ? "受限的波动" : "自由的倾注"}。
通往未来，${c3.isReversed ? "虽然面临变量漂移的异常值，但" : "只要坚持原生的协议架构，"}${c3.def.name} 将引领你完成完美的垃圾回收和内存整理。不必在千禧虫危机前慌张，命运的冷备份，早已在更高维的双核网络中写下了你的完美编译脚本！`;

    setReadingText(report);
    playSound("success");
  };

  return (
    <div className="flex flex-col h-full bg-[#0a0f1d] text-slate-100 font-sans p-4.5 overflow-y-auto selection:bg-cyan-500/30">
      
      {/* Title banner */}
      <div className="flex flex-col border border-cyan-500/25 bg-cyan-950/20 p-2.5 rounded-xl text-center shadow-[0_0_15px_rgba(6,182,212,0.15)] mb-4">
        <div className="flex items-center justify-center gap-1.5">
          <Sparkles className="text-cyan-400 shrink-0 animate-spin [animation-duration:8s]" size={15} />
          <h2 className="text-sm font-black text-cyan-400 tracking-wide font-mono select-none">
            🌌 阿卡纳时空星象仪 / CYBER TAROT ORACLE
          </h2>
          <Sparkles className="text-pink-400 shrink-0" size={15} />
        </div>
        <p className="text-[10px] text-cyan-200/60 font-mono mt-1">
          - MODEL 1999.WAV // DECISION TRINITY OF Y2K COSMOS -
        </p>
      </div>

      {/* Concentrate prompt */}
      <div className="flex flex-col gap-2.5 mb-5 bg-slate-900/60 border border-slate-800 p-3 rounded-xl">
        <label className="text-[11px] font-mono font-bold text-pink-400 tracking-wider uppercase flex items-center gap-1.5">
          <Compass size={12} className="animate-pulse" />
          <span>输入量子探针问题 (心中默念求索，输入后发射)：</span>
        </label>
        
        <div className="flex gap-2">
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="例如：我能在千禧梦境找回逝去的数据包吗？..."
            className="flex-1 bg-black/50 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-cyan-300 focus:outline-none focus:border-cyan-400 placeholder:text-slate-600 transition"
          />
          <button
            onClick={handleDivinationStart}
            disabled={isShuffling}
            className="aero-aqua-blue cursor-pointer whitespace-nowrap text-xs h-8.5 px-4 font-bold flex items-center gap-1.5 transition active:scale-95 disabled:opacity-50"
          >
            <RefreshCw size={12} className={isShuffling ? "animate-spin" : ""} />
            <span>{isShuffling ? "调制信噪中..." : "开启洗牌"}</span>
          </button>
        </div>
        <span className="text-[9px] text-slate-500 font-mono italic">
          * 提示: 不输入可直接开启通用的未来时空星象占卜。
        </span>
      </div>

      {/* Main card grid or initial state */}
      {!isReady && drawnCards.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center border-2 border-dashed border-slate-800 rounded-xl p-8 bg-black/20 my-2 select-none min-h-[180px]">
          <div className="w-12 h-12 rounded-full bg-slate-950 flex items-center justify-center border border-slate-800 text-pink-400 animate-bounce mb-3">
            <Zap size={22} className="animate-pulse text-indigo-400" />
          </div>
          <p className="text-xs text-slate-300 font-bold mb-1">
            「静心凝神，拨号电荷正在对齐」
          </p>
          <p className="text-[10.5px] text-slate-500 max-w-[280px] text-center leading-relaxed">
            点击上方<b>“开启洗牌”</b>，发射时空探针，从17张融合梦核、千禧硬件与古典阿卡纳能量的硅基卡牌中析出属于你的宿命纠缠。
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          
          {/* Card Slot grid with 3D Flip Effects */}
          <div className="grid grid-cols-3 gap-3.5 my-1">
            {drawnCards.map((card, idx) => (
              <div key={idx} className="flex flex-col items-center">
                {/* Visual slot indicator */}
                <span className="text-[9.5px] font-mono text-slate-500 uppercase tracking-widest font-black mb-2 flex items-center gap-1">
                  <span className="w-1 h-1 bg-cyan-400 rounded-full" />
                  {card.positionName}
                </span>

                {/* The 3D Flip Card */}
                <div 
                  onClick={() => flipCard(idx)}
                  className={`relative w-full aspect-[2/3.3] max-w-[130px] rounded-xl cursor-pointer ${
                    card.flipped ? "" : "hover:scale-103 active:scale-97"
                  } transition duration-300`}
                  style={{ perspective: "1000px" }}
                >
                  <div 
                    className="relative w-full h-full rounded-xl transition-all duration-700"
                    style={{
                      transformStyle: "preserve-3d",
                      transform: card.flipped ? "rotateY(180deg)" : "rotateY(0deg)"
                    }}
                  >
                    {/* BACK of Card (Holographic Cyber Scanline Back) */}
                    <div 
                      className="absolute inset-0 rounded-xl bg-gradient-to-tr from-[#111827] via-[#1e293b] to-[#042f2e] border-2 border-cyan-500/40 shadow-[0_4px_12px_rgba(6,182,212,0.25)] flex flex-col items-center justify-center p-2 text-center"
                      style={{ backfaceVisibility: "hidden" }}
                    >
                      {/* Grid background inside card back */}
                      <div className="absolute inset-0.5 rounded-l bg-[linear-gradient(rgba(18,16,16,0)_40%,rgba(6,182,212,0.06)_40%)] bg-[size:100%_4px] pointer-events-none" />
                      <div className="w-10 h-10 rounded-full border border-cyan-500/40 bg-cyan-950/40 flex items-center justify-center mb-1">
                        <span className="text-cyan-400 text-lg font-classic animate-pulse">🔮</span>
                      </div>
                      <span className="text-[8px] text-cyan-400/80 font-mono uppercase tracking-widest font-bold">
                        Y2K PROBE
                      </span>
                      <span className="text-[6.5px] text-slate-500 font-mono mt-0.5">
                        [ CLICK TO SPIN ]
                      </span>
                    </div>

                    {/* FRONT of Card (Holographic Reveal) */}
                    <div 
                      className={`absolute inset-0 rounded-xl bg-gradient-to-b ${card.def.primaryBg} border-2 border-slate-700 shadow-[0_8px_20px_rgba(0,0,0,0.5)] flex flex-col p-2 text-center justify-between`}
                      style={{ 
                        backfaceVisibility: "hidden", 
                        transform: "rotateY(180deg)" 
                      }}
                    >
                      {/* Position / direction header */}
                      <div className="flex items-center justify-between border-b border-white/10 pb-1">
                        <span className="text-[7.5px] font-bold uppercase tracking-wider text-cyan-300">
                          Arcana
                        </span>
                        <span className={`text-[7px] font-bold px-1 py-px rounded font-mono ${
                          card.isReversed ? "bg-rose-500/20 text-rose-300" : "bg-emerald-500/20 text-emerald-300"
                        }`}>
                          {card.isReversed ? "▽ REVERSED" : "△ UPRIGHT"}
                        </span>
                      </div>

                      {/* Card Symbol */}
                      <div className="flex-1 flex flex-col items-center justify-center py-2 relative">
                        <div className={`text-4xl filter drop-shadow-[0_0_8px_rgba(255,255,255,0.3)] animate-pulse ${
                          card.isReversed ? "rotate-180" : ""
                        }`}>
                          {card.def.sigil}
                        </div>
                        {/* Name panel overlay */}
                        <div className="mt-2.5">
                          <div className={`text-[11.5px] font-black tracking-wide bg-gradient-to-r ${card.def.color} bg-clip-text text-transparent`}>
                            {card.def.name}
                          </div>
                          <div className="text-[7px] font-mono uppercase text-slate-400">
                            {card.def.engName}
                          </div>
                        </div>
                      </div>

                      {/* Card meta data footer */}
                      <div className="border-t border-white/10 pt-1">
                        <span className="text-[7px] text-slate-400 font-mono block">
                          ELEMENT: {card.def.element}
                        </span>
                      </div>
                    </div>

                  </div>
                </div>

                {/* Micro hint after flipped */}
                {card.flipped && (
                  <span className="text-[9.5px] text-cyan-300 font-bold mt-1.5 opacity-90 text-center truncate w-full px-1">
                    {card.def.name} ({card.isReversed ? "逆" : "正"})
                  </span>
                )}
              </div>
            ))}
          </div>

          {/* Decoding Matrix state */}
          {showDecoding && (
            <div className="flex flex-col gap-3.5 border border-purple-500/25 bg-slate-950 p-4 rounded-xl shadow-lg relative my-1">
              {/* Matrix scan lines inside panel */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.12)_50%)] bg-[size:100%_4px] pointer-events-none rounded-xl" />
              
              <div className="flex items-center justify-between border-b border-purple-500/30 pb-2">
                <span className="text-[11px] font-mono text-purple-400 font-bold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded bg-purple-500 animate-ping shrink-0" />
                  🌌 千禧时空宿命星钟矩阵同步仪
                </span>
                <span className="text-[10px] text-purple-300/60 font-mono">
                  [ MATRIX_DECODE_SYNC ]
                </span>
              </div>

              {decodingProgress < 100 ? (
                <div className="py-4 flex flex-col gap-2">
                  <div className="flex justify-between text-[11px] font-mono text-slate-400">
                    <span>正在进行第3类密匙和宇宙背景噪声阻抗校验...</span>
                    <span>{decodingProgress}%</span>
                  </div>
                  {/* Progress bar */}
                  <div className="w-full h-3.5 bg-slate-900 border border-purple-500/30 rounded-full overflow-hidden p-0.5">
                    <div 
                      className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-400 rounded-full transition-all duration-150"
                      style={{ width: `${decodingProgress}%` }}
                    />
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-3.5">
                  {/* Luck score progress meter */}
                  <div className="flex items-center justify-between bg-purple-950/20 border border-purple-900/30 p-2.5 rounded-lg">
                    <div className="flex flex-col gap-0.5">
                      <span className="text-[10px] text-purple-400 font-mono font-bold">
                        SYSTEM_RESONANCE_HARMONICS (系统共振谐美)
                      </span>
                      <span className="text-[10.5px] text-slate-300">
                        该求索主题与千禧数字流路的契合状态
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-xl font-bold font-mono text-pink-400 drop-shadow-[0_0_6px_rgba(244,63,94,0.4)]">
                        {luckScore}%
                      </span>
                    </div>
                  </div>

                  {/* Elaborate text report */}
                  <div className="bg-black/40 border border-slate-800 p-3 rounded-lg text-xs leading-relaxed max-h-[260px] overflow-y-auto font-mono text-slate-200 whitespace-pre-wrap select-text selection:bg-purple-500/40">
                    {readingText || "报告数据提取中..."}
                  </div>

                  <div className="flex justify-end pt-1">
                    <button
                      onClick={handleDivinationStart}
                      className="cursor-pointer text-[10.5px] font-mono font-bold text-white bg-gradient-to-r from-purple-600 to-indigo-650 hover:brightness-110 active:scale-95 transition-all px-4 py-2 rounded-lg shadow-md"
                    >
                      重新抽取以调整脉冲轨迹 ↻
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
          
        </div>
      )}

      {/* Philosophy Footnote */}
      <div className="text-center font-mono text-[9px] text-slate-600 mt-auto pt-6 border-t border-slate-850 select-none">
        * CHALDEA ENGINE CO-ORDINATOR // COMPLETED ON DELPHI_NET v1.99.2000 *
      </div>

    </div>
  );
}
