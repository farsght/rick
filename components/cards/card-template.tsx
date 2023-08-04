import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from '@/components/ui/card';

interface CardTemplateProps {
	children: React.ReactNode;
	title?: string;
	description?: string;
	colSpan?: string;
}

export default function CardTemplate({
	children,
	title,
	description,
	colSpan,
}: CardTemplateProps) {
	const spanClass = colSpan ? `col-span-${colSpan}` : '';

	return (
		<Card className={spanClass}>
			<CardHeader>
				<CardTitle>{title}</CardTitle>
				<CardDescription>{description}</CardDescription>
			</CardHeader>
			<CardContent>{children}</CardContent>
		</Card>
	);
}
