import type { Config } from 'tailwindcss';

const svgToDataUri = require('mini-svg-data-uri');

const colors = require('tailwindcss/colors');

const {
	default: flattenColorPalette
} = require('tailwindcss/lib/util/flattenColorPalette.js');

const config = {
	content: ['./src/**/*.{html,js,svelte,ts}'],
	prefix: "",
	theme:{
		container: {
			center: true,
			padding: '2rem',
			screens: {
				"2xl": "1400px"
			}
		},
		extend: {
			black: {
				DEFAULT: "#000",
				100: "#00319",
				200: "rgba(17, 25, 40, 0.75)",
				300: "rgba(255, 255, 255, 0.125)",
			},
			white: {
				DEFAULT: "#fff",
				100: "#BEC1DD",
				200: "#C1C2D3",

			},
			blue: {
				"100": "#E4ECFF",
			},
			purple: {
				"100": "#CBACF9",
			},
			animation: {
				spotlight: 'spotlight 2s ease .75s 1 forwards'
			},
			keyframes: {
				spotlight: {
					'0%': {
						opacity: '0',
						transform: 'translate(-72%, -62%) scale(0.5)'
					},
					'100%': {
						opacity: '1',
						transform: 'translate(-50%,-40%) scale(1)'
					}
				}
			}
		}
	}
} satisfies Config;

export default config;
// export default {
// 	content: ['./src/**/*.{html,js,svelte,ts}'],

// 	theme: {
// 		extend: {}
// 	},

// 	plugins: []
// } as Config;
