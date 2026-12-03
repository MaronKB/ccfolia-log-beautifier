import { cn } from '@kit/ui';

import { parseLogLine } from '../../../model/log-line';

type TextLogLineProps = {
	text: string;
	isSystem: boolean;
};

/** One message line; dice results and status changes get their own marks. */
const TextLogLine = ({ text, isSystem }: TextLogLineProps) => {
	const line = parseLogLine(text, isSystem);

	if (line.kind === 'dice') {
		return (
			<span className={cn('text')}>
				{line.roll}
				<span className={cn('dice', line.outcome)}>{line.result}</span>
			</span>
		);
	}
	if (line.kind === 'status') {
		const delta = line.to - line.from;
		return (
			<span className={cn('text status')}>
				<span className={cn('status-actor')}>{line.actor}</span> {line.label} {line.from} →{' '}
				{line.to}
				{delta !== 0 && (
					<span className={cn('delta', { up: delta > 0, down: delta < 0 })}>
						{delta > 0 ? `+${delta}` : delta}
					</span>
				)}
			</span>
		);
	}
	return <span className={cn('text')}>{line.text}</span>;
};

export default TextLogLine;
