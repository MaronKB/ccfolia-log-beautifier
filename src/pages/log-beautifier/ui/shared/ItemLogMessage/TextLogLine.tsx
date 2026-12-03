import { cn } from '@kit/ui';

import type { LogLine } from '../../../model/log-line';

type TextLogLineProps = { line: LogLine };

/** One message line; dice results and status changes get their own marks. */
const TextLogLine = ({ line }: TextLogLineProps) => {
	if (line.kind === 'dice') {
		return (
			<span className={cn('text')}>
				<span className={cn('roll')}>{line.roll}</span>
				<span className={cn('dice', line.outcome)}>{line.result}</span>
			</span>
		);
	}
	if (line.kind === 'status') {
		const delta = line.to - line.from;
		return (
			<span className={cn('text')}>
				<span className={cn('status-actor')}>{line.actor}</span> {line.label} {line.from} →{' '}
				{line.to}
				{delta !== 0 && (
					<span className={cn('delta', { up: delta > 0, down: delta < 0 })}>
						{delta > 0 ? `+${delta}` : `−${-delta}`}
					</span>
				)}
			</span>
		);
	}
	return <span className={cn('text')}>{line.text}</span>;
};

export default TextLogLine;
