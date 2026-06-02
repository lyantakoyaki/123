import React, { useState, useEffect } from "react";
import { playSound } from "../utils/synth";
import { Folder, Image as ImageIcon, BookOpen, PenTool, Trash, Calendar } from "lucide-react";
import { DreamLog } from "../types";

// Paths to our pristine assets
import y2kWallpaper from "../assets/images/y2k_dreamcore_wallpaper_1780378255566.png";
import frutigerGlassOrb from "../assets/images/frutiger_aero_glass_orb_1780378275746.png";

const VAPORWAVE_WALLPAPER = `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1000' height='600' viewBox='0 0 1000 600'><defs><linearGradient id='sky' x1='0%25' y1='0%25' x2='0%25' y2='100%25'><stop offset='0%25' stop-color='%232d0b5a' /><stop offset='50%25' stop-color='%234c1d95' /><stop offset='100%25' stop-color='%23831843' /></linearGradient><linearGradient id='sun' x1='0%25' y1='0%25' x2='0%25' y2='100%25'><stop offset='0%25' stop-color='%23f43f5e' /><stop offset='50%25' stop-color='%23fb7185' /><stop offset='100%25' stop-color='%23fef08a' /></linearGradient><pattern id='grid' width='40' height='40' patternUnits='userSpaceOnUse'><path d='M 40 0 L 0 0 0 40' fill='none' stroke='%2306b6d4' stroke-width='1' stroke-opacity='0.25'/></pattern></defs><rect width='1000' height='600' fill='url(%23sky)' /><circle cx='500' cy='300' r='140' fill='url(%23sun)' /><rect x='350' y='270' width='300' height='4' fill='%234c1d95' /><rect x='350' y='290' width='300' height='6' fill='%234c1d95' /><rect x='350' y='312' width='300' height='10' fill='%234c1d95' /><rect x='350' y='338' width='300' height='15' fill='%234c1d95' /><rect x='350' y='370' width='300' height='22' fill='%23831843' /><rect x='0' y='400' width='1000' height='200' fill='%230f172a' opacity='0.85' /><rect x='0' y='400' width='1000' height='200' fill='url(%23grid)' opacity='0.6' /></svg>`;

const LIMINAL_WALLPAPER = `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1000' height='600' viewBox='0 0 1000 600'><defs><linearGradient id='liminalSky' x1='0%25' y1='0%25' x2='100%25' y2='100%25'><stop offset='0%25' stop-color='%231e1b4b' /><stop offset='40%25' stop-color='%23311042' /><stop offset='100%25' stop-color='%23d946ef' stop-opacity='0.6' /></linearGradient><linearGradient id='ground' x1='0%25' y1='0%25' x2='0%25' y2='100%25'><stop offset='0%25' stop-color='%23120b24' /><stop offset='100%25' stop-color='%23020005' /></linearGradient></defs><rect width='1000' height='600' fill='url(%23liminalSky)' /><circle cx='200' cy='180' r='80' fill='%23fef08a' opacity='0.15' filter='blur(20px)' /><circle cx='200' cy='180' r='45' fill='%23ffffff' opacity='0.9' /><rect x='120' y='350' width='40' height='250' fill='%231e1e38' opacity='0.8' /><rect x='180' y='420' width='50' height='180' fill='%2315152b' opacity='0.9' /><rect x='250' y='300' width='30' height='300' fill='%23111122' opacity='0.75' /><rect x='700' y='400' width='60' height='200' fill='%231e1e38' opacity='0.88' /><rect x='780' y='320' width='40' height='280' fill='%23111122' opacity='0.75' /><rect x='0' y='500' width='1000' height='100' fill='url(%23ground)' /><path d='M450 150 L450 170 M440 160 L460 160' stroke='%23fff' stroke-width='1.5' opacity='0.7'/><path d='M780 100 L780 120 M770 110 L790 110' stroke='%23fff' stroke-width='1.5' opacity='0.8'/><path d='M600 220 L600 230 M595 225 L605 225' stroke='%23fff' stroke-width='1' opacity='0.6'/></svg>`;

const RETRO_IMAGES = [
  { url: y2kWallpaper, name: "1999 Dreamcore Meadow", desc: "Classic meadows floating CRT monitor" },
  { url: frutigerGlassOrb, name: "2004 Liquid Glass Sphere", desc: "Glossy transparent fish sphere" },
  { url: VAPORWAVE_WALLPAPER, name: "2000 Vaporwave Twilight", desc: "Abstract dreamy neon columns" },
  { url: LIMINAL_WALLPAPER, name: "Weirdcore Liminal Suburb", desc: "A surreal purple sunset sky" }
];

interface GalleryProps {
  onSetWallpaper: (url: string) => void;
  themeStyle: "classic" | "dreamcore";
}

export default function RetroGalleryExplorer({ onSetWallpaper, themeStyle }: GalleryProps) {
  const [activeTab, setActiveTab] = useState<"explorer" | "wallpapers" | "notebook">("explorer");
  const [diaries, setDiaries] = useState<DreamLog[]>([
    {
      id: "diary-1",
      title: "关于1999年寒冬里的CRT荧光",
      content: "我梦见世界是一块巨大的主板，我们在铜线织成的铁轨上像微小的电荷一样狂奔。地平线是Windows 2000标志性的蓝绿色。当指针跳过12点时，天空浮现出了成千上万个彩色的糖果色iMac泡泡，温热的塑料机箱散发着松木和肥皂水的气味...",
      date: "1999.12.30",
      emotion: "surreal",
    },
    {
      id: "diary-2",
      title: "水晶喷泉里的数字海豚",
      content: "在清晨的Frutiger Aero玻璃温室里，我看着水滴顺着透明的软塑料管道滑下。喷泉中心喷吐着光滑、带着金属光泽的充气海豚。这个世界的数码感并不坚硬，它充满了高弹性的树脂、气泡，还有清澈、无边无际的微风。",
      date: "2004.05.12",
      emotion: "liquid",
    }
  ]);

  // Notebook Input Form State
  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");
  const [newEmotion, setNewEmotion] = useState("surreal");

  useEffect(() => {
    const saved = localStorage.getItem("dreamcore_diaries");
    if (saved) {
      try {
        setDiaries(JSON.parse(saved));
      } catch (err) {
        console.error("Failed to load diaries", err);
      }
    }
  }, []);

  const saveToLocalStorage = (list: DreamLog[]) => {
    localStorage.setItem("dreamcore_diaries", JSON.stringify(list));
  };

  const handleAddDiary = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;

    playSound("success");
    const fresh: DreamLog = {
      id: `diary-${Date.now()}`,
      title: newTitle.trim(),
      content: newContent.trim(),
      date: new Date().toLocaleDateString(),
      emotion: newEmotion,
    };

    const next = [fresh, ...diaries];
    setDiaries(next);
    saveToLocalStorage(next);

    // Reset fields
    setNewTitle("");
    setNewContent("");
    setNewEmotion("surreal");
  };

  const handleDeleteDiary = (id: string) => {
    playSound("close");
    const next = diaries.filter((d) => d.id !== id);
    setDiaries(next);
    saveToLocalStorage(next);
  };

  const changeWallpaper = (url: string) => {
    playSound("success");
    onSetWallpaper(url);
  };

  return (
    <div className="flex flex-col h-full bg-gradient-to-b from-sky-50 to-[#e0f1fc] text-slate-800 font-sans p-3 overflow-hidden justify-between leading-normal shrink-0 select-none rounded-xl">
      
      {/* Top Breadcrumb Navigation */}
      <div className="flex items-center gap-2 bg-white/70 backdrop-blur-md border border-white/50 p-1.5 mb-3 rounded-xl text-xs select-none shadow-sm shadow-cyan-100/10 justify-between">
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => { playSound("click"); setActiveTab("explorer"); }}
            className={`px-3.5 py-1.5 cursor-pointer font-sans rounded-full text-[11px] font-semibold transition active:scale-95 shadow-sm border ${
              activeTab === "explorer"
                ? "bg-gradient-to-r from-sky-400 to-sky-500 text-white border-sky-400 font-bold"
                : "bg-white hover:bg-sky-50 border-sky-100 text-sky-700"
            }`}
          >
            🌊 我的数字空间 (ROOT)
          </button>
          <span className="text-sky-300 font-mono">/</span>
          <span className="text-sky-600 font-mono text-[10px] tracking-wide truncate max-w-[200px] font-semibold bg-sky-100/30 px-2 py-0.5 rounded-full">
            {activeTab === "explorer" ? "A:\\" : activeTab === "wallpapers" ? "A:\\WALLPAPERS\\" : "A:\\DIARIES\\"}
          </span>
        </div>
      </div>

      <div className="flex-1 overflow-auto bg-white/95 rounded-xl border border-sky-100 p-3 shadow-inner flex flex-col min-h-0">
        {activeTab === "explorer" && (
          /* Main Explorer Overview */
          <div className="grid grid-cols-2 gap-4 p-3 select-none my-auto">
            {/* Wallpapers Folder */}
            <div
              onClick={() => { playSound("open"); setActiveTab("wallpapers"); }}
              className="flex flex-col items-center gap-2.5 p-4 rounded-2xl border border-transparent hover:border-cyan-200 hover:bg-cyan-50/50 cursor-pointer text-center group transition duration-300 shadow-sm hover:shadow-cyan-100/30 bg-white"
            >
              <div className="relative">
                <Folder size={48} className="text-cyan-400 fill-cyan-300 group-hover:scale-105 transform transition duration-300" />
                <span className="absolute inset-0 flex items-center justify-center text-xs pt-1.5 select-none opacity-80 z-20">🖼️</span>
              </div>
              <div>
                <div className="font-bold text-xs text-cyan-800 font-sans">
                  系统桌面背景
                </div>
                <div className="text-[10px] text-cyan-500 font-mono mt-0.5 font-medium">
                  {RETRO_IMAGES.length} BMP 壁纸
                </div>
              </div>
            </div>

            {/* Notebook Diaries Folder */}
            <div
              onClick={() => { playSound("open"); setActiveTab("notebook"); }}
              className="flex flex-col items-center gap-2.5 p-4 rounded-2xl border border-transparent hover:border-emerald-200 hover:bg-emerald-50/50 cursor-pointer text-center group transition duration-300 shadow-sm hover:shadow-emerald-100/30 bg-white"
            >
              <div className="relative">
                <Folder size={48} className="text-emerald-400 fill-emerald-300 group-hover:scale-105 transform transition duration-300" />
                <span className="absolute inset-0 flex items-center justify-center text-xs pt-1.5 select-none opacity-80 z-20">📝</span>
              </div>
              <div>
                <div className="font-bold text-xs text-emerald-800 font-sans">
                  千禧梦境日记
                </div>
                <div className="text-[10px] text-emerald-500 font-mono mt-0.5 font-medium">
                  {diaries.length} LOG 章节
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "wallpapers" && (
          /* Wallpapers view */
          <div className="flex flex-col gap-3 h-full">
            <div className="flex items-center justify-between pb-1.5 border-b border-sky-100 select-none shrink-0">
              <span className="text-xs font-bold text-sky-700 font-sans flex items-center gap-1.5">
                <ImageIcon size={13} className="text-cyan-600 animate-pulse" /> 可选水晶透亮壁纸
              </span>
              <button
                onClick={() => { playSound("click"); setActiveTab("explorer"); }}
                className="text-xs font-semibold px-3 py-1 border border-sky-100 rounded-full bg-white text-sky-700 hover:bg-sky-50 shadow-sm cursor-pointer active:scale-95 transition"
              >
                返回主页
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 p-1 flex-1 overflow-auto">
              {RETRO_IMAGES.map((img) => (
                <div
                  key={img.name}
                  onDoubleClick={() => changeWallpaper(img.url)}
                  title="双击设为桌面壁纸 / Double click to set as wallpaper"
                  className="flex flex-col border border-sky-100 p-2 rounded-xl bg-white hover:shadow-md transition duration-300 group relative overflow-hidden cursor-pointer select-none"
                >
                  <img
                    src={img.url}
                    alt={img.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-16 object-cover rounded-lg border border-sky-100 hover:scale-102 transform duration-300"
                  />
                  <div className="mt-1.5">
                    <div className="font-bold text-xs truncate text-sky-900">{img.name}</div>
                    <div className="text-[9px] text-slate-400 truncate mt-0.5 font-medium">{img.desc}</div>
                  </div>
                  <button
                    onClick={() => changeWallpaper(img.url)}
                    className="mt-2.5 w-full text-center text-[10px] aero-aqua-blue py-1 font-bold cursor-pointer transition select-none"
                  >
                    设为系统壁纸
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "notebook" && (
          /* Notebook Diaries Log view */
          <div className="flex flex-col gap-3 h-full justify-between">
            <div className="flex items-center justify-between pb-1.5 border-b border-sky-100 shrink-0 select-none">
              <span className="text-xs font-bold text-sky-700 font-sans flex items-center gap-1.5">
                <BookOpen size={13} className="text-emerald-600 animate-pulse" /> 千禧水晶流体日记
              </span>
              <button
                onClick={() => { playSound("click"); setActiveTab("explorer"); }}
                className="text-xs font-semibold px-3 py-1 border border-sky-100 rounded-full bg-white text-sky-700 hover:bg-sky-50 shadow-sm cursor-pointer active:scale-95 transition"
              >
                返回主页
              </button>
            </div>

            {/* Input Form Box */}
            <form onSubmit={handleAddDiary} className="bg-[#eaf4fe]/70 border border-sky-100 p-3 rounded-xl shrink-0 flex flex-col gap-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-sky-800">
                <PenTool size={11} className="text-cyan-600 animate-bounce" /> 记录新一闪而过的水晶梦境：
              </div>
              
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder="梦境标题 (如: 数字海豚与极光)"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="aero-input text-xs px-2.5 py-1"
                  required
                />
                
                <select
                  value={newEmotion}
                  onChange={(e) => setNewEmotion(e.target.value)}
                  className="aero-input text-xs px-2 py-1"
                >
                  <option value="surreal">🔮 Surreal (梦幻超现实)</option>
                  <option value="melancholy">🌧️ Melancholy (忧郁蓝雨)</option>
                  <option value="liquid">💧 Liquid Glass (流体水晶)</option>
                  <option value="cyber">🌐 Cyber Y2K (赛博网络光纤)</option>
                </select>
              </div>

              <textarea
                placeholder="你昨晚梦到了什么？在水晶微风里写下来..."
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
                className="aero-input text-xs px-2.5 py-1.5 h-12 resize-none leading-relaxed"
                required
              />

              <button
                type="submit"
                className="aero-aqua-green cursor-pointer text-xs py-1"
              >
                保存梦境印记
              </button>
            </form>

            {/* Diary Log List */}
            <div className="flex-grow overflow-auto space-y-2.5 pr-1 py-1 px-0.5 max-h-[140px] scrollbar-thin">
              {diaries.length === 0 ? (
                <div className="text-center text-xs text-slate-400 italic py-6 select-none">
                  太安静了，写下你的第一条流体梦核回忆吧！
                </div>
              ) : (
                diaries.map((diary) => (
                  <div
                    key={diary.id}
                    className="p-2.5 border border-sky-100 border-l-[4px] rounded-xl bg-[#f0f9ff]/40 shadow-sm relative group hover:bg-white transition duration-300"
                    style={{
                      borderLeftColor:
                        diary.emotion === "surreal"
                          ? "#06b6d4"
                          : diary.emotion === "melancholy"
                          ? "#3b82f6"
                          : diary.emotion === "liquid"
                          ? "#10b981"
                          : "#8b5cf6",
                    }}
                  >
                    <button
                      onClick={() => handleDeleteDiary(diary.id)}
                      className="absolute top-2 right-2 p-1 text-red-400 hover:text-red-600 bg-transparent hover:bg-red-50 border-none cursor-pointer rounded-full transition"
                      title="删除日志记录"
                    >
                      <Trash size={12} />
                    </button>

                    <div className="font-bold text-xs text-sky-905 pr-5 flex items-center gap-1.5">
                      {diary.title}
                      <span className="text-[9px] px-1.5 py-px rounded-full font-bold bg-sky-100 text-sky-700">
                        {diary.emotion}
                      </span>
                    </div>

                    <div className="text-[9px] text-sky-400 font-medium mt-0.5 flex items-center gap-1 select-none">
                      <Calendar size={10} /> 时间锚点: {diary.date}
                    </div>

                    <div className="text-xs text-slate-600 leading-relaxed mt-1.5 whitespace-pre-wrap font-sans italic p-1.5 border-l border-sky-100 pl-2 bg-white/60 rounded-r-lg">
                      {diary.content}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>

      <div className="text-[10px] text-center text-cyan-700 opactiy-80 font-medium select-none mt-2 shrink-0">
        &copy; 2004 Frutiger Aqua Core. Encrypted on Aero Storage A:\
      </div>
    </div>
  );
}
