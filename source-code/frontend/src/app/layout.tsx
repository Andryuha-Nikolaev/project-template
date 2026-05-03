import type { Metadata } from "next";

import "./styles/index.scss";

import { viewportConfig } from "$shared/config";

import { fontOpenSans } from "./fonts";

export const metadata: Metadata = {
	title: "Create Next App",
	description: "Create Next App",
};

export const viewport = viewportConfig;

export default function RootLayout({ children }: LayoutProps<"/">) {
	return (
		<html lang="ru" className={fontOpenSans.variable}>
			<body>
				<main>{children}</main>
			</body>
		</html>
	);
}
