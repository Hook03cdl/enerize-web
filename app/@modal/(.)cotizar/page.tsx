"use client";
// import { Button } from "@/components/ui/button";
import Modal from "@/components/ui/Modal";
import { useRouter } from "next/navigation";

export default function Page() {
	const router = useRouter();
	return (
		<Modal header={{ title: "Cotizar Product ID" }} onCloseAction={() => router.back()}>
			<div className="min-w-3xl"> hola mundo</div>
		</Modal>
	);
}
