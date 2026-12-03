import { Icon } from '@kit/icons';
import { Button, cn } from '@kit/ui';
import { useRef } from 'react';

import { LOG_SKINS } from '../../config/log-skins';
import type { LogSkin } from '../../model/types';
import CardLogSkinDrop from './CardLogSkinDrop';
import { useOpenLogFile } from './use-open-log-file';

const SKIN_HINTS: Record<LogSkin, string> = {
	ccfolia: '원본 그대로',
	roll20: '밝고 촘촘하게',
	mrkb: '어둡고 넉넉하게',
	paper: '인쇄·PDF용',
	bubble: '말풍선',
};

/** Start screen: drop the log on the skin to open it in. */
const StartLogSkins = () => {
	const openLogFile = useOpenLogFile();
	const inputRef = useRef<HTMLInputElement>(null);

	return (
		<div
			className={cn(
				'flex flex-1 flex-col items-center justify-center gap-7 overflow-y-auto p-6 md:px-10',
			)}
		>
			<div className={cn('flex flex-col items-center gap-1.5 text-center')}>
				<h2 className={cn('text-heading text-xl font-bold')}>
					로그 파일을 입히고 싶은 스킨 위에 놓으세요
				</h2>
				<p className={cn('text-foreground-muted text-sm')}>
					스킨은 나중에도 바꿀 수 있습니다 · 파일은 브라우저 밖으로 나가지 않습니다
				</p>
			</div>
			<div
				className={cn(
					'grid w-full max-w-6xl grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5',
				)}
			>
				{LOG_SKINS.map(option => (
					<CardLogSkinDrop
						key={option.value}
						skin={option.value}
						label={option.label}
						hint={SKIN_HINTS[option.value]}
					/>
				))}
			</div>
			<input
				ref={inputRef}
				type='file'
				accept='.html,text/html'
				className={cn('sr-only')}
				aria-label='로그 파일'
				onChange={event => {
					const file = event.target.files?.[0];
					if (file) void openLogFile(file, 'ccfolia');
					event.target.value = '';
				}}
			/>
			<Button variant='outline' onClick={() => inputRef.current?.click()}>
				<Icon icon='upload' />
				파일 고르기 (CCFOLIA 스킨으로 시작)
			</Button>
		</div>
	);
};

export default StartLogSkins;
