# Ronin — modular exploration sprite prototype

Four transparent 4-direction, 4-pose PNG atlases; see ronin_layers.json for exact source rectangles and initial draw rectangles.

- Keep the base body loaded, including permanent modest undershirt and shorts.
- Save clothing IDs by slot (torso, legs, boots) in player customization/save data, not as a flattened sprite.
- Resolve equipped assets each render. Use one shared direction, pose, animation clock, scale and ground anchor for every active layer.
- Draw base, trousers, vest and boots in the order specified by the manifest. Apply any mirrored frame to the entire group about its ground anchor.
- Equipment changes must swap the specified compatible layer without resetting animation, location or the other equipment slots.
- Idle and 4-direction walk are included. Running, interacting, other clothing choices, and independently detachable hair or accessories are future work.
- These are separate generated art sheets, not exact pixel-locked renders. Initial registration rectangles were estimated; test the composite at gameplay scale in all four directions, check front-arm occlusion, boot coverage, waist overlap, and frame phase before production. Adjust only the registration/occlusion for the affected pose rather than stretching the entire character.
