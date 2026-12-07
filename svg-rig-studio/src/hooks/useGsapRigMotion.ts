import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { CARTOON_RIG } from '../data/boyRigs';
import type { HeadOffset, MotionPreset } from '../store/useRigStore';

const pt = (xy: [number, number]) => `${xy[0]} ${xy[1]}`;

export interface FrontWalkOptions {
  /** Half-cycle duration in seconds (default 0.36s for brisk walk, 0.25s for angry stomp). */
  half?: number;
  /** Number of half-cycle yoyo repeats (-1 for infinite loop in Rig Studio). */
  repeat?: number;
  /** Starting timeline offset in seconds when attached to an existing GSAP timeline. */
  startAt?: number;
  /** Stomp intensity multiplier (1 = normal walk, 1.35 = high-energy angry stomp). */
  intensity?: number;
  /** Base head Y offset (for Rig Studio head offset slider). */
  baseHeadY?: number;
}

/**
 * 4-phase 2.5D Front-View Walk / Stomp driver:
 * - Parent-child knee nesting keeps thigh & shin locked together.
 * - Contact -> Down -> Passing -> Reach cycle keeps planted foot grounded while swinging leg lifts & scales toward camera.
 * - Depth-axis arm foreshortening replaces flat sideways arm flapping.
 * - Pelvic lateral weight shift, shoulder counter-tilt, ponytail lag, and saree skirt sway.
 */
export function attachFrontWalkMotion(
  svg: SVGSVGElement,
  target: gsap.core.Timeline | typeof gsap,
  opts: FrontWalkOptions = {}
) {
  const {
    half = 0.36,
    repeat = -1,
    startAt = 0,
    intensity = 1,
    baseHeadY = 0,
  } = opts;

  const shadow = svg.querySelector('#cartoon-layer-shadow ellipse');
  const head = svg.querySelector('[data-part="head"]');
  const ponytail = svg.querySelector('[data-subpart="ponytail"]');
  const body = svg.querySelector('[data-part="body"]');
  const legs = svg.querySelector('[data-part="legs"]');
  const momSareeSkirt = svg.querySelector('#mom-front-saree-skirt');
  const armL = svg.querySelector('[data-part="armLeft"]');
  const armR = svg.querySelector('[data-part="armRight"]');
  const forearmL = svg.querySelector('[data-subpart="forearm-left"]');
  const forearmR = svg.querySelector('[data-subpart="forearm-right"]');
  const thighL = svg.querySelector('[data-subpart="thigh-left"]');
  const shinL = svg.querySelector('[data-subpart="shin-left"]');
  const thighR = svg.querySelector('[data-subpart="thigh-right"]');
  const shinR = svg.querySelector('[data-subpart="shin-right"]');

  const pFront = CARTOON_RIG.pivotsFront;
  const headPivot = pt(pFront.head);
  const shoulderLPivot = pt(pFront.shoulderL);
  const shoulderRPivot = pt(pFront.shoulderR);
  const elbowLPivot = pt(pFront.elbowL);
  const elbowRPivot = pt(pFront.elbowR);
  const hipLPivot = pt(pFront.hipL);
  const hipRPivot = pt(pFront.hipR);
  const kneeLPivot = pt(pFront.kneeL);
  const kneeRPivot = pt(pFront.kneeR);

  const k = Math.min(1.45, Math.max(0.75, intensity));
  const cycleDur = half * 2;
  const fullRepeat = repeat === -1 ? -1 : Math.max(0, Math.round((repeat + 1) / 2) - 1);
  const thighPassScale = Math.max(0.68, 1 - 0.18 * k);
  const shinLiftY = -9 * k;

  const setAndKeyframes = (
    el: Element | null,
    origin: string,
    initial: gsap.TweenVars,
    frames: gsap.TweenVars[]
  ) => {
    if (!el) return;
    if (target === gsap) {
      gsap.set(el, { ...initial, svgOrigin: origin });
      gsap.to(el, {
        keyframes: frames,
        duration: cycleDur,
        repeat: fullRepeat,
        ease: 'none',
        svgOrigin: origin,
      });
    } else {
      const tl = target as gsap.core.Timeline;
      tl.set(el, { ...initial, svgOrigin: origin }, startAt);
      tl.to(
        el,
        {
          keyframes: frames,
          duration: cycleDur,
          repeat: fullRepeat,
          ease: 'none',
          svgOrigin: origin,
        },
        startAt
      );
    }
  };

  // Left Thigh (0%=Planted -> 25%=Down -> 50%=Push-Off -> 75%=Passing Lift -> 100%=Planted)
  setAndKeyframes(
    thighL,
    hipLPivot,
    { scaleY: 1, y: 0, rotation: 0 },
    [
      { scaleY: 0.98, y: 1.5 * k, rotation: 1.2 * k, ease: 'sine.inOut' },
      { scaleY: 0.94, y: -1 * k, rotation: 2 * k, ease: 'sine.inOut' },
      { scaleY: thighPassScale, y: -4 * k, rotation: -3 * k, ease: 'sine.inOut' },
      { scaleY: 1, y: 0, rotation: 0, ease: 'sine.inOut' },
    ]
  );

  // Left Shin + Shoe (nested inside thighL so knee never detaches; planted 0%->25%, push-off 50%, lift 75%, reach 100%)
  setAndKeyframes(
    shinL,
    kneeLPivot,
    { y: 0, scale: 1.05, rotation: 0 },
    [
      { y: 1, scale: 1.01, rotation: 0, ease: 'sine.inOut' },
      { y: -2 * k, scale: 0.93, rotation: 1.8 * k, ease: 'sine.inOut' },
      { y: shinLiftY, scale: 0.98, rotation: -2 * k, ease: 'sine.inOut' },
      { y: 0, scale: 1.05, rotation: 0, ease: 'sine.inOut' },
    ]
  );

  // Right Thigh (50% opposite phase: 0%=Push-Off -> 25%=Passing Lift -> 50%=Planted -> 75%=Down -> 100%=Push-Off)
  setAndKeyframes(
    thighR,
    hipRPivot,
    { scaleY: 0.94, y: -1 * k, rotation: -2 * k },
    [
      { scaleY: thighPassScale, y: -4 * k, rotation: 3 * k, ease: 'sine.inOut' },
      { scaleY: 1, y: 0, rotation: 0, ease: 'sine.inOut' },
      { scaleY: 0.98, y: 1.5 * k, rotation: -1.2 * k, ease: 'sine.inOut' },
      { scaleY: 0.94, y: -1 * k, rotation: -2 * k, ease: 'sine.inOut' },
    ]
  );

  // Right Shin + Shoe
  setAndKeyframes(
    shinR,
    kneeRPivot,
    { y: -2 * k, scale: 0.93, rotation: -1.8 * k },
    [
      { y: shinLiftY, scale: 0.98, rotation: 2 * k, ease: 'sine.inOut' },
      { y: 0, scale: 1.05, rotation: 0, ease: 'sine.inOut' },
      { y: 1, scale: 1.01, rotation: 0, ease: 'sine.inOut' },
      { y: -2 * k, scale: 0.93, rotation: -1.8 * k, ease: 'sine.inOut' },
    ]
  );

  // Pelvic Lateral Weight Shift onto Planted Leg
  setAndKeyframes(
    legs,
    '180 290',
    { x: 0 },
    [
      { x: -3.2 * k, ease: 'sine.inOut' },
      { x: 0, ease: 'sine.inOut' },
      { x: 3.2 * k, ease: 'sine.inOut' },
      { x: 0, ease: 'sine.inOut' },
    ]
  );

  // Mom Saree Skirt Gentle Sway & Pleat Shift
  setAndKeyframes(
    momSareeSkirt,
    '180 276',
    { skewX: 0, x: 0, scaleY: 1 },
    [
      { skewX: -2.2 * k, x: -2 * k, scaleY: 0.988, ease: 'sine.inOut' },
      { skewX: 0, x: 0, scaleY: 1, ease: 'sine.inOut' },
      { skewX: 2.2 * k, x: 2 * k, scaleY: 0.988, ease: 'sine.inOut' },
      { skewX: 0, x: 0, scaleY: 1, ease: 'sine.inOut' },
    ]
  );

  // 2.5D Depth-Axis Arm Swing (Foreshortening + Scale instead of sideways flapping)
  setAndKeyframes(
    armL,
    shoulderLPivot,
    { scaleY: 0.9, rotation: 3.2 * k },
    [
      { scaleY: 0.98, rotation: 0, ease: 'sine.inOut' },
      { scaleY: 0.91, rotation: -3.8 * k, ease: 'sine.inOut' },
      { scaleY: 0.98, rotation: 0, ease: 'sine.inOut' },
      { scaleY: 0.9, rotation: 3.2 * k, ease: 'sine.inOut' },
    ]
  );
  setAndKeyframes(
    forearmL,
    elbowLPivot,
    { scale: 0.93, y: 2 * k, rotation: 2 * k },
    [
      { scale: 1, y: 0, rotation: 0, ease: 'sine.inOut' },
      { scale: 1.07, y: -3.5 * k, rotation: -3 * k, ease: 'sine.inOut' },
      { scale: 1, y: 0, rotation: 0, ease: 'sine.inOut' },
      { scale: 0.93, y: 2 * k, rotation: 2 * k, ease: 'sine.inOut' },
    ]
  );

  setAndKeyframes(
    armR,
    shoulderRPivot,
    { scaleY: 0.91, rotation: 3.8 * k },
    [
      { scaleY: 0.98, rotation: 0, ease: 'sine.inOut' },
      { scaleY: 0.9, rotation: -3.2 * k, ease: 'sine.inOut' },
      { scaleY: 0.98, rotation: 0, ease: 'sine.inOut' },
      { scaleY: 0.91, rotation: 3.8 * k, ease: 'sine.inOut' },
    ]
  );
  setAndKeyframes(
    forearmR,
    elbowRPivot,
    { scale: 1.07, y: -3.5 * k, rotation: 3 * k },
    [
      { scale: 1, y: 0, rotation: 0, ease: 'sine.inOut' },
      { scale: 0.93, y: 2 * k, rotation: -2 * k, ease: 'sine.inOut' },
      { scale: 1, y: 0, rotation: 0, ease: 'sine.inOut' },
      { scale: 1.07, y: -3.5 * k, rotation: 3 * k, ease: 'sine.inOut' },
    ]
  );

  // Torso Double-Frequency Bounce + Counter-Tilt
  setAndKeyframes(
    body,
    '180 290',
    { y: -3 * k, x: 0, rotation: 0 },
    [
      { y: 2 * k, x: -2.2 * k, rotation: -2.2 * k, ease: 'sine.inOut' },
      { y: -3 * k, x: 0, rotation: 0, ease: 'sine.inOut' },
      { y: 2 * k, x: 2.2 * k, rotation: 2.2 * k, ease: 'sine.inOut' },
      { y: -3 * k, x: 0, rotation: 0, ease: 'sine.inOut' },
    ]
  );

  // Head Stabilization + Subtle Stride Bob
  setAndKeyframes(
    head,
    headPivot,
    { y: baseHeadY - 3.5 * k, rotation: 0 },
    [
      { y: baseHeadY + 1.5 * k, rotation: 1.4 * k, ease: 'sine.inOut' },
      { y: baseHeadY - 3.5 * k, rotation: 0, ease: 'sine.inOut' },
      { y: baseHeadY + 1.5 * k, rotation: -1.4 * k, ease: 'sine.inOut' },
      { y: baseHeadY - 3.5 * k, rotation: 0, ease: 'sine.inOut' },
    ]
  );

  // Ponytail Secondary Bounce
  setAndKeyframes(
    ponytail,
    '218 84',
    { rotation: -2 * k, y: 0 },
    [
      { rotation: 4 * k, y: -2.5 * k, ease: 'sine.inOut' },
      { rotation: -2 * k, y: 0, ease: 'sine.inOut' },
      { rotation: 4 * k, y: -2.5 * k, ease: 'sine.inOut' },
      { rotation: -2 * k, y: 0, ease: 'sine.inOut' },
    ]
  );

  // Ground Shadow Pulse
  setAndKeyframes(
    shadow,
    '180 448',
    { scaleX: 1 },
    [
      { scaleX: 1.05, ease: 'sine.inOut' },
      { scaleX: 0.92, ease: 'sine.inOut' },
      { scaleX: 1.05, ease: 'sine.inOut' },
      { scaleX: 0.92, ease: 'sine.inOut' },
    ]
  );
}

/**
 * Drives Front & Side-Profile 3-joint SVG rig parts via GSAP using exact
 * `svgOrigin` pivots from CARTOON_RIG so shoulder, elbow, and wrist never detach.
 */
export function useGsapRigMotion(
  svgRef: RefObject<SVGSVGElement | null>,
  resolvedView: 'front' | 'side',
  preset: MotionPreset,
  exploded: boolean,
  headOffset: HeadOffset
) {
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const ctx = gsap.context(() => {
      const shadow = svg.querySelector('#cartoon-layer-shadow ellipse');
      const head = svg.querySelector('[data-part="head"]');
      const ponytail = svg.querySelector('[data-subpart="ponytail"]');
      const body = svg.querySelector('[data-part="body"]');
      const armL = svg.querySelector('[data-part="armLeft"]');
      const armR = svg.querySelector('[data-part="armRight"]');
      const forearmL = svg.querySelector('[data-subpart="forearm-left"]');
      const forearmR = svg.querySelector('[data-subpart="forearm-right"]');
      const handL = svg.querySelector('[data-subpart="hand-left"]');
      const handR = svg.querySelector('[data-subpart="hand-right"]');
      const legs = svg.querySelector('[data-part="legs"]');
      const legL = svg.querySelector('[data-subpart="leg-left"]');
      const legR = svg.querySelector('[data-subpart="leg-right"]');

      const isSide = resolvedView === 'side';
      const pFront = CARTOON_RIG.pivotsFront;
      const pSide = CARTOON_RIG.pivotsSide;

      const headPivot = pt(isSide ? pSide.head : pFront.head);
      const shoulderLPivot = pt(isSide ? pSide.shoulderL : pFront.shoulderL);
      const shoulderRPivot = pt(isSide ? pSide.shoulderR : pFront.shoulderR);
      const elbowLPivot = pt(isSide ? pSide.elbowL : pFront.elbowL);
      const elbowRPivot = pt(isSide ? pSide.elbowR : pFront.elbowR);
      const wristLPivot = pt(isSide ? pSide.wristL : pFront.wristL);
      const wristRPivot = pt(isSide ? pSide.wristR : pFront.wristR);
      const legLPivot = pt(isSide ? pSide.hip : pFront.hipL);
      const legRPivot = pt(isSide ? pSide.hip : pFront.hipR);

      const sep = exploded ? 1 : 0;
      const baseHeadX = headOffset.x;
      const baseHeadY = headOffset.y - 28 * sep;

      gsap.set(head, { x: baseHeadX, y: baseHeadY, svgOrigin: headPivot });
      gsap.to(armL, { x: -34 * sep, duration: 0.3, ease: 'power2.out', svgOrigin: shoulderLPivot });
      gsap.to(armR, { x: 34 * sep, duration: 0.3, ease: 'power2.out', svgOrigin: shoulderRPivot });
      gsap.to(legs, { y: 28 * sep, duration: 0.3, ease: 'power2.out', svgOrigin: '180 292' });

      if (preset === 'static') return;

      if (preset === 'sit') {
        gsap.to(body, {
          scaleY: 1.018,
          svgOrigin: '180 302',
          duration: 1.6,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
        gsap.fromTo(
          head,
          { rotation: -2, y: baseHeadY, svgOrigin: headPivot },
          {
            rotation: -0.5,
            y: baseHeadY - 1.5,
            svgOrigin: headPivot,
            duration: 1.6,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          }
        );
        return;
      }

      if (preset === 'idle') {
        gsap.to(body, {
          scaleY: 1.022,
          svgOrigin: '180 302',
          duration: 1.5,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
        gsap.to(head, {
          rotation: 2,
          y: baseHeadY - 2,
          svgOrigin: headPivot,
          duration: 1.5,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
        if (ponytail) {
          gsap.to(ponytail, {
            rotation: -2.5,
            svgOrigin: isSide ? '140 84' : '218 84',
            duration: 1.5,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          });
        }
        gsap.to(armL, {
          rotation: isSide ? 4 : 2.5,
          svgOrigin: shoulderLPivot,
          duration: 1.5,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
        gsap.to(armR, {
          rotation: isSide ? -3 : -2.5,
          svgOrigin: shoulderRPivot,
          duration: 1.5,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
        gsap.to(forearmL, {
          rotation: isSide ? -5 : 2,
          svgOrigin: elbowLPivot,
          duration: 1.5,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
        gsap.to(forearmR, {
          rotation: isSide ? -4 : -2,
          svgOrigin: elbowRPivot,
          duration: 1.5,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
        gsap.to(handL, {
          rotation: 3,
          svgOrigin: wristLPivot,
          duration: 1.5,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
        gsap.to(handR, {
          rotation: -3,
          svgOrigin: wristRPivot,
          duration: 1.5,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      if (preset === 'wave') {
        gsap.to(armR, {
          rotation: isSide ? -72 : -112,
          svgOrigin: shoulderRPivot,
          duration: 0.42,
          ease: 'back.out(1.4)',
          onComplete: () => {
            gsap.to(armR, {
              rotation: isSide ? -64 : -102,
              svgOrigin: shoulderRPivot,
              duration: 0.34,
              repeat: -1,
              yoyo: true,
              ease: 'sine.inOut',
            });
          },
        });
        gsap.to(forearmR, {
          rotation: isSide ? -46 : -26,
          svgOrigin: elbowRPivot,
          duration: 0.42,
          ease: 'back.out(1.3)',
          onComplete: () => {
            gsap.to(forearmR, {
              rotation: isSide ? -26 : -8,
              svgOrigin: elbowRPivot,
              duration: 0.34,
              repeat: -1,
              yoyo: true,
              ease: 'sine.inOut',
            });
          },
        });
        gsap.fromTo(
          handR,
          { rotation: -10, svgOrigin: wristRPivot },
          {
            rotation: 12,
            svgOrigin: wristRPivot,
            duration: 0.34,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          }
        );
        gsap.to(head, {
          rotation: -3.5,
          svgOrigin: headPivot,
          duration: 0.65,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      if (preset === 'walk') {
        const half = 0.4;

        if (isSide) {
          gsap.fromTo(
            legR,
            { rotation: -22, svgOrigin: legRPivot },
            { rotation: 24, svgOrigin: legRPivot, duration: half, repeat: -1, yoyo: true, ease: 'sine.inOut' }
          );
          gsap.fromTo(
            legL,
            { rotation: 24, svgOrigin: legLPivot },
            { rotation: -22, svgOrigin: legLPivot, duration: half, repeat: -1, yoyo: true, ease: 'sine.inOut' }
          );
          gsap.fromTo(
            armR,
            { rotation: 20, svgOrigin: shoulderRPivot },
            { rotation: -22, svgOrigin: shoulderRPivot, duration: half, repeat: -1, yoyo: true, ease: 'sine.inOut' }
          );
          gsap.fromTo(
            forearmR,
            { rotation: -4, svgOrigin: elbowRPivot },
            { rotation: -22, svgOrigin: elbowRPivot, duration: half, repeat: -1, yoyo: true, ease: 'sine.inOut' }
          );
          gsap.fromTo(
            handR,
            { rotation: 5, svgOrigin: wristRPivot },
            { rotation: -6, svgOrigin: wristRPivot, duration: half, repeat: -1, yoyo: true, ease: 'sine.inOut' }
          );
          gsap.fromTo(
            armL,
            { rotation: -22, svgOrigin: shoulderLPivot },
            { rotation: 20, svgOrigin: shoulderLPivot, duration: half, repeat: -1, yoyo: true, ease: 'sine.inOut' }
          );
          gsap.fromTo(
            forearmL,
            { rotation: -22, svgOrigin: elbowLPivot },
            { rotation: -4, svgOrigin: elbowLPivot, duration: half, repeat: -1, yoyo: true, ease: 'sine.inOut' }
          );
          gsap.fromTo(
            handL,
            { rotation: -6, svgOrigin: wristLPivot },
            { rotation: 5, svgOrigin: wristLPivot, duration: half, repeat: -1, yoyo: true, ease: 'sine.inOut' }
          );
          gsap.fromTo(
            body,
            { y: 0, rotation: 3, svgOrigin: '180 292' },
            { y: -5, rotation: 5, svgOrigin: '180 292', duration: half / 2, repeat: -1, yoyo: true, ease: 'sine.inOut' }
          );
          gsap.fromTo(
            head,
            { y: baseHeadY, rotation: -1, svgOrigin: headPivot },
            { y: baseHeadY - 6, rotation: 2, svgOrigin: headPivot, duration: half / 2, repeat: -1, yoyo: true, ease: 'sine.inOut' }
          );
          if (ponytail) {
            gsap.fromTo(
              ponytail,
              { rotation: -3, svgOrigin: '140 84' },
              { rotation: 5, svgOrigin: '140 84', duration: half / 2, repeat: -1, yoyo: true, ease: 'sine.inOut' }
            );
          }
          if (shadow) {
            gsap.to(shadow, {
              scaleX: 0.92,
              svgOrigin: '180 445',
              duration: half / 2,
              repeat: -1,
              yoyo: true,
              ease: 'sine.inOut',
            });
          }
        } else {
          attachFrontWalkMotion(svg, gsap, { half: 0.36, repeat: -1, intensity: 1, baseHeadY });
        }
      }
    }, svg);

    return () => ctx.revert();
  }, [svgRef, resolvedView, preset, exploded, headOffset.x, headOffset.y]);
}
