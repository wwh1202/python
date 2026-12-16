import { buildBatch, SOURCES } from './schema';

export const git03 = buildBatch([
  // === 单选题 (12) ===
  {
    id: 'GIT-101', module: 'Git', topic: 'restore', type: '单选题', difficulty: '入门', studyDate: '12月29日',
    title: '使用 git restore 撤销尚未暂存的工作区修改与取消暂存',
    prompt: '在 `Inventory_Manager_test` 里不小心把 `main.py` 改乱了（还没 `git add`），同时错误地把 `tmp.txt` 运行了一次 `git add tmp.txt`。现代 Git 中“仅取消 `tmp.txt` 的暂存（放回工作区）”和“彻底放弃 `main.py` 工作区修改还原为最近提交”对应的命令分别是？',
    opts: [
      'git restore tmp.txt 和 git restore --staged main.py',
      'git restore --staged tmp.txt 和 git restore main.py',
      'git reset --hard 和 git commit --amend',
      'git rm tmp.txt 和 git clean -f main.py'
    ],
    answer: 'B',
    explanation: '`git restore --staged <file>` 把文件从暂存区撤回工作区（保留文件内容修改）；不加 `--staged` 的 `git restore <file>` 则是用暂存区/HEAD 覆盖工作区，危险地丢弃尚未暂存的本地修改！',
    objective: '精准区分 git restore --staged（安全取消暂存）与 git restore（丢弃工作区修改）',
    scenario: '提交前反悔不想把某文件放进暂存区，或确定放弃改废的草稿修改。',
    interviewQuestion: '如果执行了不带 `--staged` 的 `git restore main.py` 把工作区写了半小时但还没 `add` 也没 `commit` 的代码覆盖了，还能用 `git reflog` 找回来吗？（不能！从未 add/commit 进 `.git` 对象库的内容一旦被覆盖就真的丢了，所以执行前务必确认！）',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-102', module: 'Git', topic: 'reset', type: '单选题', difficulty: '基础应用', studyDate: '12月29日',
    title: 'git reset 三种模式（--soft / --mixed / --hard）的核心边界差异',
    prompt: '当前分支有 3 个本地提交 `C1 -> C2 -> C3`，你想把当前分支指针回退到 `C2`，但**依然保留 `C3` 的所有代码改动在暂存区（Staged）**，方便直接改完说明再重新提交。应该使用哪个选项？',
    opts: [
      'git reset --soft HEAD~1',
      'git reset --mixed HEAD~1（默认模式）',
      'git reset --hard HEAD~1',
      'git revert HEAD'
    ],
    answer: 'A',
    explanation: '三档影响范围口诀：`--soft` 只移动分支指针（改动全留在**暂存区**）；`--mixed`（默认）移动指针 + 重置**暂存区**（改动保留在**工作区**未暂存）；`--hard` 移动指针 + 清空暂存区 + 强行覆盖**工作区**（未提交或被丢弃修改会丢失！）。',
    objective: '彻底分清 reset --soft / --mixed / --hard 对三区的影响范围',
    scenario: '本地提交太早或想把最后两次本地提交重新打散整理。',
    interviewQuestion: '为什么很多资深开发者执行 `git reset --hard` 前都会先下意识运行一下 `git status` 或先做一个 `git stash`？',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-103', module: 'Git', topic: 'reset', type: '单选题', difficulty: '基础应用', studyDate: '12月29日',
    title: '已推送到远程共享分支的错误提交：为什么必须用 git revert 而非 git reset？',
    prompt: '昨天你已经把一个包含严重 Bug 的提交 `bad123` `git push` 到了团队共用的远程 `main` 分支，同事们早上也都拉取过代码了。今天要撤销 `bad123` 的改动，最安全专业的做法是？',
    opts: [
      '本地 `git reset --hard HEAD~1` 然后 `git push --force` 抹掉历史',
      '执行 `git revert bad123`，生成一条反向抵消 `bad123` 改动的新提交并正常 `git push` 上去',
      '直接登录 GitHub 在网页上删掉整个仓库重建',
      '用 `git restore bad123` 撤销'
    ],
    answer: 'B',
    explanation: '`git revert <commit>` **不会改写或抹除现有历史**，而是忠实计算该提交的反向补丁，往前追加一条新的“撤销提交”；因此无需强推，完全兼容已经拉取了 `bad123` 的所有同事历史！',
    objective: '牢记“本地未推送可 reset，已推送共享分支必 revert”的团队协作底线',
    scenario: '紧急回滚已经合入并推上主分支的线上问题提交。',
    interviewQuestion: '如果想要撤销的不是普通单线提交，而是一个双亲 **Merge Commit**（`e4d12a0`），直接写 `git revert e4d12a0` 会报错，必须加什么参数指定保留哪条主干线？（`-m 1`，即 `--mainline 1`）',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-104', module: 'Git', topic: 'push / pull / fetch', type: '单选题', difficulty: '入门', studyDate: '12月29日',
    title: 'git fetch 与 git pull 的本质区别',
    prompt: '在团队协作中，想先看看远程 `origin/main` 上同事新提交了哪些代码、对比一下差异，**但先不要立刻改动或合并我当前正在工作的本地分支**，应该使用哪条命令？',
    opts: ['git pull', 'git fetch origin', 'git push -u origin main', 'git merge origin/main'],
    answer: 'B',
    explanation: '`git fetch` 只安全地把远程仓库的最新提交与分支引用（更新到本地的只读远程追踪分支 `origin/main`）下载回来，**丝毫不碰你的当前分支指针和工作区**！而 `git pull` 本质约等于 `git fetch` + 立即 `git merge`（或 `--rebase`）。',
    objective: '分清只更新远程追踪引用的安全命令 fetch 与自动合并命令 pull',
    scenario: '先安全查看远程更新 diff（`git diff HEAD..origin/main`）再决定何时合并。',
    interviewQuestion: '执行完 `git fetch origin` 之后，怎么用命令查看远程 `origin/main` 比我本地 `main` 多了哪几条新提交？（`git log main..origin/main --oneline`）',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-105', module: 'Git', topic: 'push / pull / fetch', type: '单选题', difficulty: '入门', studyDate: '12月29日',
    title: '首次推送新分支时 git push -u origin <branch> 的含义',
    prompt: '本地新建了分支 `feat/api` 并做了两次提交，第一次往 GitHub 推送时通常运行 `git push -u origin feat/api`。其中 `-u`（`--set-upstream`）的作用是？',
    opts: [
      '强制覆盖远程所有分支',
      '设置上游追踪关系（Tracking Branch），绑定本地 `feat/api` 对应远程 `origin/feat/api`；之后在此分支只需直接敲 `git push` 或 `git pull` 无需重复写远程名和分支名',
      '以管理员权限强推',
      '同时推送所有本地隐藏 stash 记录'
    ],
    answer: 'B',
    explanation: '`-u` 为当前本地分支绑定对应远程追踪分支后，之后 `git status` 还会自动提示你“Your branch is ahead of origin/feat/api by 2 commits”，日常 `git push` / `git pull` 一键完成。',
    objective: '理解上游追踪分支绑定及带来的便捷状态提示',
    scenario: '首次将本地新建的特性分支推送到 GitHub 发起 Pull Request。',
    interviewQuestion: '如果有人在 GitHub 网页上删掉了已合并的远程 `origin/feat/api`，但你本地 `git branch -a` 里还是能看到幽灵般的 `remotes/origin/feat/api`，用什么参数清理本地陈旧的远程追踪缓存？（`git fetch --prune` 或 `git remote prune origin`）',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-106', module: 'Git', topic: 'remote', type: '单选题', difficulty: '入门', studyDate: '12月29日',
    title: '管理远程仓库地址（origin 与 upstream）',
    prompt: '在参与开源项目或团队主仓库协作时，你先 Fork 了公司/社区主仓库到自己的 GitHub 账号下，然后 `git clone` 到了本地。此时默认名叫 `origin` 的远程仓库指向谁？为了同步原主仓库最新代码，习惯上把原主仓库添加为什么远程别名？',
    opts: [
      '`origin` 指向原主仓库；自己 Fork 叫 `upstream`',
      '`origin` 指向你自己账号下的 Fork 仓库；把原主仓库添加为 `upstream`（`git remote add upstream <主仓库URL>`）',
      '两者必须指向同一个 URL',
      'Git 只允许绑定一个远程仓库'
    ],
    answer: 'B',
    explanation: '经典 Fork + Pull Request 协作双远程配置：`origin` 指向你有推送权限的个人 Fork 仓库；`upstream` 只读指向原上游主仓库，方便随时 `git fetch upstream` 同步官方最新主干并更新到自己的 `main` 和开发分支。',
    objective: '掌握开源与企业 Fork 工作流中 origin 与 upstream 的标准角色定位',
    scenario: '参与开源项目或企业受限仓 Fork -> PR 提交流程。',
    interviewQuestion: '用哪条命令一眼查看当前本地仓库一共绑定了哪些远程仓库名以及它们各自的 fetch / push URL？（`git remote -v`）',
    source: SOURCES.GITHUB_SKILLS,
  },
  {
    id: 'GIT-107', module: 'Git', topic: 'push / pull / fetch', type: '单选题', difficulty: '基础应用', studyDate: '12月30日',
    title: '安全强推：为什么 --force-with-lease 远优于粗暴 --force (-f)？',
    prompt: '你在自己的个人 PR 分支 `feat/orders` 上做了 `git rebase main` 更新基线，现在往自己的远程特性分支推送时 Git 拒绝非快进更新。为什么几乎所有工程规范都要求用 `git push --force-with-lease` 而不是 `git push -f`？',
    opts: [
      '`--force-with-lease` 会把所有冲突自动删除',
      '`--force-with-lease` 会先核对远程分支当前顶端是否仍然等于你本地上次见到的 `origin/feat/orders` 位置——如果期间有同事或 CI 机器人往该分支新推了提交，它会拒绝强推从而保护他人提交不被悄无声息覆盖！',
      '`--force-with-lease` 可以绕过 GitHub 的 main 分支保护规则',
      '两者没有任何区别，只是名字长一点'
    ],
    answer: 'B',
    explanation: '`git push -f` 是盲目绝对覆盖，极易把协作者刚推送上去的提交或修 typo 记录无声抹掉；`--force-with-lease` 是带乐观锁校验的安全强推，发现远程有你不知道的新提交就会安全中止！',
    objective: '养成本地变基后推送一律用 --force-with-lease 的安全习惯',
    scenario: '个人特性分支变基更新后安全同步到 GitHub PR 分支。',
    interviewQuestion: '如果在执行 `git push --force-with-lease` 前你先手快跑了一次 `git fetch`，而且没检查就把更新后的远程当作“已见过”，lease 校验还拦得住吗？（拦不住！所以不要无脑先 fetch 再 force-with-lease 而不看差异）',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-108', module: 'Git', topic: 'reset', type: '单选题', difficulty: '进阶应用', studyDate: '12月30日',
    title: '利用 git reflog 救回误用 reset --hard 或误删分支丢失的提交',
    prompt: '一不小心手滑在本地运行了 `git reset --hard HEAD~2`，把刚刚辛苦提交完的 2 个功能 commit 指针给抹退了！此时 `git log` 里已经完全看不见那 2 个提交，哪条“时光机”命令能找回刚才 `HEAD` 指向过的历史记录并抢救恢复？',
    opts: ['git log --all', 'git reflog（引用日志，记录本机 HEAD 和分支指针每一次移动的本地历史）', 'git status -u', 'git revert HEAD'],
    answer: 'B',
    explanation: 'Git 在本地 `.git/logs` 里默默记录着你每一次 `commit`、`reset`、`rebase`、`switch` 引起的 `HEAD` 移动轨迹（默认保留 90 天左右）。执行 `git reflog` 找到 reset 前那个旧提交哈希 `abc1234`，再执行 `git reset --hard abc1234`（或先建分支 `git branch rescue abc1234`）即可瞬间满血复活！',
    objective: '掌握 Git 终极保命神器 git reflog 挽救本地已提交后的误操作',
    scenario: '手滑 `reset --hard`、错用 `rebase` 或 `branch -D` 误删提交后的自救行动。',
    interviewQuestion: '记住 `git reflog` 的适用边界：对于“从始至终**既没 `git add` 也没 `git commit` 过**”就被 `git restore` 或 `reset --hard` 抹掉的工作区改动，`git reflog` 还能找回来吗？',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-109', module: 'Git', topic: '密钥和敏感文件保护', type: '单选题', difficulty: '基础应用', studyDate: '12月30日',
    title: 'API Key / 数据库密码等敏感信息的正确管理方式',
    prompt: '在开发中需要配置数据库密码或外部 API Key（如 `GEMINI_API_KEY`、`DB_PASSWORD`），以下哪种做法是完全符合后端安全标准的？',
    opts: [
      '直接硬编码写在 `config.py` 里，注释标注“请勿外泄”，然后正常 push 到 GitHub',
      '提交前把密钥改成 `"xxx"` 再 push，下次本地运行再改回真密码然后继续改别的代码顺手又提交上去',
      '从环境变量读取（`os.getenv("DB_PASSWORD")`），本地开发存放在已加入 `.gitignore` 的 `.env` 文件中，仓库内只提交不含真实密钥的 `.env.example` 占位模板',
      '把密钥写在 `README.md` 的私有段落里方便查阅'
    ],
    answer: 'C',
    explanation: '绝不把任何真实密钥、Token、私钥或线上数据库地址写入代码或任何版本控制提交！通过环境变量 + 被 `.gitignore` 严格忽略的本地 `.env` + 只放占位符（如 `API_KEY=your_key_here`）的 `.env.example` 实现代码与机密完全分离。',
    objective: '建立“配置与密钥严格脱离代码仓库”的安全红线意识',
    scenario: '为 `Inventory_Manager_test`（及 AI Studio / FastAPI 项目）配置敏感凭据。',
    interviewQuestion: '如果有人觉得“我建的是 GitHub 私有仓库（Private Repo），把密钥写进代码里应该安全吧”，这有什么潜在风险？',
    source: SOURCES.GITHUB_SKILLS,
  },
  {
    id: 'GIT-110', module: 'Git', topic: '密钥和敏感文件保护', type: '单选题', difficulty: '进阶应用', studyDate: '12月30日',
    title: '真实密钥已经 push 到公开 GitHub 仓库后的第一正确响应顺序',
    prompt: '不小心把包含真实可用 API Key 的 `.env` 提交并 `git push` 到了 GitHub 公开仓库（哪怕只过去 2 分钟）。以下处置步骤中**最关键的第一优先级动作**是？',
    opts: [
      '慢悠悠改一下代码再提交一个删掉密钥的新 commit，以为旧记录别人看不到',
      '**立即登录对应平台吊销/轮换作废该密钥**（因为爬虫秒级扫描公开 GitHub 提交，旧密钥一旦暴露即视为永久沦陷），随后再从当前文件解除追踪并用 `git filter-repo` 等清理仓库历史并开启 Secret Scanning 防护',
      '只删除本地的 `.env` 文件',
      '把仓库名称改一下'
    ],
    answer: 'B',
    explanation: '互联网上的自动化爬虫在提交公开数秒内就会抓取并盗刷密钥！只做新 commit 删除或哪怕清理历史都来不及阻止已被抓走的密钥——**第一时间轮换作废旧密钥是不可妥协的第一步**，清理 Git 历史则是第二步补救。',
    objective: '掌握密钥泄露事件发生后的“先吊销轮换 -> 再清理历史与加固防护”黄金应急流程',
    scenario: '应对开源项目或公开求职作品集误传真实密钥的突发安全事故。',
    interviewQuestion: 'GitHub 平台原生免费提供了什么功能可以在你误 push 常见厂商密钥（如 OpenAI、AWS、GitHub Token）的瞬间自动拦截推送？（Push Protection / Secret Scanning）',
    source: SOURCES.GITHUB_SKILLS,
  },
  {
    id: 'GIT-111', module: 'Git', topic: 'GitHub 协作', type: '单选题', difficulty: '入门', studyDate: '12月29日',
    title: 'Pull Request (PR) 的核心工程价值与规范',
    prompt: '在团队或 GitHub 协作中，开发完 `feat/orders` 不直接往 `main` 推送而是发起 Pull Request（PR），下列哪项**不是** PR 的主要收益？',
    opts: [
      '支持团队成员在网页端逐行做 Code Review（代码评审）、提建议并局部修改后再合入',
      '自动触发 GitHub Actions CI 跑全套 `pytest` 测试和 Lint 检查作为合并门禁',
      '将讨论记录、测试状态、关联 Issue 与一次功能合入永久关联归档',
      '发起 PR 后可以跳过解决所有合并冲突直接强行覆盖主分支'
    ],
    answer: 'D',
    explanation: 'PR 是现代工程协作中枢（代码审查、CI 自动化门禁、变更记录归档），如果有冲突 PR 页面同样会明确阻断合并直到开发者拉取主干最新改动解决冲突并通过测试。',
    objective: '理解 Pull Request 在现代团队研发流程中的质量门禁与知识沉淀价值',
    scenario: '规范参与团队开发与开源项目贡献。',
    interviewQuestion: '在 PR 描述里写上 `Closes #12` 或 `Fixes #12` 在 GitHub 上合并 PR 时会触发什么联动效果？（自动关闭编号为 #12 的对应 Issue！）',
    source: SOURCES.GITHUB_SKILLS,
  },
  {
    id: 'GIT-112', module: 'Git', topic: 'push / pull / fetch', type: '单选题', difficulty: '基础应用', studyDate: '12月31日',
    title: '解决 git push 时报错 non-fast-forward (rejected) 的正确步骤',
    prompt: '准备把自己本地做完的提交 `git push origin main` 时，终端报错：`! [rejected] main -> main (fetch first) error: failed to push some refs`。这是因为远程仓库此时已经比你本地多出了他人（或网页端）新提交的记录！标准安全处理流程是？',
    opts: [
      '直接加上 `-f` 强推把远程别人的新提交抹掉',
      '先运行 `git pull --rebase`（或 `git fetch` 后 `merge`/`rebase`）把远程最新提交拉下来并与你本地提交融合、跑通测试后，再 `git push`',
      '重新运行 `git init`',
      '删掉本地刚刚写的全部代码再重新 `git clone`'
    ],
    answer: 'B',
    explanation: '遇到 `fetch first / non-fast-forward` 说明本地与远程产生分叉了！绝不能用 `-f` 覆盖别人心血，应当先 `fetch`/`pull --rebase` 把远程新内容拉下来融合消解冲突，验证测试通过后再正常 `push`。',
    objective: '从容按规范处理本地与远程分叉引起的 push rejected 错误',
    scenario: '在网页端改了 README 或队友刚合了 PR 后，本地再推送代码遇到的常规提示。',
    interviewQuestion: '为什么很多开发者习惯配置 `git config --global pull.rebase true` 让 `git pull` 默认走 fetch + rebase 而不是生成一个无意义的 `"Merge branch \'main\' of github.com..."` 提交？',
    source: SOURCES.GIT_DOCS,
  },

  // === 多选题 (5) ===
  {
    id: 'GIT-113', module: 'Git', topic: 'reset', type: '多选题', difficulty: '基础应用', studyDate: '12月29日',
    title: '精确匹配“撤销后悔场景”与正确 Git 撤销命令',
    prompt: '下列“我想撤销操作”的场景与所选用的最佳实践命令配对，正确的有哪些？（多选）',
    opts: [
      '改坏了工作区还没 `git add` 的某个文件：`git restore <file>`',
      '误把临时文件 `git add` 进了暂存区想撤出来（但保留修改内容）：`git restore --staged <file>`',
      '刚提交了一笔**尚未推送**的本地 commit，想保留修改重改说明或补文件：`git reset --soft HEAD~1` 或 `git commit --amend`',
      '已经 `git push` 到团队共享分支的错误提交想要安全撤回改动：`git revert <commit>`'
    ],
    answer: ['A', 'B', 'C', 'D'],
    explanation: '这四条构成了 Git 全生命周期精确无误的“后悔药路线图”，记牢每条的适用区域与是否已推送公共远程边界即可百战不殆！',
    objective: '全面掌握工作区、暂存区、本地已提交、公共已推送四层撤销策略',
    scenario: '日常编码遇到任何手误时快速匹配最安全优雅的撤销指令。',
    interviewQuestion: '如果要删除工作区里一堆刚生成的、从未被 `git add` 过也未进 `.gitignore` 的未追踪垃圾文件，用哪个命令（先加 `-n` 预览防误删）？（`git clean -fdn` 预览后 `git clean -fd`）',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-114', module: 'Git', topic: 'GitHub 协作', type: '多选题', difficulty: '基础应用', studyDate: '12月29日',
    title: '在 GitHub 上参与真实团队/开源协作的完整标准步骤',
    prompt: '假设你要给一个上游开源项目（或公司主仓库）贡献新特性，遵循标准 Fork & Pull Request 工作流，正确步骤应包含？（多选）',
    opts: [
      'Fork 上游仓库到自己账户并 `git clone` 到本地（默认远程 `origin`），再 `git remote add upstream <上游URL>`',
      '基于最新同步的 `upstream/main` 开出一个独立语义化分支（如 `git switch -c feat/add-tests`）开发提交',
      '推送到自己名下的 `origin` 分支（`git push -u origin feat/add-tests`），在 GitHub 页面发起面向 `upstream/main` 的 PR',
      '直接在自己 Fork 仓的 `main` 分支上随便提交 50 次不拉新分支，等合不进去时用 `push -f` 硬推上游'
    ],
    answer: ['A', 'B', 'C'],
    explanation: 'A/B/C 是标准规范协作流，保持本地 `main` 与 `upstream/main` 纯净同步、所有特性放在独立分支里随时并行多个 PR；D 会导致后续同步 `upstream` 极其混乱且绝无可能强推上游仓库。',
    objective: '走通开源与跨权限团队标准 Fork + upstream + Feature Branch PR 工作流',
    scenario: '向外部开源项目提交代码贡献或企业内跨组仓库协作。',
    interviewQuestion: '如果 PR 发出后审稿人提出了修改意见，需要新发一个 PR 还是直接继续向你本地同一个特性分支提交并 `git push`？（直接推送到同一个特性分支，PR 页面会自动追加更新！）',
    source: SOURCES.GITHUB_SKILLS,
  },
  {
    id: 'GIT-115', module: 'Git', topic: '密钥和敏感文件保护', type: '多选题', difficulty: '基础应用', studyDate: '12月30日',
    title: '防范 Git 提交泄露敏感信息的纵深防御手段',
    prompt: '在工程实践中，保护密钥（API Keys、密码、`.pem` 私钥、`.env`）不进入 GitHub 仓库可以叠加哪些防线？（多选）',
    opts: [
      '`.gitignore` 明确屏蔽 `.env`、`.env.*`、`*.pem`、`*.key`、`secrets/` 等模式，同时提供脱敏 `.env.example`',
      '提交前用 `git status` 和 `git diff --staged` 目视核对新增文件内容',
      '在本地配置 pre-commit 钩子或秘密扫描工具（如 `gitleaks` / `detect-secrets`）在 commit 阶段自动拦截高熵密钥字符串',
      '在 GitHub 仓库开启 Secret Scanning & Push Protection 拦截云端推送'
    ],
    answer: ['A', 'B', 'C', 'D'],
    explanation: '安全讲究纵深防御（Defense in Depth）：本地配置屏蔽 -> 人工提交审查 -> 本地 pre-commit 自动扫描 -> 云端平台 Push Protection 四道防线协同守卫。',
    objective: '构建多层次密钥防泄漏工程体系',
    scenario: '确保个人求职项目和企业项目 0 凭证泄露。',
    interviewQuestion: '除了真实密码 API Key，如果测试数据里有真实用户手机号、身份证或客户邮箱，也建议直接上传公开 GitHub 测试目录吗？（绝对不要！必须彻底脱敏使用合成假数据）',
    source: SOURCES.GITHUB_SKILLS,
  },
  {
    id: 'GIT-116', module: 'Git', topic: 'remote', type: '多选题', difficulty: '入门', studyDate: '12月29日',
    title: 'HTTPS 与 SSH 两种常见 GitHub 远程连接协议对比',
    prompt: '在 Windows 本地连接 GitHub 远程仓库时，关于 HTTPS 和 SSH 协议的说法正确的有？（多选）',
    opts: [
      'SSH 使用本地生成的公私钥对（如 `ed25519`），配置好公钥到 GitHub 后日常 push/pull 免每次输密码；地址格式为 `git@github.com:user/repo.git`',
      'HTTPS 使用 `https://github.com/user/repo.git` 格式，现在 GitHub 已不再支持用网页登录密码直接推送，需使用 Personal Access Token (PAT) 或 Git Credential Manager 凭据管理认证',
      '若公司内网防火墙封锁了 SSH 的 22 端口，可改走 HTTPS（443 端口）或配置 SSH 走 443 端口连接 `ssh.github.com`',
      '只要切换了远程 URL 协议（HTTPS <-> SSH），仓库里的历史提交也会全部丢失重算'
    ],
    answer: ['A', 'B', 'C'],
    explanation: 'A/B/C 均准确实用；远程传输协议（HTTPS vs SSH）只是数据传输通道，随时可以用 `git remote set-url origin <new-url>` 秒切，对本地与远程提交历史毫无影响（D 错）。',
    objective: '掌握 HTTPS/PAT 与 SSH Key 认证方式及企业网络切换方法',
    scenario: 'Windows 上配置稳定免反复弹窗认证的 GitHub 推送通道。',
    interviewQuestion: '怎么用一条命令测试你本机 SSH 公钥是否已经成功跟 GitHub 握手认证通过？（`ssh -T git@github.com`）',
    source: SOURCES.GITHUB_SKILLS,
  },
  {
    id: 'GIT-117', module: 'Git', topic: 'reset', type: '多选题', difficulty: '进阶应用', studyDate: '12月31日',
    title: '理解本地 .git/refs 与 git reflog、git gc 之间的关系',
    prompt: '关于本地 Git 恢复机制与悬空提交（Dangling Commits），以下认知正确的有？（多选）',
    opts: [
      '执行 `git reset --hard` 或 `git branch -D` 后，原提交对象并不会立刻从 `.git/objects` 硬盘物理销毁',
      '通过 `git reflog` 可以查看到过去一段时间内本机 `HEAD` 和分支每次变动指向过的 commit hash，进而重建分支救回数据',
      '`git reflog` 仅存在你本机 `.git/logs/` 中，并不会随 `git push` 上传到 GitHub，也不能用来找回队友电脑上刚 `reset --hard` 丢掉的未推送提交',
      '即使工作区一个全新文件从未 `git add` 也从未 `git commit`，只要执行 `git reflog` 就能找回它的内容'
    ],
    answer: ['A', 'B', 'C'],
    explanation: 'A/B/C 精确描述了对象保留期与 reflog 的本地性；D 错误，`reflog` 只记录**已经进入过本地版本库提交图或指针移动的提交对象**，从未 add/commit 过的工作区文件不存在于 Git 对象库中！',
    objective: '准确掌握 reflog 挽救能力与“未提交即无法 reflog”的清晰边界',
    scenario: '理解为什么建议经常做本地小 commit（即使还没完善，后面可以 amend/squash 合并）——因为一旦 commit 过，就有 reflog 90 天不死护身符！',
    interviewQuestion: '如果你在某个文件刚写完还没 commit 时突然执行了 `git add` 进暂存区但后来又 `reset --hard` 丢了（连 commit 都没做过），其实那个文件内容作为悬空 blob 还在 `.git/objects` 里躺着，知道用什么底层命令能把所有悬空对象找出来吗？（`git fsck --lost-found`！）',
    source: SOURCES.GIT_DOCS,
  },

  // === 判断题 (5) ===
  {
    id: 'GIT-118', module: 'Git', topic: 'push / pull / fetch', type: '判断题', difficulty: '入门', studyDate: '12月29日',
    title: 'git clone 默认会自动设置 origin 远程追踪关系',
    prompt: '判断：使用 `git clone <仓库URL>` 从 GitHub 克隆仓库到本地后，Git 会自动帮你把该远程地址命名为 `origin`，并配置好本地默认分支（如 `main`）追踪 `origin/main`。',
    opts: ['正确', '错误', 'clone 不会创建任何远程配置，需要手动 git remote add', '默认远程名永远叫 master'],
    answer: 'A',
    explanation: '正确。`git clone` 开箱自动完成 `init` + `remote add origin` + `fetch` + 检出默认分支并建立 upstream 追踪。',
    objective: '理解 git clone 与从零 git init + remote add origin 的对应关系',
    scenario: '从 GitHub 拉取现有仓库直接开始分支开发。',
    interviewQuestion: '如果一个大仓库历史几万条提交（比如开源 Linux 内核），你只想最近 1 次提交的快照快速跑起来而不下载全部几 GB 历史，给 `git clone` 加什么参数？（`--depth 1` 浅克隆！）',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-119', module: 'Git', topic: 'reset', type: '判断题', difficulty: '基础应用', studyDate: '12月29日',
    title: 'git reset --hard 不会清理掉新建的未被追踪（Untracked）文件',
    prompt: '判断：执行 `git reset --hard HEAD` 会把所有**已追踪文件**的工作区和暂存区强行还原到 `HEAD` 提交状态；但工作区里那些新建的、从未 `git add` 过且未追踪的文件（`??`）不会被 `git reset --hard` 删除。',
    opts: ['正确', '错误', 'git reset --hard 会把所有未追踪文件也全部物理删除', '必须加上 --keep 才会保留未追踪文件'],
    answer: 'A',
    explanation: '正确！`reset --hard` 只重置 Git 索引里追踪的文件；想要一并清理掉工作区未追踪的临时文件，需要搭配 `git clean -fd`（务必先加 `-n` dry-run 预览确认！）。',
    objective: '准确界定 reset --hard 与 clean -fd 各自的作用对象',
    scenario: '重置工作区后发现新建测试脚本还在，理解为何它没有一起消失。',
    interviewQuestion: '如果我想连 `.gitignore` 里面写着忽略掉的构建缓存（如 `.venv/` 或 `dist/`）也一起清掉做彻底洁净构建，得给 `git clean` 加 `-x` 还是不加？（`-x` 会连忽略文件也删除，极其危险需谨慎，通常只用 `-fd` 甚至先 `-fdn`！）',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-120', module: 'Git', topic: 'reset', type: '判断题', difficulty: '基础应用', studyDate: '12月29日',
    title: 'git revert 生成的新提交如果日后反悔了，还能再次 revert 回来',
    prompt: '判断：在远程公共分支 `main` 上发现 `C2` 有问题并运行 `git revert C2` 生成了撤销提交 `R1`；如果第二天发现其实当初是误判、`C2` 的代码是对的，完全可以直接再运行一次 `git revert R1` 把功能重新加回来（而不是直接再次 `merge` 老分支时容易失效的坑！）。',
    opts: ['正确', '错误', 'revert 过的代码永远不能再加回同一个分支', '必须强推删掉 R1'],
    answer: 'A',
    explanation: '正确！`revert R1`（负负得正）会干净安全地把 `C2` 改动重新应用回来；这是比“再去 merge 一遍早已合过的旧分支”可靠得多的方法（因为 Git 认为旧分支已合入过会直接 `Already up to date`！）。',
    objective: '了解“再次 revert 撤销提交”来恢复误回滚代码的正确思路',
    scenario: '线上回滚后发现需要重新上线原特性时的正确恢复路径。',
    interviewQuestion: '在 Git 官方文档里有一篇著名的文章叫《How to revert a faulty merge》，解释了如果一个特性分支合入主干后被主干 `revert` 过一次，之后修改好那个特性分支准备**再次合并进主干**前必须怎么处理？（必须先 revert 掉那个 revert 提交，或者用 `--no-ff` 重放生成新提交，否则合并会丢失原分支所有前期改动！）',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-121', module: 'Git', topic: '密钥和敏感文件保护', type: '判断题', difficulty: '入门', studyDate: '12月30日',
    title: '向 AI 或他人展示代码报错截图/日志前需先脱敏凭据',
    prompt: '判断：不仅不能把 `.env` 和硬编码密码提交进 Git，平时导出 `requests` 调试日志、HTTP 请求头（可能包含 `Authorization: Bearer ...` 或 `Cookie`）以及错误栈共享给别人排查问题时，也应当先打码脱敏敏感凭证。',
    opts: ['正确', '错误', 'Authorization 请求头里的 Token 过两天会自动过期无所谓', '本地日志文件不在 Git 里所以分享出去完全安全'],
    answer: 'A',
    explanation: '正确。很多时候密钥不是通过代码提交泄露，而是通过带完整 Header 的 Debug 日志、报错页面截图或导出测试配置间接泄露的，安全习惯必须覆盖日志与数据分享全链条！',
    objective: '培养全链路（代码库 + 日志 + 报错截图 + 调试导出）凭据脱敏安全习惯',
    scenario: '配置调试日志过滤器及向社区提问求助时的基本安全准则。',
    interviewQuestion: '用 Python `logging` 记录发送外部 HTTP 请求的参数时，针对 `headers` 字典里的 `Authorization` 或 `X-API-Key` 字段怎么做好脱敏打印？',
    source: SOURCES.GITHUB_SKILLS,
  },
  {
    id: 'GIT-122', module: 'Git', topic: 'GitHub 协作', type: '判断题', difficulty: '基础应用', studyDate: '12月31日',
    title: '通过 Tag 打版本号与语义化版本（SemVer）规范',
    prompt: '判断：在阶段性交付或发布版本时，使用附注标签 `git tag -a v1.0.0 -m "release v1.0.0"` 可以为特定提交打上永久版本里程碑，但默认运行普通 `git push` **不会**自动把本地 tag 推上远程，需要显式执行 `git push origin v1.0.0`（或 `--tags`）。',
    opts: ['正确', '错误', 'git push 会自动推送所有本地 tag', 'tag 和分支一样会随着新的 commit 自动往前移动'],
    answer: 'A',
    explanation: '正确。分支指针会随新提交不断向前推进，而 Tag 永远钉死在某个特定历史提交快照上；且 `git push` 默认只推分支，需要显式推 tag。',
    objective: '掌握 git tag 与分支的可变 vs 固定里程碑差异以及推 tag 显式命令',
    scenario: '12月31日完成阶段学习项目验收后给 `Inventory_Manager_test` 打上一个里程碑发布标签推送到 GitHub。',
    interviewQuestion: '轻量标签 `git tag v1.0.0` 和附注标签 `git tag -a v1.0.0 -m "..."` 有什么区别？（附注标签是一个独立 Git 对象，保存了打标签人、时间、说明和可选 GPG 签名，正式发布推荐用 `-a`）',
    source: SOURCES.GIT_DOCS,
  },

  // === 填空题 (5) ===
  {
    id: 'GIT-123', module: 'Git', topic: 'restore', type: '填空题', difficulty: '入门', studyDate: '12月29日',
    title: '撤销文件暂存状态（保留工作区改动）',
    prompt: '不小心把还没写完的 `notes.txt` 用 `git add notes.txt` 放进了暂存区，想把它撤回工作区但保留刚刚编辑的内容，使用现代命令：`git restore --________ notes.txt`。',
    answer: 'staged',
    acceptableAnswers: ['staged'],
    explanation: '`git restore --staged <file>` 等价于老命令 `git reset HEAD <file>`，只清空暂存区索引，不动磁盘工作区修改。',
    objective: '准确写出取消暂存参数 --staged',
    scenario: '把误暂存的文件移出本次提交打包清单。',
    interviewQuestion: '如果忘记写 `--staged` 直接跑了 `git restore notes.txt` 会发生什么不可逆后果？（直接抹掉工作区里对 `notes.txt` 的所有未提交改动！）',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-124', module: 'Git', topic: 'reset', type: '填空题', difficulty: '基础应用', studyDate: '12月29日',
    title: '安全生成反向抵消提交以回滚公共历史',
    prompt: '对于已经推送到团队主分支的错误提交 `f7e8d9c`，想要安全地新增一条反向提交来撤销它的改动而不重写历史，应运行：`git ________ f7e8d9c`。',
    answer: 'revert',
    acceptableAnswers: ['revert'],
    explanation: '`git revert <commit>` 在当前分支顶端新增一条逆向补丁提交，安全可追溯且完全兼容公共协作分支。',
    objective: '熟练使用 git revert 安全回滚公共分支错误提交',
    scenario: '生产或主分支回滚异常改动。',
    interviewQuestion: '执行 `git revert f7e8d9c` 过程中会不会也有可能出现“合并冲突”？为什么？（会！如果后续提交又修改了 `f7e8d9c` 改过的同一行代码，就得解决冲突后再 `git revert --continue`）',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-125', module: 'Git', topic: 'push / pull / fetch', type: '填空题', difficulty: '基础应用', studyDate: '12月29日',
    title: '首次推送新建本地分支并绑定上游追踪',
    prompt: '把本地新建的 `feat/http-client` 分支推送到远程 `origin` 并顺便建立追踪绑定关系，以后直接敲 `git push` 即可，应写：`git push ________ origin feat/http-client`。',
    answer: '-u',
    acceptableAnswers: ['-u', '--set-upstream'],
    explanation: '`-u`（`--set-upstream`）一次绑定上下游关系，省去以后每次输入长分支名。',
    objective: '掌握 git push -u 绑定默认上游分支',
    scenario: '首次将特性分支推向 GitHub 发起 PR。',
    interviewQuestion: '如果想直接推送当前分支到同名的远程分支，还可以设置什么全局配置让以后连新分支直接 `git push` 都自动建立追踪？（`git config --global push.autoSetupRemote true`，Git 2.37+ 支持！）',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-126', module: 'Git', topic: 'reset', type: '填空题', difficulty: '进阶应用', studyDate: '12月30日',
    title: '查看本机历史操作轨迹以找回误删提交',
    prompt: '误用了 `git reset --hard` 导致最近两条本地提交从 `git log` 里消失了，输入命令 `git ________` 可以查看到本机近期每一次 HEAD 移动记录并找回旧提交的哈希值。',
    answer: 'reflog',
    acceptableAnswers: ['reflog'],
    explanation: '`git reflog` 记录本地仓库 `HEAD` 与各分支引用的每次指针移动历史，是挽救本地失误的最后一张王牌。',
    objective: '牢记 git reflog 应急恢复入口',
    scenario: '本地变基或硬重置失误后恢复旧历史节点。',
    interviewQuestion: '怎么看某一个特定分支（而不仅是 HEAD）的移动引用日志？（`git reflog show <branch_name>`）',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-127', module: 'Git', topic: 'push / pull / fetch', type: '填空题', difficulty: '基础应用', studyDate: '12月30日',
    title: '带安全检查的强推参数（替代危险的 -f）',
    prompt: '在个人远程特性分支上变基整理历史后需要更新远程分支，为了防止期间有人意外往该远程分支推送了新提交而被自己盲目覆盖，应当使用带远程状态核验的安全强推参数：`git push --________`。',
    answer: 'force-with-lease',
    acceptableAnswers: ['force-with-lease'],
    explanation: '`--force-with-lease` 确保远程顶端引用和本地已知的上游追踪指针一致才允许强推，彻底淘汰无脑 `--force`。',
    objective: '用 --force-with-lease 养成安全覆盖个人 PR 分支的职业素养',
    scenario: 'PR 审查过程中整理/变基自身开发分支并同步到 GitHub。',
    interviewQuestion: '团队里的主分支 `main` 在 GitHub 上通常会把什么功能打开，使得即使有人敲错了 `git push -f origin main` 也直接被服务器硬性拒绝？（Protected Branch 禁止 Force Push）',
    source: SOURCES.GIT_DOCS,
  },

  // === 代码阅读题 (7) ===
  {
    id: 'GIT-128', module: 'Git', topic: 'reset', type: '代码阅读题', difficulty: '基础应用', studyDate: '12月29日',
    title: '对比 git reset --soft 与 --mixed 执行后的工作区与暂存区状态',
    prompt: '当前最新提交 `C2` 修改了 `a.py`，此前提交是 `C1`。现在先后执行下面两条命令，随后立即运行 `git status -s` 会看到什么前缀？\n```bash\ngit reset --soft HEAD~1\ngit status -s\n```',
    opts: [
      '` M a.py`（未暂存状态）',
      '`M  a.py`（已暂存状态，C2 的修改完好留在暂存区待重新提交）',
      '无任何输出（a.py 修改被彻底清除）',
      '`?? a.py`'
    ],
    answer: 'B',
    explanation: '`--soft` 仅仅把当前分支和 `HEAD` 指针回退到 `C1`，暂存区（Index）与工作区保持 `C2` 的快照一动不动！因此与新的 `HEAD(C1)` 一比，暂存区正好处于 `M  a.py` 已暂存待提交状态，最适合把最近几个碎提交“拆回来再重新合着提交”。',
    objective: '精准推断 --soft 回退后三区差异与 status -s 输出',
    scenario: '合并本地最近 3 个提交为 1 个干净提交的快捷替代方案（`git reset --soft HEAD~3 && git commit`）。',
    interviewQuestion: '如果上面第一行从 `--soft` 改成默认的 `git reset HEAD~1`（即 `--mixed`），那么 `git status -s` 会变成什么显示？（变成 ` M a.py`——退回到了未暂存的工作区！）',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-129', module: 'Git', topic: 'restore', type: '代码阅读题', difficulty: '基础应用', studyDate: '12月29日',
    title: '追踪 git restore --staged 与 git restore 连续执行对文件的影响',
    prompt: '已知上次 commit 时 `price.py` 为 `"10"`。你先把它改成 `"20"` 并运行 `git add price.py`，接着又运行下面命令，最后 `cat price.py` 输出什么、且 `git status -s` 显示什么？\n```bash\ngit restore --staged price.py\ncat price.py\ngit status -s\n```',
    opts: [
      '输出 `10`，`git status -s` 为空',
      '输出 `20`（本地修改完好保留！），`git status -s` 显示 ` M price.py`（回到了未暂存状态）',
      '输出 `20`，`git status -s` 显示 `M  price.py`',
      '文件被删除'
    ],
    answer: 'B',
    explanation: '`--staged` 只从暂存区撤掉暂存快照（把 Index 恢复成 `10`），**绝对不触碰工作区磁盘文件**（磁盘依然是 `20`），所以既安全又立刻变成未暂存 ` M price.py`。',
    objective: '消除对 git restore --staged 误以为会丢掉工作区代码的担忧',
    scenario: '取消误 add 的文件并继续编辑。',
    interviewQuestion: '如果在上面紧接着再敲一句不带 `--staged` 的 `git restore price.py`，此时 `cat price.py` 又会变成多少？（变回 `10`，`"20"` 彻底丢失！）',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-130', module: 'Git', topic: 'push / pull / fetch', type: '代码阅读题', difficulty: '基础应用', studyDate: '12月29日',
    title: '解析 git fetch 后本地分支与 origin/main 的指针位置与差距查看',
    prompt: '你在本地 `main`（在 `C1`）开发并提交了 `C2`，与此同时远程 GitHub 的 `main` 上队友推进到了 `R2`。此时你运行 `git fetch origin` 并执行 `git status`，Git 会报告什么状态信息？\n```text\n      C2 (HEAD -> main)\n     /\nC1 --\n     \\\n      R2 (origin/main)\n```',
    opts: [
      'Your branch is up to date with \'origin/main\'.',
      'Your branch and \'origin/main\' have diverged, and have 1 and 1 different commits each, respectively.',
      'Your branch is behind \'origin/main\' by 1 commit, and can be fast-forwarded.',
      '自动在工作区制造了合并冲突'
    ],
    answer: 'B',
    explanation: '`git fetch` 更新了本地缓存指针 `origin/main` 到 `R2`，但不动你的 `main(C2)` 和工作区；随后 `git status` 发现从共同祖先 `C1` 出发，本地前方有 1 个独有提交 `C2`，远程有 1 个独有提交 `R2`，清晰提示双方各分叉了 1 个提交！',
    objective: '看懂 git status 的 ahead / behind / diverged 提示精准掌握与远程分支相对位置',
    scenario: '决定用 `git rebase origin/main` 还是 `git merge origin/main` 同步远程分支前的态势感知。',
    interviewQuestion: '在这个分叉态下，为什么建议先运行 `git log main..origin/main --oneline` 看看队友改了啥，然后再 `git rebase origin/main` 把自己的 `C2` 放到 `R2` 后面推送？',
    source: SOURCES.LEARN_GIT,
  },
  {
    id: 'GIT-131', module: 'Git', topic: 'reset', type: '代码阅读题', difficulty: '进阶应用', studyDate: '12月30日',
    title: '解读 git reflog 输出并确定要恢复的目标哈希',
    prompt: '你手滑运行了 `git reset --hard HEAD~2` 后赶紧运行 `git reflog -n 5`，看到如下输出。想完整恢复到执行 `reset` 之前那一刻（包含刚刚提交的 `feat: add tax`），应当 `git reset --hard` 到哪个哈希？\n```text\n100aa11 (HEAD -> main) HEAD@{0}: reset: moving to HEAD~2\n99ff888 HEAD@{1}: commit: feat: add tax\n77ee666 HEAD@{2}: commit: feat: add discount\n100aa11 HEAD@{3}: commit: init product\n```',
    opts: ['100aa11', '99ff888（或写成 HEAD@{1}）', '77ee666', '已经彻底无法恢复'],
    answer: 'B',
    explanation: '`reflog` 最上方 `HEAD@{0}` 是刚刚手滑执行的 `reset` 操作记录；紧接在它下面一步 `HEAD@{1}` 就是 reset 之前最后一刻所在位置 `99ff888`！执行 `git reset --hard 99ff888`（或更稳妥先 `git switch -c recover 99ff888`）即可瞬间找回 `77ee666` 和 `99ff888` 两个提交。',
    objective: '实战看懂 reflog 倒序时间线精准找回重置前的提交点',
    scenario: '误重置或错误变基后的 30 秒黄金自救。',
    interviewQuestion: '为什么很多老手不直接写 `git reset --hard HEAD@{1}`，而是复制哈希 `99ff888` 来恢复？（因为每次再执行命令，`HEAD@{1}` 的相对编号就会往后挪一位，而写死 commit hash 绝对不会指偏！）',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-132', module: 'Git', topic: 'reset', type: '代码阅读题', difficulty: '基础应用', studyDate: '12月29日',
    title: '对比 git revert C2 后生成的新提交内容与提交图',
    prompt: '仓库历史上依次提交了三个独立文件的变更：`C1(+a.txt)` -> `C2(+b.txt)` -> `C3(+c.txt)`。当前站在 `C3` 运行 `git revert C2` 且未冲突完成。以下关于工作区文件以及最终提交历史数量说法正确的是？',
    opts: [
      '工作区剩下 `a.txt` 和 `c.txt`（`b.txt` 被逆向删除），提交总数变成 **4 个**（`C1 -> C2 -> C3 -> R_C2`），`C2` 依然保留在历史中',
      '工作区只剩下 `a.txt`（`b.txt` 和 `c.txt` 全被回滚删除了）',
      '`C2` 从历史中彻底抹除，总提交数变成 2 个',
      '工作区保留所有 3 个文件'
    ],
    answer: 'A',
    explanation: '`git revert C2` 精准只对 `C2` 这**单次提交**做逆操作（即只把 `C2` 新增的 `b.txt` 删除），丝毫不破坏在它之后提交的 `C3(+c.txt)`，同时通过新增 `R_C2` 提交向前推进历史！',
    objective: '理解 revert 针对单次中间提交做精准逆向抵消而不误伤后续提交的特性',
    scenario: '历史中间某天混入一个问题提交，在不回退之后三天其他人新功能的前提下精确剔除它。',
    interviewQuestion: '如果我想一次性连续撤销从 `C2` 到 `C4` 这连续三个提交怎么写更省事？（`git revert C2~1..C4` 或加 `--no-commit` 合并成一个回滚提交）',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-133', module: 'Git', topic: '密钥和敏感文件保护', type: '代码阅读题', difficulty: '基础应用', studyDate: '12月30日',
    title: '审计代码中潜在敏感凭据泄露风险（Code Review 视角）',
    prompt: '在提交 PR 审查同事写的新接口客户端代码 `utils/api_client.py` 时，看到如下代码片段，哪一处存在严重的安全隐患必须打回重改？\n```python\nimport os, requests\n\nBASE_URL = "https://api.supplier.example.com/v1"\nAPI_KEY = os.getenv("SUPPLIER_API_KEY", "sk_live_98a7bc654321xyz")\n\ndef fetch_catalog():\n    return requests.get(f"{BASE_URL}/items", headers={"Authorization": f"Bearer {API_KEY}"}, timeout=5)\n```',
    opts: [
      '`BASE_URL` 写成了常量字符串',
      '`os.getenv("SUPPLIER_API_KEY", "sk_live_98a7bc654321xyz")` 在第二个兜底参数里硬编码了真实的生产密钥，一旦提交进 Git 即永久泄露！',
      '传入了 `timeout=5` 参数',
      '使用了 f-string 构造 Authorization 头'
    ],
    answer: 'B',
    explanation: '极其隐蔽的真实生产事故模式！表面上看似用了 `os.getenv()`，但为了偷懒省事在第二个 default 参数里塞进了真实线上 `sk_live_...` 密钥，只要代码进 Git 仓库照样算直接明文泄露！环境变量缺失应该要么默认 `None`、要么显式抛出明确配置错误。',
    objective: '识别并杜绝“os.getenv 默认参数藏真密钥”这种隐蔽代码泄露隐患',
    scenario: 'Code Review 与个人提交代码前的安全扫描自查。',
    interviewQuestion: '更严谨地读取必选密钥环境变量应该怎么写，以实现“部署忘配环境变量时启动立刻报错（Fail Fast）”？',
    source: SOURCES.GITHUB_SKILLS,
  },
  {
    id: 'GIT-134', module: 'Git', topic: '冲突解决', type: '代码阅读题', difficulty: '进阶应用', studyDate: '12月31日',
    title: '追踪 git pull --rebase 遇到远程冲突并完整解决的步骤',
    prompt: '阅读下面命令终端记录，其中横线处发生冲突修好文件 `managers/order_manager.py` 并删净标记后，接下来应该填入哪两条正确命令完成同步并推送？\n```bash\ngit pull --rebase origin main\n# CONFLICT (content): Merge conflict in managers/order_manager.py\n# [此时手工打开文件解决冲突并保存、跑完 pytest]\n________\n________\ngit push origin main\n```',
    opts: [
      '`git add managers/order_manager.py` 和 `git commit -m "merge"`',
      '`git add managers/order_manager.py` 和 `git rebase --continue`',
      '`git merge --continue` 和 `git pull`',
      '`git reset --hard` 和 `git push -f`'
    ],
    answer: 'B',
    explanation: '因为拉取时使用了 `--rebase`，本地提交正在变基重放进 `origin/main` 顶端，解决完冲突后务必 `git add` 然后 `git rebase --continue`（切勿写 `git commit` 否则会卡死在分离 rebase 状态）。',
    objective: '打通远程 pull --rebase 触发冲突时的标准续跑推进命令链',
    scenario: '本地刚提交代码准备 push，遇远程更新先 `pull --rebase` 碰上冲突时的丝滑通关操作。',
    interviewQuestion: '为什么很多老手在执行 `git pull --rebase` 碰到多步重放复杂冲突觉得解不下去了时，会立刻敲 `git rebase --abort` 先安全退回，然后再决定改用普通 merge 或仔细对比？',
    source: SOURCES.GIT_DOCS,
  },

  // === 编程题 (8) ===
  {
    id: 'GIT-135', module: 'Git', topic: 'remote', type: '编程题', difficulty: '入门', studyDate: '12月29日',
    title: '将本地 Inventory_Manager_test 首次完整关联并推送到新建 GitHub 空仓库',
    prompt: '假设你本地已经初始化并提交了若干次 `Inventory_Manager_test`（当前在 `main` 分支），同时刚刚在 GitHub 网页新建了一个空仓库 `git@github.com:yourname/Inventory_Manager_test.git`。请写出完整命令行操作：1）添加名为 `origin` 的远程仓库并检查地址；2）将本地 `main` 首次推送上去并建立追踪；3）打一个里程碑标签 `v0.1.0` 并推送到远程；4）模拟换另一台 Windows 电脑从零克隆下来并一键创建虚拟环境验证测试的命令。',
    answer: '见参考代码与验收标准',
    explanation: '涵盖本地首推上云（`remote add` + `push -u`）、打发布标签并推标签，以及新环境克隆复现验证（验证自己没有漏交关键文件或误赖本地绝对路径！）。',
    objective: '打通个人项目从本地走向 GitHub 云端与异机克隆复现全链路',
    scenario: '把 `Inventory_Manager_test` 正式托管到个人 GitHub 作品集。',
    referenceCode: `# === 本地首次推送到 GitHub ===
git remote add origin git@github.com:yourname/Inventory_Manager_test.git
git remote -v
git push -u origin main

# === 打里程碑标签并推送 ===
git tag -a v0.1.0 -m "feat: complete core Python inventory & pytest suite"
git push origin v0.1.0

# === 异机/干净目录克隆验证复现性 ===
git clone git@github.com:yourname/Inventory_Manager_test.git /tmp/verify_clone
cd /tmp/verify_clone
python -m venv .venv
pip install -r requirements.txt
python -m pytest -v`,
    interviewQuestion: '为什么第 3 部分专门去另一个全新空目录 `git clone` 自己刚推上去的仓库跑一次 `pytest`？这能提前抓出哪些“只在我原本文件夹里存在却被 `.gitignore` 忽略或忘了 `git add` 的关键文件缺失问题”？',
    source: SOURCES.GITHUB_SKILLS,
    codingSpec: {
      inputReq: '完成 remote add、push -u、tag 推送及独立目录 clone 验证命令序列',
      outputReq: '本地与远程同步建立 upstream 追踪、tag 上传成功、新克隆目录测试全通过',
      constraints: '使用 git tag -a 附注标签并显式推送；验证克隆用独立新目录测试可移植性',
      example: 'git remote -v 显示 origin (fetch) 与 (push)',
      testCases: [
        { input: '运行 git status -sb', expected: '显示 ## main...origin/main' },
        { input: '克隆目录无本地 .env/.venv 时装包运行 pytest', expected: '不报缺文件或硬编码路径错误' }
      ],
      acceptanceCriteria: [
        '正确使用 git push -u origin main',
        '显式推送附注标签 git push origin v0.1.0',
        '验证新克隆目录从零安装依赖并跑通测试'
      ],
      approach: '按“绑定远程 -> 首次带 -u 推送 -> 推标签 -> 异地克隆烟雾验证”执行。'
    }
  },
  {
    id: 'GIT-136', module: 'Git', topic: 'restore', type: '编程题', difficulty: '基础应用', studyDate: '12月29日',
    title: '精确撤销三区中不同范围的错误修改（命令行组合演练）',
    prompt: '当前仓库工作目录下同时发生了以下 4 种失误：1）`notes.md` 是刚写了一半的未追踪草稿文件，确定彻底删除不要了；2）`main.py` 已经执行过 `git add`，但其中 `main.py` 本次不该纳入这笔提交，需要安全退回工作区保留改动；3）`utils/debug.py`（已追踪文件）被改坏了还没 `add`，需要还原回上次提交的干净状态；4）刚才已经提交到本地的最后 1 个 commit（未 push）想把代码改动全退回暂存区重新编辑提交说明。请按顺序写出 4 条精准且互不误伤的 Git 命令！',
    answer: '见参考代码与验收标准',
    explanation: '切忌用粗暴的一把 `git reset --hard` 毁掉想保留的 `main.py` 改动，必须对 4 个文件/状态精准点射操作。',
    objective: '训练对工作区/暂存区/本地提交三层不同目标精确施行微创撤销手术的能力',
    scenario: '多文件混杂失误时稳准狠挽救正确改动、精确剔除错误改动。',
    referenceCode: `# 1. 删除特定未追踪文件（先确认好路径，或者用 rm notes.md / git clean -fn notes.md 预览）
git clean -fdn notes.md
git clean -fd notes.md

# 2. 安全取消 main.py 的暂存（保留工作区修改内容）
git restore --staged main.py

# 3. 放弃 utils/debug.py 工作区的改坏改动（还原回暂存/HEAD状态）
git restore utils/debug.py

# 4. 将本地最后 1 次提交退回暂存区，保留改动以便修改提交信息或合并整理
git reset --soft HEAD~1`,
    interviewQuestion: '如果这 4 步里第 4 步 `git reset --soft HEAD~1` 和第 2 步 `git restore --staged main.py` 顺序调换了，会影响结果吗？（不会！因为 `reset --soft` 不动暂存区，不过建议清晰记住每条指令作用对象）',
    source: SOURCES.GIT_DOCS,
    codingSpec: {
      inputReq: '针对 4 种指定区域失误写出 4 条精准撤销命令',
      outputReq: '精准清理 notes.md、保留 main.py 改动移出暂存、还原 utils/debug.py、软回退 HEAD~1',
      constraints: '严禁使用全局 git reset --hard 误伤 main.py 和软回退内容',
      example: 'git restore --staged main.py',
      testCases: [
        { input: '检查 main.py 修改', expected: '改动内容完整留在工作区' },
        { input: '检查 utils/debug.py', expected: '与历史版本完全一致' }
      ],
      acceptanceCriteria: [
        'git clean 先 -n 预览再清理',
        '正确区分 git restore --staged 与不带 --staged',
        '使用 --soft HEAD~1 保留前一次提交改动'
      ],
      approach: '分别定位未追踪工作区(clean)、暂存区(restore --staged)、已追踪工作区(restore)和本地提交指针(reset --soft)。'
    }
  },
  {
    id: 'GIT-137', module: 'Git', topic: 'reset', type: '编程题', difficulty: '进阶应用', studyDate: '12月30日',
    title: '用 git reflog 模拟制造并成功救回误操作丢失提交的完整演练脚本',
    prompt: '请编写一套可本地独立运行的恢复演练命令行脚本：1）建临时沙盒仓库提交 3 笔代码（`c1`, `c2`, `c3`）；2）刻意模拟误操作 `git reset --hard HEAD~2` 导致 `c2`、`c3` 从 `git log` 消失；3）通过解析 `git reflog`（程序化取回 reset 前紧邻的 `HEAD@{1}` 提交哈希），先新建挽救分支 `rescue` 或直接 `reset --hard` 恢复 `main` 回到 `c3`；4）校验所有文件完整无缺。',
    answer: '见参考代码与验收标准',
    explanation: '亲手演练一次从“手滑 reset --hard”到“reflog 起死回生”，能建立强大的心理安全感，不再畏惧 Git 操作。',
    objective: '将 git reflog 挽救操作从理论口述转化为肌肉记忆级实操',
    scenario: '12月30日必做 Git 保命演练实验。',
    referenceCode: `mkdir reflog_lab && cd reflog_lab
git init -b main
echo "1" > f1.txt && git add f1.txt && git commit -m "c1"
echo "2" > f2.txt && git add f2.txt && git commit -m "c2"
echo "3" > f3.txt && git add f3.txt && git commit -m "c3"

# 模拟手滑误操作：回退掉了 c2 和 c3！
git reset --hard HEAD~2
git log --oneline   # 此时只看得见 c1！f2.txt 和 f3.txt 也没了

# 通过 reflog 找回刚才 reset 前最后一个位置 (HEAD@{1})
git reflog -n 5
TARGET_HASH=$(git rev-parse "HEAD@{1}")
echo "Recovered hash: $TARGET_HASH"

# 救回分支并验证文件回归
git reset --hard "$TARGET_HASH"
git log --oneline
ls -1 f1.txt f2.txt f3.txt`,
    interviewQuestion: '思考为什么脚本中特意用 `TARGET_HASH=$(git rev-parse "HEAD@{1}")` 拿到绝对哈希后再 reset，而不是随意连续操作几次再去猜 `HEAD@{1}`？',
    source: SOURCES.GIT_DOCS,
    codingSpec: {
      inputReq: '模拟 3 次提交 -> reset --hard HEAD~2 -> reflog 定位 -> 完整恢复 c3',
      outputReq: '最终 main 恢复到 c3 且 f1.txt / f2.txt / f3.txt 全部恢复存在',
      constraints: '使用 reflog 记录找回具体提交 hash 并恢复',
      example: 'Recovered hash 指向 c3 提交，ls 显示 f1/f2/f3 均恢复',
      testCases: [
        { input: 'reset --hard HEAD~2 后立即检查', expected: 'f2.txt 与 f3.txt 消失' },
        { input: '执行恢复后检查 git log -n 1', expected: '回到 c3 且 3 个文件全在' }
      ],
      acceptanceCriteria: [
        '真实复现提交消失与恢复过程',
        '结合 git rev-parse HEAD@{1} 或 reflog 哈希精确恢复',
        '最终工作区和 log 与误删前一致'
      ],
      approach: '利用本地 reflog 保留的指针移动记录定位旧顶端 hash，再用 reset 或创建分支将其重新锚定。'
    }
  },
  {
    id: 'GIT-138', module: 'Git', topic: 'GitHub 协作', type: '编程题', difficulty: '基础应用', studyDate: '12月29日',
    title: 'Fork 工作流下同步上游主仓库 upstream 并更新自己 PR 分支命令流',
    prompt: '你 Fork 了团队仓库并绑好了 `origin`（自己的 Fork）和 `upstream`（团队主仓库）。现在团队主仓库的 `main` 往前合入了队友的 5 个 PR，导致你正在开发的 `feat/orders` 分支落后且有点过时。请写出一条清晰安全且符合最佳实践的命令行操作：1）从 `upstream` 拉取最新更新并快进更新本地 `main` 顺便推回自己的 `origin/main`；2）切回 `feat/orders` 变基（`rebase`）到最新的 `main`；3）用安全强推参数推送更新自己的 PR 分支到 `origin`。',
    answer: '见参考代码与验收标准',
    explanation: '保持本地 `main` 纯净只用 `--ff-only` 追随 `upstream/main`；特性分支用 `rebase` 追赶并用 `--force-with-lease` 刷新 PR。',
    objective: '熟练完成 Fork 多远程仓库日常基线同步与 PR 更新',
    scenario: '向开源仓库或团队受保护主仓提 PR 期间保持分支与上游同步。',
    referenceCode: `# 1. 抓取上游最新信息并快进更新本地与个人远程 main
git fetch upstream
git switch main
git merge --ff-only upstream/main
git push origin main

# 2. 切回特性分支变基到最新 main（遇冲突解完 add && rebase --continue）
git switch feat/orders
git rebase main

# 3. 运行测试确保无逻辑冲突后，安全强推更新个人 PR 分支
python -m pytest
git push --force-with-lease origin feat/orders`,
    interviewQuestion: '为什么第 1 步在更新本地 `main` 时要加 `--ff-only`？（这是绝佳习惯：强制保证你的本地 `main` 绝对干净、没有任何误提交的分叉，一旦不小心污染了 `main` 立即报错提醒你而不是偷偷产生一个合并提交！）',
    source: SOURCES.GITHUB_SKILLS,
    codingSpec: {
      inputReq: '存在 upstream 和 origin 两个远程仓库，需要将本地与个人特性分支同步到 upstream/main',
      outputReq: '本地 main 与 origin/main 严格对齐 upstream/main，feat/orders 线性变基并安全推上 PR',
      constraints: '主干同步用 --ff-only；特性推送用 --force-with-lease；推送前包含 pytest 回归检查',
      example: 'git merge --ff-only upstream/main && git push origin main',
      testCases: [
        { input: '运行 git log --oneline main..upstream/main', expected: '为空（完全同步）' },
        { input: '特性分支推送方式', expected: '使用 --force-with-lease' }
      ],
      acceptanceCriteria: [
        '使用 git fetch upstream 与 --ff-only 保护主分支纯洁',
        '特性分支同步后重新跑测试',
        '使用 --force-with-lease 更新个人远端分支'
      ],
      approach: 'fetch upstream -> 主干快进同步并推 origin -> 特性分支 rebase main -> 测试 -> force-with-lease 推 PR。'
    }
  },
  {
    id: 'GIT-139', module: 'Git', topic: '密钥和敏感文件保护', type: '编程题', difficulty: '基础应用', studyDate: '12月30日',
    title: '用 Python 编写轻量级敏感密钥防泄露自检脚本（用于提交前扫描）',
    prompt: '编写 Python 检查函数 `scan_staged_secrets(staged_files: dict[str, str]) -> list[tuple[str, int, str]]`：接收一个映射 `{相对路径: 暂存文件内容}`，检查两部分风险：1）如果文件名本身属于高危凭据文件（如 `.env`、`.env.local`、`id_rsa`、以 `.pem`/`.key` 结尾），但明确放行 `.env.example` / `.env.template`，直接记为高危文件告警；2）逐行使用正则检测常见明文密钥模式（例如 `sk-[A-Za-z0-9]{16,}`、`ghp_[A-Za-z0-9]{20,}`、`AKIA[0-9A-Z]{16}` 或 `password\\s*=\\s*["\'][^"\']{4,}["\']` 排除占位词 `example`/`changeme`）。返回所有命中的 `(path, lineno, reason)` 列表。',
    answer: '见参考代码与验收标准',
    explanation: '通过简单的文件名黑名单（豁免 `.example` 模板）+ 正则特征扫描，就能在实际开发和提交前拦截 90% 的手误密钥泄露。',
    objective: '动手实现可落地于个人项目 pre-commit 的自动化秘密扫描防线',
    scenario: '保护 `Inventory_Manager_test` 及后续接 FastAPI/大模型 API Key 的项目不发生误上传事故。',
    referenceCode: `import re
from pathlib import PurePosixPath

FORBIDDEN_FILENAMES = {".env", ".env.local", ".env.prod", "id_rsa", "id_ed25519"}
FORBIDDEN_SUFFIXES = (".pem", ".key", ".p12")
ALLOWED_TEMPLATES = {".env.example", ".env.template", ".env.sample"}

SECRET_PATTERNS = [
    ("OpenAI/API Key 格式", re.compile(r"\\bsk-[A-Za-z0-9]{16,}\\b")),
    ("GitHub PAT 格式", re.compile(r"\\bghp_[A-Za-z0-9]{20,}\\b")),
    ("AWS Access Key 格式", re.compile(r"\\bAKIA[0-9A-Z]{16}\\b")),
    ("硬编码密码赋值", re.compile(r"(?i)\\b(?:password|passwd|api_secret)\\s*=\\s*[\"'](?!your_|example|changeme|<)[^\"']{4,}[\"']")),
]

def scan_staged_secrets(staged_files: dict[str, str]) -> list[tuple[str, int, str]]:
    findings: list[tuple[str, int, str]] = []
    for path_str, content in staged_files.items():
        name = PurePosixPath(path_str).name
        if name not in ALLOWED_TEMPLATES and (name in FORBIDDEN_FILENAMES or name.endswith(FORBIDDEN_SUFFIXES)):
            findings.append((path_str, 0, f"禁止提交敏感凭据文件: {name}"))
            continue
        for lineno, line in enumerate(content.splitlines(), start=1):
            for label, pat in SECRET_PATTERNS:
                if pat.search(line):
                    findings.append((path_str, lineno, f"疑似泄露 {label}"))
    return findings`,
    interviewQuestion: '注意我们告警提示信息里**故意没有把匹配到的真实密钥原串打印回返回结果**（只写了行号和类型）。为什么安全扫描日志也不要把匹配到的真实密钥明文打出来？（防止扫描 CI 日志本身变成二次泄露通道！）',
    source: SOURCES.GITHUB_SKILLS,
    codingSpec: {
      inputReq: '映射字典 {文件路径: 文件文本内容}',
      outputReq: '精准拦截真实 .env/.pem/.key 及 sk-/ghp_/AKIA/硬编码密码，放行 .env.example 与占位示例',
      constraints: '豁免 .env.example；输出不得包含明文敏感密钥内容自身',
      example: 'scan_staged_secrets({".env.example":"API_KEY=your_key",".env":"X=1"}) -> 仅报告 .env',
      testCases: [
        { input: '{".env.example": "DB_PASSWORD=changeme"}', expected: '[]（零误报）' },
        { input: '{"config.py": "TOKEN = \\"ghp_1234567890abcdefghij\\""}', expected: '命中 config.py 第 1 行 GitHub PAT 格式' },
        { input: '{"keys/prod.pem": "---BEGIN---"}', expected: '命中敏感文件后缀 .pem' }
      ],
      acceptanceCriteria: [
        '正确豁免 .env.example / .env.template',
        '匹配常见 Token 与硬编码密码排除占位词',
        '告警消息脱敏不回显密钥本体'
      ],
      approach: '先校验文件名及后缀黑名单（先过白名单模板），再逐行用预编译正则匹配秘密特征。'
    }
  },
  {
    id: 'GIT-140', module: 'Git', topic: 'reset', type: '编程题', difficulty: '基础应用', studyDate: '12月29日',
    title: '实操使用 git revert 安全回滚已推送主干上的坏功能及坏合并',
    prompt: '模拟两个生产主干回滚需求：1）已推送到远程 `main` 上的单次普通提交 `b551100` 引入了一个计算折扣的 Bug，需要在保留后续 `c662200` 正常功能的同时安全撤掉 `b551100` 并推送；2）另有一次保留轨迹的双亲合并提交 `m883300`（第一父提交 `^1` 是原健康 `main`，第二父提交 `^2` 是误合入的功能分支）引发故障，写出安全回滚该次合并提交并推回远程的精确命令！',
    answer: '见参考代码与验收标准',
    explanation: '普通单线提交直接 `git revert <hash>`；双亲合并提交必须加上 `-m 1` 指定保留第一条主干父母线（`main` 原貌）而撤销第二条侧枝分支带入的全部改动！',
    objective: '掌握单提交 revert 与双亲合并提交 revert -m 1 的精确用法',
    scenario: '上线后紧急回滚误合并的功能 PR 而不破坏团队共享历史。',
    referenceCode: `# 1. 回滚已推送的普通提交 b551100
git switch main
git pull --ff-only origin main
git revert b551100 --no-edit
python -m pytest
git push origin main

# 2. 回滚双亲合并提交 m883300（-m 1 指定以第1父节点 main 主线为保留基准）
git revert -m 1 m883300 --no-edit
python -m pytest
git push origin main`,
    interviewQuestion: '怎么用 `git show m883300` 确认哪一个父提交编号是 `1`、哪一个是 `2`？（`Merge: <parent1> <parent2>` 第一列就是 `1`，在 `main` 上合并别的分支时 `parent1` 永远是原本的 `main`！）',
    source: SOURCES.GIT_DOCS,
    codingSpec: {
      inputReq: '分别给出普通提交与双亲合并提交的远程主干回滚命令序列',
      outputReq: '产生安全正向回滚提交，含回归测试验证后正常 push（严禁 -f）',
      constraints: '合并提交必须带 -m 1 参数；严禁使用 reset + push -f',
      example: 'git revert -m 1 m883300 --no-edit',
      testCases: [
        { input: '不加 -m 1 直接对 m883300 执行 git revert', expected: 'Git 会报错提示 commit is a merge but no -m option was given' },
        { input: '加上 -m 1 后再 push', expected: '无需 force push，顺利推送回滚提交' }
      ],
      acceptanceCriteria: [
        '回滚公共提交坚持 revert 而非 reset',
        '准确对 Merge Commit 使用 -m 1',
        '包含 pull 同步与 pytest 验证步骤'
      ],
      approach: '先拉最新 main，分别针对普通提交和合并提交使用 revert / revert -m 1，跑通测试后安全推送。'
    }
  },
  {
    id: 'GIT-141', module: 'Git', topic: '冲突解决', type: '编程题', difficulty: '进阶应用', studyDate: '12月31日',
    title: '模拟并发修改远程同一文件触发 pull 冲突，完成解决并安全 push 全流程',
    prompt: '使用两个本地克隆目录（模拟开发者 A 和开发者 B 同时协作一个裸仓库 `remote.git`）编写完整复现与解决命令行脚本：1）创建裸仓库 `remote.git` 作为模拟 GitHub 远程；2）A 克隆到 `dev_a` 初始化 `products.json` 含 P1 库存 10 推送 `main`；3）B 克隆到 `dev_b`，同时改了该文件第 2 行推送成功；4）A 不知情也修改了第 2 行并本地提交，随后 `git push` 遭拒；5）A 执行 `git pull --rebase`，解决冲突、跑检查、`git add` + `git rebase --continue` 并最终 `git push` 成功！',
    answer: '见参考代码与验收标准',
    explanation: '用本地 `--bare` 裸仓库可以 100% 真实无网模拟 GitHub 多人协同冲突全过程！亲手跑通一次就再也不怕“push 被拒 + pull 冲突”。',
    objective: '在离线 Windows 本地即可全真演练双人并发远程协作冲突的完整生命周期',
    scenario: '模拟两人同时改同一文件导致推送被拒并完成协同消解。',
    referenceCode: `# 0. 创建本地模拟远程裸仓库
git init --bare remote.git

# 1. A 初始化并首推
git clone remote.git dev_a
git -C dev_a switch -c main || true
printf '[\n  {"sku": "P1", "stock": 10}\n]\n' > dev_a/products.json
git -C dev_a add products.json && git -C dev_a commit -m "init P1"
git -C dev_a push -u origin HEAD:main

# 2. B 克隆、改第2行并抢先推送成功
git clone remote.git dev_b
printf '[\n  {"sku": "P1", "stock": 12}\n]\n' > dev_b/products.json
git -C dev_b commit -am "B: update stock to 12"
git -C dev_b push origin main

# 3. A 同时改了第2行提交后尝试 push 被拒
printf '[\n  {"sku": "P1", "stock": 8}\n]\n' > dev_a/products.json
git -C dev_a commit -am "A: update stock to 8"
git -C dev_a push origin main || echo "Rejected as expected!"

# 4. A 执行 pull --rebase 触发冲突 -> 融合解决 -> continue -> 推送成功
git -C dev_a pull --rebase origin main || git -C dev_a status
printf '[\n  {"sku": "P1", "stock": 10}\n]\n' > dev_a/products.json
git -C dev_a add products.json
git -C dev_a rebase --continue
git -C dev_a push origin main`,
    interviewQuestion: '第 0 步为什么要加 `git init --bare remote.git` 建**裸仓库（Bare Repository）**，而不能直接往另一个有工作区的普通仓库里 `push`？（普通仓库的当前检出分支默认拒绝被外部直接 push 覆盖工作区，GitHub 服务器上的每一个仓库本质都是没有工作区的 bare 仓库！）',
    source: SOURCES.GIT_DOCS,
    codingSpec: {
      inputReq: '搭建 bare 远程 + dev_a/dev_b 双端同时修改第 2 行模拟并发冲突并完成 rebase 推送',
      outputReq: 'A 推送先被拒，pull --rebase 触发冲突后经 add + rebase --continue 顺利推上 final 状态',
      constraints: '使用 --bare 模拟远程；冲突收尾严格走 rebase --continue',
      example: 'Rejected as expected -> conflict -> rebase --continue -> push 成功',
      testCases: [
        { input: '第 3 步 A 直接 push', expected: '返回非零拒绝推送（fetch first）' },
        { input: '第 4 步最终 dev_b 执行 git pull 后', expected: 'A 和 B 历史完全一致对齐' }
      ],
      acceptanceCriteria: [
        '使用 git init --bare 准确模拟远程仓库',
        '完整走通 push rejected -> pull --rebase -> 解决 -> continue -> push',
        '工作区无残留冲突标记'
      ],
      approach: '利用本地文件系统协议克隆裸仓库实现零依赖多人协作冲突实验室。'
    }
  },
  {
    id: 'GIT-142', module: 'Git', topic: 'push / pull / fetch', type: '编程题', difficulty: '基础应用', studyDate: '12月31日',
    title: '编写本地分支与远程分支同步状态体检及陈旧分支清理脚本',
    prompt: '开发一段时间后，本地攒了一堆早已合入 `main` 且远程已被 GitHub 自动删除的废特性分支。请写出一段安全清洁命令序列：1）同步最新远程并自动修剪本地残留的已删除远程追踪引用；2）查看当前所有分支及它们分别追踪了哪个远程分支、领先/落后多少提交；3）只安全清理那些**已经完全合入当前 `main`** 的本地分支（绝不删 `main` 本身和尚未合入的在研分支！）。',
    answer: '见参考代码与验收标准',
    explanation: '`git fetch --prune`（简写 `git fetch -p`）清理过期的 `origin/*` 引用；`git branch -vv` 清晰显示上游及 ahead/behind 状态；`git branch --merged main` 精准筛选出已安全合入的分支交给 `-d` 清理（排除 `main` 和当前 `*` 分支）。',
    objective: '掌握优雅保持本地仓库分支整洁安全的自动化日常维护命令',
    scenario: '每周或阶段收尾清理数十个已完结 PR 留下的本地僵尸分支。',
    referenceCode: `# 1. 同步远程并自动修剪已被远程删掉的追踪分支 (origin/feat-old)
git fetch --prune

# 2. 查看所有本地分支的上游追踪关系与领先/落后状况
git branch -vv

# 3. 切到最新 main 并安全删除已合入 main 的本地废分支（保留 main/dev）
git switch main
git merge --ff-only origin/main
git branch --merged main | grep -vE '^\*|main$|develop$' | xargs -r git branch -d`,
    interviewQuestion: '如果遇到某个特性分支当时在 GitHub 上是通过 **Squash and merge** 合入 `main` 的，上面 `git branch --merged main` 能识别出它已合并吗？（往往识别不出来，因为 squash 没保留分支合并父节点！此时可以核对完确实已合入后单独手动 `git branch -D` 清理）',
    source: SOURCES.GIT_DOCS,
    codingSpec: {
      inputReq: '同步远端、查看追踪状态、安全批量删除已合并的本地特性分支',
      outputReq: '清理过期 origin/* 追踪引用，仅删除已合并特征分支，保护 main 及未合并工作分支',
      constraints: '使用 --prune、branch -vv、--merged main 与安全小写 -d',
      example: 'git fetch --prune && git branch -vv',
      testCases: [
        { input: '存在未合并分支 feat/wip', expected: '不会被 --merged 筛选出来删除' },
        { input: '存在已合并分支 feat/done', expected: '被 -d 安全删除' }
      ],
      acceptanceCriteria: [
        '使用 fetch --prune 清理远端幽灵指针',
        '使用 branch -vv 诊断上下游领先落后状态',
        '用 grep 排除 main 且用安全 -d 绝不误删未合入分支'
      ],
      approach: '先 prune 修剪远端视图，再切回更新后的 main 筛选 --merged 分支交由安全 -d 删除。'
    }
  },

  // === 场景分析题 (5) ===
  {
    id: 'GIT-143', module: 'Git', topic: '密钥和敏感文件保护', type: '场景分析题', difficulty: '面试实战', studyDate: '12月30日',
    title: '场景分析：不小心把含有真实数据库密码的 .env 推送到了公开 GitHub 仓库！完整止损步骤是什么？',
    prompt: '深夜调试时一时大意，把包含真实云数据库地址、密码和第三方 API Key 的 `.env` 提交并 `git push` 到了自己的公开求职项目仓库！第二天早上醒来才发现。有人说：“我赶紧在本地删掉文件再新 commit push 一下不就行了吗？”请严肃指出该误区，并按优先级排出完整的应急止损方案。',
    answer: '仅在新 commit 中删除文件根本没用——Git 历史是不可变累加的，任何人只要点开昨天那次 commit 记录或 `git log -p` 就能把原密码看得一清二楚！必须先立刻作废轮换全部暴露密钥，再清理历史并加固仓库！',
    explanation: '标准四步应急响应：1）**第 0 秒止血——作废与轮换（Revoke & Rotate）**：立即去数据库和第三方平台重置密码、吊销旧 API Key，这是唯一真正让泄露数据失效的动作；2）**本地脱敏隔离**：把 `.env` 加入 `.gitignore`，`git rm --cached .env` 保留本地开发文件但停追踪，补一份脱敏 `.env.example`；3）**清洗公共仓库历史**：使用 `git filter-repo --invert-paths --path .env`（现代官方推荐替代老旧 `filter-branch`）从所有历史提交树彻底擦除 `.env` 并强推覆盖，必要时联系 GitHub 清缓存；4）**复盘防线**：加装本地 pre-commit 密钥扫描与 GitHub Push Protection。',
    objective: '掌握凭据泄露后的正确第一优先级认知（轮换优先于删历史）与清洗工具链',
    scenario: '真实生产及公开作品集高危安全事件应急响应演练。',
    interviewQuestion: '为什么哪怕你用 `git filter-repo` 把仓库历史擦洗得一干二净并强推了，第一步的“吊销旧密钥”依然绝对不能省？（因为 GitHub 公共事件流在推送后几秒内就已被无数爬虫和镜像站点缓存抓走了！）',
    source: SOURCES.GITHUB_SKILLS,
  },
  {
    id: 'GIT-144', module: 'Git', topic: 'reset', type: '场景分析题', difficulty: '基础应用', studyDate: '12月29日',
    title: '场景分析：用错了撤销命令——为什么大家对 git reset --hard 谈虎色变？',
    prompt: '在团队里经常听到老工程师提醒新手：“用 `git reset --hard` 之前先深呼吸三秒！” 请结合工作区未提交代码、暂存区以及团队共享分支三个角度，分析哪些情况用 `reset --hard` 会造成不可逆惨剧，分别该用什么安全替代命令？',
    answer: '`reset --hard` 是唯一同时暴力覆写指针、暂存区和工作区磁盘的命令：对未提交的新修改它连 reflog 都救不回来；对已推送分支它会强迫改写共享历史。',
    explanation: '三大安全替代规则：1）只想反悔“本地工作区”某个写坏的已追踪文件 -> 用局部的 `git restore <file>`（甚至先 `git stash` 留底更稳）；2）只是想“重整本地还没 push 的最近提交”，不想丢代码改动 -> 用 `git reset --soft HEAD~1` 或 `git reset HEAD~1`（`--mixed`）；3）如果那个提交**已经推上了团队共有分支** -> 绝对不能用 `reset`，必须用向前新增抵消提交的 `git revert <commit>`！',
    objective: '建立安全使用 Git 破坏性命令的敬畏心与精确降级替代策略',
    scenario: '日常消除“手抖 `reset --hard` 丢掉一上午未提交代码”悲剧。',
    interviewQuestion: '如果我正准备尝试一个冒险的大重置或大合并，用哪条 1 秒命令能给当前未提交的工作区留个保险快照？（`git stash push -u -m "safety backup"`）',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-145', module: 'Git', topic: 'push / pull / fetch', type: '场景分析题', difficulty: '基础应用', studyDate: '12月29日',
    title: '场景分析：为什么拉代码前建议先 git fetch 或配置 pull --rebase，而非直接无脑 git pull？',
    prompt: '很多初学者每天上班第一件事就是敲 `git pull`，经常不知不觉在个人开发分支里生成一堆莫名其妙的 `"Merge branch \'feat/x\' of github.com:... into feat/x"` 提交，甚至不小心把刚改到一半的工作区搞出一堆冲突不知所措。请分析无脑 `git pull` 的弊端与更专业的拉取习惯。',
    answer: '默认 `git pull` 等于盲盒式 `fetch + merge`，既不提前看远程到底改了啥，又会在本地和远程分叉时自动产生毫无价值的同分支自我合并气泡节点。',
    explanation: '专业协作习惯：1）如果工作区还有未提交改动，先 `git stash -u` 收整洁（或至少确认干净）；2）想看远程变化先敲无副作用的 `git fetch` + `git log HEAD..origin/main --oneline` 心里有数；3）拉取同步优先使用 `git pull --rebase`（可设 `pull.rebase true` 默认，或 `pull.ff only` 防主干意外产生分叉合并气泡），确保历史干净可读且问题早发现早处理。',
    objective: '培养“先知情（fetch/status）再有序同步（pull --rebase / --ff-only）”的协同习惯',
    scenario: '多端切换开发（如公司电脑与家里 Windows 电脑同步同一个个人仓库）时保持提交链条清晰。',
    interviewQuestion: '如果你白天在公司推了代码到 `main`，晚上回家在家里电脑没先拉代码也往 `main` 提交了一个新 commit，这时候回家电脑上执行 `git pull --rebase` 会怎样？（直接把你在家里做的那个 commit 顺畅接在公司推的最新 `main` 后面，形成完美单线，丝毫不会出现多余的 Merge 泡泡！）',
    source: SOURCES.GIT_DOCS,
  },
  {
    id: 'GIT-146', module: 'Git', topic: 'GitHub 协作', type: '场景分析题', difficulty: '基础应用', studyDate: '12月31日',
    title: '场景分析：一个 2000 行改动的巨型 PR vs 拆分成 4 个小 PR，工程体验差在哪里？',
    prompt: '某开发者在本地分支憋了两周大招，一口气改了 38 个文件、净增 2000 多行代码（同时混了字段模型重构、文件原子工具升级、CSV 导入导出、还有全套文档和单元测试），然后一次性推上 GitHub 发了一个超大 PR 请求同事评审。请从代码审查质量、合并冲突风险与回滚难度分析为什么团队强烈反对“巨型 PR”。',
    answer: '人类对超过 300~400 行的代码审查注意力急剧下降，巨型 PR 等于“强制同事点 LGTM 闭眼通过”，同时大幅放大合入冲突概率与线上故障定位/回滚半径。',
    explanation: '小步 PR 拆分之道：1）**分层增量合入**：PR #1 先升级 `utils/file_handler.py` 原子存储与单测（150 行）；PR #2 再加 `Product` 校验和自定义异常（200 行）；PR #3 再接入 CSV 导入导出（250 行）；2）每个小 PR 都能独立跑通全部 `pytest` 保持 `main` 始终可运行；3）每个 PR 10 分钟就能认真看完、发现真实隐患、几乎零冲突、万一出事 `git revert` 半径极小！',
    objective: '掌握将大需求拆分成可独立验收小步 PR 的工程拆分意识',
    scenario: '后续入职参与实际项目或做较大功能迭代时的 PR 管理准则。',
    interviewQuestion: '有时候 PR #2 强依赖还没被审核合入的 PR #1（Stacked PRs），本地还没法等 PR #1 合了再写 PR #2，通常怎么基于 PR #1 的分支继续开发并在 #1 合入后顺利变基到 `main`？',
    source: SOURCES.GITHUB_SKILLS,
  },
  {
    id: 'GIT-147', module: 'Git', topic: '密钥和敏感文件保护', type: '场景分析题', difficulty: '基础应用', studyDate: '12月31日',
    title: '场景分析：为什么在本地开发用 .env + .env.example，而 CI/生产环境用平台环境变量注入？',
    prompt: '当准备把 `Inventory_Manager_test` 未来升级部署到云服务器或容器（Docker / AI Studio / GitHub Actions）时，既然 `.env` 被 `.gitignore` 忽略不进仓库，那代码推到服务器或别人克隆下来后，程序怎么拿到配置而不崩溃呢？',
    answer: '遵循“12-Factor App 配置与代码分离”原则：代码仓库只提供无秘密的 `.env.example` 说明所需变量名；本地靠被忽略的 `.env` 加载；云平台/Docker/CI 通过控制台 Secrets 注入真实环境变量。',
    explanation: '全环境无缝跑通方式：1）本地 Windows 开发：`cp .env.example .env` 填好个人开发值，Python 用 `python-dotenv`（或读取 `os.getenv`）读取；2）同事克隆运行：看到 `.env.example` 一目了然需要配哪些 key（以及默认值说明）；3）生产服务器/Docker/CI：根本不需要在代码目录里放 `.env` 文件，直接由运维平台（Docker `-e`、GitHub Secrets、云托管环境变量面板）在进程启动时安全注入内存环境变量，实现一套干净代码走遍所有环境零改动！',
    objective: '贯通本地开发、仓库协同与云端部署三阶段环境变量配置哲学',
    scenario: '结合招聘 JD 中的 Docker/Linux/FastAPI 部署能力理解环境配置标准化。',
    interviewQuestion: '如果使用了 `python-dotenv` 的 `load_dotenv()`，当服务器系统环境变量里已经配了 `PORT=8080`，而误留在磁盘上的 `.env` 里写着 `PORT=3000`，默认 `load_dotenv()` 会覆盖掉系统注入的环境变量吗？（默认 `override=False`，安全地优先尊重系统环境变量！）',
    source: SOURCES.GITHUB_SKILLS,
  },

  // === 面试口述题 (3) ===
  {
    id: 'GIT-148', module: 'Git', topic: 'reset', type: '面试口述题', difficulty: '面试实战', studyDate: '12月30日',
    title: '面试口述：git reset 和 git revert 有什么区别？reset 的三种参数怎么选？',
    prompt: '面试官提问：“代码提交错了想撤销，什么时候用 `git reset`，什么时候用 `git revert`？`reset` 的 `--soft`、`--mixed` 和 `--hard` 又分别会怎么处理你的代码？”',
    answer: '`reset` 向后回退分支指针并重写局部历史，仅限**尚未推送到公共分支**的本地提交；`revert` 向前新增一条反向抵消提交，不改写历史，专用于**已推送共享分支**的安全回滚。`reset` 三模式依次递进影响：只改指针（`--soft`，留暂存区）-> 重置暂存区（`--mixed` 默认，留工作区）-> 连工作区一起覆盖（`--hard`）。',
    explanation: '结构清晰先定性安全边界（是否已推公共远程），再精准展开三档作用范围，最后顺带一句 `reflog` 保命兜底非常加分。',
    objective: '全面准确作答 Git 后悔药体系核心必考面试题',
    scenario: '后端开发岗位 Git 实操能力核心考察题。',
    interviewQuestion: '追问：如果不小心用 `git reset --hard` 把一个已经提交过的本地功能抹掉了，还能救回来吗？具体怎么救？',
    source: SOURCES.GIT_DOCS,
    interviewRubric: {
      structure: ['1. 核心定位与使用边界（未推送用 reset，已推送公共分支必用 revert）', '2. reset 三档参数（--soft / --mixed / --hard）对三区的精确影响', '3. 特殊情况补充（revert 合并提交需 -m 1，误 hard reset 用 reflog 恢复）'],
      keyPoints: [
        '`git reset` 是“倒车抹除”：把当前分支指针直接往回挪，会改写提交历史，所以绝对不能用在已推到团队共享分支的提交上（否则同事拉推全乱套）',
        '`git revert` 是“向前对冲”：不改旧提交，而是计算目标提交的反向补丁生成一条新提交追加到最前面，安全可追溯，适合公共分支回滚（若是合并提交需加 `-m 1`）',
        '`--soft`：仅移动指针，改动完好留在暂存区（适合重新合并整理提交）',
        '`--mixed`（默认）：移动指针 + 清空暂存区，改动保留在工作区未暂存（适合拆开挑选重新 add）',
        '`--hard`：移动指针 + 清空暂存区 + 强制覆盖工作区（危险操作，但对已提交过的内容可通过本地 `git reflog` 找回）'
      ],
      commonMistakes: [
        '记不清 `--soft` 和 `--mixed` 改动各自留在了暂存区还是工作区',
        '以为已推送到公共分支也可以用 `reset --hard` 再 `push -f` 随便撤回'
      ],
      sampleAnswer: '`git reset` 和 `git revert` 最大的分水岭在于**“提交是否已经推送到多人共享的公共分支”**。如果只是我本地还没推（或者仅自己独占分支），可以用 `git reset` 把分支指针往回退；但如果已经推上团队共享的 `main` 或 `dev` 分支，绝对不能用 `reset` 改写历史，而必须用 `git revert`——它不会删任何旧提交，而是专门生成一条反向抵消改动的新提交往前追加，这样所有拉过代码的队友都能安全同步（顺便如果 revert 的是一个 Merge Commit 记得要加 `-m 1` 指定主线）。至于 `reset` 的三个参数，就是逐层往外清理三区：`--soft` 最温柔，只把指针退回去，代码改动都好好留在暂存区，我经常用来把刚提交的几笔碎提交揉成一笔重新 commit；不加参数默认是 `--mixed`，它会多清空一层暂存区，把改动退回到工作区未暂存状态；而 `--hard` 最狠，连工作区一起强制还原覆盖，敲之前必须先 `git status` 确认没有未保存的心血，万一真退错了已提交内容，赶紧用 `git reflog` 还能找回旧哈希救回来。'
    }
  },
  {
    id: 'GIT-149', module: 'Git', topic: 'push / pull / fetch', type: '面试口述题', difficulty: '面试实战', studyDate: '12月30日',
    title: '面试口述：git fetch 和 git pull 的区别是什么？为什么推送代码时有时会报错 non-fast-forward 被拒绝？',
    prompt: '面试官提问：“请解释 `git fetch` 和 `git pull` 的区别；如果团队协作时你本地提交完准备 `git push`，结果被远程拒绝（non-fast-forward / fetch first），这是什么原因，应该怎么安全处理？”',
    answer: '`git fetch` 仅安全拉取远端更新到本地远程追踪分支（如 `origin/main`），不改动当前分支和工作区；`git pull` 等价于 `fetch` 后立刻执行 `merge`（或 `--rebase`）。`push` 被拒说明在你开发期间远程已有新提交导致分叉，需先 `fetch` / `pull --rebase` 融合消解冲突并跑通测试再 `push`。',
    explanation: '重点说清楚远端追踪分支 `origin/main` 的桥梁概念，并坚决反对直接敲 `git push -f` 覆盖别人代码。',
    objective: '理清分布式远程协同状态同步原理，展现安全团队协作素养',
    scenario: 'Git 协作日常排障与远程机制面试必考题。',
    interviewQuestion: '追问：在自己单独的特性分支变基后需要强推时，用什么参数比 `-f` 更安全？',
    source: SOURCES.GIT_DOCS,
    interviewRubric: {
      structure: ['1. fetch 与 pull 的本质区别（是否自动合并修改工作区）', '2. push rejected (non-fast-forward) 的发生原因（本地与远程历史分叉）', '3. 标准安全处理流程（绝不盲目 -f 强推，先 pull --rebase 消解冲突再测再推）'],
      keyPoints: [
        '`git fetch` 是只读安全的同步：仅从远程仓库下载最新提交，更新本地对应的远程追踪指针（如 `origin/main`），绝不动你当前所在分支和工作区代码，方便先用 `git diff` / `git log` 查看差异',
        '`git pull` 是组合指令：`git fetch` + 自动 `git merge`（如果配了 `--rebase` 则是 `fetch` + `rebase`），会直接把远程变动合并进当前分支',
        'push 报 `non-fast-forward` / `fetch first` 说明：从你上次拉取后，远程分支已经被同事合入了新提交，你本地与远程从共同祖先分叉了，Git 出于保护拒绝让你覆盖掉远程新增提交',
        '正确解法：先 `git fetch` 看一眼变化，或 `git pull --rebase` 把自己本地提交变基接在远程最新顶端（有冲突先解决并跑通 `pytest`），再正常 `git push`'
      ],
      commonMistakes: [
        '遇到 push 被拒绝就教人加 `-f` 强推上去把队友工作覆盖没了',
        '不知道 `origin/main` 其实也是存在本地的一个只读远程追踪指针'
      ],
      sampleAnswer: '`git fetch` 和 `git pull` 的核心区别在于“拉下来之后动不动当前分支”。`git fetch` 非常安全克制，它只联网把远程仓库的最新提交拉回本地，更新 `origin/main` 这种远程追踪分支指针，完全不动你当前正在工作的分支和硬盘文件，方便你先用 `git log` 或 `git diff` 看看队友改了什么；而 `git pull` 相当于是 `git fetch` 加上立刻自动 `git merge`（或者配合 `--rebase` 自动变基）把更新合进当前分支。当 `git push` 报错 `non-fast-forward` 被拒绝时，原因很简单：说明在你提交期间，远程分支已经有人先一步推送了新提交，导致你本地和远程出现了分叉，Git 为了不让你把别人的新提交冲掉，直接拦截了推送。此时千万不能图省事加 `-f` 强推，而应该先跑 `git pull --rebase`（或先 `fetch` 看看再 `rebase`/`merge`）把远程新提交同步下来、在本地解决好潜在冲突并重跑测试通过，变成领先于远程的合法状态后再正常 `git push`。'
    }
  },
  {
    id: 'GIT-150', module: 'Git', topic: '密钥和敏感文件保护', type: '面试口述题', difficulty: '面试实战', studyDate: '12月31日',
    title: '面试口述：如果在项目中发现把真实 API Key 或密码提交并推送到 GitHub 了，怎么应急处理以及平时怎么预防？',
    prompt: '面试官提问：“后端项目最忌讳把数据库密码或 API Key 推到 Git 仓库里。假如你发现自己或者同事不小心把含真实密钥的配置文件推上去了，应该按什么顺序处理？平时在工程上怎么做预防？”',
    answer: '核心应急顺序：**第一时间吊销/轮换暴露的密钥**（比删历史更紧急），接着把敏感文件移出追踪并加入 `.gitignore`，再用 `git filter-repo` 等清洗历史与强推；平时坚持环境变量 + `.env`（忽略）+ `.env.example`（模板）+ pre-commit / 平台 Secret Scanning 多层防御。',
    explanation: '考察工程师的线上安全事故应急意识——第一时间知道“历史已经被人爬走，换钥匙才是根本止损”，再谈工具清理和流程预防。',
    objective: '展示满分的安全敏感度、事故应急优先级判断与自动化防线思维',
    scenario: '求职面试安全素养与工程规范压轴考察题。',
    interviewQuestion: '追问：除了密码和 API Key，你在做代码开源或把业务数据放进 `tests/` 做样例时，还需要注意什么敏感数据合规？（用户个人隐私 PII 脱敏！）',
    source: SOURCES.GITHUB_SKILLS,
    interviewRubric: {
      structure: ['1. 应急第一优先级：立刻轮换/吊销泄露密钥（绝不等清理历史）', '2. 第二步清理：解除当前追踪并彻底洗净仓库历史提交（filter-repo）', '3. 平时四层预防体系（配置隔离、忽略模板、本地拦截、云端扫描）'],
      keyPoints: [
        '最高优先级永远是**立刻作废并重新生成新密钥/改密**：一旦推上公开或半公开 Git，爬虫几秒内就能抓走，只做后续删除 commit 甚至清历史都无法阻止已抓走的旧密钥被盗刷',
        '当前仓库修复：将敏感文件写入 `.gitignore`，用 `git rm --cached` 移除追踪，并确认所有历史代码不再硬编码（包括 `os.getenv` 的默认值里也绝不能写死真密钥！）',
        '彻底清理历史：使用官方推荐的 `git filter-repo`（如 `--invert-paths --path .env` 或替换字符串）抹去所有历史树上的泄露记录并通知协作者重新同步',
        '日常多层预防：配置严格与代码分离（本地 `.env` 被 `.gitignore` 屏蔽，仓库仅留 `.env.example`，线上由环境/Secrets 面板注入）；提交前用 `git diff --staged` 核查，并接入 pre-commit 密钥检测 hook 与 GitHub Push Protection'
      ],
      commonMistakes: [
        '只回答“我马上新建一个 commit 把那行删掉再 push”——完全没意识到旧 commit 历史里密码仍全透明',
        '先花半小时研究怎么清 Git 历史，却忘了第一时间先去控制台把旧 Key 吊销'
      ],
      sampleAnswer: '一旦发现真实密钥或密码已经被推送到 Git 仓库，我绝对不会只做一个“删掉密钥的新 commit”，因为 Git 历史会永远留着那个旧提交，而且公开仓库几秒钟就会被自动扫描爬虫抓走。我的应急顺序非常明确：第一步、**立刻去对应服务或数据库控制台吊销并轮换新密钥**，这是唯一真正止损的动作，不能等清完历史才换；第二步、补好 `.gitignore` 并用 `git rm --cached` 解除追踪，同时排查代码里有没有像 `os.getenv(..., "硬编码真密钥")` 这种隐蔽残留；第三步、用官方推荐的 `git filter-repo` 工具从整个历史提交对象树里彻底擦除含密钥的文件或片段，强推更新并同步团队成员重新拉取（若已在公开平台存在缓存还要联系平台清理）。平时预防上我会做四层防护：环境变量配置与代码完全分离，本地 `.env` 进 `.gitignore` 只留脱敏 `.env.example` 模板，提交前习惯看一遍 `git diff --staged`，并搭配本地 pre-commit 密钥规则检查与 GitHub 的 Secret Scanning Push Protection 做最后拦截。'
    }
  }
]);
