// oxlint JS 플러그인. .claude/rules/naming-and-folders.md 10절의 spacing px 임의값 금지 규칙을 강제한다.
const SPACING_UTILITY =
	'p[xytrblse]?|m[xytrblse]?|gap(?:-[xy])?|space-[xy]|w|h|size|min-[wh]|max-[wh]|inset(?:-[xy])?|top|right|bottom|left|translate-[xy]|basis';
const ARBITRARY_PX = new RegExp(
	`^((?:[^\\s:]+:)*!?)(-?)(${SPACING_UTILITY})-\\[(\\d*\\.?\\d+)px\\]$`,
);
const CLASS_TOKEN = /[^\s"'`{}$]+/g;

function scaleToken(token) {
	const match = ARBITRARY_PX.exec(token);
	if (!match) return undefined;
	const [, variants, negative, utility, rawPx] = match;
	const px = Number(rawPx);
	const units = px / 4;
	if (px === 0) return `${variants}${utility}-0`;
	if (px === 1) return `${variants}${negative}${utility}-px`;
	// 0.25 단위 배수만 스케일로 표현할 수 있다.
	if (!Number.isInteger(units * 4)) return null;
	return `${variants}${negative}${utility}-${units}`;
}

const preferScaleToken = {
	meta: {
		type: 'suggestion',
		fixable: 'code',
		docs: {
			description:
				'Disallow arbitrary px values on Tailwind spacing utilities; use the spacing scale.',
		},
	},
	create(context) {
		const check = node => {
			const text = context.sourceCode.getText(node);
			for (const match of text.matchAll(CLASS_TOKEN)) {
				const replacement = scaleToken(match[0]);
				if (replacement === undefined) continue;
				const start = node.range[0] + match.index;
				const range = [start, start + match[0].length];
				context.report({
					node,
					message: replacement
						? `Use the spacing scale \`${replacement}\` instead of \`${match[0]}\`.`
						: `\`${match[0]}\` is not a multiple of 0.25 spacing units; use a scale value.`,
					...(replacement && {
						fix: fixer => fixer.replaceTextRange(range, replacement),
					}),
				});
			}
		};
		return {
			Literal(node) {
				if (typeof node.value === 'string') check(node);
			},
			TemplateElement: check,
		};
	},
};

export default {
	meta: { name: 'tailwindcss' },
	rules: { 'prefer-scale-token': preferScaleToken },
};
