import { MetadataRoute } from "next";
import { BASE_URL } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
	return [
		{
			url: BASE_URL,
			lastModified: "2026-11-23",
			changeFrequency: "yearly",
			priority: 1,
		},
	];
}
