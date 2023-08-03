import { ChevronDownIcon } from '@radix-ui/react-icons';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from '@/components/ui/card';
import {
	Command,
	CommandEmpty,
	CommandGroup,
	CommandInput,
	CommandItem,
	CommandList,
} from '@/components/ui/command';
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from '@/components/ui/popover';
import { User } from 'next-auth';

type TeamMembers = {
	name: string;
	email: string;
	role: string;
	img: string;
};

const teamMembers: TeamMembers[] = [
	{
		name: 'Sofia Davis',
		email: 'sofia@hello.com',
		role: 'Owner',
		img: '/avatars/01.png',
	},
	{
		name: 'Jesse Li',
		email: 'jessie@ford.com',
		role: 'Manager',
		img: '/avatars/02.png',
	},
	{
		name: 'Lily Gardner',
		email: 'lilly@springbox.com',
		role: 'Owner',
		img: '/avatars/03.png',
	},
	{
		name: 'Mason Howard',
		email: 'mason@salesforce.com',
		role: 'Owner',
		img: '/avatars/04.png',
	},
	{
		name: 'Elon Musk',
		email: 'elon@x.com',
		role: 'Owner',
		img: '/avatars/05.png',
	},
];

interface TeamMemberProps extends React.HTMLAttributes<HTMLDivElement> {
	user: Pick<User, 'name' | 'image' | 'email'>;
}

export function TeamMembers({ user }: TeamMemberProps) {
	return (
		<CardContent className="grid gap-6">
			<div className="flex items-center justify-between space-x-4">
				<div className="flex items-center space-x-4">
					<Avatar>
						<AvatarImage src={user.image || ''} />
						<AvatarFallback>{user.name}</AvatarFallback>
					</Avatar>
					<div>
						<p className="text-sm font-medium leading-none">{user.name}</p>
						<p className="text-sm text-muted-foreground">{user.email}</p>
					</div>
				</div>
				<Popover>
					<PopoverTrigger asChild>
						<Button variant="outline" className="ml-auto">
							Owner
							<ChevronDownIcon className="ml-2 h-4 w-4 text-muted-foreground" />
						</Button>
					</PopoverTrigger>
					<PopoverContent className="p-0" align="end">
						<Command>
							<CommandInput placeholder="Select new role..." />
							<CommandList>
								<CommandEmpty>No roles found.</CommandEmpty>
								<CommandGroup className="p-1.5">
									<CommandItem className="teamaspace-y-1 flex flex-col items-start px-4 py-2">
										<p>Viewer</p>
										<p className="text-sm text-muted-foreground">
											Can view and comment.
										</p>
									</CommandItem>
									<CommandItem className="teamaspace-y-1 flex flex-col items-start px-4 py-2">
										<p>Developer</p>
										<p className="text-sm text-muted-foreground">
											Can view, comment and edit.
										</p>
									</CommandItem>
									<CommandItem className="teamaspace-y-1 flex flex-col items-start px-4 py-2">
										<p>Billing</p>
										<p className="text-sm text-muted-foreground">
											Can view, comment and manage billing.
										</p>
									</CommandItem>
									<CommandItem className="teamaspace-y-1 flex flex-col items-start px-4 py-2">
										<p>Owner</p>
										<p className="text-sm text-muted-foreground">
											Admin-level access to all resources.
										</p>
									</CommandItem>
								</CommandGroup>
							</CommandList>
						</Command>
					</PopoverContent>
				</Popover>
			</div>
			{teamMembers.map((member) => (
				<>
					<div className="flex items-center justify-between space-x-4">
						<div className="flex items-center space-x-4">
							<Avatar>
								<AvatarImage src={member.img} />
								<AvatarFallback>{member.name}</AvatarFallback>
							</Avatar>
							<div>
								<p className="text-sm font-medium leading-none">
									{member.name}
								</p>
								<p className="text-sm text-muted-foreground">{member.email}</p>
							</div>
						</div>
						<Popover>
							<PopoverTrigger asChild>
								<Button variant="outline" className="ml-auto">
									{member.role}
									<ChevronDownIcon className="ml-2 h-4 w-4 text-muted-foreground" />
								</Button>
							</PopoverTrigger>
							<PopoverContent className="p-0" align="end">
								<Command>
									<CommandInput placeholder="Select new role..." />
									<CommandList>
										<CommandEmpty>No roles found.</CommandEmpty>
										<CommandGroup className="p-1.5">
											<CommandItem className="teamaspace-y-1 flex flex-col items-start px-4 py-2">
												<p>Viewer</p>
												<p className="text-sm text-muted-foreground">
													Can view and comment.
												</p>
											</CommandItem>
											<CommandItem className="teamaspace-y-1 flex flex-col items-start px-4 py-2">
												<p>Developer</p>
												<p className="text-sm text-muted-foreground">
													Can view, comment and edit.
												</p>
											</CommandItem>
											<CommandItem className="teamaspace-y-1 flex flex-col items-start px-4 py-2">
												<p>Billing</p>
												<p className="text-sm text-muted-foreground">
													Can view, comment and manage billing.
												</p>
											</CommandItem>
											<CommandItem className="teamaspace-y-1 flex flex-col items-start px-4 py-2">
												<p>Owner</p>
												<p className="text-sm text-muted-foreground">
													Admin-level access to all resources.
												</p>
											</CommandItem>
										</CommandGroup>
									</CommandList>
								</Command>
							</PopoverContent>
						</Popover>
					</div>
				</>
			))}
		</CardContent>
	);
}
