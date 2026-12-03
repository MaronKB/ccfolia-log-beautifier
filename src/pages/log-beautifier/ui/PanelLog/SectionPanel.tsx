import { cn } from '@kit/ui';
import type { ReactNode } from 'react';

type SectionPanelProps = {
	title: ReactNode;
	/** Buttons on the right of the title. */
	actions?: ReactNode;
	children: ReactNode;
};

/** One titled block of the settings panel. */
const SectionPanel = ({ title, actions, children }: SectionPanelProps) => (
	<section className={cn('flex flex-col gap-2')}>
		<div className={cn('flex min-h-6 items-center justify-between gap-2')}>
			<h2 className={cn('text-foreground-muted text-xs font-semibold')}>{title}</h2>
			{actions}
		</div>
		{children}
	</section>
);

export default SectionPanel;
