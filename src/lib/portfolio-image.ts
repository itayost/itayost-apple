// Native width of each project's largest screenshot. Rendering wider than this
// only upscales a small raster, and the screens are the proof on portfolio
// pages. Plain module: both server and client components read it.
// Screens in public/images/portfolio are captured at 1920 wide (the default);
// only the older screens below are smaller.
const SOURCE_WIDTH: Record<string, number> = {
  'kitchen-optimizer': 757,
  'amit-eyebrows': 1911,
  'ta-crm': 579,
}

export const DEFAULT_SOURCE_WIDTH = 1920

export const sourceWidthFor = (slug: string): number => SOURCE_WIDTH[slug] ?? DEFAULT_SOURCE_WIDTH
