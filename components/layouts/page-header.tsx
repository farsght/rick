import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
interface DocsPageHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
	heading: string;
	text?: string;
}

export function DocsPageHeader({
	heading,
	text,
	className,
	...props
}: DocsPageHeaderProps) {
	return (
		<>
			<div className={cn('space-y-4 ', className)} {...props}>
				<h1 className="font-heading inline-block text-3xl text-primary lg:text-4xl">
					{heading}
				</h1>
				{text && <p className="text-xl text-muted-foreground">{text}</p>}
			</div>
			<hr className="my-4" />
		</>
	);
}

type PageProps = {
	heading: string;
	subheading: string | React.ReactNode;
};

export function PageHeader({ heading, subheading }: PageProps) {
	return (
		<div className="my-6 flex max-w-[1100px] items-start gap-2 text-foreground justify-between">
			<div className="flex-col">
				<h1 className="text-3xl font-extrabold leading-tight tracking-tighter sm:text-3xl md:text-3xl lg:text-4xl">
					{heading}
				</h1>
				<p className="max-w-[600px] text-muted-foreground  text-lg font-bold dark:text-primary sm:text-md">
					{subheading}
				</p>
			</div>
		</div>
	);
}
