import { useEffect, useRef } from 'react';

export function GyroCursor() {
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    const cursorEl = cursorRef.current;
    const innerEl = innerRef.current;
    if (!cursorEl || !innerEl) return;

    document.documentElement.classList.add('has-gyro-cursor');

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.5;
    let x = targetX;
    let y = targetY;
    let lastX = targetX;
    let lastY = targetY;
    let angle = -45;
    let targetAngle = -45;
    let speedSmooth = 0;
    let visible = false;
    let hoveringText = false;
    let rafId = 0;

    const INTERACTIVE_SEL = 'a, button, [role="button"], .cursor-pointer, summary, label[for]';
    const TEXT_SEL = 'input, textarea, select, [contenteditable="true"]';

    const shortestAngleDelta = (from: number, to: number) => {
      let diff = (to - from) % 360;
      if (diff > 180) diff -= 360;
      if (diff < -180) diff += 360;
      return diff;
    };

    const updateHoverState = (target: EventTarget | null) => {
      const el = target instanceof Element ? target : null;
      if (!el) {
        cursorEl.classList.remove('is-hover');
        hoveringText = false;
        return;
      }
      if (el.closest(TEXT_SEL)) {
        hoveringText = true;
        cursorEl.classList.remove('is-visible', 'is-hover');
        return;
      }
      hoveringText = false;
      if (visible) cursorEl.classList.add('is-visible');
      if (el.closest(INTERACTIVE_SEL)) {
        cursorEl.classList.add('is-hover');
      } else {
        cursorEl.classList.remove('is-hover');
      }
    };

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        x = targetX;
        y = targetY;
        lastX = targetX;
        lastY = targetY;
        visible = true;
      }
      updateHoverState(e.target);

      const dx = targetX - lastX;
      const dy = targetY - lastY;
      const dist = Math.hypot(dx, dy);
      if (dist > 1.2) {
        targetAngle = (Math.atan2(dy, dx) * 180) / Math.PI;
        lastX = targetX;
        lastY = targetY;
      }
      speedSmooth = Math.min(1, speedSmooth + dist * 0.025);
    };

    const onDown = () => cursorEl.classList.add('is-pressed');
    const onUp = () => cursorEl.classList.remove('is-pressed');
    const onLeave = () => {
      visible = false;
      cursorEl.classList.remove('is-visible', 'is-pressed');
    };
    const onEnter = () => {
      if (!hoveringText) {
        visible = true;
        cursorEl.classList.add('is-visible');
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);
    window.addEventListener('blur', onLeave);

    const tick = () => {
      x += (targetX - x) * 0.42;
      y += (targetY - y) * 0.42;

      const delta = shortestAngleDelta(angle, targetAngle);
      angle += delta * 0.2;

      speedSmooth *= 0.88;
      const stretchX = 1 + speedSmooth * 0.14;
      const stretchY = 1 - speedSmooth * 0.06;

      cursorEl.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
      innerEl.style.transform = `rotate(${angle.toFixed(2)}deg) scale(${stretchX.toFixed(3)}, ${stretchY.toFixed(3)})`;

      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      document.documentElement.classList.remove('has-gyro-cursor');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
      window.removeEventListener('blur', onLeave);
    };
  }, []);

  return (
    <div id="gyro-cursor" ref={cursorRef} aria-hidden="true">
      <div id="gyro-cursor-inner" ref={innerRef}>
        <div id="gyro-cursor-ring" />
        <svg id="gyro-cursor-svg" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M21.5 12L4.2 5.2L8.4 12L4.2 18.8L21.5 12Z" />
        </svg>
      </div>
    </div>
  );
}
