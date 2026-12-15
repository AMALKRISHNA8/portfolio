/* Small shared flag so the hero knows when the intro has finished.
   Client-side only. */

let finished = false;
const listeners = new Set<() => void>();

export function finishIntro() {
  if (finished) return;
  finished = true;
  listeners.forEach((listener) => listener());
  listeners.clear();
}

export function onIntroFinished(callback: () => void) {
  if (finished) {
    callback();
    return () => {};
  }

  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}
