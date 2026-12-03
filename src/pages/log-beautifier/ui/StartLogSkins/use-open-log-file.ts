import { toast } from '@kit/ui';

import { clearLogHistory, useLogStore } from '../../model/log-store';
import { parseCcfoliaLog } from '../../model/parse-ccfolia-log';
import type { LogSkin } from '../../model/types';

/** Opens a dropped or picked CCFOLIA log in the given skin. */
export function useOpenLogFile() {
	const load = useLogStore(state => state.load);
	const setSkin = useLogStore(state => state.setSkin);

	return async (file: File, skin: LogSkin) => {
		const log = parseCcfoliaLog(await file.text());
		if (!log) {
			toast.error('코코포리아 로그가 아닙니다.');
			return;
		}
		load(file.name, log);
		setSkin(skin);
		clearLogHistory();
	};
}
