import { cn } from '@kit/ui';
import type { ReactNode } from 'react';

import HeaderApp from './HeaderApp';

const LayoutApp = ({ children }: { children: ReactNode }) => (
	<div className={cn('bg-background flex h-dvh flex-col')}>
		<HeaderApp />
		<main className={cn('flex min-h-0 flex-1 flex-col')}>{children}</main>
		<footer
			className={cn(
				'text-foreground-muted flex justify-center gap-3 border-t px-4 py-2 text-xs print:hidden',
			)}
		>
			<span>© 2025-2026 MRKB</span>
			<a
				href='https://creativecommons.org/licenses/by-nc-sa/2.0/kr/deed.ko'
				target='_blank'
				rel='noreferrer'
				className={cn('hover:underline')}
			>
				CC BY-NC-SA 2.0 KR
			</a>
		</footer>
	</div>
);

export default LayoutApp;
