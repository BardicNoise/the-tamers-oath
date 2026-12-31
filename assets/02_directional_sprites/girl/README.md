# Girl — modular exploration sprite

The girl sprite is independently registered against her own approved anime foundation. Use the existing boy/girl character IDs, never substitute the boy geometry. No gameplay code or saved data is replaced by these files.

## Files and integration

- `girl_base.png` — four directions (down, left, right, up) × four poses (idle, contact A, passing, contact B).
- `girl_starter_trousers.png`, `girl_starter_vest.png`, `girl_starter_boots.png` — wardrobe layers, equipped independently by the stable IDs `starter_trousers`, `starter_vest`, `starter_boots`.
- `girl_starter_vest_shoulder_trim.png` — optional only when starter vest is equipped, eight side-facing fragments. Draw after near arm.
- `girl_foreground_arm.png` — alternate generated near-arm reference atlas. Default renderer instead reuses exact source pixels of the original base through near-arm polygons so it does not generate a duplicate limb. Do not render both.
- `girl_layers.json` — authoritative registration, per-layer source atlas dimensions, draw rectangles relative to common bottom-center ground anchor, shared walk clock and entire-composite mirror, hair and arm source clip polygons, boot base occlusion polygons and draw order.
- `girl_starter_boots_registration.json` — equivalent sidecar to boy registration, with polygon-based conditional isolated base masking, no additional image needed.
- `girl_renderer.js` — independently tested reference Canvas renderer, including conditional boot mask and original-pixel hair/arm occlusion. No external dependencies; host supplies preloaded textures and a reusable 512x512 canvas buffer. Use this drawing logic or adapt existing renderer without changing other systems.

Render in order: isolated base (if boots are equipped, destination-out mask on side contact poses only), legs, torso, boots, near-arm clipped original base, shoulder trim, foreground hair clipped original base. Do not erase the full character composite. Do not draw clothing when slot unavailable, unequipped or image missing. For final offline builds, package these assets and manifest locally.

Front/back progression uses the same mirrored group sequence as boy; side sequence is contacts/passing. One anchor, direction, pose, animation clock, scale and flip for every piece. Opposite orientations remain distinct. Test whether mirrored hair braid is acceptable in live animation. Switch each item without resetting movement, location or other slots. Preserve existing saved equipment data, add defaults only for new girl characters or missing optional slots in a versioned migration.

## Validation

Offline Canvas rendering completed for all sixteen fully dressed poses, and the 20 single-slot/combination contact-pose examples. All asset atlases are RGBA, per-layer source sizes are registered, and the eight side trim/arm cells were checked. Additional automated toggle/flip tests verify all combinations and ground anchoring. Live Playground runtime, touch movement, actual performance and save migration still require testing; this is an asset-and-renderer package, not the exported game.
