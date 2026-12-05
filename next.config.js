const withMDX = require('@next/mdx')()

/** @type {import('next').NextConfig} */
const nextConfig = {
    pageExtensions: ['js', 'jsx', 'mdx', 'ts', 'tsx'],
    // MDXRemote only prerenders when its package is compiled with the app.
    transpilePackages: ['next-mdx-remote'],
    async rewrites() {
        // French URLs have no prefix. A segment with a dot is a file, not a page.
        return [
            { source: '/', destination: '/fr' },
            { source: '/:slug((?!(?:fr|en|de|it)$)[^./]+)', destination: '/fr/:slug' },
        ];
    },
    experimental: {
        // The content readers build paths at run time, so tracing takes in the whole project.
        outputFileTracingExcludes: {
            '*': ['.pnpm-store/**', '.git/**', '.next/cache/**'],
        },
    },
}

module.exports = withMDX(nextConfig)
