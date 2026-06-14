let clickAudio: HTMLAudioElement | null = null;
let tickAudio: HTMLAudioElement | null = null;

function init() {
  if (typeof window === "undefined") return;

  if (!clickAudio) clickAudio = new Audio("/sounds/click.mp3");
  if (!tickAudio) tickAudio = new Audio("/sounds/tick.mp3");
}

export function playClick() {
  try {
    init();
    if (!clickAudio) return;
    clickAudio.currentTime = 0;
    clickAudio.volume = 0.2;
    clickAudio.play().catch(() => {});
  } catch {}
}

export function playTick() {
  try {
    init();
    if (!tickAudio) return;
    tickAudio.currentTime = 0;
    tickAudio.volume = 0.15;
    tickAudio.play().catch(() => {});
  } catch {}
}