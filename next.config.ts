import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'

const dirname = path.dirname(fileURLToPath(import.meta.url))

// Static export: `next build` writes plain HTML/CSS/JS to ./out, which Render
// serves as a free static site. No server, no database. Same setup as
// build-in-walla-walla, where Render serves /page and /page/ from
// page/index.html and returns a real 404 for anything else.
const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  // No image server in a static export; images are served as-is from public/media.
  images: { unoptimized: true },
  turbopack: {
    root: path.resolve(dirname),
  },
}

export default nextConfig
