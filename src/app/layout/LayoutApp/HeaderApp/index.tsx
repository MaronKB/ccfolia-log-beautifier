import { Icon } from '@kit/icons';
import { Button, cn, useThemeStore } from '@kit/ui';
import { useState } from 'react';

import mrkbIcon from '@/shared/assets/mrkb.png';

import ModalGuide from './ModalGuide';

const HeaderApp = () => {
	const [isGuideOpen, setIsGuideOpen] = useState(false);
	const { isDarkMode, toggleDarkMode } = useThemeStore();

	return (
		<header
			className={cn(
				'flex min-h-14 flex-wrap items-center justify-between gap-2 border-b px-5 py-2 print:hidden',
			)}
		>
			<div className={cn('flex items-center gap-2.5')}>
				<span
					aria-hidden
					className={cn(
						'bg-primary text-primary-foreground flex size-7 items-center justify-center rounded-md text-xs font-extrabold',
					)}
				>
					CL
				</span>
				<h1 className={cn('text-heading text-base font-bold tracking-wide')}>
					CCFOLIA{' '}
					<span className={cn('text-foreground-muted font-normal')}>Log Beautifier</span>
				</h1>
			</div>
			<nav className={cn('flex items-center gap-1')}>
				<Button variant='ghost' size='sm' onClick={() => setIsGuideOpen(true)}>
					<Icon icon='info' />
					사용법
				</Button>
				<Button asChild variant='ghost' size='sm'>
					<a
						href='https://discordapp.com/users/266895122522832896'
						target='_blank'
						rel='noreferrer'
					>
						<Icon icon='discord' />
						문의
					</a>
				</Button>
				<Button asChild variant='ghost' size='sm'>
					<a href='https://buymeacoffee.com/maronkb' target='_blank' rel='noreferrer'>
						<Icon icon='heart' />
						후원
					</a>
				</Button>
				<Button asChild variant='ghost' size='sm'>
					<a href='https://mrkb.kr' target='_blank' rel='noreferrer'>
						<img src={mrkbIcon} alt='' className={cn('size-4')} />
						MRKB
					</a>
				</Button>
				<Button
					variant='ghost'
					size='icon-sm'
					aria-label={isDarkMode ? '밝은 화면' : '어두운 화면'}
					onClick={toggleDarkMode}
				>
					<Icon icon={isDarkMode ? 'sun' : 'moon'} />
				</Button>
			</nav>
			<ModalGuide open={isGuideOpen} onOpenChange={setIsGuideOpen} />
		</header>
	);
};

export default HeaderApp;
