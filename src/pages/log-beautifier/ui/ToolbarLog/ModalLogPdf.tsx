import { Icon } from '@kit/icons';
import { Button, cn, Label, Modal, RadioGroup, RadioGroupItem } from '@kit/ui';
import { useState } from 'react';

import {
	PDF_PRESETS,
	PDF_RATIOS,
	PDF_WIDTHS,
	type PdfRatio,
	type PdfWidth,
} from '../../config/pdf-page';

type ModalLogPdfProps = {
	onPrint: (width: PdfWidth, ratio: PdfRatio) => void;
};

/** Page size picker for printing the whole log to PDF. */
const ModalLogPdf = ({ onPrint }: ModalLogPdfProps) => {
	const [isOpen, setIsOpen] = useState(false);
	const [width, setWidth] = useState<PdfWidth>(800);
	const [ratio, setRatio] = useState<PdfRatio>('1.414');

	return (
		<>
			<Button variant='ghost' size='sm' onClick={() => setIsOpen(true)}>
				<Icon icon='file-text' />
				PDF로 출력
			</Button>
			<Modal
				open={isOpen}
				onOpenChange={setIsOpen}
				title='PDF로 출력'
				description='인쇄 창이 열리면 대상을 "PDF로 저장"으로 고르세요.'
				size='md'
				submitText='인쇄 창 열기'
				submitIcon={<Icon icon='download' />}
				onSubmit={() => {
					setIsOpen(false);
					onPrint(width, ratio);
				}}
			>
				<div className={cn('flex flex-col gap-5')}>
					<div className={cn('flex gap-2')}>
						{PDF_PRESETS.map(preset => (
							<Button
								key={preset.label}
								variant='outline'
								size='sm'
								onClick={() => {
									setWidth(preset.width);
									setRatio(preset.ratio);
								}}
							>
								{preset.label}
							</Button>
						))}
					</div>
					<fieldset className={cn('flex flex-col gap-2')}>
						<legend className={cn('mb-2 text-sm font-bold')}>좌우 폭</legend>
						<RadioGroup
							value={String(width)}
							onValueChange={value => setWidth(Number(value) as PdfWidth)}
							className={cn('flex flex-wrap gap-4')}
						>
							{PDF_WIDTHS.map(option => (
								<Label key={option} className={cn('font-normal')}>
									<RadioGroupItem value={String(option)} />
									{option.toLocaleString()}px
								</Label>
							))}
						</RadioGroup>
					</fieldset>
					<fieldset className={cn('flex flex-col gap-2')}>
						<legend className={cn('mb-2 text-sm font-bold')}>페이지 비율</legend>
						<RadioGroup
							value={ratio}
							onValueChange={value => setRatio(value as PdfRatio)}
							className={cn('flex flex-wrap gap-4')}
						>
							{PDF_RATIOS.map(option => (
								<Label key={option.value} className={cn('font-normal')}>
									<RadioGroupItem value={option.value} />
									{option.label}
									{'hint' in option && (
										<span className={cn('text-foreground-muted text-xs')}>
											{option.hint}
										</span>
									)}
								</Label>
							))}
						</RadioGroup>
					</fieldset>
				</div>
			</Modal>
		</>
	);
};

export default ModalLogPdf;
