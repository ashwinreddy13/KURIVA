KURIVA Prototype 1 — Local Figma Desktop Plugin
================================================

How to run inside your free Figma file (no paid plan or MCP quota required):

1. Open your Figma file ("KURIVA — Prototype 1 — Discovery & Affiliate Links") in the Figma Desktop app on Windows.
2. In the top menu, click:
   Plugins -> Development -> Import plugin from manifest...
3. Select this file:
   manifest.json
4. Run "KURIVA Prototype 1 — Screens 10–13 Builder" from Plugins -> Development.

What it builds (non-destructively inside your existing 7WGnJpmJGB3DJrQGwD6q9E file):
- Preserves existing Cover, Foundations, Components, and Screens 01–09
- Adds Screens 10–13 on 03 — Screens:
  - 10 — Profile (Profile image, username, bio, interests, stats, followed creators, Saved Collections, posts, settings)
  - 11 — Create (Bottom sheet with Post & Discovery only — no Reels publishing)
  - 12 — Create Discovery (Simulated flow with 5-category approved catalogue, affiliate disclosure preview & publish confirmation)
  - 13 — Report (6 reporting options + simulated submission & confirmation)
- Wires Report entry points (06, 07, 08 -> 13), Create -> 11 -> 12, and Profile -> 10
- Verifies all 13 screen frames (01–13) are present on 03 — Screens
