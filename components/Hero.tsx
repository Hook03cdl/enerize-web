import { Facebook, Instagram } from "lucide-react";
import Image from "next/image";

export default function Hero() {
	return (
		<section className="min-h-dvh px-5 md:px-10 py-10 md:py-15 grid lg:grid-cols-2">
			<article className="flex flex-col gap-10">
				<div className=" grid place-content-center uppercase font-bold text-4xl lg:text-7xl leading-tight">
					<p>Renta de</p>
					<span className="text-accent">generadores</span>
					<p>industriales</p>
				</div>
				<p className="text-center text-xl md:text-2xl">
					Tu <span className="text-accent">energia</span> en cualquier momento. 100% Tijuanense
				</p>
				<div className="text-2xl md:text-4xl text-center">
					<p>Ilumina tu pequeño emprendimiento.</p>
					<p>Si la energia no llega a ti.</p>
					<p className="text-2xl md:text-5xl">
						¡Nosotros la <span className="text-accent">generamos</span>!
					</p>
				</div>
				<div className="flex justify-center gap-4">
					<button className="bg-accent text-white px-6 py-2 text-xl rounded-lg font-bold hover:bg-accent-dark transition-colors">
						Cotizar
					</button>

					<button className="*:size-8">
						<Instagram />
					</button>
					<button className="*:size-8">
						<Facebook />
					</button>
				</div>
			</article>
			<div className="hidden lg:grid place-content-center">
				<Image src={"/generator-green.png"} alt={"Generador"} width={600} height={600} />
			</div>
		</section>
	);
}
