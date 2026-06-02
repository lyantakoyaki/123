import React, { useState, useEffect, useRef } from "react";
import { playSound } from "../utils/synth";

interface LogLine {
  text: string;
  type: "input" | "output" | "error" | "ascii";
}

const MEM_ASCII_FISH = `
       _ . - - - . _
   . '  _ _ _ _ _ _   ' .
 /   /             \\     \\
|   |   ( ) _ ( )   |     |
|   |       _       |     |
 \\   \\     (_)     /     /
   ' .  _ _ _ _ _  ' .
       ' - - - - - '
     [ LIQUID SPHERE ]
`;

export default function RetroCmdPrompt() {
  const [history, setHistory] = useState<LogLine[]>([
    { text: "DREAM_OS [Version 1.99.2000]", type: "output" },
    { text: "(C) Copyright Microsoft Corp 1981-1999.", type: "output" },
    { text: "拨号握手协议联通... 千禧星体雷达联通就绪。", type: "output" },
    { text: "输入 'help' 获取所有支持的秘密指令。", type: "output" },
    { text: "", type: "output" },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isMatrixMode, setIsMatrixMode] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history, isMatrixMode]);

  // Matrix code rain generator
  useEffect(() => {
    if (!isMatrixMode) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = canvas.width = canvas.parentElement?.clientWidth || 400;
    let height = canvas.height = canvas.parentElement?.clientHeight || 250;

    const chars = "梦境0101Y2KBUGTRANS-MATRIX-CRT-ORB-FLOW-LIQUID-GLITCH-WAVE-1999".split("");
    const fontSize = 12;
    const columns = Math.floor(width / fontSize);
    const drops = Array(columns).fill(1);

    const draw = () => {
      ctx.fillStyle = "rgba(0, 0, 0, 0.08)";
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = "#3af514";
      ctx.font = `${fontSize}px var(--font-terminal)`;

      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    const interval = setInterval(draw, 33);
    return () => clearInterval(interval);
  }, [isMatrixMode]);

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    playSound("click");
    const cmd = inputValue.trim().toLowerCase();
    const newLines: LogLine[] = [{ text: `A:\\DREAMCORE> ${inputValue}`, type: "input" }];

    if (isMatrixMode) {
      // Exit matrix mode on key stroke
      setIsMatrixMode(false);
      setInputValue("");
      setHistory((prev) => [...prev, { text: "Code rain trace disconnected.", type: "output" }]);
      return;
    }

    switch (cmd) {
      case "help":
        newLines.push({ text: "=========================================", type: "output" });
        newLines.push({ text: "DREAMCORE-DOS 指令支持列表:", type: "output" });
        newLines.push({ text: "  help      - 显示本帮助信息汇总面", type: "output" });
        newLines.push({ text: "  sysinfo   - 唤醒1999年微星电脑硬件底层规格", type: "output" });
        newLines.push({ text: "  matrix    - 进入沉浸式低保真代码扫描雨(按任意键退出)", type: "output" });
        newLines.push({ text: "  date      - 查看千禧倒计时与时间虫害检测", type: "output" });
        newLines.push({ text: "  dream     - 自解压缩并读取随机梦核ASCII图腾", type: "output" });
        newLines.push({ text: "  glitch    - 电离激发：CRT偏转线圈瞬间测试", type: "output" });
        newLines.push({ text: "  y2k2000   - 🚨 解锁时空粒子：释放千禧复古像素泡泡", type: "output" });
        newLines.push({ text: "  clear     - 擦除由于系统电荷导致的堆积溢出文字", type: "output" });
        newLines.push({ text: "=========================================", type: "output" });
        break;

      case "sysinfo":
        newLines.push({ text: "-----------------------------------------", type: "output" });
        newLines.push({ text: "DREAM_OS V1.0 - HARDWARE DIAGNOSTICS:", type: "output" });
        newLines.push({ text: "  CPU: Intel Pentium III Processor @ 450MHz", type: "output" });
        newLines.push({ text: "  MEMORY: 64.0 MB SDRAM PC-100 Synchronous", type: "output" });
        newLines.push({ text: "  SOUND: Sound Blaster 16 Audio System (Synthesized)", type: "output" });
        newLines.push({ text: "  VIDEO: 3dfx Voodoo3 3000 AGP Accelerator 16MB SGRAM", type: "output" });
        newLines.push({ text: "  MONITOR: Sony CPD-G200 17\" CRT Monitor (96Hz)", type: "output" });
        newLines.push({ text: "  DIAL-UP: U.S. Robotics 56K Faxmodem V.90 Standard", type: "output" });
        newLines.push({ text: "-----------------------------------------", type: "output" });
        playSound("success");
        break;

      case "matrix":
        setIsMatrixMode(true);
        setInputValue("");
        return;

      case "date": {
        const timeStr = new Date().toLocaleString();
        newLines.push({ text: `【当前时空线】: ${timeStr}`, type: "output" });
        newLines.push({ text: "【Y2K危机判定】: 活跃中 (ACTIVE).", type: "output" });
        newLines.push({ text: "时钟振荡器受到模拟扫描线磁场干扰。系统可能在2000年到来时出现重合态梦境。", type: "output" });
        break;
      }

      case "dream":
        newLines.push({ text: MEM_ASCII_FISH, type: "ascii" });
        newLines.push({ text: "「它在一块1.44M软盘中沉睡了数纪元，在你的敲击下醒来。」", type: "output" });
        playSound("open");
        break;

      case "glitch":
        playSound("error");
        newLines.push({ text: "⚡⚡ [CRT WARNING: COIL MAGNETIC OVERLOAD] ⚡⚡", type: "error" });
        newLines.push({ text: "荧光粉由于模拟静电触发剧烈振荡。电子枪重新校正中...", type: "error" });
        
        // Trigger a temporary visual shaking on the whole screen!
        const body = document.getElementById("root");
        if (body) {
          body.classList.add("animate-bounce");
          setTimeout(() => body.classList.remove("animate-bounce"), 800);
        }
        break;

      case "y2k2000":
        playSound("success");
        newLines.push({ text: "=========================================", type: "ascii" });
        newLines.push({ text: "⚠️ 【Y2K 像素离子屏障已被打破！】 ⚠️", type: "error" });
        newLines.push({ text: "拨号服务器握手成功，正在解压千禧像素气泡沉淀物...", type: "output" });
        newLines.push({ text: "警告: 2000年跨时空像素汽水正在源源不断地从软驱中溢出！", type: "output" });
        newLines.push({ text: "时空连续体自稳定协议开启，倒计时: 10.00 SEC.", type: "output" });
        newLines.push({ text: "=========================================", type: "ascii" });
        
        // Dispatch the global custom event
        window.dispatchEvent(new CustomEvent("y2k2000-easter-egg"));
        break;

      case "clear":
        setHistory([]);
        setInputValue("");
        return;

      default:
        newLines.push({ text: `❌ Bad command: '${cmd}'.`, type: "error" });
        newLines.push({ text: "在1999年的软驱字典里未能搜寻到这条口令，输入 'help' 获取指引。", type: "output" });
        playSound("error");
    }

    setHistory((prev) => [...prev, ...newLines, { text: "", type: "output" }]);
    setInputValue("");
  };

  return (
    <div className="flex flex-col h-full bg-black text-[#3af514] font-terminal text-lg selection:bg-green-900 selection:text-white p-3 relative select-text overflow-hidden">
      
      {isMatrixMode ? (
        <div className="absolute inset-0 z-10 cursor-pointer" onClick={() => setIsMatrixMode(false)}>
          <canvas ref={canvasRef} className="w-full h-full block" />
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 text-xs font-mono text-[#3af514]/60 bg-black/80 px-2 py-1 border border-[#3af514]/30 rounded tracking-widest animate-pulse select-none">
            [ MATRIX RAIN - CLICK ANYWHERE TO CLOSE ]
          </div>
        </div>
      ) : null}

      {/* Standard Terminal Sandbox logs list */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-auto space-y-1 scrollbar-none max-h-full"
      >
        {history.map((line, idx) => {
          let colorClass = "text-[#3af514]";
          if (line.type === "input") colorClass = "text-white font-semibold";
          if (line.type === "error") colorClass = "text-red-500 font-bold";
          if (line.type === "ascii") colorClass = "text-[#00ffff] leading-tight font-mono text-sm";

          return (
            <div key={idx} className={`${colorClass} whitespace-pre-wrap break-all leading-normal`}>
              {line.text}
            </div>
          );
        })}
      </div>

      {/* Bottom Command Bar Form */}
      <form onSubmit={handleCommandSubmit} className="flex gap-1 border-t border-green-900/35 pt-2 mt-2 bg-black">
        <span className="text-white shrink-0">A:\DREAMCORE&gt;</span>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder={isMatrixMode ? "Press enter to exit Matrix mode" : "Type command here..."}
          className="flex-1 bg-transparent border-none outline-none focus:ring-0 text-[#3af514] font-terminal text-lg p-0"
          autoFocus
        />
        <span className="w-1.5 h-4 bg-[#3af514] glitch-cursor animate-pulse self-center shrink-0" />
      </form>
    </div>
  );
}
