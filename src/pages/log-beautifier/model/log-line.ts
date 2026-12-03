export type DiceOutcome = 'critical' | 'success' | 'failure' | 'fumble' | 'total';

export type LogLine =
	| { kind: 'text'; text: string }
	| { kind: 'dice'; roll: string; result: string; outcome: DiceOutcome }
	| { kind: 'status'; actor: string; label: string; from: number; to: number };

// BCDice가 판정 결과 끝에 붙이는 말(한국어·일본어·영어). 앞에 있는 것부터 맞춰 본다.
const OUTCOME_WORDS: [DiceOutcome, RegExp][] = [
	['fumble', /펌블|대실패|치명적 실패|ファンブル|致命的失敗|fumble/i],
	[
		'critical',
		/크리티컬|스페셜|결정적 성공|대성공|극단적 성공|クリティカル|スペシャル|決定的成功|イクストリーム|critical|special|extreme/i,
	],
	['failure', /실패|失敗|fail/i],
	['success', /성공|成功|success/i],
];

const DICE_LINE = /^(.*\(\d*[dD]\d+.*?\).*＞\s*)([^＞]+?)$/s;
const STATUS_LINE = /^\[ (.+) \] (.+?) : (-?\d+) → (-?\d+)$/;

/** Splits a dice roll into the roll and its final result, and a system line into a status change. */
export function parseLogLine(text: string, isSystem: boolean): LogLine {
	if (isSystem) {
		const status = STATUS_LINE.exec(text);
		if (status) {
			return {
				kind: 'status',
				actor: status[1],
				label: status[2],
				from: Number(status[3]),
				to: Number(status[4]),
			};
		}
	}
	const dice = DICE_LINE.exec(text);
	if (dice) {
		const result = dice[2].trim();
		const outcome = OUTCOME_WORDS.find(([, words]) => words.test(result))?.[0] ?? 'total';
		return { kind: 'dice', roll: dice[1], result, outcome };
	}
	return { kind: 'text', text };
}
