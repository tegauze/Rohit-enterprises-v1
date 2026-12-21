import { useEffect, useRef } from 'react';

/**
 * Subtle mouse-follow 3D tilt for desktop hover only.
 * Caps rotation at ±3deg by default, follows the pointer with a rAF write,
 * and respects prefers-reduced-motion plus coarse/touch pointers.
 */
export default function useTilt3D({ maxTilt = 3 } = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof window === 'undefined') return undefined;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (reduceMotion || !finePointer) return undefined;

    let frame = null;

    function handlePointerMove(event) {
      const rect = node.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      const rotateY = Math.max(-maxTilt, Math.min(maxTilt, x * maxTilt * 2));
      const rotateX = Math.max(-maxTilt, Math.min(maxTilt, -y * maxTilt * 2));

      if (frame) window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        node.style.setProperty('--tilt-x', `${rotateX.toFixed(2)}deg`);
        node.style.setProperty('--tilt-y', `${rotateY.toFixed(2)}deg`);
      });
    }

    function resetTilt() {
      if (frame) {
        window.cancelAnimationFrame(frame);
        frame = null;
      }
      node.style.setProperty('--tilt-x', '0deg');
      node.style.setProperty('--tilt-y', '0deg');
    }

    node.addEventListener('pointermove', handlePointerMove);
    node.addEventListener('pointerleave', resetTilt);
    node.addEventListener('pointercancel', resetTilt);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      node.removeEventListener('pointermove', handlePointerMove);
      node.removeEventListener('pointerleave', resetTilt);
      node.removeEventListener('pointercancel', resetTilt);
    };
  }, [maxTilt]);

  return ref;
}
