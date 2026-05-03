import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	output: "standalone",
	basePath: process.env.NEXT_BASE_PATH,
	images: {
		qualities: [90, 95, 100],
		deviceSizes: [640, 750, 828, 1080, 1200, 1340, 1440, 1920, 2048, 3840],
		formats: ["image/webp", "image/avif"],
		remotePatterns: [
			{
				hostname: "**",
				pathname: "**",
			},
		],
	},
	cacheComponents: true,
	reactCompiler: true,
};

if (process.env.NEXT_PUBLIC_BUILD_PROFILE !== "local") {
	nextConfig.output = "standalone";
}

export default nextConfig;
