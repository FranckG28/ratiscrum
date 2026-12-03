const withMDX = require('@next/mdx')()

/** @type {import('next').NextConfig} */
const nextConfig = {
    pageExtensions: ['js', 'jsx', 'mdx', 'ts', 'tsx'],
    experimental: {
        // The content readers build paths at run time, so tracing takes in the whole project.
        outputFileTracingExcludes: {
            '*': ['.pnpm-store/**', '.git/**', '.next/cache/**'],
        },
    },
}

module.exports = withMDX(nextConfig)
