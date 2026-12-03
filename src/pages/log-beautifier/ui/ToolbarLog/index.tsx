import { Icon } from '@kit/icons';
import { Button, cn } from '@kit/ui';

import type { PdfRatio, PdfWidth } from '../../config/pdf-page';
import { baseName, downloadLogHtml } from '../../lib/export-log';
import { useLogStore } from '../../model/log-store';
import { useOptionsStore } from '../../model/options-store';
import { useVisibleLog } from '../../model/use-visible-log';
import ListLogMessage from '../ListLogMessage';
import ButtonsLogHistory from './ButtonsLogHistory';
import ModalLogPdf from './ModalLogPdf';

type ToolbarLogProps = {
	onPrint: (width: PdfWidth, ratio: PdfRatio) => void;
};

/** History and exports above the preview. */
const ToolbarLog = ({ onPrint }: ToolbarLogProps) => {
	const fileName = useLogStore(state => state.fileName) ?? 'log';
	const { chats, actors, skin } = useVisibleLog();
	const { isIdenticonAvatar, isNamelessNarration } = useOptionsStore();

	return (
		<div className={cn('flex flex-wrap items-center gap-1')}>
			<ButtonsLogHistory />
			<span className={cn('text-foreground-muted ml-2 min-w-0 flex-1 truncate text-sm')}>
				{chats.length.toLocaleString()}개 묶음 · 메시지에 마우스를 올리면 고치거나 지울 수
				있습니다
			</span>
			<Button
				variant='outline'
				size='sm'
				onClick={() =>
					downloadLogHtml(
						fileName,
						skin,
						<ListLogMessage
							chats={chats}
							actors={actors}
							skin={skin}
							isIdenticonAvatar={isIdenticonAvatar}
							isNamelessNarration={isNamelessNarration}
							title={baseName(fileName)}
						/>,
					)
				}
			>
				<Icon icon='code' />
				HTML로 저장
			</Button>
			<ModalLogPdf onPrint={onPrint} />
		</div>
	);
};

export default ToolbarLog;
