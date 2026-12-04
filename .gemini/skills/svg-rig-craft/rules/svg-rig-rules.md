# SVG Rig Rules (MUST READ)

1. **Explicit Baseline:** Always include `xmlns="http://www.w3.org/2000/svg"`, integer `viewBox`, `<title>`, and semantic `kebab-case` IDs prefixed by asset/style name (e.g. `rg-part-head`, `anime-part-legs`). Never reuse generic IDs like `clip-upper` across files.
2. **Anti-Detachment Anchors:**
   - Lock exact `groundY` contact shadow line (`y = 402` on `300x420` character rigs).
   - Define exact joint pivots (`cx, cy`) and overlap parent/child geometry slightly at sockets (neck, shoulders, hips) so rotation never exposes gaps.
   - Use a solid base silhouette underlayer beneath faceted/tiled polygons to prevent sub-pixel seam hairlines.
3. **Clean Vector Geometry:**
   - Use smooth cubic (`C`, `S`) or quadratic (`Q`, `T`) Béziers with 1–2 decimal precision; close filled paths with `Z`.
   - Maintain one consistent stroke weight and art style across all poses and props in a scene.
4. **Zero Bloat:** No inline `<script>`, remote URLs, or `feGaussianBlur` glow crutches.
