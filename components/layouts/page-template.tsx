import { PageHeader } from '@/components/layouts/page-header';
import { Metadata } from 'next';

interface PageTemplateProps {
	children: React.ReactNode;
	title: string;
	description: string;
	metadata: Metadata;
}

export default function PageTemplates({
	children,
	title,
	description,
}: PageTemplateProps) {
	return (
		<div className="container">
			<PageHeader heading={title} subheading={description} />
			<div className="mt-2 ">{children}</div>
		</div>
	);
}
