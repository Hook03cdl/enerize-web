"use client";
import { ReactNode, useEffect } from "react";

interface ModalProps {
	children?: ReactNode;
	onCloseAction?: () => void;
	open?: boolean;
	onChangeOpen?: (open: boolean) => void;
	header: {
		title: string;
		description?: string;
	};
	className?: string;
}

export default function Modal({ children, onCloseAction, open, onChangeOpen, className, header }: ModalProps) {
	useEffect(() => {
		const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

		document.body.style.setProperty("--scrollbar-compensation", `${scrollbarWidth}px`);
		document.body.classList.add("scroll-off");

		return () => {
			document.body.style.removeProperty("--scrollbar-compensation");
			document.body.classList.remove("scroll-off");
		};
	}, []);

	const handleClose = () => {
		if (onCloseAction) {
			onCloseAction();
			return;
		}
		if (onChangeOpen) {
			onChangeOpen(false);
		}
	};

	if (open) return null;

	return (
		<div
			className="fixed inset-0 grid place-items-center bg-primary/30 backdrop-blur-xs w-full h-full z-50 "
			onClick={handleClose}
		>
			<section
				onClick={(e) => {
					e.stopPropagation();
				}}
				className="bg-white *:p-10 *:py-5  rounded-lg shadow-lg max-h-[90vh] divide-y divide-secondary min-w-sm"
			>
				<div>
					<h2 className="text-2xl font-semibold text-primary">{header.title}</h2>
					{header.description && <p className="text-secondary mt-2">{header.description}</p>}
				</div>

				<article className={className}>{children}</article>
			</section>
		</div>
	);
}
