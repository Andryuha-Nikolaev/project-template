import type { Viewport } from "next";

export const viewportConfig: Viewport = {
	width: "device-width",
	maximumScale: 5,
	minimumScale: 1,
	initialScale: 1,
	colorScheme: "light dark",
	// TODO: change theme color
	themeColor: "#fff",
	// themeColor: [
	// 	{ media: "(prefers-color-scheme: light)", color: "white" },
	// 	{ media: "(prefers-color-scheme: dark)", color: "black" },
	// ],
};
