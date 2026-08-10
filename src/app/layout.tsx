import { type Metadata } from "next";
import { Urbanist, Ephesis } from "next/font/google";
import Header from "@/components/layout/Header/Header";
import Footer from "@/components/layout/Footer/Footer";
import { BASE_URL } from "@/lib/constants";
import "@/scss/globals.scss";

const urbanist = Urbanist({
	variable: "--font-urbanist",
	subsets: ["latin"],
});

const ephesis = Ephesis({
	variable: "--font-ephesis",
	subsets: ["latin"],
	weight: ["400"],
});

const metaTitle = "Věra Cibulková | Finanční a realitní poradce - EDO Finance";
const metaDesc =
	"Hypotéky, investice a prodej nemovitostí na jednom místě. Věra Cibulková – certifikovaný finanční a realitní poradce EDO Finance. Bezplatná konzultace.";

// TODO: learn this
export const metadata: Metadata = {
	title: metaTitle,
	description: metaDesc,
	keywords: [
		"finanční poradce",
		"realitní poradce",
		"EDO Finance",
		"hypotéky",
		"investice",
		"prodej nemovitostí",
		"Věra Cibulková",
		"finanční poradenství",
		"realitní makléř",
		"pojištění",
	],
	metadataBase: new URL(BASE_URL),
	alternates: {
		canonical: BASE_URL,
	},
	openGraph: {
		title: metaTitle,
		description: metaDesc,
		url: BASE_URL,
		siteName: "Věra Cibulková - EDO Finance",
		locale: "cs_CZ",
		type: "website",
		images: [
			{
				url: "/vera-cibulkova-og.png",
				width: 1200,
				height: 630,
				alt: "Věra Cibulková - Finanční a realitní poradce EDO Finance",
			},
		],
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="cs">
			<body className={`${urbanist.variable} ${ephesis.variable}`}>
				<Header />
				{children}
				<Footer />
			</body>
		</html>
	);
}
