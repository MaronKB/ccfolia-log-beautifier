import { Icon } from '@kit/icons';
import { Button, cn, useConfirm } from '@kit/ui';

import type { PdfRatio, PdfWidth } from '../../config/pdf-page';
import { downloadLogHtml } from '../../lib/export-log';
import { clearLogHistory, useLogStore } from '../../model/log-store';
import { useOptionsStore } from '../../model/options-store';
import { useVisibleLog } from '../../model/use-visible-log';
import ListLogMessage from '../ListLogMessage';
import ButtonsLogHistory from './ButtonsLogHistory';
import ModalLogPdf from './ModalLogPdf';
import PopoverLogChannels from './PopoverLogChannels';
import PopoverLogOptions from './PopoverLogOptions';
import SheetLogActors from './SheetLogActors';

type ToolbarLogProps = {
	onPrint: (width: PdfWidth, ratio: PdfRatio) => void;
};

/** Actions for the loaded log: actors, tabs, options, history, exports and starting over. */
const ToolbarLog = ({ onPrint }: ToolbarLogProps) => {
	const fileName = useLogStore(state => state.fileName);
	const reset = useLogStore(state => state.reset);
	const { chats, actors, skin } = useVisibleLog();
	const { isIdenticonAvatar, isNamelessNarration } = useOptionsStore();
	const confirm = useConfirm();

	return (
		<div className={cn('flex w-full max-w-3xl flex-wrap items-center gap-1')}>
			<SheetLogActors />
			<PopoverLogChannels />
			<PopoverLogOptions />
			<ButtonsLogHistory />
			<span className={cn('text-foreground-muted mx-auto min-w-0 truncate px-2 text-sm')}>
				{fileName}
			</span>
			<Button
				variant='ghost'
				size='sm'
				onClick={() =>
					downloadLogHtml(
						fileName ?? 'log',
						<ListLogMessage
							chats={chats}
							actors={actors}
							skin={skin}
							isIdenticonAvatar={isIdenticonAvatar}
							isNamelessNarration={isNamelessNarration}
						/>,
					)
				}
			>
				<Icon icon='code' />
				HTML로 출력
			</Button>
			<ModalLogPdf onPrint={onPrint} />
			<Button
				variant='ghost'
				size='sm'
				onClick={async () => {
					if (
						await confirm(
							'불러온 로그와 바꾼 초상·편집이 모두 사라집니다. 처음부터 다시 할까요?',
						)
					) {
						reset();
						clearLogHistory();
					}
				}}
			>
				<Icon icon='rotate-cw' />
				초기화
			</Button>
		</div>
	);
};

export default ToolbarLog;
