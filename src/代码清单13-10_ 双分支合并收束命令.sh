git merge exp/contract-archive
git merge exp/taskflow-cancel-trace
git worktree remove ../lab-wt-contracts
git worktree remove ../lab-wt-taskflow
git branch -d exp/contract-archive exp/taskflow-cancel-trace
git worktree list