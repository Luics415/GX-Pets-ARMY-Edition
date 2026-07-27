# Milestone 05 — Runtime diagnostics

GX Pets 0.5.1 isolates failures in the browser frame loop without changing pet behavior.

- Frame exceptions are reported through `GameLoopOptions.onError`.
- The next frame is scheduled from `finally`.
- Opera sidebar diagnostics retain a bounded event log.
- Temporary targets and ball state can be reset without deleting product progress.
- A visible-panel stall triggers a controlled runtime recovery.

A 500,000-frame randomized headless simulation with four pets completed without invalid state transitions. Opera-specific runtime evidence must therefore be collected from the sidebar diagnostic output.
