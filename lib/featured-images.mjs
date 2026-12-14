// The static export serves these files directly, without a Next.js image server.
export const coverWidths = [480, 800, 1200];

export function coverVariant(src, width) {
  return src.replace('/images/', '/images/responsive/' + width + '/');
}
