import {
	cpSync,
	existsSync,
	mkdirSync,
	readdirSync,
	renameSync,
	rmSync,
	symlinkSync,
	writeFileSync,
} from 'node:fs';
import { join } from 'node:path';

import { $ } from 'bun';

/** 이 서버(apps.mrkb.kr) 전용 배포. nginx가 current/를 정적 파일로 준다. */
const APP_DIR = '/srv/mrkb/apps/ccfolia-log-beautifier';
const KEEP_RELEASES = 5;

const root = join(import.meta.dir, '..');
const releases = join(APP_DIR, 'releases');
const current = join(APP_DIR, 'current');
const step = (message: string) => process.stdout.write(`▶ ${message}\n`);

const dirty = (await $`git status --porcelain`.cwd(root).text()).trim();
if (dirty) step('커밋하지 않은 변경이 있습니다. 그대로 포함됩니다.');

await $`bun run build`.cwd(root);

const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\..+/, '');
const release = join(releases, stamp);
step(`릴리스 ${release}`);
mkdirSync(releases, { recursive: true });
cpSync(join(root, 'dist'), release, { recursive: true });
const revision = (await $`git rev-parse --short HEAD`.cwd(root).text()).trim();
writeFileSync(join(release, 'REVISION'), `${revision}${dirty ? '-dirty' : ''}\n`);

const next = `${current}.next`;
rmSync(next, { force: true });
symlinkSync(join('releases', stamp), next);
renameSync(next, current);

const old = readdirSync(releases).sort().slice(0, -KEEP_RELEASES);
for (const name of old) rmSync(join(releases, name), { recursive: true, force: true });
step(`완료${existsSync(current) ? '' : ' (current 링크 확인 필요)'}`);
