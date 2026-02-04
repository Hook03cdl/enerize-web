import { cn } from "@/lib/utils";
import { Slot } from "@radix-ui/react-slot";

interface ContainerProps {
	className?: string;
	asChild?: boolean;
	children?: React.ReactNode;
}

export default function Container({ className, children }: ContainerProps) {
	return <Slot className={cn("p-5 md:p-10 lg:p-20", className)}>{children}</Slot>;
}
