import type { MetadataRoute } from "next";

import { robotIds } from "@/lib/robots";

const siteUrl = "https://davinci4744.com";

export default function sitemap(): MetadataRoute.Sitemap {
	const pages: MetadataRoute.Sitemap = [
		{
			url: siteUrl,
			changeFrequency: "weekly",
			priority: 1,
		},
		{
			url: `${siteUrl}/team`,
			changeFrequency: "monthly",
			priority: 0.8,
		},
		{
			url: `${siteUrl}/robots`,
			changeFrequency: "monthly",
			priority: 0.9,
		},
		{
			url: `${siteUrl}/gallery`,
			changeFrequency: "monthly",
			priority: 0.7,
		},
		{
			url: `${siteUrl}/sponsors`,
			changeFrequency: "yearly",
			priority: 0.6,
		},
		{
			url: `${siteUrl}/apps-privacy-policy`,
			changeFrequency: "yearly",
			priority: 0.3,
		},
	];

	return [
		...pages,
		...robotIds.map((id) => ({
			url: `${siteUrl}/robots/${id}`,
			changeFrequency: "yearly" as const,
			priority: 0.7,
		})),
	];
}
