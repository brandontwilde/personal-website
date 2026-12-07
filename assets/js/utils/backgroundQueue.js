// Runs queued tasks soon after the next frame, in short slices so the browser can
// draw frames in between. The queue never runs a long burst: on a device with slow
// frames it simply takes longer to drain.
const SLICE_MS = 6; // work per slice; at least one task runs even if it takes longer

const queue = [];
let scheduled = false;

export function runInBackground(task) {
    queue.push(task);
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => setTimeout(run, 0)); // the timeout runs after that frame is drawn
}

function run() {
    const start = performance.now();
    do {
        try {
            queue.shift()();
        } catch (err) {
            console.error(err); // one failed task must not stall the rest
        }
    } while (queue.length && performance.now() - start < SLICE_MS);
    if (queue.length) setTimeout(run, 0);
    else scheduled = false;
}
