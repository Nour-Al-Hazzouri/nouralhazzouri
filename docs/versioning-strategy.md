# Versioning Strategy

This project follows **Semantic Versioning (SemVer) 2.0.0** to keep release numbers predictable and communicate the scope of each build.

## Format

```text
MAJOR.MINOR.PATCH
```

- Non-negative integers, no leading zeros (e.g., `1.9.0` → `1.10.0`, never `1.09.0`).
- When a number is incremented, all numbers to its right reset to `0`.
- Optional suffixes:
  - **Pre-release (`-`)**: e.g., `1.1.0-alpha.1`, `2.0.0-rc.1` (unstable; lower precedence than the release itself).
  - **Build metadata (`+`)**: e.g., `1.1.0+build.42` (ignored for version precedence).

## When to Bump

| Segment | Format  | When to bump                                                                                                  | Examples in this project                                                        |
| ------- | ------- | ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| `MAJOR` | `X.0.0` | Breaking or incompatible changes (e.g., major redesign, breaking route/API/schema changes).                   | Replacing the site architecture or breaking published URLs/contracts.           |
| `MINOR` | `1.X.0` | Backward-compatible new features or notable enhancements (caching, new assets/metadata, new UI capabilities). | Adding ISR caching, adding a favicon, adding new sections or features.          |
| `PATCH` | `1.0.X` | Backward-compatible bug fixes, copy/content tweaks, small visual fixes, or internal tooling/build fixes.      | Fixing a layout glitch, compressing an image, updating text, fixing a config.   |

## Core Rules

1. **V1 baseline:** `1.0.0` marks the first official production release.
2. **Immutability:** Once a version is released, never modify or reuse it—every subsequent release gets a new version number.
3. **Highest change wins:** If a build mixes patch fixes and minor features, bump the highest applicable segment (e.g., `MINOR`).
4. **Pre-v1 (`0.y.z`):** Reserved for initial development before stability.

## Post-V1 Task Files

Each planned post-V1 build has a numbered markdown file in `docs/post-v1/`:

```text
docs/post-v1/<number>-v<MAJOR.MINOR.PATCH>.md
```

Example: `docs/post-v1/1-v1.1.0.md`.
