import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import type { HeadOffset, MotionPreset } from '../store/useRigStore';

/**
 * Drives Front & Side-Profile reusable SVG rig parts via GSAP using explicit
 * `svgOrigin` pivots so limbs never detach, and preserves Head X/Y px offsets.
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
      const body = svg.querySelector('[data-part="body"]');
      const armL = svg.querySelector('[data-part="armLeft"]');
      const armR = svg.querySelector('[data-part="armRight"]');
      const legs = svg.querySelector('[data-part="legs"]');
      const legL = svg.querySelector('[data-subpart="leg-left"]');
      const legR = svg.querySelector('[data-subpart="leg-right"]');

      const isSide = resolvedView === 'side';
      const headPivot = '180 192';
      const armLPivot = isSide ? '180 208' : '132 206';
      const armRPivot = isSide ? '180 208' : '228 206';
      const legLPivot = isSide ? '180 292' : '158 290';
      const legRPivot = isSide ? '180 292' : '202 290';

      const sep = exploded ? 1 : 0;
      const baseHeadX = headOffset.x;
      const baseHeadY = headOffset.y - 28 * sep;

      gsap.set(head, { x: baseHeadX, y: baseHeadY, svgOrigin: headPivot });
      gsap.to(armL, { x: -34 * sep, duration: 0.3, ease: 'power2.out', svgOrigin: armLPivot });
      gsap.to(armR, { x: 34 * sep, duration: 0.3, ease: 'power2.out', svgOrigin: armRPivot });
      gsap.to(legs, { y: 28 * sep, duration: 0.3, ease: 'power2.out', svgOrigin: '180 292' });

      if (preset === 'static') return;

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
        gsap.to(armL, {
          rotation: isSide ? 4 : 2.5,
          svgOrigin: armLPivot,
          duration: 1.5,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
        gsap.to(armR, {
          rotation: isSide ? -3 : -2.5,
          svgOrigin: armRPivot,
          duration: 1.5,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      if (preset === 'wave') {
        gsap.to(armR, {
          rotation: isSide ? -105 : -128,
          svgOrigin: armRPivot,
          duration: 0.45,
          ease: 'back.out(1.4)',
          onComplete: () => {
            gsap.to(armR, {
              rotation: isSide ? -82 : -104,
              svgOrigin: armRPivot,
              duration: 0.32,
              repeat: -1,
              yoyo: true,
              ease: 'sine.inOut',
            });
          },
        });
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
          // True Side-Profile Stride Swing
          gsap.fromTo(
            legR,
            { rotation: -22, svgOrigin: legRPivot },
            {
              rotation: 24,
              svgOrigin: legRPivot,
              duration: half,
              repeat: -1,
              yoyo: true,
              ease: 'sine.inOut',
            }
          );
          gsap.fromTo(
            legL,
            { rotation: 24, svgOrigin: legLPivot },
            {
              rotation: -22,
              svgOrigin: legLPivot,
              duration: half,
              repeat: -1,
              yoyo: true,
              ease: 'sine.inOut',
            }
          );
          gsap.fromTo(
            armR,
            { rotation: 20, svgOrigin: armRPivot },
            {
              rotation: -22,
              svgOrigin: armRPivot,
              duration: half,
              repeat: -1,
              yoyo: true,
              ease: 'sine.inOut',
            }
          );
          gsap.fromTo(
            armL,
            { rotation: -22, svgOrigin: armLPivot },
            {
              rotation: 20,
              svgOrigin: armLPivot,
              duration: half,
              repeat: -1,
              yoyo: true,
              ease: 'sine.inOut',
            }
          );
          gsap.fromTo(
            body,
            { y: 0, rotation: 3, svgOrigin: '180 292' },
            {
              y: -5,
              rotation: 5,
              svgOrigin: '180 292',
              duration: half / 2,
              repeat: -1,
              yoyo: true,
              ease: 'sine.inOut',
            }
          );
          gsap.fromTo(
            head,
            { y: baseHeadY, rotation: -1, svgOrigin: headPivot },
            {
              y: baseHeadY - 6,
              rotation: 2,
              svgOrigin: headPivot,
              duration: half / 2,
              repeat: -1,
              yoyo: true,
              ease: 'sine.inOut',
            }
          );
        } else {
          // Front-view fallback step-lift if user manually forces Front + Walk
          gsap.fromTo(
            armL,
            { rotation: -12, svgOrigin: armLPivot },
            { rotation: 12, svgOrigin: armLPivot, duration: half, repeat: -1, yoyo: true, ease: 'sine.inOut' }
          );
          gsap.fromTo(
            armR,
            { rotation: 12, svgOrigin: armRPivot },
            { rotation: -12, svgOrigin: armRPivot, duration: half, repeat: -1, yoyo: true, ease: 'sine.inOut' }
          );
          gsap.fromTo(
            legL,
            { y: 0, scaleY: 1, svgOrigin: legLPivot },
            { y: -12, scaleY: 0.93, svgOrigin: legLPivot, duration: half, repeat: -1, yoyo: true, ease: 'sine.inOut' }
          );
          gsap.fromTo(
            legR,
            { y: -12, scaleY: 0.93, svgOrigin: legRPivot },
            { y: 0, scaleY: 1, svgOrigin: legRPivot, duration: half, repeat: -1, yoyo: true, ease: 'sine.inOut' }
          );
          gsap.to(body, { y: -5, svgOrigin: '180 290', duration: half / 2, repeat: -1, yoyo: true, ease: 'sine.inOut' });
          gsap.to(head, { y: baseHeadY - 6, svgOrigin: headPivot, duration: half / 2, repeat: -1, yoyo: true, ease: 'sine.inOut' });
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
      }
    }, svg);

    return () => ctx.revert();
  }, [svgRef, resolvedView, preset, exploded, headOffset.x, headOffset.y]);
}
