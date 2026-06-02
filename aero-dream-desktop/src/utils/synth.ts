// Pure Web Audio API Synthesizer for Retro 8-bit Sounds and Nostalgic Soundscapes

let audioCtx: AudioContext | null = null;
let bgMusicSource: OscillatorNode | null = null;
let bgMusicGain: GainNode | null = null;
let musicInterval: any = null;

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  return audioCtx;
}

// 8-bit Sound effect synthesizer
export const playSound = (type: "click" | "open" | "close" | "error" | "dialup" | "draw" | "success") => {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    switch (type) {
      case "click": {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.type = "sine";
        osc.frequency.setValueAtTime(800, now);
        osc.frequency.exponentialRampToValueAtTime(100, now + 0.1);

        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

        osc.start(now);
        osc.stop(now + 0.1);
        break;
      }
      case "draw": {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.type = "square";
        osc.frequency.setValueAtTime(450, now);
        gain.gain.setValueAtTime(0.02, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

        osc.start(now);
        osc.stop(now + 0.06);
        break;
      }
      case "open": {
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const gain = ctx.createGain();

        osc1.connect(gain);
        osc2.connect(gain);
        gain.connect(ctx.destination);

        osc1.type = "sine";
        osc1.frequency.setValueAtTime(330, now); // E4
        osc1.frequency.setValueAtTime(523.25, now + 0.08); // C5

        osc2.type = "triangle";
        osc2.frequency.setValueAtTime(392, now); // G4
        osc2.frequency.setValueAtTime(659.25, now + 0.08); // E5

        gain.gain.setValueAtTime(0.05, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

        osc1.start(now);
        osc2.start(now);
        osc1.stop(now + 0.25);
        osc2.stop(now + 0.25);
        break;
      }
      case "close": {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.type = "triangle";
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.exponentialRampToValueAtTime(120, now + 0.15);

        gain.gain.setValueAtTime(0.05, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

        osc.start(now);
        osc.stop(now + 0.15);
        break;
      }
      case "error": {
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const gain = ctx.createGain();

        osc1.connect(gain);
        osc2.connect(gain);
        gain.connect(ctx.destination);

        osc1.type = "sawtooth";
        osc2.type = "sawtooth";

        osc1.frequency.setValueAtTime(150, now);
        osc2.frequency.setValueAtTime(154, now); // slightly out of tune for fatness

        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

        osc1.start(now);
        osc2.start(now);
        osc1.stop(now + 0.4);
        osc2.stop(now + 0.4);
        break;
      }
      case "success": {
        const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
        notes.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.connect(gain);
          gain.connect(ctx.destination);

          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, now + idx * 0.06);
          gain.gain.setValueAtTime(0.04, now + idx * 0.06);
          gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.06 + 0.2);

          osc.start(now + idx * 0.06);
          osc.stop(now + idx * 0.06 + 0.2);
        });
        break;
      }
      case "dialup": {
        // Dial up simulator! Generates funny retro beeps and screeches!
        const duration = 2.5; // seconds
        const steps = 14;
        const osc = ctx.createOscillator();
        const noise = ctx.createOscillator(); // we'll use a fast square for grit
        const gain = ctx.createGain();

        osc.connect(gain);
        noise.connect(gain);
        gain.connect(ctx.destination);

        osc.type = "sine";
        noise.type = "square";
        
        gain.gain.setValueAtTime(0.04, now);

        // Classic dial up dialing tones
        const freqs = [350, 440, 0, 697, 1209, 697, 1336, 770, 1336, 852, 1477, 0, 1100, 2220];
        const stepTime = duration / steps;

        for (let i = 0; i < steps; i++) {
          const startTime = now + i * stepTime;
          const f = freqs[i];
          if (f === 0) {
            gain.gain.setValueAtTime(0, startTime);
          } else {
            gain.gain.setValueAtTime(0.04, startTime);
            osc.frequency.setValueAtTime(f, startTime);
            noise.frequency.setValueAtTime(f * 1.5 + (Math.random() * 50), startTime);
          }
        }

        // Add screech phase
        const screechStart = now + duration;
        gain.gain.setValueAtTime(0.02, screechStart);
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(1200, screechStart);
        osc.frequency.linearRampToValueAtTime(1400, screechStart + 0.3);
        osc.frequency.setValueAtTime(300, screechStart + 0.4);
        osc.frequency.exponentialRampToValueAtTime(2000, screechStart + 0.82);

        gain.gain.exponentialRampToValueAtTime(0.001, screechStart + 1.2);

        osc.start(now);
        noise.start(now);
        osc.stop(screechStart + 1.2);
        noise.stop(screechStart + 0.5); // noise terminates sooner
        break;
      }
    }
  } catch (error) {
    console.warn("AudioContext block/error:", error);
  }
};

// Generates glitched dual-tone retro alert chime representing alert warning box popup
const playVbsGlitchedAlert = (ctx: AudioContext, now: number) => {
  try {
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(ctx.destination);
    
    osc1.type = "square";
    osc2.type = "sine";
    
    // Classic dual-tone retro alarm chord
    osc1.frequency.setValueAtTime(880, now);
    osc2.frequency.setValueAtTime(1243.68, now); // Diminished 5th / tritone! Pure error panic!
    
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.012, now + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);
    
    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 0.12);
    osc2.stop(now + 0.12);
  } catch (e) {
    // Silent fail if AudioContext is blocked
  }
};

// Generates beautiful generative retro electronic music
interface SongMeta {
  title: string;
  notes: number[];
  patternLength: number;
  customMelody?: number[];
}

const PLAYLIST: Record<string, SongMeta> = {
  "Bad Apple!! (8-Bit Touhou)": {
    title: "Bad Apple!! (8-Bit Touhou)",
    notes: [329.63, 369.99, 392.00, 440.00, 493.88, 523.25, 587.33, 659.25],
    patternLength: 64,
    customMelody: [
      329.63, 369.99, 392.00, 440.00, 493.88, 0, 392.00, 0,
      493.88, 0, 659.25, 0, 587.33, 0, 493.88, 0,
      440.00, 0, 493.88, 0, 392.00, 0, 329.63, 0,
      369.99, 0, 392.00, 0, 369.99, 0, 293.66, 0,
      329.63, 369.99, 392.00, 440.00, 493.88, 0, 392.00, 0,
      493.88, 0, 659.25, 0, 587.33, 0, 493.88, 0,
      440.00, 0, 493.88, 0, 392.00, 0, 369.99, 0,
      329.63, 0, 392.00, 493.88, 659.25, 0, 0, 0,
      329.63, 369.99, 392.00, 440.00, 493.88, 0, 392.00, 0,
      493.88, 0, 659.25, 0, 587.33, 0, 493.88, 0,
      440.00, 0, 493.88, 0, 392.00, 0, 329.63, 0,
      369.99, 0, 392.00, 0, 369.99, 0, 293.66, 0,
      329.63, 369.99, 392.00, 440.00, 493.88, 0, 392.00, 0,
      493.88, 0, 659.25, 0, 587.33, 0, 493.88, 0,
      440.00, 0, 493.88, 0, 392.00, 0, 369.99, 0,
      329.63, 0, 392.00, 493.88, 659.25, 0, 0, 0
    ]
  },
  "See You Again (8-Bit Nostalgia)": {
    title: "See You Again (8-Bit Nostalgia)",
    notes: [329.63, 392.00, 440.00, 523.25, 587.33],
    patternLength: 64,
    customMelody: [
      392.00, 0, 440.00, 0, 523.25, 0, 440.00, 392.00,
      440.00, 0, 523.25, 0, 587.33, 0, 523.25, 0,
      440.00, 0, 523.25, 587.33, 523.25, 440.00, 392.00, 440.00,
      392.00, 0, 329.63, 0, 392.00, 392.00, 440.00, 0,
      392.00, 0, 440.00, 0, 523.25, 0, 440.00, 392.00,
      440.00, 0, 523.25, 0, 587.33, 0, 523.25, 0,
      440.00, 0, 523.25, 587.33, 523.25, 440.00, 392.00, 440.00,
      392.00, 0, 329.63, 0, 392.00, 440.00, 440.00, 0
    ]
  },
  "Funkytown (8-Bit Disco)": {
    title: "Funkytown (8-Bit Disco)",
    notes: [392.00, 466.16, 523.25, 622.25, 698.46], // G Pentatonic Minor / C Blues subset
    patternLength: 32,
    customMelody: [
      // Bar 1 & 2: Main iconic Funkytown synth hook
      523.25, 523.25, 466.16, 523.25, 0, 392.00, 0, 392.00,
      523.25, 698.46, 622.25, 523.25, 0, 0, 0, 0,
      // Bar 3 & 4: Repeat the iconic synth hook
      523.25, 523.25, 466.16, 523.25, 0, 392.00, 0, 392.00,
      523.25, 698.46, 622.25, 523.25, 0, 0, 0, 0
    ]
  },
  "Never Gonna Give You Up (8-Bit Remix)": {
    title: "Never Gonna Give You Up (8-Bit Remix)",
    notes: [440.00, 493.88, 554.37, 587.33, 659.25, 739.99, 880.00], // G Major / A Major relative scale notes
    patternLength: 64,
    customMelody: [
      // Bar 1: Never gonna give you up
      440.00, 493.88, 587.33, 493.88, 739.99, 739.99, 659.25, 0,
      // Bar 2: Never gonna let you down
      440.00, 493.88, 587.33, 493.88, 659.25, 659.25, 587.33, 0,
      // Bar 3: Never gonna run around
      440.00, 493.88, 587.33, 493.88, 587.33, 659.25, 554.37, 493.88,
      // Bar 4: and desert you
      440.00, 493.88, 493.88, 440.00, 0, 0, 0, 0,
      
      // Bar 5: Never gonna make you cry
      440.00, 493.88, 587.33, 493.88, 880.00, 880.00, 739.99, 0,
      // Bar 6: Never gonna say goodbye
      440.00, 493.88, 587.33, 493.88, 739.99, 739.99, 659.25, 0,
      // Bar 7: Never gonna tell a lie
      440.00, 493.88, 587.33, 493.88, 587.33, 659.25, 554.37, 493.88,
      // Bar 8: and hurt you
      659.25, 659.25, 587.33, 0, 0, 0, 0, 0
    ]
  },
  "Crystal Morning Ray": {
    title: "Crystal Morning Ray",
    notes: [392.00, 440.00, 493.88, 587.33, 659.25, 783.99, 880.00, 987.77], // G Pentatonic (G4 - B5)
    patternLength: 8,
  },
  "Summer Azure Breeze": {
    title: "Summer Azure Breeze",
    notes: [349.23, 392.00, 440.00, 523.25, 587.33, 659.25, 783.99, 880.00], // F Lydian (F4 - A5)
    patternLength: 8,
  },
  "Lotus Water Dew": {
    title: "Lotus Water Dew",
    notes: [261.63, 329.63, 392.00, 440.00, 523.25, 659.25, 783.99, 880.00], // C Pentatonic (C4 - A5)
    patternLength: 8,
  },
  "Millennium Eco Oasis": {
    title: "Millennium Eco Oasis",
    notes: [466.16, 523.25, 587.33, 698.46, 783.99, 932.33, 1046.50, 1174.66], // Bb Pentatonic
    patternLength: 8,
  },
  "Golden Sunflower Field": {
    title: "Golden Sunflower Field",
    notes: [293.66, 329.63, 369.99, 440.00, 493.88, 587.33, 659.25, 739.99], // D Pentatonic
    patternLength: 8,
  }
};

// 8-bit retro chiptune drum sound synthesizers
const playChiptuneKick = (ctx: AudioContext, now: number) => {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain);
  gain.connect(ctx.destination);
  
  osc.type = "sine";
  // Pitch sweep from 150Hz to 40Hz in 80ms
  osc.frequency.setValueAtTime(150, now);
  osc.frequency.exponentialRampToValueAtTime(40, now + 0.08);
  
  gain.gain.setValueAtTime(0.08, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
  
  osc.start(now);
  osc.stop(now + 0.13);
};

const playChiptuneSnare = (ctx: AudioContext, now: number) => {
  try {
    const bufferSize = Math.round(ctx.sampleRate * 0.12); // 120ms
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let j = 0; j < bufferSize; j++) {
      data[j] = Math.random() * 2 - 1;
    }
    
    const noiseNode = ctx.createBufferSource();
    noiseNode.buffer = buffer;
    
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1100, now);
    filter.Q.setValueAtTime(1.8, now);
    
    const gain = ctx.createGain();
    
    noiseNode.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    
    gain.gain.setValueAtTime(0.045, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
    
    noiseNode.start(now);
    noiseNode.stop(now + 0.12);
  } catch (e) {
    // Fallback if buffer creation fails
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = "triangle";
    osc.frequency.setValueAtTime(120, now);
    gain.gain.setValueAtTime(0.04, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    osc.start(now);
    osc.stop(now + 0.1);
  }
};

const playChiptuneHihat = (ctx: AudioContext, now: number) => {
  try {
    const bufferSize = Math.round(ctx.sampleRate * 0.03); // 30ms click
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let j = 0; j < bufferSize; j++) {
      data[j] = Math.random() * 2 - 1;
    }
    
    const noiseNode = ctx.createBufferSource();
    noiseNode.buffer = buffer;
    
    const filter = ctx.createBiquadFilter();
    filter.type = "highpass";
    filter.frequency.setValueAtTime(7500, now);
    
    const gain = ctx.createGain();
    
    noiseNode.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    
    gain.gain.setValueAtTime(0.015, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.03);
    
    noiseNode.start(now);
    noiseNode.stop(now + 0.03);
  } catch (e) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = "sine";
    osc.frequency.setValueAtTime(2000, now);
    gain.gain.setValueAtTime(0.01, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);
    osc.start(now);
    osc.stop(now + 0.03);
  }
};

let stepMeta = 0;

export const startRetroMusic = (songKey: string, onBeep: (frequency: number) => void) => {
  stopRetroMusic();
  const song = PLAYLIST[songKey] || PLAYLIST["Crystal Morning Ray"];
  
  try {
    const ctx = getAudioContext();
    
    // Soothing slower tempos! Calculates step delay dynamic per song
    let bpm = 90;
    if (songKey.includes("Breeze")) bpm = 84;
    if (songKey.includes("Dew")) bpm = 80;
    if (songKey.includes("Oasis")) bpm = 88;
    if (songKey.includes("Field")) bpm = 92;
    if (songKey.includes("Never Gonna Give You Up")) bpm = 114;
    if (songKey.includes("Funkytown")) bpm = 122; // Quick classic retro disco BPM!
    if (songKey.includes("See You Again")) bpm = 84; // Nostalgic tempo for See You Again ballad!
    if (songKey.includes("Bad Apple")) bpm = 138; // Energetic high-speed chiptune rock BPM!
    
    const stepDelay = Math.round(60000 / (bpm * 2)); // Dynamic relaxing step interval (320-380ms)

    stepMeta = 0;

    musicInterval = setInterval(() => {
      const now = ctx.currentTime;
      
      // Infinite lo-fi pattern generator
      const i = stepMeta % song.patternLength;
      
      const isRick = songKey.includes("Never Gonna Give You Up");
      const isFunky = songKey.includes("Funkytown");
      const isSeeYouAgain = songKey.includes("See You Again");
      const isBadApple = songKey.includes("Bad Apple");

      // Trigger retro drums to maintain a steady groove
      if (isRick) {
        const beatIdx = i % 8;
        if (beatIdx === 0 || beatIdx === 4 || beatIdx === 5) {
          playChiptuneKick(ctx, now);
        } else if (beatIdx === 2 || beatIdx === 6) {
          playChiptuneSnare(ctx, now);
        } else if (beatIdx % 2 === 1) {
          playChiptuneHihat(ctx, now);
        }
      } else if (isFunky) {
        // High-energy four-on-the-floor disco beat!
        const beatIdx = i % 16;
        // Kick on every beat (0, 2, 4, 6, 8, 10, 12, 14)
        if (beatIdx % 2 === 0) {
          playChiptuneKick(ctx, now);
        }
        // Snare on 4 and 12 (beat 2 and 4)
        if (beatIdx === 4 || beatIdx === 12) {
          playChiptuneSnare(ctx, now);
        }
        // Offbeat hi-hat (on step 1, 3, 5, 7, 9, 11, 13, 15) for high disco energy
        if (beatIdx % 2 === 1) {
          playChiptuneHihat(ctx, now);
        }
      } else if (isSeeYouAgain) {
        // Slow emotional pop ballad chiptune drum beat!
        const beatIdx = i % 16;
        // Kick on 0, 8
        if (beatIdx === 0 || beatIdx === 8) {
          playChiptuneKick(ctx, now);
        }
        // Snare on 4, 12
        if (beatIdx === 4 || beatIdx === 12) {
          playChiptuneSnare(ctx, now);
        }
        // Soft continuous hihat ticks on odd steps
        if (beatIdx % 2 === 1) {
          playChiptuneHihat(ctx, now);
        }
      } else if (isBadApple) {
        // High-energy 8-bit fast Touhou style rock beat!
        const beatIdx = i % 16;
        // Kick on 0, 4, 8, 12
        if (beatIdx % 4 === 0) {
          playChiptuneKick(ctx, now);
        }
        // Snare on 4, 12
        if (beatIdx === 4 || beatIdx === 12) {
          playChiptuneSnare(ctx, now);
        }
        // Fast active Hi-hat on steps
        if (beatIdx % 2 === 1) {
          playChiptuneHihat(ctx, now);
        }
      }
      
      let freq = 0;
      if (song.customMelody) {
        freq = song.customMelody[i];
      } else {
        // Soothing melodic scales - ascends gently and descends smoothly (much more melodic & less creepy!)
        const pattern = [0, 2, 4, 6, 5, 4, 2, 1];
        const noteIdx = pattern[i % pattern.length] % song.notes.length;
        freq = song.notes[noteIdx];
      }

      // Play note structure
      const shouldPlay = (isRick || isFunky || isSeeYouAgain || isBadApple) ? (freq > 0) : (i !== 7);

      if (shouldPlay) {
        if (isRick) {
          // Play beautiful electronic piano & retro synth layered keys!
          // 1. Classic DX-style electric piano strike
          const pianoOsc = ctx.createOscillator();
          const pianoGain = ctx.createGain();
          pianoOsc.connect(pianoGain);
          pianoGain.connect(ctx.destination);
          
          pianoOsc.type = "sine"; 
          pianoOsc.frequency.setValueAtTime(freq, now);
          
          // Vintage piano envelope (Instant punchy attack, exponential release)
          pianoGain.gain.setValueAtTime(0, now);
          pianoGain.gain.linearRampToValueAtTime(0.028, now + 0.004);
          pianoGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
          
          pianoOsc.start(now);
          pianoOsc.stop(now + 0.38);

          // 2. High Octave Piano Hammer tines (for metallic sparkly keyboard attacks)
          const tineOsc = ctx.createOscillator();
          const tineGain = ctx.createGain();
          tineOsc.connect(tineGain);
          tineGain.connect(ctx.destination);
          
          tineOsc.type = "triangle";
          tineOsc.frequency.setValueAtTime(freq * 2, now); // Octave higher
          
          // Sharp hammer strike chime
          tineGain.gain.setValueAtTime(0, now);
          tineGain.gain.linearRampToValueAtTime(0.012, now + 0.002);
          tineGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
          
          tineOsc.start(now);
          tineOsc.stop(now + 0.15);

          // 3. Lush 80s Electronic Poly-Synth layer (detuned dual sawtooth/triangle)
          const synthOsc1 = ctx.createOscillator();
          const synthOsc2 = ctx.createOscillator();
          const synthGain = ctx.createGain();
          const synthFilter = ctx.createBiquadFilter();
          
          synthOsc1.connect(synthFilter);
          synthOsc2.connect(synthFilter);
          synthFilter.connect(synthGain);
          synthGain.connect(ctx.destination);
          
          synthOsc1.type = "sawtooth";
          synthOsc2.type = "triangle";
          
          // Detune to generate organic rich chorus/vibrato/brass texture
          synthOsc1.frequency.setValueAtTime(freq * 0.996, now);
          synthOsc2.frequency.setValueAtTime(freq * 1.004, now);
          
          // High quality dynamic sweeping lowpass filter
          synthFilter.type = "lowpass";
          synthFilter.frequency.setValueAtTime(2500, now);
          synthFilter.frequency.exponentialRampToValueAtTime(750, now + 0.28);
          synthFilter.Q.setValueAtTime(1.1, now);
          
          // Slightly padded soft synth attack, then release
          synthGain.gain.setValueAtTime(0, now);
          synthGain.gain.linearRampToValueAtTime(0.018, now + 0.016); // 16ms attack
          synthGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.40);
          
          synthOsc1.start(now);
          synthOsc2.start(now);
          synthOsc1.stop(now + 0.45);
          synthOsc2.stop(now + 0.45);
        } else if (isSeeYouAgain) {
          // Beautiful nostalgic emotional chiptune synth (8-bit square/triangle ballad layout)
          const osc1 = ctx.createOscillator();
          const osc2 = ctx.createOscillator();
          const pGain = ctx.createGain();
          const pFilter = ctx.createBiquadFilter();

          osc1.connect(pFilter);
          osc2.connect(pFilter);
          pFilter.connect(pGain);
          pGain.connect(ctx.destination);

          // Warm retro chiptune blend
          osc1.type = "triangle";
          osc2.type = "sine";
          osc1.frequency.setValueAtTime(freq * 0.997, now);
          osc2.frequency.setValueAtTime(freq * 1.003, now);

          pFilter.type = "lowpass";
          pFilter.frequency.setValueAtTime(1500, now);
          pFilter.frequency.exponentialRampToValueAtTime(950, now + 0.22);

          pGain.gain.setValueAtTime(0, now);
          pGain.gain.linearRampToValueAtTime(0.024, now + 0.015); // soft warm keyboard dynamic
          pGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.36); // emotional ringing sustain decay

          osc1.start(now);
          osc2.start(now);
          osc1.stop(now + 0.4);
          osc2.stop(now + 0.4);
        } else if (isBadApple) {
          // Energetic 8-bit gameboy square wave lead
          const pulseOsc = ctx.createOscillator();
          const pulseGain = ctx.createGain();
          const pulseFilter = ctx.createBiquadFilter();

          pulseOsc.connect(pulseFilter);
          pulseFilter.connect(pulseGain);
          pulseGain.connect(ctx.destination);

          // Authentic 25% duty cycle square sound (simulated with standard square and filter)
          pulseOsc.type = "square";
          pulseOsc.frequency.setValueAtTime(freq, now);

          pulseFilter.type = "lowpass";
          pulseFilter.frequency.setValueAtTime(2200, now);

          // Fast aggressive envelope
          pulseGain.gain.setValueAtTime(0, now);
          pulseGain.gain.linearRampToValueAtTime(0.018, now + 0.005);
          pulseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);

          pulseOsc.start(now);
          pulseOsc.stop(now + 0.22);
        } else {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          const filter = ctx.createBiquadFilter();

          osc.connect(filter);
          filter.connect(gain);
          gain.connect(ctx.destination);

          // Soft filter cut-off to reduce digital buzz and emulate warm analog acoustics
          filter.type = "lowpass";
          filter.frequency.setValueAtTime(1400, now);

          // Waveforms: Sawtooth for Funkytown, Sine or very soft Triangle waves for others
          if (isFunky) {
            osc.type = "sawtooth";
          } else {
            osc.type = (songKey.includes("Breeze") || songKey.includes("Field")) ? "triangle" : "sine";
          }
          osc.frequency.setValueAtTime(freq, now);

          if (isFunky) {
            // Funkytown pitch kick
            osc.frequency.setValueAtTime(freq * 1.015, now);
            osc.frequency.exponentialRampToValueAtTime(freq, now + 0.03);
            // Vibrato
            osc.frequency.setValueAtTime(freq, now + 0.06);
            osc.frequency.linearRampToValueAtTime(freq * 1.006, now + 0.12);
            osc.frequency.linearRampToValueAtTime(freq * 0.994, now + 0.22);
          } else if (songKey.includes("Dew") || songKey.includes("Breeze")) {
            osc.frequency.setValueAtTime(freq, now);
            osc.frequency.linearRampToValueAtTime(freq * 1.015, now + 0.15);
            osc.frequency.linearRampToValueAtTime(freq * 0.985, now + 0.35);
          }

          // Beautiful volume envelope with fast/slow attack and natural ringing trail
          gain.gain.setValueAtTime(0, now);
          if (isFunky) {
            gain.gain.linearRampToValueAtTime(0.022, now + 0.01); // Quick attack
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.20); // Sharp retro cutoff
          } else {
            gain.gain.linearRampToValueAtTime(0.024, now + 0.08); // 80ms slow onset attack
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.55); // long 550ms natural ringing trail
          }

          osc.start(now);
          osc.stop(now + (isFunky ? 0.26 : 0.65));
        }

        // 1. "Lotus Water Dew" special crystal liquid waterdrop echo
        if (songKey.includes("Dew") && i % 2 === 0) {
          const echoOsc = ctx.createOscillator();
          const echoGain = ctx.createGain();
          echoOsc.connect(echoGain);
          echoGain.connect(ctx.destination);
          
          echoOsc.type = "sine";
          // Perfect fifth harmonic, echo delayed by 180ms
          echoOsc.frequency.setValueAtTime(freq * 1.5, now + 0.18);
          echoGain.gain.setValueAtTime(0, now + 0.18);
          echoGain.gain.linearRampToValueAtTime(0.005, now + 0.22);
          echoGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
          
          echoOsc.start(now + 0.18);
          echoOsc.stop(now + 0.6);
        }

        // 2. "Crystal Morning Ray" beautiful shimmering high-frequency crystal glow
        if (songKey.includes("Ray") && i % 4 === 0) {
          const chimeOsc = ctx.createOscillator();
          const chimeGain = ctx.createGain();
          chimeOsc.connect(chimeGain);
          chimeGain.connect(ctx.destination);
          
          chimeOsc.type = "sine";
          // Soft octave crystal ring
          chimeOsc.frequency.setValueAtTime(freq * 2, now);
          chimeGain.gain.setValueAtTime(0, now);
          chimeGain.gain.linearRampToValueAtTime(0.006, now + 0.04);
          chimeGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
          
          chimeOsc.start(now);
          chimeOsc.stop(now + 0.4);
        }

        // 3. Bass line chord support
        if (isRick) {
          // Play triangle bass on top of beats of 4
          if (i % 4 === 0) {
            const bassOsc = ctx.createOscillator();
            const bassGain = ctx.createGain();
            const bassFilter = ctx.createBiquadFilter();

            bassOsc.connect(bassFilter);
            bassFilter.connect(bassGain);
            bassGain.connect(ctx.destination);

            bassFilter.type = "lowpass";
            bassFilter.frequency.setValueAtTime(600, now);

            bassOsc.type = "triangle"; // Nice heavy chiptune triangle root bass

            const bassRoots = [
              146.83, 146.83, 164.81, 164.81, // Bar 1 & 2: D3, E3
              138.59, 138.59, 92.50, 92.50,   // Bar 3 & 4: C#3, F#2
              146.83, 146.83, 164.81, 164.81, // Bar 5 & 6: D3, E3
              110.00, 110.00, 123.47, 164.81  // Bar 7 & 8: A2, B2 to E3
            ];
            const chordIdx = Math.floor((i % 64) / 4);
            const bassFreq = bassRoots[chordIdx];

            bassOsc.frequency.setValueAtTime(bassFreq, now);

            bassGain.gain.setValueAtTime(0, now);
            bassGain.gain.linearRampToValueAtTime(0.045, now + 0.02);
            bassGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);

            bassOsc.start(now);
            bassOsc.stop(now + 0.5);
          }
        } else if (isFunky) {
          // Bouncing 8-bit disco bassline on steps of 2
          if (i % 2 === 0) {
            const bassOsc = ctx.createOscillator();
            const bassGain = ctx.createGain();
            const bassFilter = ctx.createBiquadFilter();

            bassOsc.connect(bassFilter);
            bassFilter.connect(bassGain);
            bassGain.connect(ctx.destination);

            bassFilter.type = "lowpass";
            bassFilter.frequency.setValueAtTime(400, now);

            bassOsc.type = "triangle"; // Groovy triangle bass

            // Bouncing groove around C minor: C2 (65.41), Eb2 (77.78), G2 (98.00), C3 (130.81), Bb2 (116.54)
            const bassPats = [
              65.41, 65.41, 77.78, 87.31, // C2, C2, Eb2, F2
              98.00, 98.00, 116.54, 130.81 // G2, G2, Bb2, C3
            ];
            const bassFreq = bassPats[(i / 2) % bassPats.length];

            bassOsc.frequency.setValueAtTime(bassFreq, now);

            bassGain.gain.setValueAtTime(0, now);
            bassGain.gain.linearRampToValueAtTime(0.048, now + 0.015);
            bassGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);

            bassOsc.start(now);
            bassOsc.stop(now + 0.3);
          }
        } else if (isSeeYouAgain) {
          // Warm nostalgic triangle bass for the beautiful chords of See You Again
          if (i % 8 === 0) {
            const bassOsc = ctx.createOscillator();
            const bassGain = ctx.createGain();
            const bassFilter = ctx.createBiquadFilter();

            bassOsc.connect(bassFilter);
            bassFilter.connect(bassGain);
            bassGain.connect(ctx.destination);

            bassFilter.type = "lowpass";
            bassFilter.frequency.setValueAtTime(280, now);

            bassOsc.type = "triangle";

            // Chords: Am (A1: 55.00Hz), C (C2: 65.41Hz), F (F1: 43.65Hz), C (C2: 65.41Hz)
            const chordIdx = Math.floor(i / 16) % 4;
            const bassFreqs = [55.00, 65.41, 43.65, 65.41];
            const bassFreq = bassFreqs[chordIdx];

            bassOsc.frequency.setValueAtTime(bassFreq, now);

            bassGain.gain.setValueAtTime(0, now);
            bassGain.gain.linearRampToValueAtTime(0.045, now + 0.02);
            bassGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.6); // long emotional support baseline

            bassOsc.start(now);
            bassOsc.stop(now + 0.65);
          }
        } else if (isBadApple) {
          // Bouncing rapid gameboy fast minor bass
          if (i % 2 === 0) {
            const bassOsc = ctx.createOscillator();
            const bassGain = ctx.createGain();
            const bassFilter = ctx.createBiquadFilter();

            bassOsc.connect(bassFilter);
            bassFilter.connect(bassGain);
            bassGain.connect(ctx.destination);

            bassFilter.type = "lowpass";
            bassFilter.frequency.setValueAtTime(450, now);

            bassOsc.type = "sawtooth"; // Thick retro synth bass

            // Progression: E1 (41.20), C2 (65.41), D2 (73.42), B1 (58.27)
            const chordIdx = Math.floor(i / 8) % 4;
            const bassFreqs = [41.20, 65.41, 73.42, 58.27];
            const bassFreq = bassFreqs[chordIdx];

            bassOsc.frequency.setValueAtTime(bassFreq, now);

            bassGain.gain.setValueAtTime(0, now);
            bassGain.gain.linearRampToValueAtTime(0.040, now + 0.01);
            bassGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);

            bassOsc.start(now);
            bassOsc.stop(now + 0.22);
          }
        } else if (i === 0 || i === 4) {
          const bassOsc = ctx.createOscillator();
          const bassGain = ctx.createGain();
          bassOsc.connect(bassGain);
          bassGain.connect(ctx.destination);
          
          bassOsc.type = "sine";
          // Deep supporting sub-bass note
          bassOsc.frequency.setValueAtTime(song.notes[0] / 2, now);
          
          bassGain.gain.setValueAtTime(0, now);
          bassGain.gain.linearRampToValueAtTime(0.015, now + 0.18); // very warm slow onset
          bassGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.2); // extra cozy long natural tail
          
          bassOsc.start(now);
          bassOsc.stop(now + 1.3);
        }

        // Notify visual elements
        onBeep(freq);
      }
      
      stepMeta++;
    }, stepDelay);

  } catch (error) {
    console.warn("Music error:", error);
  }
};

export const stopRetroMusic = () => {
  if (musicInterval) {
    clearInterval(musicInterval);
    musicInterval = null;
  }
};
