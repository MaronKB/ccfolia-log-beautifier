import { cn } from '@kit/ui';

import CardLogFile from './CardLogFile';
import ChipsLogChannel from './ChipsLogChannel';
import ListLogActor from './ListLogActor';
import OptionsLog from './OptionsLog';
import PickerLogSkin from './PickerLogSkin';
import SectionPanel from './SectionPanel';

/** Everything about the open log in one side panel: file, skin, tabs, actors and options. */
const PanelLog = () => (
	<aside
		aria-label='로그 설정'
		className={cn(
			'bg-surface flex flex-none flex-col border-b max-md:max-h-96 md:w-80 md:border-r md:border-b-0',
		)}
	>
		<CardLogFile />
		<div className={cn('flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto p-4')}>
			<SectionPanel title='스킨'>
				<PickerLogSkin />
			</SectionPanel>
			<SectionPanel title='탭'>
				<ChipsLogChannel />
			</SectionPanel>
			<ListLogActor />
		</div>
		<OptionsLog />
	</aside>
);

export default PanelLog;
