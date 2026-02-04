import Image from "next/image";
import { Button } from "./ui/button";
import Link from "next/link";

export default function Card() {
	return (
		<div className="bg-surface border  border-secondary rounded-2xl p-5">
			<h3 className="text-xl font-bold mb-2">Generador Enerize 6500W</h3>
			<div className="flex justify-center items-center">
				<Image src={"/generator-green.png"} alt={"Generador Enerize"} height={250} width={250} />
			</div>
			<div className="space-y-4">
				<div className="space-y-1">
					<h4 className="font-bold">Costos</h4>
					<div className="grid grid-cols-3 gap-2">
						<div className="border border-secondary rounded-md p-2">
							<p className="text-sm text-accent font-bold">Diario</p>
							<p className="text-sm text-primary font-medium">$1,200</p>
						</div>
						<div className="border border-secondary rounded-md p-2">
							<p className="text-sm text-accent font-bold">Semanal</p>
							<p className="text-sm text-primary font-medium">$5,200</p>
						</div>
						<div className="border border-secondary rounded-md p-2">
							<p className="text-sm text-accent font-bold">Mensual</p>
							<p className="text-sm text-primary font-medium">$20,200</p>
						</div>
					</div>
				</div>

				<Button asChild>
					<Link href={"/cotizar"} className="w-full text-xl font-bold">
						Cotizar
					</Link>
				</Button>
			</div>
		</div>
	);
}
