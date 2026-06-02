import React, { useState, useEffect, useRef } from "react";
import { Sparkles, Heart, HelpCircle, RefreshCw } from "lucide-react";

// Nostalgia chiptune sounding effect engine
const playPetSound = (soundType: "click" | "eat" | "shake" | "milestone" | "bubble") => {
  try {
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    const now = ctx.currentTime;

    if (soundType === "click") {
      // Gentle retro high coin tone
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = "sine";
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.12);

      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.04, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      osc.start(now);
      osc.stop(now + 0.14);
    } else if (soundType === "bubble") {
      // Sweet 8-bit bubble pop chirp
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = "triangle";
      osc.frequency.setValueAtTime(150, now);
      osc.frequency.exponentialRampToValueAtTime(600, now + 0.08);

      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.05, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      osc.start(now);
      osc.stop(now + 0.1);
    } else if (soundType === "eat") {
      // 8-bit eating crunch tone
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = "square";
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.setValueAtTime(180, now + 0.04);
      osc.frequency.setValueAtTime(350, now + 0.08);

      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.06, now + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
      osc.start(now);
      osc.stop(now + 0.16);
    } else if (soundType === "shake") {
      // Retro synthesizer slide vibrato
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(300, now);
      osc.frequency.linearRampToValueAtTime(800, now + 0.15);

      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.03, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.start(now);
      osc.stop(now + 0.2);
    } else if (soundType === "milestone") {
      // Melodious fan-fare chime
      const freqs = [523.25, 659.25, 783.99, 1046.50];
      freqs.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = "sine";
        osc.frequency.setValueAtTime(f, now + idx * 0.06);

        gain.gain.setValueAtTime(0, now + idx * 0.06);
        gain.gain.linearRampToValueAtTime(0.04, now + idx * 0.06 + 0.005);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.06 + 0.15);
        osc.start(now + idx * 0.06);
        osc.stop(now + idx * 0.06 + 0.18);
      });
    }
  } catch (err) {
    console.warn("Audio blocked:", err);
  }
};

// Fixed intro/wisdom database about Dreamcore, Y2K/Millennium, Frutiger Aero
const INTROS = [
  {
    topic: "🧼 梦核 Dreamcore",
    text: "梦核（Dreamcore）是种‘安详的迷失’。那是低保真CRT屏幕、空无一人的室内泳池、铺满粉色塑料地毯的游乐大厅。每当你凝视这些图像，便能听到昨日午后的遥远回响。",
  },
  {
    topic: "📺 梦境回忆 Yesterday",
    text: "梦核美学的精髓，是寻找互联网算法爆发前的纯真回忆。那时的电子世界不仅宽容、安静，每一个沙沙作响的软盘都仿佛装载着未曾被驯服的理想和诗词。",
  },
  {
    topic: "🌌 2000年千禧年 Millennium",
    text: "千禧年（Y2K era）是数字未来主义的黄金纪元。那是一个充满太空色彩和100%浪漫抱负的起点：透明气泡iMac、银色防静电太空服、以及在夜晚电网里跳动闪烁的软盘波形。",
  },
  {
    topic: "⏰ 千禧虫 Bug",
    text: "千禧虫（Y2K bug）是数字行者最大的乌托邦灾难狂欢。当人们对时钟在零点断电忧心忡忡时，数字艺术家却为这种时间秩序的溢出疯狂，它证明了电子世界绝不是不可打破的钢筋牢笼。",
  },
  {
    topic: "🌿 Frutiger Aero 质感",
    text: "Frutiger Aero（2004 - 2013）代表着高能人造科技与晶莹大自然的透明共融。那是一个充盈着极高饱和度翠绿山丘、玻璃拟物按钮、飞跃深蓝海平面的3D半透明海豚的美丽世界。",
  },
  {
    topic: "💦 玻璃拟物水分子 Aero",
    text: "Aero美学的灵魂是‘水与光晕’。凡事皆光滑、晶莹、充满饱含水分的光泽。空气里飘拂着半透明的碳酸肥皂气泡。那代表着世纪初期人们对生态化未来最乐观而湿润的憧憬！",
  },
  {
    topic: "🎨 像素画 Pixel Art",
    text: "每一个 16x16 甚至更小的正方形像素点，都是存储昨日夕阳温度的‘微型光热发生器’。用鼠标涂抹颜色，就像是在光纤海洋里，将古老回忆打捞成最晶莹剔透的水景画面。",
  },
  {
    topic: "🔌 二进制心跳 Virtual Soul",
    text: "数字小鱼告诉你：【代码也是有体温的。】当你把鱼食抛下，看着我快乐游弋的轨迹，那流过网线的光信号，就因为你指尖的感情，而拥有了与人类同频率的温柔心跳。",
  },
  {
    topic: "🐬 怀旧回响 Nostalgia",
    text: "我们怀念千禧，不仅仅是因为那个时代本身，更是怀念那个蹲在笨重电视前，哪怕看到一片白噪音雪花，都会对璀璨群星和浩瀚明天充满无限向往的自己。",
  },
  {
    topic: "🌤️ 梦境气候 Dream Weather",
    text: "在神谕的系统里，气温永远是舒适的常温 22°C。湿度85%——空气里总是有好闻的淡黄色柠檬苏打味汽水微风。点点小鱼，让我们一起下潜到 1999 年的蓝色水波中！",
  }
];

interface FoodItem {
  id: string;
  x: number;
  y: number;
  vy: number;
  rotation: number;
}

interface SparkleItem {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  char: string;
  color: string;
  scale: number;
  rotation: number;
  rotSpeed: number;
}

const FISH_PALETTE: Record<string, string> = {
  k: "#1d120a", // Shadow / Outline (matches DesktopPet)
  o: "#ff6d14", // Vibrant Orange Body (matches DesktopPet)
  y: "#ffd13b", // Golden Yellow Highlights (matches DesktopPet)
  e: "#d84315", // Deep Orange Shadow (matches DesktopPet)
  c: "#00e5ff", // Retro Cyber Cyan Blue Fin Trim (matches DesktopPet)
  w: "#ffffff", // Pure White Sclera
  p: "#ff4081", // Cute Cheeks Pink Blush
  d: "#29b6f6", // Water Bubble Cyan
  t: "#e0f7fa"  // Clear White-Cyan highlight
};

export default function PixelFishInteractive() {
  const [affection, setAffection] = useState<number>(() => {
    const saved = localStorage.getItem("pixel_fish_affection_v1");
    return saved ? parseInt(saved, 10) : 20;
  });

  const [mood, setMood] = useState<number>(() => {
    const saved = localStorage.getItem("pixel_fish_mood_v1");
    return saved ? parseInt(saved, 10) : 60;
  });

  const [fishState, setFishState] = useState<"idle" | "eating" | "happy" | "shaking">("idle");
  const [dialogue, setDialogue] = useState<string>("👋 你好，数字旅人！点击我可以打听关于梦核、千禧年与 Aero 质感的千禧隐秘故事，还能喂我吃好吃的哦！");
  const [dialogueTopic, setDialogueTopic] = useState<string>("💡 像素小鱼说：");
  
  const [fishPos, setFishPos] = useState({ x: 180, y: 120 });
  const [fishDir, setFishDir] = useState<1 | -1>(1); // 1 = right, -1 = left
  
  const [foods, setFoods] = useState<FoodItem[]>([]);
  const [sparkles, setSparkles] = useState<SparkleItem[]>([]);
  
  const fishTarget = useRef<{ x: number; y: number } | null>(null);
  const animationFrameId = useRef<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const lastHeartSpawn = useRef<number>(0);

  // Dragging states for shaking
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const fishDragStart = useRef({ x: 0, y: 0 });
  const lastDragTime = useRef<number>(0);
  const shakeVelocitySum = useRef<number>(0);

  // Save affection and mood to localStorage
  useEffect(() => {
    localStorage.setItem("pixel_fish_affection_v1", affection.toString());
  }, [affection]);

  useEffect(() => {
    localStorage.setItem("pixel_fish_mood_v1", mood.toString());
  }, [mood]);

  // Slowly decay mood periodically
  useEffect(() => {
    const decayTimer = setInterval(() => {
      setMood((m) => Math.max(15, m - 1));
    }, 20000);
    return () => clearInterval(decayTimer);
  }, []);

  // Bubble floating up animations periodically inside the glass container
  useEffect(() => {
    const bubbleTimer = setInterval(() => {
      // Spawn standard bubble sparkle
      const isGolden = Math.random() > 0.85;
      const newSpark: SparkleItem = {
        id: `bubble-${Date.now()}-${Math.random()}`,
        x: Math.random() * (containerRef.current?.getBoundingClientRect().width || 380) + 10,
        y: 250,
        vx: (Math.random() - 0.5) * 0.8,
        vy: -0.8 - Math.random() * 0.6,
        char: isGolden ? "✨" : "🫧",
        color: isGolden ? "#ffd13b" : "#99f6e4",
        scale: 0.6 + Math.random() * 0.7,
        rotation: Math.random() * 360,
        rotSpeed: (Math.random() - 0.5) * 2,
      };
      setSparkles((prev) => [...prev, newSpark].slice(-60));
    }, 600);

    return () => clearInterval(bubbleTimer);
  }, []);

  // Refs to allow the high frequency animation frame loop to access state values without stale closures
  const affectionRef = useRef(affection);
  const moodRef = useRef(mood);
  useEffect(() => {
    affectionRef.current = affection;
  }, [affection]);
  useEffect(() => {
    moodRef.current = mood;
  }, [mood]);

  // Fish swim AI engine & gravity particle loop
  useEffect(() => {
    let lastTime = performance.now();

    const loop = (time: number) => {
      const dt = (time - lastTime) / 1000;
      lastTime = time;

      // 1. Move food items down
      setFoods((prev) => {
        const next = prev.map((f) => ({
          ...f,
          y: f.y + f.vy,
          rotation: (f.rotation + 45 * dt) % 360,
        }));
        // Remove food elements that touch down
        return next.filter((f) => f.y < 240);
      });

      // 2. Animate sparkles / water bubbles
      setSparkles((prev) => {
        const next = prev.map((s) => ({
          ...s,
          x: s.x + s.vx,
          y: s.y + s.vy,
          rotation: (s.rotation + s.rotSpeed * 100 * dt) % 360,
        }));
        // filter out particles that float outside the fish tank
        const boundWidth = containerRef.current?.getBoundingClientRect().width || 420;
        return next.filter((s) => s.y > 0 && s.x > 0 && s.x < boundWidth);
      });

      // 2.5 Spawn slow hearts continuously if high affection (affection >= 60)
      if (time - lastHeartSpawn.current > 1500 && affectionRef.current >= 60) {
        lastHeartSpawn.current = time;
        const isBig = Math.random() > 0.45;
        const newSpark: SparkleItem = {
          id: `heart-float-${Date.now()}-${Math.random()}`,
          x: fishPos.x + (Math.random() - 0.5) * 44,
          y: fishPos.y + (Math.random() - 0.5) * 20 - 10,
          vx: (Math.random() - 0.5) * 0.4,
          vy: -0.35 - Math.random() * 0.35, // float slowly upward
          char: isBig ? "❤️" : "💖",
          color: isBig ? "#ff4081" : "#ffd13b",
          scale: 0.7 + Math.random() * 0.5,
          rotation: (Math.random() - 0.5) * 30,
          rotSpeed: (Math.random() - 0.5) * 1.5,
        };
        setSparkles((prev) => [...prev, newSpark].slice(-80));
      }

      // 3. Fish Logic (only if not currently dragged)
      if (!isDragging) {
        // Track eaten food ID
        let eatenFoodId: string | null = null;

        setFoods((currentFoods) => {
          if (currentFoods.length > 0) {
            // Find nearest food item
            let nearest = currentFoods[0];
            let minDist = Math.hypot(currentFoods[0].x - fishPos.x, currentFoods[0].y - fishPos.y);
            
            for (const f of currentFoods) {
              const dist = Math.hypot(f.x - fishPos.x, f.y - fishPos.y);
              if (dist < minDist) {
                minDist = dist;
                nearest = f;
              }
            }

            fishTarget.current = { x: nearest.x, y: nearest.y };
            
            // If extremely close to food - eat it!
            if (minDist < 25) {
              eatenFoodId = nearest.id;
              
              playPetSound("eat");
              
              // Increase affection and mood
              setAffection((a) => {
                const nextA = a + 1;
                if (nextA % 50 === 0) {
                  playPetSound("milestone");
                }
                return nextA;
              });
              setMood((m) => Math.min(100, m + 10)); // Eating food boosts mood!
              
              // Animate mouth eating
              setFishState("eating");
              setTimeout(() => setFishState("idle"), 600);
              // Gush joy particles
              spawnJoySparkles(nearest.x, nearest.y, "❤️");
              setDialogue("🧋 咕噜咕噜！太美味了！谢谢主人投喂，我的好感值增加了，饱腹感拉满！");
              setDialogueTopic("🐠 像素鱼嚼嚼中");
            }
          } else {
            // No food, swim randomly or back toward ocean center
            if (!fishTarget.current || Math.hypot(fishTarget.current.x - fishPos.x, fishTarget.current.y - fishPos.y) < 25) {
              // Pick a random spot inside fishbowl
              if (Math.random() > 0.97) {
                const boundWidth = containerRef.current?.getBoundingClientRect().width || 400;
                fishTarget.current = {
                  x: Math.random() * (boundWidth - 100) + 50,
                  y: Math.random() * 150 + 50,
                };
              }
            }
          }

          if (eatenFoodId) {
            return currentFoods.filter((fd) => fd.id !== eatenFoodId);
          }
          return currentFoods;
        });

        // Move fish position toward target
        setFishPos((prevFish) => {
          if (fishTarget.current) {
            const dx = fishTarget.current.x - prevFish.x;
            const dy = fishTarget.current.y - prevFish.y;
            const dist = Math.hypot(dx, dy);

            // Bounds check for safety
            const boundWidth = containerRef.current?.getBoundingClientRect().width || 400;

            if (dist > 5) {
              // Extremely low affection (affection < 25) scales down the speed!
              const idleSpeed = affectionRef.current < 25 ? 40 : 85;
              const speed = fishState === "eating" ? 175 : idleSpeed;
              const moveX = (dx / dist) * speed * dt;
              const moveY = (dy / dist) * speed * dt;
              
              // Set orientation dir (1 = moves left/faced-flipped right or right layout)
              // Let us look at movement heading: if dx > 0, heading right, if dx < 0, heading left.
              if (dx > 2) setFishDir(1);
              if (dx < -2) setFishDir(-1);

              return {
                x: Math.max(30, Math.min(boundWidth - 30, prevFish.x + moveX)),
                y: Math.max(30, Math.min(220, prevFish.y + moveY)),
              };
            }
          }
          return prevFish;
        });
      }

      animationFrameId.current = requestAnimationFrame(loop);
    };

    animationFrameId.current = requestAnimationFrame(loop);
    return () => {
      if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
    };
  }, [isDragging, fishState, fishPos]);

  // Feed food handler
  const handleFeed = () => {
    playPetSound("bubble");
    const containerWidth = containerRef.current?.getBoundingClientRect().width || 380;
    const newFood: FoodItem = {
      id: `food-${Date.now()}-${Math.random()}`,
      x: Math.random() * (containerWidth - 60) + 30,
      y: 10,
      vy: 1.2 + Math.random() * 1.5,
      rotation: Math.random() * 360,
    };
    setFoods((prev) => [...prev, newFood]);
  };

  // Sparkles generator from point
  const spawnJoySparkles = (x: number, y: number, char: string = "✨", count: number = 8) => {
    const pool = ["#00e5ff", "#ff4081", "#ffd13b", "#a855f7", "#22c55e"];
    const sparklesList: SparkleItem[] = [];
    for (let i = 0; i < count; i++) {
      const angle = (i * 2 * Math.PI) / count + (Math.random() * 0.5);
      const speed = 1.0 + Math.random() * 2.0;
      sparklesList.push({
        id: `spark-${Date.now()}-${i}-${Math.random()}`,
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.5, // slightly upward drift
        char: char,
        color: pool[Math.floor(Math.random() * pool.length)],
        scale: 0.8 + Math.random() * 0.8,
        rotation: Math.random() * 360,
        rotSpeed: (Math.random() - 0.5) * 5,
      });
    }
    setSparkles((prev) => [...prev, ...sparklesList].slice(-80));
  };

  // Shake fish trigger
  const handleShake = () => {
    playPetSound("shake");
    setFishState("shaking");
    
    // Spawn gorgeous sparkling confetti stars all around the fish
    spawnJoySparkles(fishPos.x, fishPos.y, "✨", 15);
    spawnJoySparkles(fishPos.x, fishPos.y, "🌟", 10);
    spawnJoySparkles(fishPos.x, fishPos.y, "✦", 8);

    setDialogue("💫 哇塞！晃悠晃悠！感觉要晕过去了，但是亮晶晶的星星（✨）全部被震落下来了！");
    setDialogueTopic("🐠 像素鱼被疯狂摇晃");

    // Animate back to idle
    setTimeout(() => {
      setFishState("idle");
    }, 1500);

    setAffection((a) => a + 2);
    setMood((m) => Math.min(100, m + 15)); // Shaking makes it dizzy but excited!
  };

  // Click fish triggers dialogue introduction
  const handleFishClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isDragging) return;
    
    playPetSound("click");
    setFishState("happy");
    setTimeout(() => setFishState("idle"), 800);

    // Pick random introduction story
    const randomIdx = Math.floor(Math.random() * INTROS.length);
    const selected = INTROS[randomIdx];
    
    setDialogue(selected.text);
    setDialogueTopic(`💡 像素鱼科普：${selected.topic}`);

    // Float cute hearts!
    spawnJoySparkles(fishPos.x, fishPos.y, "💖", 6);
    setAffection((a) => a + 1);
    setMood((m) => Math.min(100, m + 6)); // Interaction increases mood!
  };

  // Empty tank click handler to spawn bubbles
  const handleTankClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isDragging) return;

    const bbox = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - bbox.left;
    const clickY = e.clientY - bbox.top;

    playPetSound("bubble");

    // Spawn 5 to 8 floating bubbles
    const count = 5 + Math.floor(Math.random() * 4);
    const newSparkles: SparkleItem[] = [];
    for (let i = 0; i < count; i++) {
      newSparkles.push({
        id: `click-bubble-${Date.now()}-${i}-${Math.random()}`,
        x: clickX + (Math.random() - 0.5) * 16,
        y: clickY + (Math.random() - 0.5) * 16,
        vx: (Math.random() - 0.5) * 1.5,
        vy: -0.6 - Math.random() * 1.5,
        char: Math.random() > 0.4 ? "🫧" : "💧",
        color: "#99f6e4",
        scale: 0.6 + Math.random() * 0.9,
        rotation: Math.random() * 360,
        rotSpeed: (Math.random() - 0.5) * 4,
      });
    }
    setSparkles((prev) => [...prev, ...newSparkles].slice(-80));
    setMood((m) => Math.min(100, m + 3)); // playing with water sparkles raises mood!
  };

  // Drag fish handlers for physical shaking feel
  const handleFishMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return;
    setIsDragging(true);
    e.preventDefault();
    e.stopPropagation();
    
    dragStart.current = { x: e.clientX, y: e.clientY };
    fishDragStart.current = { x: fishPos.x, y: fishPos.y };
    lastDragTime.current = performance.now();
    shakeVelocitySum.current = 0;
    setFishState("shaking");
  };

  const handleFishMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStart.current.x;
    const dy = e.clientY - dragStart.current.y;
    
    // Calculate speed of dragging to assess if shaking!
    const currentTime = performance.now();
    const timeDelta = currentTime - lastDragTime.current;
    if (timeDelta > 0) {
      const distance = Math.hypot(dx, dy);
      const velocity = distance / timeDelta;
      shakeVelocitySum.current += velocity;

      // If user drags extremely quickly - generate sparkles!
      if (velocity > 1.2 && Math.random() > 0.4) {
        setSparkles((prev) => [
          ...prev, 
          {
            id: `shake-star-${Date.now()}-${Math.random()}`,
            x: fishPos.x + (Math.random() - 0.5) * 40,
            y: fishPos.y + (Math.random() - 0.5) * 40,
            vx: (Math.random() - 0.5) * 2,
            vy: 0.5 + Math.random() * 1.5, // sparkle falls down
            char: "✨",
            color: ["#ffd13b", "#00e5ff", "#ff4081"][Math.floor(Math.random() * 3)],
            scale: 0.8 + Math.random() * 0.7,
            rotation: Math.random() * 360,
            rotSpeed: (Math.random() - 0.5) * 4,
          }
        ].slice(-80));
      }
    }
    
    lastDragTime.current = currentTime;

    const boundWidth = containerRef.current?.getBoundingClientRect().width || 400;
    const newX = Math.max(30, Math.min(boundWidth - 30, fishDragStart.current.x + dx));
    const newY = Math.max(30, Math.min(220, fishDragStart.current.y + dy));
    setFishPos({ x: newX, y: newY });
    
    // Set direction
    if (dx > 2) setFishDir(1);
    if (dx < -2) setFishDir(-1);
  };

  const handleFishMouseUp = () => {
    if (isDragging) {
      setIsDragging(false);
      
      // If user shook highly rapidly, trigger full sparkle drop
      if (shakeVelocitySum.current > 40) {
        handleShake();
      } else {
        setFishState("idle");
        playPetSound("bubble");
      }
    }
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", handleFishMouseMove);
      window.addEventListener("mouseup", handleFishMouseUp);
    }
    return () => {
      window.removeEventListener("mousemove", handleFishMouseMove);
      window.removeEventListener("mouseup", handleFishMouseUp);
    };
  }, [isDragging, fishPos]);

  // Translate Affection Level
  const getAffectionLevelText = (val: number) => {
    if (val < 30) return { label: "🧊 略显高冷", color: "text-slate-500", desc: "点击它，或者投喂鱼食来融化坚冰吧！" };
    if (val < 60) return { label: "🌊 渐渐温顺", color: "text-cyan-600", desc: "小鱼对你游动地更平缓了，愿意多讲两句话。" };
    if (val < 90) return { label: "💧 亲密无间", color: "text-emerald-600", desc: "你们已经是非常要好的千禧电子伙伴！" };
    return { label: "💖 心有灵犀", color: "text-pink-600 font-bold tracking-wide animate-pulse", desc: "你们的芯片频率达到了完美协调共振！" };
  };

  // Translate Mood Level
  const getMoodLevelText = (val: number) => {
    if (val >= 85) return { label: "😆 兴高采烈", color: "text-amber-500 font-extrabold animate-bounce", desc: "它快乐极了，水温刚刚好，身边落满喜悦的泡泡！" };
    if (val >= 60) return { label: "🙂 惬意自足", color: "text-emerald-500", desc: "小鱼心情很舒适，享受温暖的水中光晕。" };
    if (val >= 35) return { label: "😐 索然无味", color: "text-slate-500", desc: "它有点孤单。喂摸或拍拍水缸，可以给它解闷哦！" };
    return { label: "🥺 伤心难过", color: "text-rose-500 font-bold", desc: "它感觉被冷落了，默默下潜叹气呢。" };
  };

  const currentLevel = getAffectionLevelText(affection);
  const currentMood = getMoodLevelText(mood);

  // Helper to draw a pixel block grid using absolute rect coordinates inside SVG (scaled to 3)
  const renderPetPixelGrid = (grid: string[], offsetX: number, offsetY: number) => {
    const rects: React.ReactNode[] = [];
    grid.forEach((row, ri) => {
      for (let ci = 0; ci < row.length; ci++) {
        const char = row[ci];
        if (char && char !== " " && char !== ".") {
          const color = FISH_PALETTE[char] || "transparent";
          if (color !== "transparent") {
            rects.push(
              <rect
                key={`${ri}-${ci}`}
                x={(offsetX + ci) * 3}
                y={(offsetY + ri) * 3}
                width={3}
                height={3}
                fill={color}
              />
            );
          }
        }
      }
    });
    return rects;
  };

  // Side-Facing Cute Little Goldfish Design (100% matches DesktopPet!)
  const SIDE_BODY_GRID = [
    "   kkkkkk     ", // Row 0
    "  kyyyyyyk    ", // Row 1
    " kyyeeeoook   ", // Row 2
    "kyeeoooeeook  ", // Row 3
    "keoooooooook  ", // Row 4
    "koooooooooook ", // Row 5
    "koooooooooook ", // Row 6
    "koooooooooook ", // Row 7
    "keooooooooook ", // Row 8
    " kyooooooook  ", // Row 9
    "  kyoooookk   ", // Row 10
    "   kkkkkk     "  // Row 11
  ];

  const SIDE_TAIL_GRID = [
    "  kk  ", // Row 0
    " kkcc ", // Row 1
    "kccco ", // Row 2
    "kccooo", // Row 3
    "kcoooo", // Row 4
    "kcoooo", // Row 5
    "kccooo", // Row 6
    "kccco ", // Row 7
    " kkcc ", // Row 8
    "  kk  "  // Row 9
  ];

  const SIDE_PEC_GRID = [
    "kk  ",
    "koo ",
    "kcco",
    "kkk "
  ];

  return (
    <div className="flex flex-col h-full bg-gradient-to-b from-sky-100/90 via-sky-50/80 to-white/95 select-none" ref={containerRef}>
      {/* Visual Header Ribbon bar inside window */}
      <div className="flex items-center justify-between border-b border-cyan-200 bg-sky-100/60 px-3.5 py-1.5 text-[11px] font-bold select-none text-cyan-800">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span>PORT 3000: COZY PIXEL AQUARIUM</span>
        </div>
        <div className="flex items-center gap-1 flex-row">
          <Sparkles size={11} className="text-amber-500 animate-pulse" />
          <span>INTEL PENTIUM III EMULATED</span>
        </div>
      </div>

      {/* Main Fish Tank / Water Body Pane */}
      <div 
        onClick={handleTankClick}
        className="relative h-[250px] mx-3.5 mt-3 rounded-2xl bg-gradient-to-b from-cyan-400/30 via-cyan-300/25 to-sky-400/40 border border-cyan-200 shadow-[inset_0_4px_30px_rgba(34,211,238,0.25),0_10px_25px_-10px_rgba(6,182,212,0.15)] flex items-center justify-center overflow-hidden cursor-crosshair"
      >
        {/* Shiny water linear diagonal rays reflections (Frutiger Aero look) */}
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10 pointer-events-none" />
        <div className="absolute top-0 left-0 w-full h-[50%] bg-gradient-to-b from-white/40 via-white/5 to-transparent rounded-b-full pointer-events-none" />
        {/* Glowing glass bubbles floating */}
        <div className="absolute inset-x-0 bottom-0 top-[80%] bg-sky-500/10 pointer-events-none blur-sm" />

        {/* --- WATER SPARKLES, FOODS, BUBBLES, SEAWEED AND STONES CANVAS --- */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible" shapeRendering="crispEdges">
          {/* Foods Render */}
          {foods.map((food) => (
            <g key={food.id} transform={`translate(${food.x}, ${food.y}) rotate(${food.rotation})`}>
              {/* Double crust pixel block food */}
              <rect x="-3" y="-3" width="6" height="6" fill="#8d5c31" stroke="#3d2a13" strokeWidth="1" />
              <rect x="-1" y="-1" width="2" height="2" fill="#ffd13b" />
            </g>
          ))}

          {/* Sparkles / Bubbles Render */}
          {sparkles.map((spark) => (
            <g key={spark.id} transform={`translate(${spark.x}, ${spark.y}) rotate(${spark.rotation}) scale(${spark.scale})`}>
              <text x="0" y="0" fill={spark.color} fontSize="14" style={{ filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.1))" }} textAnchor="middle" dominantBaseline="middle">
                {spark.char}
              </text>
            </g>
          ))}

          {/* Swaying Emerald Seaweed Cluster on Bottom Left */}
          <g className="origin-bottom animate-[seaweed-sway-slow_4s_infinite_ease-in-out]" style={{ transformOrigin: "42px 250px" }}>
            <rect x="39" y="210" width="6" height="40" fill="#1b5e20" />
            <rect x="35" y="180" width="6" height="30" fill="#2e7d32" />
            <rect x="41" y="150" width="6" height="30" fill="#4caf50" />
            {/* Branches */}
            <rect x="27" y="195" width="8" height="6" fill="#2e7d32" />
            <rect x="22" y="180" width="6" height="15" fill="#4caf50" />
            <rect x="43" y="165" width="8" height="6" fill="#4caf50" />
            <rect x="49" y="155" width="6" height="10" fill="#81c784" />
          </g>

          {/* Swaying Teal Aero Seaweed Cluster on Bottom Right */}
          <g className="origin-bottom animate-[seaweed-sway-fast_3.4s_infinite_ease-in-out]" style={{ transformOrigin: "320px 250px" }}>
            <rect x="317" y="215" width="6" height="35" fill="#004d40" />
            <rect x="321" y="190" width="6" height="25" fill="#00695c" />
            <rect x="316" y="165" width="6" height="25" fill="#00897b" />
            <rect x="320" y="145" width="4" height="20" fill="#4db6ac" />
            {/* Small branches */}
            <rect x="327" y="180" width="8" height="6" fill="#00695c" />
            <rect x="333" y="165" width="6" height="15" fill="#4db6ac" />
          </g>

          {/* Cute Nostalgic Pixel-art Pebbles / Stones on Bottom Bed */}
          {/* Mossy Slate Stone */}
          <g transform="translate(65, 236)">
            <rect x="0" y="4" width="22" height="10" fill="#455a64" />
            <rect x="3" y="1" width="16" height="3" fill="#607d8b" />
            <rect x="6" y="-1" width="10" height="2" fill="#4caf50" /> {/* Moss top overlay */}
            <rect x="8" y="1" width="3" height="1" fill="#ffffff" opacity="0.4" />
          </g>

          {/* Aero Neon Sapphire Stone (High reflection aqua glass feel!) */}
          <g transform="translate(115, 238)">
            <rect x="0" y="3" width="16" height="9" fill="#006064" />
            <rect x="2" y="0" width="12" height="3" fill="#00e5ff" />
            <rect x="4" y="1" width="4" height="1" fill="#e0f7fa" />
          </g>

          {/* Pink Topaz / Coral Rock */}
          <g transform="translate(275, 237)">
            <rect x="0" y="3" width="18" height="10" fill="#880e4f" />
            <rect x="2" y="0" width="14" height="3" fill="#ec407a" />
            <rect x="5" y="1" width="4" height="1" fill="#f8bbd0" />
          </g>

          {/* Golden Amber Crystal */}
          <g transform="translate(338, 234)">
            <rect x="0" y="5" width="14" height="11" fill="#bf360c" />
            <rect x="2" y="2" width="10" height="3" fill="#ff6f00" />
            <rect x="4" y="0" width="6" height="2" fill="#ffd54f" />
          </g>
        </svg>

        {/* --- INTERACTIVE PIXEL FISH Gg-BLOCKS --- */}
        <div 
          onMouseDown={handleFishMouseDown}
          onClick={handleFishClick}
          className={`absolute cursor-grab active:cursor-grabbing select-none transition-transform pointer-events-auto ${
            isDragging ? "scale-105" : "hover:scale-105"
          }`}
          style={{
            left: `${fishPos.x}px`,
            top: `${fishPos.y}px`,
            transform: `translate(-50%, -50%) ${fishDir === 1 ? "" : "scaleX(-1)"}`,
            touchAction: "none"
          }}
        >
          <div className={`relative ${fishState === "shaking" ? "animate-[shake-swim_0.15s_infinite_ease-in-out]" : "animate-[fish-float_1.8s_infinite_ease-in-out]"}`}>
            {/* Draw Pixel fish using SVG coordinates */}
            <svg 
              width="104" 
              height="84" 
              viewBox="0 0 64 52" 
              shapeRendering="crispEdges"
              className="overflow-visible"
            >
              {/* 1. Body Base Outline & Color Grid */}
              {renderPetPixelGrid(SIDE_BODY_GRID, 5, 8)}

              {/* 2. Cozy Flapping Pectoral Fin attached to base row */}
              <g 
                className="origin-[25px_28px] animate-[pectoral-swim_1s_infinite_ease-in-out]"
                style={{ transformOrigin: "25px 28px" }}
              >
                {renderPetPixelGrid(SIDE_PEC_GRID, 7, 13)}
              </g>

              {/* 3. Wiggling Tail Fin at the end, responds dynamically with speed changes */}
              <g 
                className={
                  fishState === "shaking"
                    ? "origin-[48px_24px] animate-[tail-wiggle-fast_0.25s_infinite_ease-in-out]"
                    : fishState === "eating"
                    ? "origin-[48px_24px] animate-[tail-wiggle-fast_0.35s_infinite_ease-in-out]"
                    : "origin-[48px_24px] animate-[tail-wiggle-slow_0.9s_infinite_ease-in-out]"
                }
                style={{ transformOrigin: "48px 24px" }}
              >
                {renderPetPixelGrid(SIDE_TAIL_GRID, 16, 9)}
              </g>

              {/* 4. Facial Expression Overlays (Customized based on state!) */}
              
              {/* EYES */}
              {fishState === "shaking" ? (
                // Confused cross eyes
                <>
                  <rect x="21" y="21" width="3" height="3" fill={FISH_PALETTE.k} />
                  <rect x="27" y="21" width="3" height="3" fill={FISH_PALETTE.k} />
                  <rect x="24" y="24" width="3" height="3" fill={FISH_PALETTE.k} />
                  <rect x="21" y="27" width="3" height="3" fill={FISH_PALETTE.k} />
                  <rect x="27" y="27" width="3" height="3" fill={FISH_PALETTE.k} />
                </>
              ) : fishState === "happy" ? (
                // Joyful winking arc eyes + cute cheeks + smile
                <>
                  <rect x="21" y="21" width="3" height="3" fill={FISH_PALETTE.k} />
                  <rect x="24" y="18" width="6" height="3" fill={FISH_PALETTE.k} />
                  <rect x="30" y="21" width="3" height="3" fill={FISH_PALETTE.k} />
                  <rect x="27" y="27" width="6" height="3" fill={FISH_PALETTE.p} opacity="0.8" />
                  
                  {/* Joyful mouth curve */}
                  <rect x="9" y="30" width="3" height="3" fill={FISH_PALETTE.k} />
                  <rect x="12" y="33" width="6" height="3" fill={FISH_PALETTE.k} />
                  <rect x="18" y="30" width="3" height="3" fill={FISH_PALETTE.k} />
                </>
              ) : fishState === "eating" ? (
                // Chewing chomp mouth & wide eyes
                <>
                  {/* Surprised eyes */}
                  <rect x="21" y="18" width="9" height="9" fill={FISH_PALETTE.w} />
                  <rect x="18" y="21" width="15" height="3" fill={FISH_PALETTE.w} />
                  <rect x="24" y="21" width="3" height="3" fill={FISH_PALETTE.k} />
                  <rect x="21" y="15" width="9" height="3" fill={FISH_PALETTE.k} />
                  <rect x="21" y="27" width="9" height="3" fill={FISH_PALETTE.k} />
                  <rect x="18" y="18" width="3" height="9" fill={FISH_PALETTE.k} />
                  <rect x="30" y="18" width="3" height="9" fill={FISH_PALETTE.k} />

                  {/* Chomp bubble mouth */}
                  <rect x="6" y="27" width="9" height="6" fill={FISH_PALETTE.k} />
                  <rect x="9" y="29" width="3" height="2" fill={FISH_PALETTE.w} />
                </>
              ) : affection < 25 ? (
                // Melancholy sad inverted curve eyes (忧郁的倒弧线) & sad mouth
                <>
                  {/* Drooping arch eyes */}
                  <rect x="21" y="18" width="6" height="3" fill={FISH_PALETTE.k} />
                  <rect x="18" y="21" width="3" height="3" fill={FISH_PALETTE.k} />
                  <rect x="27" y="21" width="3" height="3" fill={FISH_PALETTE.k} stroke={FISH_PALETTE.k} strokeWidth="0.5" />
                  <rect x="21" y="21" width="6" height="3" fill={FISH_PALETTE.w} opacity="0.6" />

                  {/* Sad pale blush cheek */}
                  <rect x="27" y="27" width="6" height="3" fill={FISH_PALETTE.p} opacity="0.3" />

                  {/* Sad mouth */}
                  <rect x="12" y="30" width="6" height="3" fill={FISH_PALETTE.k} />
                  <rect x="18" y="33" width="3" height="3" fill={FISH_PALETTE.k} />
                </>
              ) : (
                // Normal dazed blinking eyes & smile
                <>
                  <g className="origin-[24px_21px] animate-[blink-eye_4s_infinite_linear]" style={{ transformOrigin: "24px 21px" }}>
                    <rect x="21" y="18" width="6" height="6" fill={FISH_PALETTE.w} />
                    <rect x="21" y="21" width="3" height="3" fill={FISH_PALETTE.k} />
                    <rect x="24" y="18" width="3" height="3" fill={FISH_PALETTE.w} />
                    <rect x="27" y="18" width="3" height="6" fill={FISH_PALETTE.k} stroke={FISH_PALETTE.k} strokeWidth="0.5" />
                  </g>
                  <rect x="27" y="27" width="6" height="3" fill={FISH_PALETTE.p} opacity="0.65" />
                  <rect x="12" y="30" width="6" height="3" fill={FISH_PALETTE.k} />
                  <rect x="18" y="27" width="3" height="3" fill={FISH_PALETTE.k} />
                </>
              )}
            </svg>
          </div>
        </div>

        {/* Small floating sign saying "👉 FEED ME" if no food in tank */}
        {foods.length === 0 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-sky-950/60 backdrop-blur-md text-[10px] text-white/95 px-3 py-1 rounded-full border border-sky-300/20 select-none animate-bounce flex items-center gap-1.5 shadow pointer-events-none">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
            <span>点我玩耍，或者点击【投喂鱼食】吧 ✨</span>
          </div>
        )}
      </div>

      {/* Affection & Mood Progress metrics panel / Aero-glass status card */}
      <div className="px-3.5 pt-3.5 select-none">
        <div className="p-3.5 bg-white/75 border border-cyan-200/50 rounded-2xl flex flex-col gap-3 shadow-[0_4px_16px_rgba(6,182,212,0.04)]">
          <div className="grid grid-cols-2 gap-4">
            
            {/* L: Affection */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-[11px] font-bold text-slate-600">
                <div className="flex items-center gap-1">
                  <Heart size={12} className="text-rose-500 fill-rose-400 animate-pulse" />
                  <span>好感 (Affection)</span>
                </div>
                <span className="font-mono text-cyan-800 font-extrabold">{affection} pt</span>
              </div>
              
              {/* Progress Bar */}
              <div className="w-full h-2.5 bg-sky-100/60 rounded-full border border-sky-200/40 relative overflow-hidden p-0.5 shadow-inner">
                <div 
                  className="h-full bg-gradient-to-r from-cyan-400 to-sky-400 rounded-full transition-all duration-300 relative"
                  style={{ width: `${Math.min(100, Math.max(8, affection))}%` }}
                >
                  <div className="absolute top-px left-0 w-full h-[40%] bg-white/30 rounded-full pointer-events-none" />
                </div>
              </div>
              <span className={`text-[10px] font-semibold ${currentLevel.color}`}>
                {currentLevel.label}
              </span>
            </div>

            {/* R: Mood */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-[11px] font-bold text-slate-600">
                <div className="flex items-center gap-1">
                  <Sparkles size={12} className="text-amber-500 animate-[spin_6s_infinite_linear]" />
                  <span>心情 (Mood)</span>
                </div>
                <span className="font-mono text-cyan-800 font-extrabold">{mood} pt</span>
              </div>
              
              {/* Progress Bar */}
              <div className="w-full h-2.5 bg-sky-100/60 rounded-full border border-sky-200/40 relative overflow-hidden p-0.5 shadow-inner">
                <div 
                  className="h-full bg-gradient-to-r from-amber-400 to-pink-400 rounded-full transition-all duration-300 relative"
                  style={{ width: `${Math.min(100, Math.max(8, mood))}%` }}
                >
                  <div className="absolute top-px left-0 w-full h-[40%] bg-white/30 rounded-full pointer-events-none" />
                </div>
              </div>
              <span className={`text-[10px] font-semibold ${currentMood.color}`}>
                {currentMood.label}
              </span>
            </div>

          </div>

          {/* Description line */}
          <div className="border-t border-cyan-100/50 pt-2 flex flex-col gap-1">
            <p className="text-[10px] text-slate-500 leading-normal">
              {currentLevel.desc} {currentMood.desc}
            </p>
            <p className="text-[10px] text-slate-400 leading-normal font-sans">
              ✨ 互动秘籍：投喂增加 +10 心情，爱抚科普增加 +6，晃游晃晃增加 +15。点击空白吐泡泡它也会很高兴！
            </p>
          </div>
        </div>
      </div>

      {/* Cute Fish Dialogue Speechbox */}
      <div className="px-3.5 pt-3 flex-1 flex flex-col min-h-[110px]">
        <div className="relative flex-1 p-3 bg-cyan-50/70 border border-cyan-200/60 rounded-2xl flex flex-col gap-1.5 text-xs text-slate-800 shadow-inner select-text">
          {/* Top category label header */}
          <div className="flex items-center gap-1.5 text-cyan-800 font-bold select-none text-[10.5px]">
            <HelpCircle size={12} className="text-cyan-600 shrink-0" />
            <span>{dialogueTopic}</span>
          </div>
          
          <p className="leading-relaxed font-sans text-slate-700 italic pr-1 select-text h-[60px] overflow-y-auto scrollbar-thin max-h-[80px]">
            {dialogue}
          </p>

          {/* Speech bubble pointy arrow tail */}
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-8 border-l-transparent border-r-8 border-r-transparent border-b-8 border-b-cyan-50/70 z-10 pointer-events-none" />
        </div>
      </div>

      {/* Control Buttons with Gel Capsule glossy design styles */}
      <div className="p-3.5 flex items-center gap-2 border-t border-cyan-100/50 bg-sky-50/50 mt-3 select-none">
        <button
          onClick={handleFeed}
          className="flex-1 py-2 px-3 bg-gradient-to-r from-sky-400 to-cyan-500 hover:from-sky-500 hover:to-cyan-600 text-white font-bold text-xs rounded-xl transition duration-200 cursor-pointer shadow-[0_4px_10px_rgba(6,182,212,0.3)] active:scale-95 flex items-center justify-center gap-1.5 border border-cyan-300/30"
        >
          <span>🍼</span>
          <span>投喂鱼食</span>
        </button>

        <button
          onClick={handleShake}
          className="flex-1 py-2 px-3 bg-white hover:bg-cyan-50 text-cyan-800 font-bold text-xs rounded-xl transition duration-200 cursor-pointer shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-cyan-200 active:scale-95 flex items-center justify-center gap-1.5"
        >
          <span>👋</span>
          <span>摇晃像素鱼</span>
        </button>

        {/* Reset button index */}
        <button
          onClick={() => {
            playPetSound("click");
            setAffection(20);
            setDialogue("🧊 哔哩哔哩！好感值归零复位，我已经完全忘记你的喂养记录了。期待重新结识！");
            setDialogueTopic("🐠 像素鱼内存清空");
          }}
          className="p-2 border border-slate-200 hover:bg-rose-50 text-slate-400 hover:text-rose-500 rounded-xl transition cursor-pointer"
          title="重置小鱼好感度"
        >
          <RefreshCw size={13} />
        </button>
      </div>

      {/* Frame CSS style variables sheets */}
      <style>{`
        @keyframes fish-float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-7px) rotate(4deg); }
        }
        @keyframes shake-swim {
          0%, 100% { transform: translate(3px, 1px) rotate(15deg); }
          50% { transform: translate(-3px, -1px) rotate(-15deg); }
        }
        @keyframes pectoral-swim {
          0%, 100% { transform: rotate(-8deg); }
          50% { transform: rotate(15deg); }
        }
        @keyframes tail-wiggle-slow {
          0%, 100% { transform: rotate(-10deg); }
          50% { transform: rotate(10deg); }
        }
        @keyframes tail-wiggle-fast {
          0%, 100% { transform: rotate(-25deg); }
          50% { transform: rotate(25deg); }
        }
        @keyframes blink-eye {
          0%, 93%, 100% { transform: scaleY(1); }
          95% { transform: scaleY(0.05); }
        }
        @keyframes seaweed-sway-slow {
          0%, 100% { transform: skewX(-3deg) rotate(-2deg); }
          50% { transform: skewX(3deg) rotate(2deg); }
        }
        @keyframes seaweed-sway-fast {
          0%, 100% { transform: skewX(-5deg) rotate(-3deg); }
          50% { transform: skewX(5deg) rotate(3deg); }
        }
      `}</style>
    </div>
  );
}
