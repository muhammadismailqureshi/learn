// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
    site: 'https://almayas.com.pk',
    integrations: [
        mdx(),
        // Keep noindex pages out of the sitemap: course lessons and certificates, the account page and the verification page
        sitemap({
            filter: (page) =>
                !/\/learning\/courses\/[^/]+\/certificate\/?$/.test(page) &&
                !/\/(account|certificate-verify)\/?$/.test(page),
        }),
    ],
    fonts: [
        {
            provider: fontProviders.local(),
            name: 'Atkinson',
            cssVariable: '--font-atkinson',
            fallbacks: ['sans-serif'],
            options: {
                variants: [
                    {
                        src: ['./src/assets/fonts/atkinson-regular.woff'],
                        weight: 400,
                        style: 'normal',
                        display: 'swap',
                    },
                    {
                        src: ['./src/assets/fonts/atkinson-bold.woff'],
                        weight: 700,
                        style: 'normal',
                        display: 'swap',
                    },
                ],
            },
        },
    ],
});
