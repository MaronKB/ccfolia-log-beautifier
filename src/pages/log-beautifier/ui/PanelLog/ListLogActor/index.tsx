import { Icon } from '@kit/icons';
import { Button, cn, toast } from '@kit/ui';
import { useMemo } from 'react';

import { createActorPreset, parseActorPreset } from '../../../model/actor-preset';
import { collectActorColors } from '../../../model/log-chat';
import { useLogStore } from '../../../model/log-store';
import SectionPanel from '../SectionPanel';
import ItemLogActor from './ItemLogActor';

function downloadJson(fileName: string, data: unknown): void {
	const url = URL.createObjectURL(new Blob([JSON.stringify(data)], { type: 'application/json' }));
	const link = document.createElement('a');
	link.href = url;
	link.download = fileName;
	link.click();
	setTimeout(() => URL.revokeObjectURL(url));
}

/** Every actor in the log; portraits, names and colours can be saved to a file and reused on the next log. */
const ListLogActor = () => {
	const actors = useLogStore(state => state.actors);
	const chats = useLogStore(state => state.chats);
	const applyPreset = useLogStore(state => state.applyPreset);
	const logColors = useMemo(() => collectActorColors(chats), [chats]);

	const importPreset = async (file: File) => {
		try {
			const matched = applyPreset(parseActorPreset(await file.text()));
			toast.success(`등장인물 ${matched}명에 설정을 넣었습니다.`);
		} catch {
			toast.error('등장인물 설정 파일을 읽지 못했습니다.');
		}
	};

	return (
		<SectionPanel
			title={`등장인물 ${actors.length}`}
			actions={
				<div className={cn('flex gap-0.5')}>
					<Button
						variant='ghost'
						size='xs'
						title='초상·표시 이름·이름 색을 파일로 저장합니다'
						onClick={() =>
							downloadJson('ccfolia-actors.json', createActorPreset(actors))
						}
					>
						<Icon icon='download' />
						설정 저장
					</Button>
					<Button asChild variant='ghost' size='xs'>
						<label
							className={cn('cursor-pointer')}
							title='저장해 둔 설정을 이름으로 맞춰 넣습니다'
						>
							<input
								type='file'
								accept='application/json,.json'
								className={cn('sr-only')}
								onChange={event => {
									const file = event.target.files?.[0];
									if (file) void importPreset(file);
									event.target.value = '';
								}}
							/>
							<Icon icon='upload' />
							불러오기
						</label>
					</Button>
				</div>
			}
		>
			<ul className={cn('flex flex-col gap-0.5')}>
				{actors.map(actor => (
					<ItemLogActor
						key={actor.name}
						actor={actor}
						logColor={logColors.get(actor.name)}
					/>
				))}
			</ul>
		</SectionPanel>
	);
};

export default ListLogActor;
