import Card from "../Card";
import Container from "../ui/Container";
import Input from "../ui/Input";

export default function Products() {
	return (
		<Container>
			<section className=" space-y-20">
				<div className="flex max-md:flex-col justify-between items-center">
					<h2 className="text-5xl font-bold mb-6">Nuestros Generadores</h2>
					<div className="flex gap-5">
						<Input placeholder="Buscar..." />
					</div>
				</div>
				<section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  gap-10 gap-y-15">
					{Array.from({ length: 8 }, (_, i) => (
						<Card key={i} />
					))}
				</section>
			</section>
		</Container>
	);
}
