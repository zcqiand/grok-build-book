# 1. 查看现有工作树，确认主干工作区位置
git worktree list

# 2. 基于冻结 tag 创建重构分支并检出为独立工作树
git worktree add ../lab-refactor-report -b refactor/report-pages v0.3.100-20261215

# 3. 进入新工作树，安装依赖
cd ../lab-refactor-report && npm install

# 4. 确认分支与基点
git log --oneline -1
git branch --show-current