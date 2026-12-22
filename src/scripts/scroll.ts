/** 스크롤하거나 창 크기가 바뀌면 한 프레임에 한 번만 실행합니다. */
export function onScroll(update: () => void) {
  let queued = false;
  const request = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      update();
    });
  };
  addEventListener('scroll', request, { passive: true });
  addEventListener('resize', request);
  update();
}

export const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
