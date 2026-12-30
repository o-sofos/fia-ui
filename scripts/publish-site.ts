// Builds the gallery and puts it on the gh-pages branch, which GitHub Pages
// serves at https://o-sofos.github.io/fia-ui/: `bun run publish:site`.
import { rm } from "node:fs/promises";
import { resolve } from "node:path";
import { $ } from "bun";

if ((await $`git status --porcelain`.text()) !== "") {
  console.error("Commit your changes first, so the site online matches a commit.");
  process.exit(1);
}
await $`bun run build`;
// Without this file, Pages runs the site through Jekyll.
await Bun.write("dist/.nojekyll", "");

// An index of its own: the branch gets dist/ and nothing else, and the
// checkout stays as it is.
const gitDir = resolve(".git");
const index = resolve(gitDir, "pages-index");
const env = { ...process.env, GIT_DIR: gitDir, GIT_WORK_TREE: resolve("dist"), GIT_INDEX_FILE: index };
await rm(index, { force: true });
await $`git add --all --force .`.cwd("dist").env(env);
const tree = (await $`git write-tree`.cwd("dist").env(env).text()).trim();
await rm(index, { force: true });

const source = (await $`git rev-parse --short HEAD`.text()).trim();
const online = await $`git fetch origin gh-pages`.nothrow().quiet();
const parent = online.exitCode === 0 ? ["-p", (await $`git rev-parse FETCH_HEAD`.text()).trim()] : [];
const commit = (await $`git commit-tree ${tree} ${parent} -m ${`site: build of ${source}`}`.text()).trim();
await $`git push origin ${commit}:refs/heads/gh-pages`;
