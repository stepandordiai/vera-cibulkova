import AnimatedText from "@/components/AnimatedText/AnimatedText";
import Image from "next/image";
import CustomBtnLink from "@/components/CustomBtnLink/CustomBtnLink";
import ArrowDownIcon from "@/components/icons/ArrowDownIcon";
import TelIcon from "@/components/icons/TelIcon";
import EmailIcon from "@/components/icons/EmailIcon";
import PinIcon from "@/components/icons/PinIcon";
import { BASE_URL } from "@/lib/constants";
import "./Home.scss";

const services = [
	{
		icon: "/services-icons/01.svg",
		title: "Hypotéky a úvěry",
		desc: "Financování bydlení patří mezi největší rozhodnutí v životě. Pomohu vám zorientovat se v možnostech, porovnám nabídky napříč trhem a pohlídám, aby řešení bylo dlouhodobě udržitelné – nejen dnes, ale i do budoucna. Celým procesem vás provedu krok za krokem tak, abyste se cítili jistě a v klidu.",
	},
	{
		icon: "/services-icons/02.svg",
		title: "Pojištění",
		desc: "Pojištění má smysl jen tehdy, když vás skutečně ochrání. Navrhnu ho tak, aby odpovídalo vaší životní nebo podnikatelské situaci a krylo to, co je skutečně důležité. V případě pojistné události vám pomohu s řešením, abyste na to nebyli sami.",
	},
	{
		icon: "/services-icons/03.svg",
		title: "Finance, investice a spoření",
		desc: "Pomohu vám nastavit finance tak, aby vám dávaly dlouhodobě smysl a vytvářely stabilitu. Společně se podíváme na rezervy, investice i spoření a nastavíme systém, který bude fungovat v reálném životě – nejen na papíře. Vše vysvětluji srozumitelně a bez tlaku.",
	},
	{
		icon: "/services-icons/04.svg",
		title: "Firemní poradenství a firemní úvěry",
		desc: "Podnikání vyžaduje jiný pohled na finance. Pomáhám firmám a podnikatelům s nastavením financování provozu, investic i rozvoje tak, aby řešení obstálo před bankou i v praxi. Díky zkušenostem z bankovního prostředí vím, co banky skutečně sledují – a podle toho připravuji řešení.",
	},
	{
		icon: "/services-icons/05.svg",
		title: "Reality",
		desc: "Finance a reality spolu úzce souvisí. Pomohu vám s financováním i s prodejem nemovitosti tak, aby na sebe jednotlivé kroky navazovaly a celý proces proběhl bez zbytečného stresu.",
	},
];

const whyMe = [
	{
		title: "Zkušenosti a nadhled",
		desc: "Více než 10 let praxe v bankovnictví mi dává hluboký přehled o financích, produktech i schvalovacích procesech. Navrhuji řešení, která jsou realistická a dlouhodobě funkční.",
	},
	{
		title: "Férový přístup",
		desc: "Zakládám si na otevřené komunikaci a poctivosti. Raději řeknu nepříjemnou pravdu než hezké řešení, které by nefungovalo dlouhodobě.",
	},
	{
		title: "Individuální péče",
		desc: "Každý klient je jiný. Nepracuji se šablonami, ale s lidmi a jejich reálnými potřebami.",
	},
	{
		title: "Dlouhodobá spolupráce",
		desc: "O klienty se starám dlouhodobě. Pomáhám jim lépe se orientovat ve financích, dělat správná rozhodnutí a postupně budovat finanční stabilitu i majetek.",
	},
];

const jsonLd = {
	"@context": "https://schema.org",
	"@graph": [
		{
			"@type": "WebSite",
			"@id": `${BASE_URL}/#website`,
			name: "Věra Cibulková",
			alternateName: ["veracibulkova.cz"],
			url: `${BASE_URL}/`,
			inLanguage: "cs-CZ",
			publisher: { "@id": `${BASE_URL}/#business` },
		},
		{
			"@type": "Person",
			"@id": `${BASE_URL}/#person`,
			name: "Věra Cibulková",
			jobTitle: "Finanční a realitní poradce",
			image: `${BASE_URL}/vera-cibulkova-02-c.jpg`,
			telephone: "+420774990731",
			email: "vera.cibulkova@edofinance.cz",
			url: BASE_URL,
			worksFor: {
				"@type": "Organization",
				name: "EDO FINANCE",
				url: "https://edogroup.cz",
			},
		},
		{
			"@type": ["RealEstateAgent", "FinancialService"],
			"@id": `${BASE_URL}/#business`,
			name: "Věra Cibulková – Finance a reality",
			description:
				"Hypotéky a úvěry, pojištění, investice a spoření, firemní poradenství a reality v Pardubicích.",
			url: BASE_URL,
			image: `${BASE_URL}/vera-cibulkova-01-c.jpg`,
			telephone: "+420774990731",
			email: "vera.cibulkova@edofinance.cz",
			address: {
				"@type": "PostalAddress",
				streetAddress: "S. K. Neumanna 1220",
				addressLocality: "Pardubice",
				postalCode: "530 02",
				addressCountry: "CZ",
			},
			geo: {
				"@type": "GeoCoordinates",
				latitude: 50.03024,
				longitude: 15.778541,
			},
			areaServed: "Pardubice",
			founder: { "@id": `${BASE_URL}/#person` },
			hasMap: "https://maps.app.goo.gl/aJocQodtv79KDSyf7",
		},
	],
};

export default function Home() {
	return (
		<>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
				}}
			/>
			<main className="home">
				<section className="hero" id="uvod">
					<div className="hero-container">
						<AnimatedText>
							<h1 className="hero__title">
								Finance a reality nemusí být složité
							</h1>
						</AnimatedText>
						<AnimatedText>
							<p className="hero__subtitle">
								Pomohu vám dělat rozhodnutí, která dávají smysl dnes i do
								budoucna - s klidem, pochopením a dlouhodobou péčí.
							</p>
						</AnimatedText>
						<CustomBtnLink path="#contact" name="Nezávazná konzultace" />
						<div className="hero__divider"></div>
						<a className="hero__link" href="#o-mne">
							<span>Posuňte se dolů</span>
							<span className="hero__link-container">
								<span className="hero__link-container-inner">
									<ArrowDownIcon />
									<ArrowDownIcon />
								</span>
							</span>
						</a>
					</div>
					<Image
						src="/vera-cibulkova-01-c.jpg"
						alt="Věra Cibulková – finanční a realitní poradce"
						fill
						priority
						className="hero__bg"
						style={{ objectFit: "cover" }}
					/>
				</section>
				<section className="about-me" id="o-mne">
					<h2>O mně</h2>
					<div className="about-me-container">
						<AnimatedText>
							<img
								className="about-me__img"
								src="/vera-cibulkova-02-c.jpg"
								alt="Věra Cibulková - Finanční a realitní poradce EDO Finance"
							/>
						</AnimatedText>
						<div>
							<AnimatedText>
								<p>
									Jmenuji se Věra Cibulková a financím se věnuji více než deset
									let. Zkušenosti jsem získala v bankovním prostředí, kde jsem
									pracovala s fyzickými osobami i firemními klienty a poznala
									finance z pohledu produktů i schvalovacích procesů.
								</p>
							</AnimatedText>
							<br />
							<AnimatedText>
								<p>
									Dnes navrhuji řešení napříč trhem s nadhledem a důrazem na to,
									aby finance dávaly smysl konkrétním lidem, ne jen číslům.
									Působím v oblasti financí a realit pod odborným zázemím
									společnosti EDO FINANCE a pomáhám klientům s důležitými
									finančními rozhodnutími v osobním i podnikatelském životě.
								</p>
							</AnimatedText>
							<br />
							<AnimatedText>
								<p>
									Můj přístup je založený na důvěře, otevřenosti a dlouhodobé
									spolupráci. Záleží mi na tom, aby klient odcházel nejen s
									dobře nastaveným řešením, ale i s pocitem jistoty a klidu.
									Největší odměnou je pro mě doporučení - když mě klient svěří
									svým nejbližším, vím, že má práce dává smysl.
								</p>
							</AnimatedText>
							<AnimatedText>
								<p className="about-me__sign">Věra Cibulková</p>
							</AnimatedText>
						</div>
					</div>
				</section>
				<section className="services" id="sluzby">
					<h2>Služby</h2>
					<ul className="services-list">
						{services.map((service, i) => {
							return (
								<li key={i} className="services-item">
									<Image
										style={{ marginBottom: "20px" }}
										src={service.icon}
										width={64}
										height={64}
										alt={service.title}
									/>
									<AnimatedText>
										<h3>{service.title}</h3>
									</AnimatedText>
									<AnimatedText>
										<p>{service.desc}</p>
									</AnimatedText>
									<div className="services-item__bg-icon-wrapper">
										<AnimatedText>
											<img
												className="services-item__bg-icon"
												src={service.icon}
												alt=""
											/>
										</AnimatedText>
									</div>
								</li>
							);
						})}
					</ul>
				</section>
				<section className="why-me" id="proc-se-mnou-spolupracovat">
					<h2>Proč se mnou spolupracovat</h2>
					<ul className="why-me-list">
						{whyMe.map((item, i) => {
							return (
								<li key={i} className="why-me-item">
									<AnimatedText>
										<h3>{item.title}</h3>
									</AnimatedText>
									<div className="footer__divider"></div>
									<AnimatedText>
										<p className="why-me__desc">{item.desc}</p>
									</AnimatedText>
									<img
										className="why-me-item__icon"
										src="/logo-animal.png"
										alt={item.title}
										loading="lazy"
									/>
								</li>
							);
						})}
					</ul>
				</section>
				<section className="contact" id="contact">
					<h2>Kontakt</h2>
					<div className="contact-container">
						<div className="contact-container-inner">
							<div
								style={{ display: "flex", flexDirection: "column", gap: 10 }}
							>
								<div style={{ display: "flex", gap: 5 }}>
									<span className="contact__icon-wrapper">
										<TelIcon size={20} />
									</span>
									<CustomBtnLink
										customWidth="100%"
										path="tel:+420774990731"
										name="774 990 731"
									/>
								</div>
								<div style={{ display: "flex", gap: 5 }}>
									<span className="contact__icon-wrapper">
										<EmailIcon size={20} />
									</span>
									<CustomBtnLink
										customWidth="100%"
										path="mailto:vera.cibulkova@edofinance.cz"
										name="vera.cibulkova@edofinance.cz"
									/>
								</div>
								<div style={{ display: "flex", gap: 5 }}>
									<span className="contact__icon-wrapper">
										<PinIcon size={20} />
									</span>
									<CustomBtnLink
										customWidth="100%"
										path="https://maps.app.goo.gl/aJocQodtv79KDSyf7"
										name="S.K. Neumanna 1220, 530 02 Pardubice"
										target="_blank"
									/>
								</div>
							</div>
							<div
								style={{
									display: "grid",
									gridTemplateColumns: "repeat(2, 1fr)",
									gridTemplateRows: "repeat(2, 1fr)",
									gap: 10,
									height: "100%",
								}}
							>
								<a className="contact__img-link" href="/qr.png">
									<img src="/qr.png" alt="Vizitka Věra Cibulková" />
								</a>
								<a
									className="contact__img-link"
									href="https://edogroup.cz"
									target="_blank"
								>
									<img src="/logo-white.svg" alt="EDO logo" />
								</a>
								<a
									className="contact__img-link"
									href="https://edomotion.cz"
									target="_blank"
								>
									<img src="/edo-motion.png" alt="EDO Motion logo" />
								</a>
								<a
									className="contact__img-link"
									href="https://futurefond.cz"
									target="_blank"
								>
									<img src="/futurex1.png" alt="FUTURE X1 logo" />
								</a>
							</div>
						</div>
						<iframe
							className="contact__map"
							src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d10251.969222832708!2d15.778541000000002!3d50.03024!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x470dcc91d914e045%3A0x8e8920c9ebba8835!2sS.%20K.%20Neumanna%201220%2C%20530%2002%20Pardubice%20V-Zelen%C3%A9%20P%C5%99edm%C4%9Bst%C3%AD!5e0!3m2!1sen!2scz!4v1771801361827!5m2!1sen!2scz"
							referrerPolicy="no-referrer-when-downgrade"
							title="Mapa – eDO Finance & Reality, S. K. Neumanna 1220, Pardubice"
						></iframe>
					</div>
				</section>
			</main>
		</>
	);
}
