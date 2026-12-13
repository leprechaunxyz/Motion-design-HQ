# 3D Stickman Character in Remotion

Status: First implementation rendered; visual approval pending
Established: 2026-12-13
Project: Motion Design HQ / Passion Project
Runtime: Remotion 4.0.549, React Three Fiber, Three.js, TypeScript

## Scope

This standard applies to converting the existing hoodie-wearing stickman presenter into a genuine 3D character. It does not authorize converting the rest of the video. Typography, market illustrations, panels, narration, timing, and the approved 9:16 layout remain 2D and unchanged unless separately requested.

## Implementation stack

- Use @remotion/three and its ThreeCanvas component to host React Three Fiber content inside Remotion.
- Use Three.js meshes and materials for actual volume, not SVG strokes with faux bevels or CSS perspective.
- Keep the 3D canvas transparent and overlay it only in the character's reserved foreground zone.
- Keep the camera and canvas dimensions explicit. Use a controlled orthographic camera when preserving a designed 2D composition and framing is more important than perspective distortion.
- Use a small, controlled material palette with roughness and restrained highlights; avoid default glossy plastic.

## Character model

Build a coherent stylized character, not a generic primitive mannequin:
- Head volume, hair cap and distinct fringe silhouette.
- Readable facial features with enough depth separation to survive the delivery-size crop.
- Neck and hoodie with a shaped torso, shoulder volume, hood, chest seam, drawstrings and pocket.
- Articulated upper arms and forearms, visible elbows, cuffs and hands with separated fingers.
- Preserve signature accessories and the established colour identity.
- Keep the approved portrait framing: large foreground character anchored low, with face, upper torso and expressive hands visible.

Primitive meshes are valid building blocks, but they must be shaped, layered and art-directed into a recognisable character. Do not leave the result looking like a sphere-headed mannequin.

## Animation rules

- All motion must be deterministic and derived from Remotion frame data (useCurrentFrame() and interpolate()).
- Do not use React Three Fiber useFrame(), autonomous shader animation, physics simulations, timers, or random values. These can desynchronize preview and render.
- Use explicit key poses and semantic joints. Preserve limb lengths and joint continuity.
- Translate the existing 2D pose language into 3D joint positions and articulated mesh segments. Add torso lean, head orientation, shoulder response and hand articulation where the acting requires it.
- Keep anticipation, contact/peak, recovery and follow-through distinct. Maintain the project's approved one-second / 24-frame standard easing span at 24 fps.
- Keep the voiceover timing and scene boundaries unchanged during a character-only conversion.

## Layering and performance

- Keep all non-character elements in their existing 2D layer and z-order.
- Composite the transparent 3D canvas above the existing 2D scene without covering text or market illustrations.
- Use a deliberate render resolution and DPR. The canvas may render below composition resolution and scale up when the character occupies a small part of the frame; confirm edge quality at full output size.
- Disable expensive real-time shadows and unnecessary antialiasing if they cause render instability or excessive render time. Use controlled lighting and material shading instead.
- Keep mesh count, geometry subdivisions and per-frame allocations modest. Reuse geometries/materials where appropriate.
- Validate alpha compositing against the actual 2D background.

## Quality gate

1. Silhouette and character identity remain recognisable at phone size.
2. Head, hair, face, hoodie, hands and limbs have visible 3D volume and consistent depth ordering.
3. Hands remain attached to forearms; elbows and shoulders articulate without gaps or collisions.
4. Poses are differentiated and read as acting, not merely a static 3D model.
5. The character remains in the intended bottom-anchored zone and does not collide with focal text or illustrations.
6. No black/opaque canvas background, flicker, render-time animation, or GPU crash.
7. Lint and TypeScript pass.
8. MP4 dimensions, duration, frame rate and audio stream are verified with ffprobe.
9. Review multiple frames and full playback at normal speed before calling the character visually approved.

## First AMD conversion — 2026-12-13

Implemented src/Stickman3D.tsx and composited it over the existing 2D EntropyStickman scene. The new character uses volumetric head and hoodie geometry, hair/fringe, facial features, gold ear hoops, articulated upper/lower arms, cuffs and hands, and a restrained multi-light setup. Existing scene pose keyframes and local scene timing drive the 3D model. The existing text, trading illustrations, voiceover and scene layout were not converted.

The first render is 1080×1920, 24 fps, 671 frames, 27.958 seconds, with AAC audio. The ThreeCanvas uses a 540×960 render buffer scaled to the full portrait composition to keep rendering practical. Lint, TypeScript, and MP4 stream/duration checks passed. This is an implementation preview, not final visual approval; inspect character size, facial readability, hand posing, and overlap at phone size before extending the 3D treatment to any other asset.
