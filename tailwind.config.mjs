/** @type {import('tailwindcss').Config} */
export default {
    content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: 'hsl(200, 80%, 40%)',
                    light: 'hsl(200, 80%, 50%)',
                    dark: 'hsl(200, 80%, 30%)',
                },
                accent: {
                    DEFAULT: 'hsl(161, 84%, 45%)',
                },
                dark: 'hsl(210, 30%, 10%)',
                'dark-surface': 'hsl(210, 30%, 15%)',
            },
            fontFamily: {
                sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
            },
            borderRadius: {
                '4xl': '2rem',
            },
        },
    },
    plugins: [],
}
