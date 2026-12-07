// Runs queued tasks soon after the next frame, in short slices so the browser can
// draw frames in between. When frames are slow, each slice waits for one, so after
// DEADLINE_MS the rest runs in a single go rather than trickling on for seconds.
const SLICE_MS    = 6;    // work per slice; at least one task runs even if it takes longer
const DEADLINE_MS = 1000; // from the first slice

const queue = [];
let scheduled = false;
let startedAt = 0;

export function runInBackground(task) {
    queue.push(task);
    if (scheduled) return;
    scheduled = true;
    startedAt = 0;
    requestAnimationFrame(() => setTimeout(run, 0)); // the timeout runs after that frame is drawn
}

function run() {
    const now = performance.now();
    startedAt ||= now;
    const budget = now - startedAt > DEADLINE_MS ? Infinity : SLICE_MS;
    do queue.shift()(); while (queue.length && performance.now() - now < budget);
    if (queue.length) setTimeout(run, 0);
    else scheduled = false;
}
