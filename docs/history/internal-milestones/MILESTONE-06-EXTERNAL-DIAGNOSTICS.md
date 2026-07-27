# Milestone 06 — External diagnostics and renderer freeze fix

GX Pets 0.5.2 moves diagnostic access outside the sidebar through an extension options page. The background event page stores a heartbeat from the panel, its last frame age, active targets, pet states, and bootstrap checkpoints. The options page can copy or download the report and clear only the saved product state without uninstalling the extension.

The renderer no longer recursively retries layout through already-resolved promises while the current GIF is still loading. That retry path could starve the main thread: GIF animation could continue in the browser compositor while pointer events, buttons, timers, and page reload initialization appeared frozen. Layout now waits for actual image load events and remembers failed reference images.
