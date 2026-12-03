import { cn } from '@kit/ui';
import { useState } from 'react';
import { flushSync } from 'react-dom';

import type { PdfRatio, PdfWidth } from '../config/pdf-page';
import { baseName, printLog } from '../lib/export-log';
import { useLogStore } from '../model/log-store';
import { useOptionsStore } from '../model/options-store';
import { useLogHydrated } from '../model/use-log-hydrated';
import { useVisibleLog } from '../model/use-visible-log';
import ListLogMessage from './ListLogMessage';
import PanelLog from './PanelLog';
import PreviewLog from './PreviewLog';
import StartLogSkins from './StartLogSkins';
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

	if (!fileName) {
		return <StartLogSkins />;
	}

	return (
		<>
			<div className={cn('flex min-h-0 flex-1 flex-col md:flex-row print:hidden')}>
				<PanelLog />
				<div
					className={cn('flex min-h-0 min-w-0 flex-1 flex-col gap-3 p-4 md:px-6 md:pb-5')}
				>
					<ToolbarLog onPrint={print} />
					<PreviewLog />
				</div>
			</div>
			{isPrinting && (
				<ListLogMessage
					chats={chats}
					actors={actors}
					skin={skin}
					isIdenticonAvatar={isIdenticonAvatar}
					isNamelessNarration={isNamelessNarration}
					title={baseName(fileName)}
					className={cn('hidden print:flex')}
				/>
			)}
		</>
	);
};

export default PageLogBeautifier;
