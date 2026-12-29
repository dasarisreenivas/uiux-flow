# Low-end 3D performance

Run automatically when an in-scope surface uses Three.js, React Three Fiber, WebGL or a similar renderer. During approved builds implement relevant fixes in the application. During planning specify controls and acceptance tests. In audits report only. Do not install a second renderer, change the art direction, or tune unrelated scenes.

## Determine what limits the frame

Start with the application's frame target. Compare the same scene, camera, geometry, materials, pixel ratio, interactions, and build mode. Inspect calls and triangles across all passes, active frame intervals, main-thread work, texture sizes and idle renders. Compare reduced pixel cost against fewer submissions separately. Keep a high-quality path on hardware that sustains it. Never classify performance by screen size alone.

## Choose the smallest effective fix

- High submission cost: group repeated, opaque siblings by identical geometry, material and rendering flags. Use InstancedMesh or framework instancing. Keep the same parent space, layers, shadows, picking IDs and event behavior. Upload unchanged matrices once. For moving instances update before rendering and maintain bounds. Split distant clusters for culling. Leave sorted transparent objects, skinning, custom shaders, independent visibility or per-object callbacks alone unless equivalent behavior is verified.
- High fill cost: test fewer postprocessing passes, smaller shadow maps or bounded drawing-buffer pixels. If reduced pixel count improves timings, adapt the scene resolution over sustained active frames. Resize render targets and resolution uniforms together. Preserve CSS dimensions, text, branded details and pointer mapping. Offer a fixed quality override when appropriate. Use existing quality controls and never stack competing controllers.
- CPU and idle: follow the animation pass. Use one frame loop, reuse temporary objects, pause hidden work, batch input and render on demand when settled. Preserve continuous simulation and direct manipulation. Keep shared scene and camera state across routes. Avoid blocking the UI on asset decoding. Use progressive assets and distance-based detail where appropriate.

## Integration

For vanilla Three.js, copy or adapt the necessary exports from [three-performance.mjs](../scripts/three-performance.mjs) into the project using its conventions. Keep the app independent of the plugin path. In React Three Fiber use the existing Canvas, useFrame, invalidate and setDpr lifecycle. Do not create an independent loop. Use native equivalents for other engines.

- For compatible repeated parts, pass unmounted Object3D local transforms to instanceGroup(THREE, geometry, material, transforms, dynamic). Add the returned mesh once instead of the individual meshes. Keep a stable instanceId to model mapping. For dynamic batches call sync() only after a transform changes. Dispose the batch on teardown. Geometry and material remain caller-owned.
- Use resolutionBudget with measured targets. On resize and when sample(deltaMs) returns true, compute ratio(width, height, devicePixelRatio) and apply a non-null result to renderer.setDrawingBufferSize with CSS width and height. Keep camera projection in sync. Feed consecutive active frames only after warmup. Reset timing on idle, tab changes, resize or context restoration. Its defaults are starting points. Check readability at the lowest scale. Disable adaptation if a lower ratio does not help or quality cycles.
- Preserve accessible DOM controls and a usable non-WebGL fallback. Do not send measurements off-device.

## Verify the change

Test an ordinary interaction and a representative worst case. Include drag, keyboard, interrupted navigation, Back, orientation, hidden/resumed, reduced motion and resource cleanup. Check idle redraws and memory after repeated navigation. Compare matched screenshots, selected state and interactions. Revert regressions.

Prefer real low-end hardware. When unavailable, use labeled simulations such as 1366 by 768 DPR 1 with 4x CPU slowdown and 390 by 844 DPR 2 with 6x slowdown. CPU throttling does not emulate mobile GPU, heat or battery. Warm up, alternate baseline and optimized order, repeat and report ranges, FPS, p95 interval, calls and triangle counts when available. Distinguish callback FPS from presented frames, and CPU submission time from GPU time. Report unresolved gaps and avoid extrapolating from a single device.
