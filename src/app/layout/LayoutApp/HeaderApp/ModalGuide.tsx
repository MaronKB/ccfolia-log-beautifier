import { cn, Modal } from '@kit/ui';

type ModalGuideProps = { open: boolean; onOpenChange: (open: boolean) => void };

const STEPS = [
	'코코포리아에서 내보낸 로그 HTML 파일을 끌어다 놓거나 눌러서 고릅니다.',
	'왼쪽 패널에서 스킨(CCFOLIA·Roll20·MRKB·종이·메신저)과 내보낼 탭을 고릅니다.',
	'등장인물마다 초상·표시 이름·이름 색을 바꾸고, 필요 없는 인물은 숨깁니다. 이 설정은 파일로 저장해 다음 로그에 다시 쓸 수 있습니다.',
	'미리보기에서 메시지에 마우스를 올려 고치거나 지웁니다. Ctrl+Z로 되돌립니다.',
	'HTML로 저장하거나, PDF로 인쇄에서 폭과 비율을 고른 뒤 인쇄 창에서 "PDF로 저장"을 고릅니다.',
];

/** How to use the tool; files are processed in the browser and never uploaded. */
const ModalGuide = ({ open, onOpenChange }: ModalGuideProps) => (
	<Modal open={open} onOpenChange={onOpenChange} title='사용법' size='md' enableFooter={false}>
		<ol className={cn('flex list-decimal flex-col gap-2 pl-5 text-sm leading-relaxed')}>
			{STEPS.map(step => (
				<li key={step}>{step}</li>
			))}
		</ol>
		<p className={cn('text-foreground-muted mt-4 text-xs')}>
			파일은 브라우저 안에서만 처리되며 서버로 올라가지 않습니다. 작업 내용은 이 브라우저에
			남아 있다가 초기화하면 지워집니다.
		</p>
	</Modal>
);

export default ModalGuide;
