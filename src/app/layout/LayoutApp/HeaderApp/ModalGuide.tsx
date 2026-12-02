import { cn, Modal } from '@kit/ui';

type ModalGuideProps = { open: boolean; onOpenChange: (open: boolean) => void };

const STEPS = [
	'코코포리아에서 내보낸 로그 HTML 파일을 끌어다 놓거나 눌러서 고릅니다.',
	'미리보기 위에서 CCFOLIA·Roll20·MRKB 스타일 중 하나를 고릅니다.',
	'초상을 누르거나 등장인물 목록에서 캐릭터 이미지를 바꿉니다.',
	'HTML로 내려받거나, PDF로 출력에서 폭과 비율을 고른 뒤 인쇄 창에서 "PDF로 저장"을 고릅니다.',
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
			파일은 브라우저 안에서만 처리되며 서버로 올라가지 않습니다.
		</p>
	</Modal>
);

export default ModalGuide;
