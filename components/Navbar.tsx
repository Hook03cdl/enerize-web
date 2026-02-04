"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
	const [isTop, setIsTop] = useState(true);

	const handleScroll = () => {
		const scrollTop = window.scrollY;
		setIsTop(scrollTop < 5);
	};

	useEffect(() => {
		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	return (
		<header
			className={`sticky top-0 left-0 right-0 flex items-center ${isTop ? "h-20" : "h-15"}
    transition-[height] duration-300 bg-primary text-base z-40 `}
		>
			<nav className="flex justify-between px-10 w-full">
				<Link href="/" className="text-2xl">
					Logo
				</Link>
			</nav>
		</header>
	);
}
