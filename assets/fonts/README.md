# Fonts

Self-hosted so builds never depend on Google Fonts (a Google Fonts hiccup
once failed a production build). Loaded in `lib/fonts.ts` with `next/font/local`.

| File | Family | Source |
| --- | --- | --- |
| `inter-var.woff2` | Inter, variable weight | google/fonts `ofl/inter/Inter[opsz,wght].ttf`, opsz pinned to default |
| `inter-tight-var.woff2` | Inter Tight, variable weight | `ofl/intertight/InterTight[wght].ttf` |
| `source-serif-4-var.woff2`, `source-serif-4-italic-var.woff2` | Source Serif 4, variable weight | `ofl/sourceserif4/SourceSerif4[opsz,wght].ttf` and `-Italic`, opsz pinned to default |
| `dm-mono-400.woff2`, `dm-mono-500.woff2` | DM Mono | `ofl/dmmono/DMMono-Regular.ttf`, `-Medium.ttf` |
| `og-inter-tight-600.ttf`, `og-dm-mono-500.ttf` | Static cuts of the two above | For the share cards (`lib/og-card.tsx`), which cannot read woff2 |

All are under the SIL Open Font License 1.1. Each is cut to Latin, Latin
Extended, the rupee sign (₹), arrows and general punctuation (the same coverage
Google served), with all OpenType features kept, using fontTools:

```
fonttools varLib.instancer <font>.ttf opsz=drop -o <font>-w.ttf
fonttools subset <font>-w.ttf --unicodes="U+0000-024F,U+0259,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0300-036F,U+1E00-1EFF,U+2000-206F,U+20A0-20C0,U+2113,U+2122,U+2190-21FF,U+2212,U+2215,U+FEFF,U+FFFD" --layout-features='*' --flavor=woff2
```
