git fetch origin <cloud-branch>
git diff <base-branch>...origin/<cloud-branch> --stat
npm ci
npx vitest run tests/integration --reporter=basic