/* eslint-disable react/jsx-key */
/* eslint-disable react/no-unescaped-entities */
import { Button } from '@/components/ui/button';
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PlusIcon } from '@radix-ui/react-icons';
interface DialogFormProps {
	buttonLabel?: string;
	dialogTitle: string;
	dialogDescription: string;
	formFields: string[];
}

export default function DialogForm({
	buttonLabel,
	dialogTitle,
	dialogDescription,
	formFields,
}: DialogFormProps) {
	return (
		<Dialog>
			<DialogTrigger asChild>
				<Button variant="outline">
					<PlusIcon width={14} className="mr-1" />
					{buttonLabel}
				</Button>
			</DialogTrigger>
			<DialogContent className="sm:max-w-[425px]">
				<DialogHeader>
					<DialogTitle>{dialogTitle}</DialogTitle>
					<DialogDescription>{dialogDescription}</DialogDescription>
				</DialogHeader>
				<div className="grid gap-4 py-4">
					<div className="grid grid-cols-4 items-center gap-4">
						{formFields.map((field) => (
							<div className="grid grid-cols-4 items-center gap-4">
								<Label htmlFor={field} className="text-right">
									{field}
								</Label>
								<Input id={field} value={field} className="col-span-3" />
							</div>
						))}
					</div>
				</div>
				<DialogFooter>
					<Button type="submit">Save changes</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}
