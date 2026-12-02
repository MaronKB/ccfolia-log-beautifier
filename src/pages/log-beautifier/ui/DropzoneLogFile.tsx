import { Icon } from '@kit/icons';
import { cn, toast } from '@kit/ui';
import { useState } from 'react';

import { useLogStore } from '../model/log-store';
import { parseCcfoliaLog } from '../model/parse-ccfolia-log';

const isHtmlFile = (file: File) => file.type === 'text/html' || /\.html?$/i.test(file.name);

/** Drop target and file picker for a CCFOLIA log export. */
const DropzoneLogFile = () => {
	const load = useLogStore(state => state.load);
	const [isDragging, setIsDragging] = useState(false);

	const openFile = async (file: File | undefined) => {
		if (!file) return;
		if (!isHtmlFile(file)) {
			toast.error('HTML 파일만 올릴 수 있습니다.');
			return;
		}
		const log = parseCcfoliaLog(await file.text());
		if (!log) {
			toast.error('코코포리아 로그가 아닙니다.');
			return;
		}
		load(file.name, log);
	};

	return (
		<label
			className={cn(
				'bg-surface text-foreground-muted hover:border-primary flex w-full max-w-md cursor-pointer flex-col items-center gap-3 rounded-xl border-2 border-dashed px-8 py-14 text-center transition-colors',
				{ 'border-primary bg-primary-subtle': isDragging },
			)}
			onDragOver={event => {
				event.preventDefault();
				setIsDragging(true);
			}}
			onDragLeave={() => setIsDragging(false)}
			onDrop={event => {
				event.preventDefault();
				setIsDragging(false);
				void openFile(event.dataTransfer.files[0]);
			}}
		>
			<input
				type='file'
				accept='.html,text/html'
				className={cn('sr-only')}
				onChange={event => {
					void openFile(event.target.files?.[0]);
					event.target.value = '';
				}}
			/>
			<Icon icon='upload' className={cn('size-8')} />
			<span className={cn('text-foreground text-lg font-bold')}>
				로그 파일을 여기에 끌어다 놓기
			</span>
			<span className={cn('text-sm')}>또는 눌러서 코코포리아 로그 HTML 파일을 고르세요.</span>
		</label>
	);
};

export default DropzoneLogFile;
