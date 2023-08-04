'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import '@/styles/animated-bg.css';
export default function Error({ error, reset }: any) {
	React.useEffect(() => {
		console.log('logging error:', error);
	}, [error]);

	return (
		<div className="bg container mx-auto flex h-screen w-screen items-center justify-center space-y-4">
			<div className="space-y-4">
				<h2 className="text-lg font-bold">Error</h2>
				<p className="text-sm">{error?.message}</p>
				<div>
					<Button onClick={() => reset()}>Try Again</Button>
				</div>
			</div>
		</div>
	);
}
