# Self-hosted fonts

Latin subsets of Archivo, Newsreader and JetBrains Mono, as served by Google
Fonts (fonts.gstatic.com) on 2026-12-30. All three are licensed under the SIL
Open Font License 1.1 (https://openfontlicense.org), which allows bundling
them with this site.

Why they're here instead of `next/font/google`: from Dec 30 2026 Google Fonts
started answering Vercel's build machines with extension-less font URLs
(`fonts.gstatic.com/l/font?kit=...`) for at least Newsreader. Next 14.2's font
loader expects every URL to end in `.woff2` and crashes the build on that,
so every deploy failed. Loading the files from the repo removes the build's
dependency on Google Fonts altogether.
