import { Open_Sans } from "next/font/google";

export const fontOpenSans = Open_Sans({
	subsets: ["latin", "cyrillic"],
	display: "swap",
	variable: "--font-open-sans",
	weight: ["400", "700"],
});
