import fsd from '@feature-sliced/steiger-plugin';
import { defineConfig } from 'steiger';

export default defineConfig([
	...fsd.configs.recommended,
	{
		// 정적 에셋은 관례 이름을 쓰고 import 경로로 직접 가져온다
		files: ['./src/shared/assets', './src/shared/assets/**'],
		rules: {
			'fsd/segments-by-purpose': 'off',
			'fsd/public-api': 'off',
			'fsd/no-reserved-folder-names': 'off',
		},
	},
]);
