"use client";

import { useEffect, useState } from "react";
import CustomBtnLink from "@/components/CustomBtnLink/CustomBtnLink";
import navLinks from "@/data/navLinks.json";
import classNames from "classnames";
import "./Header.scss";

const Header = () => {
	const [menuOpen, setMenuOpen] = useState(false);

	function getRect(
		sections: (HTMLElement | null)[],
		navLinks: NodeListOf<HTMLElement>,
		menuNavLinks: NodeListOf<HTMLElement>,
	) {
		navLinks.forEach((link) =>
			link.classList.remove("header-nav__link--active"),
		);

		menuNavLinks.forEach((link) =>
			link.classList.remove("menu-nav__link--active"),
		);

		sections.forEach((section, index) => {
			if (!section) return;

			const sectionRect = section.getBoundingClientRect();

			if (sectionRect.top <= 91 && sectionRect.bottom >= 100) {
				navLinks[index].classList.add("header-nav__link--active");
				menuNavLinks[index].classList.add("menu-nav__link--active");
			}
		});
	}

	// FIXME:
	useEffect(() => {
		const sections = [
			document.getElementById("uvod"),
			document.getElementById("o-mne"),
			document.getElementById("sluzby"),
			document.getElementById("proc-se-mnou-spolupracovat"),
			document.getElementById("kontakt"),
		];
		const navLinks =
			document.querySelectorAll<HTMLAnchorElement>(".header-nav__link");
		const menuNavLinks =
			document.querySelectorAll<HTMLAnchorElement>(".menu-nav__link");

		const handleGetRectOnScroll = () =>
			getRect(sections, navLinks, menuNavLinks);

		handleGetRectOnScroll();

		if (!navLinks.length || !menuNavLinks.length || !sections.some(Boolean))
			return;

		window.addEventListener("scroll", handleGetRectOnScroll);

		return () => window.removeEventListener("scroll", handleGetRectOnScroll);
		// TODO: ?
	}, [menuOpen]); // Added menuOpen as a dependency

	return (
		<header className="header">
			<div className="header-inner">
				<a className="header__logo" href="#uvod">
					<img src="/logo-white.svg" alt="eDO Finance & Reality" />
				</a>
				<nav className="header-nav">
					{navLinks.map((link) => {
						return (
							<a key={link.label} className="header-nav__link" href={link.path}>
								{link.label}
							</a>
						);
					})}
				</nav>
				<div className="header-link-container">
					<CustomBtnLink path="#contact" name="Nezávazná konzultace" />
				</div>
				<button
					onClick={() => setMenuOpen((prev) => !prev)}
					className={classNames("menu-btn", {
						"menu-btn--active": menuOpen,
					})}
					aria-label={menuOpen ? "Zavřít menu" : "Otevřít menu"}
					aria-expanded={menuOpen}
					aria-controls="menu"
				>
					<span
						className={classNames("menu-btn__center-line", {
							"menu-btn__center-line--active": menuOpen,
						})}
					></span>
				</button>
			</div>
			<div
				className={classNames("menu", {
					"menu--open": menuOpen,
				})}
				id="menu"
				hidden={!menuOpen}
			>
				<nav className="menu-nav">
					{navLinks.map((link) => {
						return (
							<a
								key={link.label}
								onClick={() => setMenuOpen(false)}
								className={classNames("menu-nav__link", {
									"menu-nav__link--visible": menuOpen,
								})}
								href={link.path}
							>
								{link.label}
							</a>
						);
					})}
				</nav>
			</div>
		</header>
	);
};

export default Header;
