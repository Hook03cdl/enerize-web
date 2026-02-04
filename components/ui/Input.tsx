interface InputProps extends React.ComponentProps<"input"> {
	type?: "text" | "password" | "email" | "number";
}

export default function Input({ className, type = "text", ...props }: InputProps) {
	return (
		<input
			className={`border-0 outline-2 outline-secondary focus:outline-accent bg-background text-primary rounded-full p-2 px-4 h-fit ${className} transition-colors duration-300`}
			type={type}
			{...props}
		/>
	);
}
