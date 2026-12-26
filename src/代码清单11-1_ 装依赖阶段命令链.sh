# 先进入项目目录：package.json 在 task-api 这一层，npm 以当前目录为工作基准
cd task-api
# 安装 package.json 里登记的全部依赖，产物集中落在 node_modules 目录
npm install
# 装完抽查看一眼依赖是否就位：目录存在且命令无 error 输出即为装好
ls node_modules | head -n 5