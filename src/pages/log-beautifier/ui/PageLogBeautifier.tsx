import { cn } from '@kit/ui';
import { useState } from 'react';
import { flushSync } from 'react-dom';

import type { PdfRatio, PdfWidth } from '../config/pdf-page';
import { printLog } from '../lib/export-log';
import { useLogStore } from '../model/log-store';
import { useOptionsStore } from '../model/options-store';
import { useLogHydrated } from '../model/use-log-hydrated';
import { useVisibleLog } from '../model/use-visible-log';
import DropzoneLogFile from './DropzoneLogFile';
import ListLogMessage from './ListLogMessage';
import PreviewLog from './PreviewLog';
import ToolbarLog from './ToolbarLog';

/** Load a CCFOLIA log, restyle and edit it, and export it as HTML or PDF, all inside the browser. */
const PageLogBeautifier = () => {
	const isHydrated = useLogHydrated();
	const fileName = useLogStore(state => state.fileName);
	const { chats, actors, skin } = useVisibleLog();
	const { isIdenticonAvatar, isNamelessNarration } = useOptionsStore();
	const [isPrinting, setIsPrinting] = useState(false);

	const print = (width: PdfWidth, ratio: PdfRatio) => {
		flushSync(() => setIsPrinting(true));
		printLog({ fileName: fileName ?? 'log', skin, width, ratio });
		setIsPrinting(false);
	};

	if (!isHydrated) return null;

	return (
		<>
			<div className={cn('flex min-h-0 flex-1 flex-col items-center gap-3 p-4 print:hidden')}>
				{fileName ? (
					<>
						<ToolbarLog onPrint={print} />
						<PreviewLog />
					</>
				) : (
					<div className={cn('flex flex-1 items-center')}>
						<DropzoneLogFile />
					</div>
				)}
			</div>
			{isPrinting && (
				<ListLogMessage
					chats={chats}
					actors={actors}
					skin={skin}
					isIdenticonAvatar={isIdenticonAvatar}
					isNamelessNarration={isNamelessNarration}
					className={cn('hidden print:flex')}
				/>
			)}
		</>
	);
};

export default PageLogBeautifier;
