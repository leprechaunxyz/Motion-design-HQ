# 3D Stickman Character in Remotion

Status: Rigged 3D stickman-only pass rendered and verified; current direction supersedes the earlier talking-head room scene
Established: 2026-12-13
Project: Motion Design HQ / Passion Project
Runtime: Remotion 4.0.549, React Three Fiber, Three.js, TypeScript

## Superseded art direction — centered talking-head room scene (historical)

The user has superseded the previous trading-graphics composition. The EntropyStickman composition must now show only the 3D presenter and the 3D room environment. Remove all previous 2D text, graphs, trading illustrations, cards, labels, decorative lines, borders, and data panels. Preserve the voiceover audio unless the user separately asks to remove it.

The new scene follows the supplied portrait reference:
- A young Black male presenter with short textured hair, a shaped beard, expressive face, and a dark charcoal sleeveless top.
- Warm indoor room with beige/olive walls, orange-red practical/accent lighting, framed wall art, and a glowing table lamp.
- A tripod is part of the scene, positioned behind/near the presenter without competing with his silhouette.
- Portrait camera, presenter hard-centred horizontally and vertically as the primary subject.
- Keep the lower-centre chest area visually calm and uncluttered as a text-safe zone for later captions. Do not render the example words from the reference.
- The text-safe zone is reserved space only; no placeholder text, title, graph, or graphic should appear in it.
- Match the reference's warm, intimate talking-head mood rather than the former dark trading-dashboard aesthetic.

The character and room should be actual 3D geometry/materials inside Remotion, not a 2D room illustration with a 3D figure pasted over it. The tripod, framed pictures, lamp, room lighting, and presenter belong to the same coherent 3D scene.

## Scope and preservation

Only the EntropyStickman composition is being redesigned. Do not change the separate AMDOpening composition. The voiceover remains the existing source audio. The previous scene-by-scene AMD graphics are removed from the new direction rather than retained behind the presenter.

## Implementation stack

- Use @remotion/three and ThreeCanvas to host React Three Fiber content inside Remotion.
- Use Three.js meshes and materials for actual volume, not SVG strokes with faux bevels or CSS perspective.
- Use an orthographic camera where controlled portrait framing is important.
- Use a small, controlled material palette with roughness and restrained highlights; avoid default glossy plastic.
- Use a deliberate canvas render resolution and DPR; test the actual rendered viewport before a full render.

## Character model

Build a coherent stylized character, not a generic primitive mannequin:
- Head volume, textured hair silhouette and distinct fringe.
- Readable eyes, brows, nose, mouth and shaped beard with enough depth separation to survive phone-size delivery.
- Neck and dark sleeveless top with believable shoulder/arm openings and torso volume.
- Articulated arms, elbows, forearms and hands.
- Keep facial identity and proportions close to the supplied reference.
- Talking-head performance should include restrained head movement, facial expression and natural hand gestures; avoid a repeated idle loop.

Primitive meshes are valid building blocks, but they must be shaped, layered and art-directed into a recognisable character. Do not leave the result looking like a sphere-headed mannequin or a featureless dark silhouette.

## Environment and composition

- Use warm beige/olive wall tones, orange-red accent lighting, framed wall art and a glowing practical lamp.
- Add a camera tripod as a physical object in the room, placed so it remains legible without intersecting the presenter.
- Keep the presenter at the hard centre of the portrait frame.
- Preserve a clean lower-centre area on the torso for future text overlays. Do not render text in that region in the current pass.
- No extra UI, labels, charts, market illustrations, graphic overlays, decorative frames or card layouts.

## Animation rules

- All motion must be deterministic and derived from Remotion frame data (useCurrentFrame() and interpolate()).
- Do not use React Three Fiber useFrame(), autonomous shader animation, physics simulations, timers, or random values.
- Use explicit key poses and semantic joints. Preserve limb lengths and joint continuity.
- Give the presenter natural speaking gestures and small changes in expression; avoid a looping generic gesture.
- Keep motion frame-driven and reproducible between Studio preview and render.

## Quality gate

1. Only the 3D presenter and the intended 3D room environment are visible; no legacy graphics or text.
2. Presenter is hard-centred and readable at phone size.
3. Face, hair, beard, sleeveless top and hands are recognisable and visually coherent.
4. Room lighting, lamp, framed art and tripod read as physical objects in one scene.
5. Lower-centre chest region remains uncluttered for later text.
6. Canvas fills the full 9:16 composition; no quarter-frame/half-frame clipping or black empty regions.
7. Lint and TypeScript pass.
8. MP4 dimensions, duration, frame rate and audio stream are verified with ffprobe.
9. Review multiple frames and full playback at normal speed before calling the scene visually approved.

## 2026-12-13 — First 3D character conversion

The first implementation used volumetric head and hoodie geometry, hair/fringe, facial features, gold ear hoops, articulated arms, cuffs and hands. It was composited over the previous 2D trading scene. That approach is now superseded by the centered talking-head room art direction above.

## 2026-12-13 — Room-scene redesign started

Replaced the old EntropyStickman SVG/trading-graphics layer with a new Three.js room-scene component. Added a warm interior, framed wall art, practical lamp with orange lighting, a tripod, and a dark sleeveless presenter with hair, beard and hand gestures. The existing voiceover is retained. The lower-centre chest area is reserved for future text; the reference's sample words are not reproduced.

Lint and TypeScript passed. A still render exposed a ThreeCanvas viewport-sizing problem: the 3D scene is not yet filling the complete 1080×1920 composition. Do not treat this as a finished preview or visually approved result. Fix full-frame canvas sizing, then inspect character scale/face readability and render the complete video.


## 2026-12-13 — Latest direction: 3D stickman only

The user explicitly narrowed the scene to the stickman itself. This supersedes the talking-head presenter, room, tripod, wall art, lamp, and warm interior direction above. Do not restore the room or human presenter unless requested. Keep the 9:16 composition, preserve the existing voiceover, and show only the fully 3D stickman against a restrained dark studio background. No text, trading graphics, illustrations, labels, or UI.

### Free rigged-asset workflow

- Source mesh: Mint's Stickman Character, a CC0 GLB. The source mesh is a single stylized stickman with spherical head, rounded torso, tube limbs, hands, and feet.
- Rigging: EvonX Free Auto Rigger (browser-based, no account or credits). Imported the GLB and used the standard humanoid auto-rig workflow.
- Verified export: 24-bone skin, 11,830 vertices weighted, 12 named animation clips: Idle, Walk, Run, Jump, Wave, Dance, Punch, Kick, Crouch idle, Victory, Zombie walk, Fall down.
- Project asset: `public/stickman-rigged.glb` (about 1.7 MB). The original unrigged download is not retained in the project.
- Runtime: `src/RoomScene3D.tsx` loads the GLB with Three.js GLTFLoader and SkeletonUtils clone, applies a matte charcoal material, and plays the clips in a deterministic timeline from Remotion's current frame. The studio uses a dark background, restrained cyan/warm rim lighting, and a subtle floor disc.
- Timeline: Idle 0–95, Walk 96–215, Run 216–335, Jump 336–383, Dance 384–479, Victory 480–575, Idle 576–670 (24 fps; 671 total frames).

### Verification

- TypeScript check: `npx tsc --noEmit` passed.
- Test renders verified the Idle and Walk poses; the Walk test visibly changes limb positions.
- Full render: 1080×1920, 24 fps, 27.968 seconds, H.264 video + AAC voiceover; 4,041,588 bytes.
- Temporary preview was uploaded and verified as HTTP 206 with `video/mp4` content type.
- This is a working 3D stickman pass, not final visual approval. Review the complete playback before making further style decisions.
