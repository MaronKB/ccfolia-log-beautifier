import { cn, toast } from '@kit/ui';
import { useDropzone } from 'react-dropzone';

import { SAMPLE_ACTORS, SAMPLE_CHATS } from '../../config/sample-log';
import type { LogSkin } from '../../model/types';
import ListLogMessage from '../ListLogMessage';
import { useOpenLogFile } from './use-open-log-file';

type CardLogSkinDropProps = {
	skin: LogSkin;
	label: string;
	hint: string;
};

/** A skin drawn with sample lines; dropping or picking a log here opens it in that skin. */
const CardLogSkinDrop = ({ skin, label, hint }: CardLogSkinDropProps) => {
	const openLogFile = useOpenLogFile();
	const { getRootProps, getInputProps, isDragActive } = useDropzone({
		accept: { 'text/html': ['.html', '.htm'] },
		multiple: false,
		onDropRejected: () => toast.error('HTML 파일 하나만 올릴 수 있습니다.'),
		onDropAccepted: ([file]) => void openLogFile(file, skin),
	});

	return (
		<div
			{...getRootProps({
				'aria-label': `${label} 스킨으로 로그 열기`,
				className: cn(
					'bg-surface hover:border-primary focus-visible:border-primary flex cursor-pointer flex-col overflow-hidden rounded-xl border transition outline-none',
					{ 'border-primary -translate-y-1.5 border-dashed shadow-md': isDragActive },
				),
			})}
		>
			<input {...getInputProps()} />
			<div aria-hidden className={cn('pointer-events-none h-64 [zoom:0.62] overflow-hidden')}>
				<ListLogMessage
					chats={SAMPLE_CHATS}
					actors={SAMPLE_ACTORS}
					skin={skin}
					isIdenticonAvatar={false}
					isNamelessNarration={false}
					title='세션 기록'
					className={cn('min-h-full')}
				/>
			</div>
			<div className={cn('flex items-center justify-between gap-2 border-t px-3 py-2.5')}>
				<span className={cn('text-sm font-semibold')}>{label}</span>
				<span className={cn('text-foreground-muted truncate text-xs')}>{hint}</span>
			</div>
		</div>
	);
};

export default CardLogSkinDrop;
