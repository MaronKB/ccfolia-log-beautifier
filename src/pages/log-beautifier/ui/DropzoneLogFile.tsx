import { Icon } from '@kit/icons';
import { cn, toast } from '@kit/ui';
import { useDropzone } from 'react-dropzone';

import { clearLogHistory, useLogStore } from '../model/log-store';
import { parseCcfoliaLog } from '../model/parse-ccfolia-log';

/** Drop target and file picker for a CCFOLIA log export. */
const DropzoneLogFile = () => {
	const load = useLogStore(state => state.load);
	const { getRootProps, getInputProps, isDragActive } = useDropzone({
		accept: { 'text/html': ['.html', '.htm'] },
		multiple: false,
		onDropRejected: () => toast.error('HTML 파일 하나만 올릴 수 있습니다.'),
		onDropAccepted: async ([file]) => {
			const log = parseCcfoliaLog(await file.text());
			if (!log) {
				toast.error('코코포리아 로그가 아닙니다.');
				return;
			}
			load(file.name, log);
			clearLogHistory();
		},
	});

	return (
		<div
			{...getRootProps({
				className: cn(
					'bg-surface text-foreground-muted hover:border-primary focus-visible:border-primary flex w-full max-w-md cursor-pointer flex-col items-center gap-3 rounded-xl border-2 border-dashed px-8 py-14 text-center transition-colors outline-none',
					{ 'border-primary bg-primary-subtle': isDragActive },
				),
			})}
		>
			<input {...getInputProps()} />
			<Icon icon='upload' className={cn('size-8')} />
			<span className={cn('text-foreground text-lg font-bold')}>
				로그 파일을 여기에 끌어다 놓기
			</span>
			<span className={cn('text-sm')}>또는 눌러서 코코포리아 로그 HTML 파일을 고르세요.</span>
		</div>
	);
};

export default DropzoneLogFile;
