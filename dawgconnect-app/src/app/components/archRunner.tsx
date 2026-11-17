// Splash page hero: looks like a normal campus photo.
// Hidden extra: press Space while it's on screen and the photo glitches into a
// pixel-art runner game. Space / Up = jump (hold for higher), Down = drop faster,
// Esc = turn back into the photo.
"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

// ---------- look ----------
const COLORS: Record<string, string> = {
  k: "#221d1b", // ink
  w: "#f5efe6", // cream
  s: "#cfc2b0", // cream shadow
  r: "#ba0c2f", // UGA red
};
const SKY = "#f3e9dc";
const FAR = "#e4d7c6";
const GROUND = "#e9dfd1";
const SPECK = "#d3c6b4";
const HEDGE = "#3f5a36";
const HEDGE_LIGHT = "#5b7b4d";
const TREE = "#6e8a5c";
const TREE_DARK = "#4f6a42";
const MUTED = "#8a817a";

// ---------- game tuning (in game pixels) ----------
const GAME_WIDTH = 160; // about this many pixels across, whatever the screen size
const STEP = 1 / 60; // fixed physics step, so it plays the same on every laptop
const GRAVITY = 620;
const JUMP_SPEED = 192;
const START_SPEED = 72;
const MAX_SPEED = 170;
const DOG_X = 14;
const TO_GAME = 0.75; // seconds for photo -> game
const TO_PHOTO = 0.6; // seconds for game -> photo

// ---------- sprites ----------
// The bulldog in a red sweater, facing right. "." = see-through.
const BODY = [
  "..kkkkkkkkkkk",
  "kkrrrrrrrrrwk",
  ".krrrrrrrrrwk",
  ".krrrrrrrrrwk",
  ".kwrrrrrrrrwk",
  ".kwwwwwwwwwwk",
  "..kkkkkkkkkk.",
];
const HEAD = [
  ".kk..kk.",
  "kwwkkwwk",
  "kwwwwwwk",
  "kwkwwkwk",
  "kwwwwwwk",
  "kwwkkwwk",
  "kswwwwsk",
  "ksswwssk",
  ".kkkkkk.",
];
const HEAD_HURT = [
  "........",
  "kkkkkkkk",
  "kwwwwwwk",
  "kkkwwkkk",
  "kwwwwwwk",
  "kwwkkwwk",
  "kswwwwsk",
  "ksswrssk",
  ".kkkrkk.",
];
type DogFrame = "stand" | "runA" | "runB" | "jump" | "hurt";
const LEGS: Record<DogFrame, string[]> = {
  stand: ["..kk.kk..kk.kk....", "..kk.kk..kk.kk...."],
  runA: [".kk..kk..kk..kk...", ".kk..........kk..."],
  runB: ["...kk.kk.kk.kk....", "....kk......kk...."],
  jump: ["..kkk.....kkk.....", ".................."],
  hurt: ["..kk.kk..kk.kk....", "..kk.kk..kk.kk...."],
};
const DOG_W = 18;
const DOG_H = 14;

function dogRows(frame: DogFrame) {
  const grid = Array.from({ length: DOG_H }, () => Array<string>(DOG_W).fill("."));
  const put = (rows: string[], ox: number, oy: number) =>
    rows.forEach((row, r) =>
      [...row].forEach((ch, c) => {
        if (ch !== ".") grid[oy + r][ox + c] = ch;
      })
    );
  put(BODY, 0, 5);
  put(frame === "hurt" ? HEAD_HURT : HEAD, 10, 0);
  put(LEGS[frame], 0, 12);
  return grid.map((row) => row.join(""));
}

// Tiny pixel font for the score and messages: 5 rows, most letters 3 wide, M and V 5 wide
const FONT: Record<string, string> = {
  "0": "111101101101111", "1": "010110010010111", "2": "111001111100111", "3": "111001111001111",
  "4": "101101111001001", "5": "111100111001111", "6": "111100111101111", "7": "111001010010010",
  "8": "111101111101111", "9": "111101111001111", A: "010101111101101", B: "110101110101110",
  C: "011100100100011", D: "110101101101110", E: "111100110100111", G: "011100101101011",
  H: "101101111101101", I: "111010010010111", M: "1000111011101011000110001", N: "110101101101101",
  O: "010101101101010", P: "110101110100100", R: "110101110101101", S: "011100010001110",
  T: "111010010010010", U: "101101101101111", V: "1000110001100010101000100", X: "101101010101101",
  Y: "101101010010010", ":": "000010000010000", " ": "000000000000000",
};

type Obstacle = { x: number; w: number; h: number; kind: "hedge" | "books"; seed: number };
type Dust = { x: number; y: number; vx: number; vy: number; life: number };
type Mode = "photo" | "toGame" | "playing" | "over" | "toPhoto";

// Same "random" number every time for the same input, so scenery doesn't flicker
function hash(n: number) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function isTyping(target: EventTarget | null) {
  const el = target as HTMLElement | null;
  if (!el) return false;
  const tag = el.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || tag === "BUTTON" || el.isContentEditable;
}

type Props = { photoSrc: string; photoAlt: string };

export default function ArchRunner({ photoSrc, photoAlt }: Props) {
  const boxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const box = boxRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!box || !canvas || !ctx) return;

    // Low-resolution buffer the game is drawn into, then scaled up with sharp pixels
    const buffer = document.createElement("canvas");
    const bctx = buffer.getContext("2d")!;
    // Even smaller canvas used to pixelate the photo
    const tiny = document.createElement("canvas");
    const tctx = tiny.getContext("2d")!;

    const photo = new window.Image();
    photo.src = photoSrc;

    // Pre-draw every sprite once
    function makeSprite(rows: string[]) {
      const c = document.createElement("canvas");
      c.width = rows[0].length;
      c.height = rows.length;
      const x = c.getContext("2d")!;
      rows.forEach((row, r) =>
        [...row].forEach((ch, col) => {
          if (COLORS[ch]) {
            x.fillStyle = COLORS[ch];
            x.fillRect(col, r, 1, 1);
          }
        })
      );
      return c;
    }
    const dogSprites = Object.fromEntries(
      (Object.keys(LEGS) as DogFrame[]).map((f) => [f, makeSprite(dogRows(f))])
    ) as Record<DogFrame, HTMLCanvasElement>;
    const archSprite = makeArch();

    let pixel = 4; // screen pixels per game pixel
    let bufW = GAME_WIDTH;
    let bufH = 100;
    let groundY = 72;
    let visible = true;

    const g = {
      mode: "photo" as Mode,
      modeTime: 0, // seconds in the current mode
      time: 0,
      speed: START_SPEED,
      distance: 0,
      dogY: 0, // height above the ground
      dogVy: 0,
      fastFall: false,
      landSquash: 0,
      obstacles: [] as Obstacle[],
      dust: [] as Dust[],
      nextGap: 0,
      score: 0,
      best: Number(localStorage.getItem("archRunnerBest")) || 0,
      shake: 0,
    };

    function setMode(mode: Mode) {
      g.mode = mode;
      g.modeTime = 0;
    }

    // ---------- sizing ----------
    function resize() {
      const rect = box!.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas!.width = Math.max(1, Math.round(rect.width * dpr));
      canvas!.height = Math.max(1, Math.round(rect.height * dpr));
      pixel = Math.max(2, Math.round(canvas!.width / GAME_WIDTH));
      bufW = Math.ceil(canvas!.width / pixel);
      bufH = Math.ceil(canvas!.height / pixel);
      buffer.width = bufW;
      buffer.height = bufH;
      groundY = Math.floor(bufH * 0.72);
    }
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(box);
    resize();

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting && entry.intersectionRatio > 0.3;
      },
      { threshold: [0, 0.3, 1] }
    );
    visibilityObserver.observe(box);

    // ---------- game control ----------
    function resetRun() {
      g.speed = START_SPEED;
      g.distance = 0;
      g.dogY = 0;
      g.dogVy = 0;
      g.fastFall = false;
      g.obstacles = [];
      g.dust = [];
      g.nextGap = 110;
      g.score = 0;
      g.shake = 0;
    }

    function jump() {
      if (g.dogY === 0) {
        g.dogVy = JUMP_SPEED;
        puff(DOG_X + 4, 3);
      }
    }

    function puff(x: number, count: number) {
      for (let i = 0; i < count; i++) {
        g.dust.push({ x, y: groundY - 1, vx: -20 - Math.random() * 30, vy: 10 + Math.random() * 20, life: 0.35 });
      }
    }

    function onKeyDown(e: KeyboardEvent) {
      if (isTyping(e.target) || e.metaKey || e.ctrlKey || e.altKey) return;
      const isJumpKey = e.code === "Space" || e.code === "ArrowUp";

      if (e.code === "Escape" && (g.mode === "playing" || g.mode === "over")) {
        setMode("toPhoto");
        return;
      }
      if (!visible) return;

      if (isJumpKey) {
        e.preventDefault(); // don't scroll the page
        if (e.repeat) return;
        if (g.mode === "photo") {
          resetRun();
          setMode("toGame");
        } else if (g.mode === "playing") {
          jump();
        } else if (g.mode === "over" && g.modeTime > 0.5) {
          resetRun();
          setMode("playing");
        }
      } else if (e.code === "ArrowDown" && g.mode === "playing") {
        e.preventDefault();
        g.fastFall = true;
      }
    }

    function onKeyUp(e: KeyboardEvent) {
      if (e.code === "Space" || e.code === "ArrowUp") {
        if (g.dogVy > 80) g.dogVy = 80; // let go early = smaller jump
      } else if (e.code === "ArrowDown") {
        g.fastFall = false;
      }
    }

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);

    // ---------- update (fixed step) ----------
    function step(dt: number) {
      g.time += dt;
      g.modeTime += dt;
      g.shake = Math.max(0, g.shake - dt);
      g.landSquash = Math.max(0, g.landSquash - dt);

      for (const d of g.dust) {
        d.x += d.vx * dt;
        d.y -= d.vy * dt;
        d.vy -= 60 * dt;
        d.life -= dt;
      }
      g.dust = g.dust.filter((d) => d.life > 0);

      if (g.mode === "toGame" && g.modeTime >= TO_GAME) setMode("playing");
      if (g.mode === "toPhoto" && g.modeTime >= TO_PHOTO) setMode("photo");
      if (g.mode !== "playing") return;

      g.speed = Math.min(MAX_SPEED, g.speed + 3 * dt);
      g.distance += g.speed * dt;
      g.score = Math.floor(g.distance / 6);

      // Dog physics
      const wasInAir = g.dogY > 0;
      g.dogVy -= GRAVITY * (g.fastFall ? 3 : 1) * dt;
      g.dogY += g.dogVy * dt;
      if (g.dogY <= 0) {
        g.dogY = 0;
        g.dogVy = 0;
        if (wasInAir) {
          g.landSquash = 0.08;
          puff(DOG_X + 6, 4);
        }
      }

      // Obstacles
      for (const ob of g.obstacles) ob.x -= g.speed * dt;
      g.obstacles = g.obstacles.filter((ob) => ob.x + ob.w > -4);
      g.nextGap -= g.speed * dt;
      if (g.nextGap <= 0) {
        const seed = Math.random();
        const kind = seed < 0.6 ? "hedge" : "books";
        const w = kind === "hedge" ? 7 + Math.floor(Math.random() * 11) : 8;
        const h = kind === "hedge" ? 7 + Math.floor(Math.random() * 5) : 6 + Math.floor(Math.random() * 3) * 3;
        g.obstacles.push({ x: bufW + 4, w, h, kind, seed });
        const jumpDistance = (g.speed * 2 * JUMP_SPEED) / GRAVITY; // room to land after a jump
        g.nextGap = jumpDistance * 1.15 + w + Math.random() * 90;
      }

      // Hit test, with a pixel of forgiveness on each side
      const dogL = DOG_X + 2;
      const dogR = DOG_X + DOG_W - 2;
      const dogB = groundY - g.dogY;
      const dogT = dogB - DOG_H + 3;
      for (const ob of g.obstacles) {
        if (dogR > ob.x + 1 && dogL < ob.x + ob.w - 1 && dogB > groundY - ob.h + 1 && dogT < groundY) {
          setMode("over");
          g.shake = 0.25;
          if (g.score > g.best) {
            g.best = g.score;
            localStorage.setItem("archRunnerBest", String(g.best));
          }
          break;
        }
      }
    }

    // ---------- drawing the game (into the small buffer) ----------
    function px(x: number, y: number, w: number, h: number, color: string) {
      bctx.fillStyle = color;
      bctx.fillRect(Math.round(x), Math.round(y), w, h);
    }

    // The Arch: three iron columns under a curved crown with a seal
    function makeArch() {
      const W = 41;
      const H = 38;
      const c = document.createElement("canvas");
      c.width = W;
      c.height = H;
      const x = c.getContext("2d")!;
      x.fillStyle = COLORS.k;
      for (let i = 0; i < W; i++) {
        const top = Math.round(9 - 9 * Math.sin((Math.PI * i) / (W - 1)));
        x.fillRect(i, top, 1, 3); // the curved crown
        if (i % 4 === 0) x.fillRect(i, top + 3, 1, 10 - top); // filigree bars down to the beam
      }
      x.fillRect(16, 3, 9, 1); // seal outline
      x.fillRect(16, 9, 9, 1);
      x.fillRect(15, 4, 1, 5);
      x.fillRect(25, 4, 1, 5);
      x.fillStyle = COLORS.w;
      x.fillRect(16, 4, 9, 5);
      x.fillStyle = COLORS.k;
      x.fillRect(19, 5, 3, 3);
      x.fillRect(0, 12, W, 3); // beam
      x.fillRect(1, 15, W - 2, 1);
      for (const cx of [3, 19, 35]) {
        x.fillRect(cx - 1, 16, 5, 1); // capital
        x.fillRect(cx, 17, 3, 18); // column
        x.fillRect(cx - 1, 35, 5, 3); // base
      }
      return c;
    }

    function drawFar(offset: number) {
      const spacing = 58;
      const first = Math.floor(offset / spacing) - 1;
      for (let i = first; i < first + bufW / spacing + 3; i++) {
        const x = Math.round(i * spacing - offset);
        const kind = Math.floor(hash(i) * 4);
        if (kind === 0) {
          // Chapel-style bell tower
          px(x + 6, groundY - 30, 6, 30, FAR);
          px(x + 7, groundY - 34, 4, 4, FAR);
          px(x + 8, groundY - 38, 2, 4, FAR);
          px(x, groundY - 14, 18, 14, FAR);
        } else if (kind === 1) {
          // stadium with light towers
          px(x, groundY - 10, 40, 10, FAR);
          px(x + 2, groundY - 12, 36, 2, FAR);
          px(x + 4, groundY - 22, 1, 12, FAR);
          px(x + 2, groundY - 24, 5, 2, FAR);
          px(x + 35, groundY - 22, 1, 12, FAR);
          px(x + 33, groundY - 24, 5, 2, FAR);
        } else if (kind === 2) {
          // columned hall with a roof
          const w = 26 + Math.floor(hash(i + 1) * 12);
          px(x, groundY - 16, w, 16, FAR);
          for (let r = 0; r < 4; r++) px(x + 2 + r, groundY - 20 + r, w - 4 - r * 2, 1, FAR);
        }
      }
    }

    function drawTree(x: number, size: number) {
      const h = Math.round(5 * size);
      px(x, groundY - h, 1, h, TREE_DARK);
      const r = Math.round(4 * size);
      for (let dy = -r; dy <= r; dy++) {
        const half = Math.round(Math.sqrt(r * r - dy * dy));
        px(x - half, groundY - h - r + dy, half * 2 + 1, 1, dy > r / 3 ? TREE_DARK : TREE);
      }
    }

    function drawMid(offset: number) {
      const spacing = 44;
      const first = Math.floor(offset / spacing) - 1;
      for (let i = first; i < first + bufW / spacing + 3; i++) {
        if (hash(i + 70) < 0.35) continue;
        drawTree(Math.round(i * spacing - offset + hash(i + 5) * 14), 1 + hash(i + 6) * 0.8);
      }
      // The Arch comes around every so often
      const archSpacing = 240;
      const archStart = bufW * 0.5;
      const n0 = Math.floor((offset - archStart) / archSpacing) - 1;
      for (let n = n0; n < n0 + 3; n++) {
        const x = Math.round(archStart + n * archSpacing - offset);
        if (x > -50 && x < bufW + 10) bctx.drawImage(archSprite, x, groundY - archSprite.height);
      }
    }

    function drawGround(offset: number) {
      px(0, groundY, bufW, bufH - groundY, GROUND);
      px(0, groundY, bufW, 1, COLORS.k);
      const spacing = 9;
      const first = Math.floor(offset / spacing);
      for (let i = first; i < first + bufW / spacing + 2; i++) {
        px(i * spacing - offset, groundY + 3 + Math.floor(hash(i) * 6), 1 + Math.floor(hash(i + 1) * 3), 1, SPECK);
      }
    }

    function drawObstacle(ob: Obstacle) {
      const top = groundY - ob.h;
      if (ob.kind === "hedge") {
        px(ob.x, top + 2, ob.w, ob.h - 2, HEDGE);
        for (let i = 0; i < ob.w; i += 3) px(ob.x + i, top + (i % 2), 2, 2, HEDGE_LIGHT);
      } else {
        const colors = [COLORS.r, COLORS.k, COLORS.s, "#8f2438"];
        const count = Math.round(ob.h / 3);
        for (let i = 0; i < count; i++) {
          const inset = Math.floor(hash(ob.seed * 100 + i) * 2);
          px(ob.x + inset, groundY - (i + 1) * 3, ob.w - inset - (i % 2), 3, colors[(i + Math.floor(ob.seed * 4)) % 4]);
          px(ob.x + inset + 1, groundY - (i + 1) * 3 + 1, ob.w - inset - 3, 1, COLORS.w); // page edge
        }
      }
    }

    function drawText(text: string, x: number, y: number, color: string, scale = 1, align: "left" | "right" | "center" = "left") {
      const glyphW = (ch: string) => (FONT[ch] ?? FONT[" "]).length / 5;
      const width = [...text].reduce((sum, ch) => sum + (glyphW(ch) + 1) * scale, 0) - scale;
      let cx = align === "right" ? x - width : align === "center" ? Math.round(x - width / 2) : x;
      bctx.fillStyle = color;
      for (const ch of text) {
        const glyph = FONT[ch] ?? FONT[" "];
        const w = glyph.length / 5;
        for (let i = 0; i < glyph.length; i++) {
          if (glyph[i] === "1") bctx.fillRect(cx + (i % w) * scale, y + Math.floor(i / w) * scale, scale, scale);
        }
        cx += (w + 1) * scale;
      }
    }

    function drawGame() {
      bctx.imageSmoothingEnabled = false;
      px(0, 0, bufW, groundY, SKY);
      // sun and clouds
      px(Math.round(bufW * 0.55), 14, 10, 10, "#ecd3cc");
      const cloudOffset = g.distance * 0.08 + g.time * 2;
      for (let i = -1; i < 4; i++) {
        const cx = Math.round(((i * 70 - cloudOffset) % (bufW + 70) + bufW + 70) % (bufW + 70)) - 35;
        const cy = 10 + Math.floor(hash(i + 20) * 18);
        px(cx, cy, 14, 3, "#fbf7f1");
        px(cx + 3, cy - 2, 7, 2, "#fbf7f1");
      }
      drawFar(g.distance * 0.2);
      drawMid(g.distance * 0.5);
      drawGround(g.distance);
      for (const ob of g.obstacles) drawObstacle(ob);
      for (const d of g.dust) px(d.x, d.y, 1, 1, d.life > 0.15 ? COLORS.s : SPECK);

      // Dog: 2-frame run cycle that speeds up with the game
      let frame: DogFrame = "stand";
      if (g.mode === "over") frame = "hurt";
      else if (g.mode === "playing") {
        if (g.dogY > 0) frame = "jump";
        else frame = Math.floor(g.distance / 7) % 2 === 0 ? "runA" : "runB";
      }
      const bob = frame === "runB" ? -1 : 0;
      const squash = g.landSquash > 0 ? 1 : 0;
      bctx.drawImage(dogSprites[frame], DOG_X, Math.round(groundY - DOG_H - g.dogY + bob + squash));

      // Score, in yards
      drawText(`YD ${String(g.score).padStart(4, "0")}`, bufW - 4, 4, COLORS.k, 1, "right");
      drawText(`HI ${String(g.best).padStart(4, "0")}`, bufW - 4, 11, COLORS.r, 1, "right");

      if (g.mode === "over") {
        drawText("GAME OVER", bufW / 2, Math.floor(groundY * 0.3), COLORS.k, 2, "center");
        drawText("SPACE: RUN   ESC: EXIT", bufW / 2, Math.floor(groundY * 0.3) + 14, MUTED, 1, "center");
      }
    }

    // ---------- drawing to the screen ----------
    function blitGame(alpha = 1) {
      const sx = g.shake > 0 ? Math.round((Math.random() - 0.5) * 2) * pixel : 0;
      const sy = g.shake > 0 ? Math.round((Math.random() - 0.5) * 2) * pixel : 0;
      if (alpha === 1 && g.shake > 0) {
        ctx!.fillStyle = SKY; // cover the edges the shake would uncover
        ctx!.fillRect(0, 0, canvas!.width, canvas!.height);
      }
      ctx!.globalAlpha = alpha;
      ctx!.imageSmoothingEnabled = false;
      ctx!.drawImage(buffer, 0, 0, bufW, bufH, sx, sy, bufW * pixel, bufH * pixel);
      ctx!.globalAlpha = 1;
    }

    // Draw the photo (cropped like object-cover) with big square pixels
    function drawPixelPhoto(block: number) {
      const cw = canvas!.width;
      const ch = canvas!.height;
      if (!photo.complete || !photo.naturalWidth) {
        ctx!.fillStyle = SKY;
        ctx!.fillRect(0, 0, cw, ch);
        return;
      }
      const tw = Math.max(1, Math.round(cw / block));
      const th = Math.max(1, Math.round(ch / block));
      tiny.width = tw;
      tiny.height = th;
      const s = Math.max(tw / photo.naturalWidth, th / photo.naturalHeight);
      const dw = photo.naturalWidth * s;
      const dh = photo.naturalHeight * s;
      tctx.imageSmoothingEnabled = true;
      tctx.drawImage(photo, (tw - dw) / 2, (th - dh) / 2, dw, dh);
      ctx!.imageSmoothingEnabled = false;
      ctx!.drawImage(tiny, 0, 0, tw, th, 0, 0, cw, ch);
    }

    // A few rows of the screen jump sideways, like a bad signal
    function glitch(strength: number) {
      const cw = canvas!.width;
      const ch = canvas!.height;
      const bands = 2 + Math.floor(Math.random() * 4);
      for (let i = 0; i < bands; i++) {
        const y = Math.floor(Math.random() * ch);
        const h = Math.max(pixel, Math.floor(Math.random() * ch * 0.06));
        const dx = Math.round((Math.random() - 0.5) * cw * 0.12 * strength);
        ctx!.drawImage(canvas!, 0, y, cw, h, dx, y, cw, h);
        ctx!.fillStyle = `rgba(186, 12, 47, ${0.18 * strength})`;
        ctx!.fillRect(0, y, cw, Math.max(1, Math.floor(h / 3)));
      }
    }

    function render() {
      const cw = canvas!.width;
      const ch = canvas!.height;
      const maxBlock = pixel * 5;

      if (g.mode === "photo") {
        // the real <Image> underneath shows through
        if (canvas!.style.visibility !== "hidden") {
          ctx!.clearRect(0, 0, cw, ch);
          canvas!.style.visibility = "hidden";
        }
        return;
      }
      canvas!.style.visibility = "visible";

      if (g.mode === "toGame") {
        const t = g.modeTime / TO_GAME;
        const breakUp = Math.min(1, t / 0.6); // photo breaks into pixels
        drawPixelPhoto(1 + Math.pow(breakUp, 2) * (maxBlock - 1));
        if (t > 0.2 && t < 0.75) glitch(1 - Math.abs(t - 0.47) / 0.28);
        if (t > 0.55) {
          drawGame();
          blitGame(Math.min(1, (t - 0.55) / 0.45));
        }
        return;
      }

      if (g.mode === "toPhoto") {
        const t = g.modeTime / TO_PHOTO;
        const back = Math.max(0, (t - 0.3) / 0.7); // pixels sharpen back into the photo
        drawPixelPhoto(maxBlock - Math.pow(back, 0.6) * (maxBlock - 1));
        if (t < 0.45) {
          drawGame();
          blitGame(1 - t / 0.45);
          glitch(0.6);
        }
        return;
      }

      drawGame();
      ctx!.clearRect(0, 0, cw, ch);
      blitGame();
    }

    // ---------- loop ----------
    let raf = 0;
    let last = performance.now();
    let acc = 0;
    function tick(now: number) {
      acc += Math.min(0.1, (now - last) / 1000); // cap so a lag spike can't teleport things
      last = now;
      while (acc >= STEP) {
        step(STEP);
        acc -= STEP;
      }
      render();
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, [photoSrc]);

  return (
    <div ref={boxRef} className="absolute inset-0">
      <Image
        className="object-cover"
        src={photoSrc}
        alt={photoAlt}
        fill
        sizes="(min-width: 768px) 50vw, 100vw"
        priority
      />
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 block h-full w-full"
        style={{ visibility: "hidden" }}
        aria-hidden="true"
      />
    </div>
  );
}
