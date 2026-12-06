import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Play, Pause, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { BoyRigSvg } from './BoyRigSvg';
import { BoyBackViewSvg } from './BoyBackViewSvg';
import { useCharacterLife } from '../hooks/useCharacterLife';
import { attachFrontWalkMotion } from '../hooks/useGsapRigMotion';

export const SHORTS_DURATION = 6.29;
const DURATION = SHORTS_DURATION;

interface ShortsPlayerProps {
  remotionFrame?: number;
  remotionFps?: number;
}

export function ShortsPlayer({ remotionFrame, remotionFps = 30 }: ShortsPlayerProps = {}) {
  const isRemotion = remotionFrame !== undefined;
  const stageRef = useRef<HTMLDivElement | null>(null);
  const boyFrontRef = useRef<SVGSVGElement | null>(null);
  const boyBackRef = useRef<SVGSVGElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const { blink: boyBlink } = useCharacterLife({
    timeSec: isRemotion ? (remotionFrame ?? 0) / remotionFps : currentTime,
    speaking: false,
  });

  useLayoutEffect(() => {
    const stage = stageRef.current;
    const boyFront = boyFrontRef.current;
    const boyBack = boyBackRef.current;
    if (!stage || !boyFront || !boyBack) return;

    const ctx = gsap.context(() => {
      const closedDoor = stage.querySelector('#closed-door-group');
      const openDoor = stage.querySelector('#open-door-group');
      const momPeek = stage.querySelector('#mom-peek-group');
      const boyFrontWrap = stage.querySelector('#boy-front-wrapper');
      const boyBackWrap = stage.querySelector('#boy-back-wrapper');
      const cameraRoot = stage.querySelector('#shorts-camera-root');

      // Subparts of Boy Back Rig (2-Bone Arms + Upper Body Lean)
      const bUpper = boyBack.querySelector('[data-part="upperBody"]');
      const bArmL = boyBack.querySelector('[data-part="armLeft"]');
      const bArmR = boyBack.querySelector('[data-part="armRight"]');
      const bForearmL = boyBack.querySelector('[data-subpart="forearm-left"]');
      const bForearmR = boyBack.querySelector('[data-subpart="forearm-right"]');
      const bHead = boyBack.querySelector('[data-part="head"]');

      const tl = gsap.timeline({
        paused: true,
        onUpdate: () => {
          setCurrentTime(tl.time());
        },
        onComplete: () => {
          setIsPlaying(false);
        },
      });

      // Initial state (0.00s): Apply immediately via gsap.set AND record at t=0 on timeline
      gsap.set(closedDoor, { autoAlpha: 1, scaleX: 1, transformOrigin: 'right center' });
      gsap.set(openDoor, { autoAlpha: 0, scaleX: 0.04, transformOrigin: 'right center' });
      gsap.set(momPeek, { x: -135, y: 0, autoAlpha: 0 });
      gsap.set(boyFrontWrap, { x: 0, xPercent: -50, y: 0, scale: 0.74, transformOrigin: '50% 90%', autoAlpha: 0 });
      gsap.set(boyBackWrap, { x: -10, xPercent: -50, y: 0, scale: 1, transformOrigin: '50% 90%', autoAlpha: 0 });

      tl.set(closedDoor, { autoAlpha: 1, scaleX: 1, transformOrigin: 'right center' }, 0)
        .set(openDoor, { autoAlpha: 0, scaleX: 0.04, transformOrigin: 'right center' }, 0)
        .set(momPeek, { x: -135, y: 0, autoAlpha: 0 }, 0)
        .set(boyFrontWrap, { x: 0, xPercent: -50, y: 0, scale: 0.74, transformOrigin: '50% 90%', autoAlpha: 0 }, 0)
        .set(boyBackWrap, { x: -10, xPercent: -50, y: 0, scale: 1, transformOrigin: '50% 90%', autoAlpha: 0 }, 0);

      // 0.58s -> 1.04s: Main Jaali Door swings OPEN cleanly at the right hinge (no ghostly cross-fade)
      tl.to(closedDoor, { scaleX: 0.04, duration: 0.22, ease: 'power2.in' }, 0.58)
        .set(closedDoor, { autoAlpha: 0 }, 0.80)
        .set(openDoor, { autoAlpha: 1 }, 0.78)
        .to(openDoor, { scaleX: 1, duration: 0.26, ease: 'power2.out' }, 0.78);

      // 0.78s -> 2.35s: Boy (Front View, Angry + Backpack Straps) stomps out centered in doorway along hallway floor
      tl.to(boyFrontWrap, { autoAlpha: 1, duration: 0.12 }, 0.78)
        .to(boyFrontWrap, { y: 102, scale: 1.02, duration: 1.55, ease: 'power1.inOut' }, 0.80);
      attachFrontWalkMotion(boyFront, tl, {
        startAt: 0.80,
        half: 0.25,
        repeat: 5,
        intensity: 1.35,
      });

      // 2.35s: Boy lands on green doormat and turns into Back-View (Green Backpack visible)
      tl.set(boyFrontWrap, { autoAlpha: 0 }, 2.35)
        .set(boyBackWrap, { autoAlpha: 1, x: -10, xPercent: -50, y: 10 }, 2.35)
        .to(boyBackWrap, { y: 0, duration: 0.24, ease: 'bounce.out' }, 2.35);

      // 2.38s -> 4.76s: Mom peeks out clearly from behind the left kitchen doorframe
      tl.to(momPeek, { autoAlpha: 1, x: 0, duration: 0.45, ease: 'power2.out' }, 2.38)
        .to(momPeek, { y: -6, duration: 0.85, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 2.95);

      // 2.65s -> 4.25s: Boy stands on porch with subtle breathing + head look
      tl.to(boyBackWrap, { y: -3, duration: 0.75, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 2.65)
        .to(bHead, { rotation: -6, svgOrigin: '180 155', duration: 0.45, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 3.15);

      // 4.35s -> 4.60s: Boy steps toward open door on the right, leans right, & reaches to grab door edge
      tl.to(boyBackWrap, { x: 38, y: -10, duration: 0.24, ease: 'power2.out' }, 4.35)
        .to(bUpper, { rotation: 10, svgOrigin: '180 296', duration: 0.24, ease: 'power2.out' }, 4.35)
        .to(bArmR, { rotation: -68, x: 0, y: 0, svgOrigin: '230 206', duration: 0.24, ease: 'power2.out' }, 4.35)
        .to(bForearmR, { rotation: -18, svgOrigin: '251 261', duration: 0.24, ease: 'power2.out' }, 4.35)
        .to(bArmL, { rotation: -42, svgOrigin: '130 206', duration: 0.24, ease: 'power2.out' }, 4.35)
        .to(bForearmL, { rotation: -15, svgOrigin: '109 261', duration: 0.24, ease: 'power2.out' }, 4.35);

      // 4.60s -> 4.84s: Lockstep Pull & Slam! Boy yanks door left while door swings shut cleanly
      tl.to(boyBackWrap, { x: -26, y: -6, duration: 0.24, ease: 'power3.inOut' }, 4.60)
        .to(bUpper, { rotation: -18, svgOrigin: '180 296', duration: 0.24, ease: 'power3.inOut' }, 4.60)
        .to(bArmL, { rotation: 82, svgOrigin: '130 206', duration: 0.24, ease: 'power3.inOut' }, 4.60)
        .to(bForearmL, { rotation: 14, svgOrigin: '109 261', duration: 0.24, ease: 'power3.inOut' }, 4.60)
        .to(bArmR, { rotation: 86, x: -36, y: 24, svgOrigin: '230 206', duration: 0.24, ease: 'power3.inOut' }, 4.60)
        .to(bForearmR, { rotation: 10, svgOrigin: '251 261', duration: 0.24, ease: 'power3.inOut' }, 4.60)
        .to(openDoor, { scaleX: 0.04, duration: 0.14, ease: 'power3.in' }, 4.60)
        .set(openDoor, { autoAlpha: 0 }, 4.74)
        .set(closedDoor, { autoAlpha: 1 }, 4.72)
        .to(closedDoor, { scaleX: 1, duration: 0.12, ease: 'power3.out' }, 4.72)
        // Mom occluded behind closed door
        .set(momPeek, { autoAlpha: 0 }, 4.76)
        // Crisp camera micro-shake on door slam impact
        .to(cameraRoot, { x: -8, y: 5, duration: 0.055, yoyo: true, repeat: 3, ease: 'power1.inOut' }, 4.80)
        .set(cameraRoot, { x: 0, y: 0 }, 5.05);

      // 5.05s -> 6.29s: Boy holds funny outstretched-arms pose outside the closed door
      tl.to({}, { duration: Math.max(0.05, DURATION - 5.1) }, 5.1);

      // Seek immediately to Remotion frame (if mounted inside Remotion) or t=0
      if (remotionFrame !== undefined) {
        tl.seek(Math.min(DURATION, Math.max(0, remotionFrame / remotionFps))).pause();
      } else {
        tl.progress(0).pause();
      }

      tlRef.current = tl;
    }, stage);

    return () => ctx.revert();
  }, []);

  useLayoutEffect(() => {
    if (remotionFrame === undefined) return;
    const tl = tlRef.current;
    if (!tl) return;
    tl.seek(Math.min(DURATION, Math.max(0, remotionFrame / remotionFps)));
  }, [remotionFrame, remotionFps]);

  const togglePlay = () => {
    const tl = tlRef.current;
    const audio = audioRef.current;
    if (!tl) return;

    if (isPlaying) {
      tl.pause();
      audio?.pause();
      setIsPlaying(false);
    } else {
      if (tl.time() >= DURATION - 0.05) {
        tl.seek(0);
        if (audio) audio.currentTime = 0;
      }
      if (audio) {
        audio.currentTime = tl.time();
        audio.play().catch(() => {});
      }
      tl.play();
      setIsPlaying(true);
    }
  };

  const handleReplay = () => {
    const tl = tlRef.current;
    const audio = audioRef.current;
    if (!tl) return;
    tl.seek(0).play();
    if (audio) {
      audio.currentTime = 0;
      audio.play().catch(() => {});
    }
    setIsPlaying(true);
  };

  const handleScrub = (val: number) => {
    const tl = tlRef.current;
    const audio = audioRef.current;
    if (!tl) return;
    tl.seek(val);
    setCurrentTime(val);
    if (audio) audio.currentTime = val;
  };

  const toggleMute = () => {
    const next = !isMuted;
    setIsMuted(next);
    if (audioRef.current) audioRef.current.muted = next;
  };

  return (
    <div className={isRemotion ? 'w-[1080px] h-[1920px] overflow-hidden bg-amber-50' : 'flex flex-col items-center gap-4 w-full'}>
      {!isRemotion && <audio ref={audioRef} src="/audio/short_audio.mp3" preload="auto" muted={isMuted} />}

      {/* 9:16 Vertical YouTube Shorts Stage */}
      <div
        ref={stageRef}
        className={
          isRemotion
            ? 'relative w-[360px] h-[640px] origin-top-left scale-[3] overflow-hidden bg-amber-50 select-none'
            : 'relative w-full max-w-[390px] aspect-[9/16] rounded-3xl overflow-hidden shadow-2xl border-4 border-slate-900 bg-amber-50 select-none'
        }
      >
        <div id="shorts-camera-root" className="relative w-full h-full">
          {/* Home Scene SVG (Background + Hallway + Kitchen + Mom + Doors) */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1242 2208"
            className="w-full h-full block"
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              <g id="s-damaskMotif" fill="#FBE6B7" opacity="0.32">
                <path d="M0,-28 C6,-20 6,-10 0,-4 C-6,-10 -6,-20 0,-28 Z" />
                <path d="M0,-4 C14,-12 22,-4 16,6 C10,12 4,8 0,4 C-4,8 -10,12 -16,6 C-22,-4 -14,-12 0,-4 Z" />
                <path d="M0,4 C10,12 12,24 0,30 C-12,24 -10,12 0,4 Z" />
              </g>
              <clipPath id="s-doorwayClip">
                <rect x="262" y="302" width="700" height="1356" />
              </clipPath>
              <clipPath id="s-kitchenClip">
                <rect x="468" y="445" width="374" height="880" />
              </clipPath>
              <clipPath id="s-upperJaaliClip">
                <polygon points="902,380 1242,205 1242,780 902,805" />
              </clipPath>
              <clipPath id="s-lowerJaaliClip">
                <polygon points="902,1055 1242,1085 1242,1755 902,1550" />
              </clipPath>
              <clipPath id="s-closedUpperClip">
                <rect x="282" y="325" width="660" height="475" />
              </clipPath>
              <clipPath id="s-closedLowerClip">
                <rect x="282" y="1060" width="660" height="575" />
              </clipPath>
            </defs>

            {/* 1. HALLWAY */}
            <g clipPath="url(#s-doorwayClip)">
              <polygon points="262,302 442,418 442,1325 262,1410" fill="#E8B076" />
              <rect x="442" y="302" width="520" height="1023" fill="#D4845A" />
              <polygon points="262,302 962,302 868,418 442,418" fill="#B86240" />
              <use href="#s-damaskMotif" x="330" y="370" />
              <use href="#s-damaskMotif" x="455" y="370" />
              <use href="#s-damaskMotif" x="580" y="370" />
              <use href="#s-damaskMotif" x="705" y="370" />
              <use href="#s-damaskMotif" x="830" y="370" />
              <use href="#s-damaskMotif" x="330" y="510" />
              <use href="#s-damaskMotif" x="330" y="650" />
              <use href="#s-damaskMotif" x="330" y="790" />
              <use href="#s-damaskMotif" x="330" y="930" />
              <rect x="262" y="1325" width="700" height="333" fill="#9BB3A4" stroke="#1E2822" strokeWidth="2" />
              <rect x="262" y="1370" width="700" height="22" fill="#46756D" />
              <rect x="262" y="1588" width="700" height="28" fill="#46756D" />
              <g stroke="#1E2421" strokeWidth="2">
                <polygon points="480,1445 512,1430 512,1460" fill="#3B6998" />
                <polygon points="544,1445 512,1430 512,1460" fill="#E0A838" />
                <polygon points="480,1515 512,1500 512,1530" fill="#3B6998" />
                <polygon points="544,1515 512,1500 512,1530" fill="#D94B38" />
              </g>
              {/* Left Bed */}
              <polygon points="262,1415 415,1335 425,1380 262,1465" fill="#1C2922" opacity="0.35" />
              <path d="M262,1350 L405,1275 L405,1325 L262,1410 Z" fill="#4A2113" stroke="#1A0B06" strokeWidth="3" />
              <polygon points="262,1150 375,1135 405,1185 405,1282 262,1358" fill="#324D8A" stroke="#111829" strokeWidth="3" />
              <polygon points="262,1150 375,1135 405,1185 292,1212" fill="#4E6FBD" stroke="#111829" strokeWidth="2.5" />
            </g>

            {/* 2. KITCHEN + MOM PEEKING */}
            <g clipPath="url(#s-kitchenClip)">
              <rect x="468" y="445" width="374" height="645" fill="#EFE4C8" />
              <g stroke="#CDBB96" strokeWidth="1.2" opacity="0.8">
                <line x1="468" y1="690" x2="842" y2="690" />
                <line x1="468" y1="730" x2="842" y2="730" />
                <line x1="468" y1="770" x2="842" y2="770" />
                <line x1="468" y1="810" x2="842" y2="810" />
                <line x1="632" y1="640" x2="632" y2="860" />
                <line x1="716" y1="640" x2="716" y2="860" />
                <line x1="800" y1="640" x2="800" y2="860" />
              </g>
              <polygon points="468,445 556,495 556,1090 468,1135" fill="#D4C29E" />
              {/* Upper Cabinets */}
              <polygon points="564,460 582,475 582,642 564,630" fill="#4A1512" stroke="#1E1414" strokeWidth="2" />
              <rect x="582" y="475" width="78" height="167" fill="#7D241E" stroke="#1E1414" strokeWidth="2.5" />
              <rect x="660" y="475" width="114" height="167" fill="#3E823C" stroke="#1E1414" strokeWidth="2.5" />
              <rect x="774" y="475" width="68" height="167" fill="#6E1F1A" stroke="#1E1414" strokeWidth="2.5" />
              {/* Chimney */}
              <polygon points="738,595 816,595 842,654 692,654" fill="#2E352F" stroke="#141715" strokeWidth="2.5" />
              <rect x="692" y="654" width="150" height="34" fill="#3A423B" stroke="#141715" strokeWidth="2.5" />
              {/* Stove */}
              <rect x="676" y="844" width="164" height="36" fill="#242729" stroke="#111" strokeWidth="2" />
              <polygon points="676,844 692,832 840,832 840,844" fill="#4C5359" stroke="#111" strokeWidth="1.8" />
              {/* Counter & Lower Cabinets */}
              <polygon points="468,880 556,858 842,858 842,882 468,882" fill="#525754" stroke="#141414" strokeWidth="2" />
              <rect x="468" y="882" width="374" height="30" fill="#323533" stroke="#141414" strokeWidth="2.5" />
              <rect x="468" y="912" width="122" height="178" fill="#463E39" stroke="#1A1A1A" strokeWidth="2" />
              <rect x="590" y="912" width="105" height="178" fill="#7D201D" stroke="#141414" strokeWidth="2.5" />
              <rect x="695" y="912" width="147" height="89" fill="#387A37" stroke="#141414" strokeWidth="2.5" />
              <rect x="695" y="1001" width="147" height="89" fill="#2D632C" stroke="#141414" strokeWidth="2.5" />
              <rect x="468" y="1090" width="374" height="235" fill="#C7CAC2" stroke="#1E1E1E" strokeWidth="2" />
              <path d="M468,445 L842,445 L842,482 C700,468 565,540 468,725 Z" fill="#B69974" stroke="#2D2218" strokeWidth="3" />
              <rect x="468" y="456" width="374" height="10" fill="#B59342" stroke="#3D2F10" strokeWidth="1.5" />

              {/* MOM PEEKING FROM KITCHEN DOORWAY (Static positioning wrapper so GSAP never overwrites translate/scale) */}
              <g transform="translate(425, 635) scale(0.76)">
                <g id="mom-peek-group">
                <path d="M270,104 C308,106 328,138 318,172 C308,200 282,210 262,198 Z" fill="#1B1921" stroke="#141218" strokeWidth="3.2" />
                <path d="M174,205 L210,210 L204,252 L166,246 Z" fill="#F4C493" stroke="#231B18" strokeWidth="3" />
                <path d="M74,408 L188,402 C214,485 212,680 198,915 L74,915 Z" fill="#698AE8" stroke="#1C1921" strokeWidth="3.2" />
                <path d="M74,474 C115,442 152,415 186,402" fill="none" stroke="#E5B94E" strokeWidth="5.5" strokeLinecap="round" />
                <path d="M148,378 L194,376 L188,405 L128,408 Z" fill="#F4C493" stroke="#231B18" strokeWidth="3" />
                <path d="M108,242 C142,226 196,230 226,252 L202,380 L118,382 L78,315 Z" fill="#34447A" stroke="#1C1921" strokeWidth="3.2" />
                <path d="M150,236 C126,240 100,266 74,308 L74,474 C104,448 134,420 156,392 C148,364 148,325 170,278 C178,258 172,240 150,236 Z" fill="#7695ED" stroke="#1C1921" strokeWidth="3.2" />
                <path d="M148,238 C166,244 174,258 166,278 C144,325 144,364 152,392 C132,418 104,445 74,470" fill="none" stroke="#E5B94E" strokeWidth="5.5" strokeLinecap="round" />
                <path d="M196,246 C224,244 242,262 238,292 L222,348 L174,336 L182,272 Z" fill="#3A4C87" stroke="#1C1921" strokeWidth="3.2" />
                <path d="M174,336 L220,348 L206,396 C202,408 192,414 176,414 L74,414 L74,376 L158,376 L168,354 Z" fill="#F7CC9E" stroke="#231B18" strokeWidth="3.2" />
                <g transform="rotate(9 205 145)">
                  <path d="M150,130 C148,84 180,54 220,56 C260,58 286,90 282,138 C278,186 244,222 206,220 C168,218 151,178 150,130 Z" fill="#F9CEA0" stroke="#231B18" strokeWidth="3.2" />
                  <ellipse cx="174" cy="158" rx="14" ry="8" fill="#F27D7D" opacity="0.32" />
                  <ellipse cx="248" cy="160" rx="14" ry="8" fill="#F27D7D" opacity="0.28" />
                  <path d="M148,122 C146,72 180,44 222,46 C266,48 292,84 285,138 L274,142 C270,114 256,90 230,82 C222,80 218,74 216,68 C213,76 204,82 190,84 C168,86 156,102 148,122 Z" fill="#1B1921" stroke="#141218" strokeWidth="3.2" />
                  <path d="M216,52 C219,52 221,62 218,74 C216,80 213,80 212,73 C211,62 213,52 216,52 Z" fill="#D62424" />
                  <circle cx="215" cy="96" r="5.2" fill="#D62424" />
                  <path d="M168,108 C178,99 192,100 198,107" fill="none" stroke="#1C1921" strokeWidth="3" strokeLinecap="round" />
                  <path d="M232,108 C240,101 254,102 260,110" fill="none" stroke="#1C1921" strokeWidth="3" strokeLinecap="round" />
                  <ellipse cx="185" cy="130" rx="14" ry="16" fill="#FFFFFF" stroke="#1C1921" strokeWidth="2.5" />
                  <ellipse cx="186" cy="131" rx="9.5" ry="12" fill="#3B2314" />
                  <ellipse cx="186" cy="131" rx="5.5" ry="7" fill="#120B07" />
                  <circle cx="182" cy="125" r="3.4" fill="#FFFFFF" />
                  <ellipse cx="242" cy="132" rx="14" ry="16" fill="#FFFFFF" stroke="#1C1921" strokeWidth="2.5" />
                  <ellipse cx="241" cy="133" rx="9.5" ry="12" fill="#3B2314" />
                  <ellipse cx="241" cy="133" rx="5.5" ry="7" fill="#120B07" />
                  <circle cx="237" cy="127" r="3.4" fill="#FFFFFF" />
                  <path d="M212,140 C215,148 213,154 205,155" fill="none" stroke="#231B18" strokeWidth="2.4" strokeLinecap="round" />
                  <path d="M194,183 C200,175 216,175 222,183 C224,189 218,194 208,194 C198,194 192,189 194,183 Z" fill="#B83B4B" stroke="#231B18" strokeWidth="2.4" />
                  <path d="M197,181 C203,178 213,178 219,181 L217,184 L199,184 Z" fill="#FFFDF9" />
                </g>
              </g>
              </g>
            </g>

            {/* Kitchen Wooden Doorframe */}
            <path d="M438,1325 L438,414 L872,414 L872,1325 L864,1325 L864,422 L446,422 L446,1325 Z" fill="#8A422B" stroke="#2A120A" strokeWidth="2.5" />

            {/* 3. EXTERIOR WALL & PORCH */}
            <path d="M0,0 L1242,0 L1242,1660 L965,1660 L965,300 L255,300 L255,1660 L0,1660 Z" fill="#F5DA9A" stroke="#1E1B16" strokeWidth="3" />
            <polygon points="0,0 520,0 255,300 255,1100 0,1300" fill="#FCEAB8" opacity="0.55" />
            <path d="M242,1660 L242,286 L978,286 L978,1660 L962,1660 L962,300 L258,300 L258,1660 Z" fill="#632818" stroke="#1E0B06" strokeWidth="3" />

            {/* Switchboard, Picture, Meter Box */}
            <g transform="translate(46, 675)">
              <rect x="8" y="10" width="128" height="122" rx="10" fill="#5E4D32" opacity="0.35" />
              <rect x="0" y="0" width="126" height="120" rx="10" fill="#E6E6E6" stroke="#1E1E1E" strokeWidth="2.8" />
              <rect x="26" y="24" width="32" height="72" rx="3" fill="#D5D5D5" stroke="#222" strokeWidth="2" />
              <rect x="68" y="24" width="32" height="72" rx="3" fill="#D5D5D5" stroke="#222" strokeWidth="2" />
            </g>
            <g>
              <rect x="505" y="-6" width="225" height="124" rx="4" fill="#D8D4CC" stroke="#222" strokeWidth="3" />
              <rect x="515" y="4" width="205" height="104" fill="#F4EFE4" stroke="#666" strokeWidth="1.5" />
              <ellipse cx="575" cy="72" rx="36" ry="20" fill="#E89A65" opacity="0.75" />
              <ellipse cx="660" cy="75" rx="32" ry="18" fill="#D96B8A" opacity="0.75" />
            </g>
            <g>
              <path d="M770,0 C800,55 835,105 905,135" fill="none" stroke="#1C1C1C" strokeWidth="6" />
              <path d="M1070,130 C1070,175 1045,195 960,195 L220,195" fill="none" stroke="#222" strokeWidth="4" />
              <rect x="905" y="-10" width="228" height="152" rx="22" fill="#5D6B46" stroke="#181C12" strokeWidth="3.2" />
              <rect x="975" y="42" width="102" height="58" rx="6" fill="#2A3024" stroke="#141711" strokeWidth="2.5" />
            </g>

            {/* Porch Floor & Doormat */}
            <rect x="0" y="1660" width="1242" height="548" fill="#E4E8EC" stroke="#1E2022" strokeWidth="3" />
            <polygon points="865,1955 942,2065 1225,2095 995,2168 1030,2208 625,2208 665,2168 408,2130 715,2065" fill="#B83B2A" stroke="#240D09" strokeWidth="3" />
            <g transform="translate(574, 1775)">
              <ellipse cx="6" cy="18" rx="320" ry="70" fill="#000" opacity="0.32" />
              <path d="M-312,0 C-312,-58 -240,-72 0,-72 C240,-72 312,-58 312,0 C312,58 240,68 0,68 C-240,68 -312,58 -312,0 Z" fill="#2B5233" stroke="#0F1F13" strokeWidth="3.5" />
              <ellipse cx="0" cy="-2" rx="235" ry="42" fill="none" stroke="#4D8257" strokeWidth="2.5" opacity="0.6" />
              <ellipse cx="0" cy="-2" rx="150" ry="26" fill="none" stroke="#17301C" strokeWidth="3" />
            </g>

            {/* 4A. CLOSED JAALI DOOR (Initial & Final Slam State) */}
            <g id="closed-door-group">
              <rect x="258" y="300" width="704" height="1360" fill="#5E1D10" fillOpacity="0.22" stroke="#240A05" strokeWidth="4" />
              <g clipPath="url(#s-closedUpperClip)" stroke="#5C1C0F" strokeWidth="10">
                <line x1="250" y1="450" x2="720" y2="280" /><line x1="250" y1="580" x2="970" y2="300" />
                <line x1="250" y1="710" x2="970" y2="430" /><line x1="280" y1="830" x2="970" y2="560" />
                <line x1="560" y1="830" x2="970" y2="670" /><line x1="250" y1="360" x2="970" y2="650" />
                <line x1="420" y1="300" x2="970" y2="520" /><line x1="250" y1="490" x2="970" y2="780" />
                <line x1="250" y1="620" x2="780" y2="830" />
              </g>
              <rect x="258" y="800" width="704" height="260" fill="#5E1D10" stroke="#240A05" strokeWidth="4" />
              <rect x="280" y="822" width="660" height="216" fill="none" stroke="#2E0E07" strokeWidth="3" />
              {/* Closed Door Bolt Latch */}
              <line x1="276" y1="900" x2="430" y2="900" stroke="#1E1410" strokeWidth="10" strokeLinecap="round" />
              <path d="M350,900 L374,900 L368,975 L356,975 Z" fill="#5A3328" stroke="#111" strokeWidth="2.5" />
              <g clipPath="url(#s-closedLowerClip)" stroke="#5C1C0F" strokeWidth="10">
                <line x1="250" y1="1180" x2="720" y2="1040" /><line x1="250" y1="1310" x2="970" y2="1080" />
                <line x1="250" y1="1440" x2="970" y2="1210" /><line x1="250" y1="1570" x2="970" y2="1340" />
                <line x1="450" y1="1660" x2="970" y2="1490" /><line x1="250" y1="1120" x2="970" y2="1390" />
                <line x1="250" y1="1250" x2="970" y2="1520" /><line x1="250" y1="1380" x2="930" y2="1660" />
              </g>
            </g>

            {/* 4B. OPEN JAALI DOOR (Swung Open on Right) */}
            <g id="open-door-group">
              <polygon points="878,1585 1242,1825 1170,1875 840,1625" fill="#1A1410" opacity="0.28" />
              <polygon points="862,356 878,348 878,1585 862,1575" fill="#3B1007" stroke="#1C0602" strokeWidth="3" />
              <polygon points="878,348 1242,145 1242,1825 878,1585" fill="#5E1D10" stroke="#240A05" strokeWidth="4" />
              <g clipPath="url(#s-upperJaaliClip)" stroke="#3B1007" strokeWidth="9">
                <line x1="880" y1="440" x2="1260" y2="210" /><line x1="880" y1="540" x2="1260" y2="310" />
                <line x1="880" y1="640" x2="1260" y2="410" /><line x1="880" y1="740" x2="1260" y2="510" />
                <line x1="890" y1="360" x2="1260" y2="620" /><line x1="890" y1="490" x2="1260" y2="750" />
              </g>
              <polygon points="878,805 1242,780 1242,1075 878,1045" fill="#5E1D10" stroke="#240A05" strokeWidth="4" />
              <g clipPath="url(#s-lowerJaaliClip)" stroke="#3B1007" strokeWidth="9">
                <line x1="880" y1="1140" x2="1260" y2="1380" /><line x1="880" y1="1260" x2="1260" y2="1500" />
                <line x1="880" y1="1380" x2="1260" y2="1620" /><line x1="890" y1="1220" x2="1260" y2="1080" />
                <line x1="890" y1="1360" x2="1260" y2="1220" /><line x1="890" y1="1500" x2="1260" y2="1360" />
              </g>
            </g>
          </svg>

          {/* BOY CHARACTER — FRONT VIEW (Stomping Angrily Out) */}
          <div
            id="boy-front-wrapper"
            className="pointer-events-none absolute left-1/2 top-[32%] w-[46%]"
          >
            <BoyRigSvg
              externalRef={boyFrontRef}
              viewOverride="front"
              disableStoreMotion
              mood="angry"
              blink={boyBlink}
              withBackpackStraps
              className="w-full h-auto"
            />
          </div>

          {/* BOY CHARACTER — BACK VIEW (Green Backpack, Slamming Door) */}
          <div
            id="boy-back-wrapper"
            className="pointer-events-none absolute left-1/2 top-[50%] w-[50%]"
          >
            <BoyBackViewSvg externalRef={boyBackRef} className="w-full h-auto" />
          </div>

          {/* TOP CAPTION PILL */}
          <div className="pointer-events-none absolute top-[3.5%] left-1/2 -translate-x-1/2 w-[84%] rounded-full bg-white/85 backdrop-blur-xs px-5 py-2.5 shadow-md border border-slate-300/60 text-center">
            <span className="text-[17px] font-extrabold tracking-tight text-slate-900">
              After a big fight with Mom
            </span>
          </div>
        </div>
      </div>

      {/* Video Transport & Audio Controls */}
      {!isRemotion && (
      <div className="w-full max-w-[390px] rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              onClick={togglePlay}
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700 transition cursor-pointer"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              {isPlaying ? 'Pause' : 'Play Short'}
            </button>
            <button
              onClick={handleReplay}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 transition cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Replay
            </button>
          </div>
          <button
            onClick={toggleMute}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 transition cursor-pointer"
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-rose-500" /> : <Volume2 className="w-4 h-4 text-emerald-600" />}
            {isMuted ? 'Muted' : 'Audio On'}
          </button>
        </div>

        <div className="flex items-center gap-3">
          <input
            type="range"
            min={0}
            max={DURATION}
            step={0.01}
            value={currentTime}
            onChange={(e) => handleScrub(parseFloat(e.target.value))}
            className="flex-1 accent-blue-600 cursor-pointer"
          />
          <span className="text-[11px] font-mono text-slate-500 w-20 text-right">
            {currentTime.toFixed(2)}s / {DURATION}s
          </span>
        </div>
      </div>
      )}
    </div>
  );
}
