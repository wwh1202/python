import { buildBatch, SOURCES } from './schema';

export const http05 = buildBatch([
  // === 单选题 (12) ===
  {
    id: 'HTTP-201', module: 'HTTP', topic: 'Session', type: '单选题', difficulty: '入门', studyDate: '12月26日',
    title: 'requests.Session() 的两大核心价值：Cookie 持久与连接池复用',
    prompt: '相比每次都零散调用 `requests.get()` / `requests.post()`，在一个批量调用同一域名 200 次的同步任务中使用 `with requests.Session() as session:` 带来的两大核心好处是？',
    opts: [
      '自动变成异步非阻塞协程，速度提升 200 倍',
      '1）**复用底层 TCP 连接池与 TLS 会话**（基于 `Keep-Alive` 省去 199 次三次握手与 TLS 握手）；2）**跨请求自动保存并回传 Cookies 与公共默认 `headers`**（如 `Authorization`、`User-Agent`）',
      '自动把 JSON 转成 SQL 写入本地数据库',
      '自动绕过服务端的所有 401 鉴权检查'
    ],
    answer: 'B',
    explanation: '单次 `requests.get()` 底层其实也是临时建一个 `Session`、发完一次就立刻拆掉关闭连接池！因此循环调同一主机时改用 `with requests.Session() as s:` 能显著压低延迟和系统 `TIME_WAIT` 端口耗尽风险，同时优雅共享默认头与登录 CookieJar。',
    objective: '掌握 requests.Session 的连接池 Keep-Alive 复用与会话 Cookie/默认头共享机制',
    scenario: '向同一个后端 API 批量查询/推送 200 条商品和订单数据。',
    interviewQuestion: '为什么推荐用 **`with requests.Session() as s:`** 上下文管理器，而不只是直接 `s = requests.Session()` 用完不管？（`with` 退出作用域时会自动调用 `s.close()` 彻底释放底层连接池里占用着的 socket 文件描述符！）',
    source: SOURCES.REQUESTS,
  },
  {
    id: 'HTTP-202', module: 'HTTP', topic: 'Session', type: '单选题', difficulty: '基础应用', studyDate: '12月26日',
    title: 'Session 全局默认头 vs 单次请求头的合并覆盖与坑点',
    prompt: '若创建了 `s = requests.Session()` 并设了 `s.headers.update({"Authorization": "Bearer A", "X-Client": "sync"})`，然后调用 `s.get(url, headers={"X-Trace": "t1"}, timeout=5)`，此时最终发出的请求头里包含什么？如果想在某个特殊公开请求里**临时删掉** Session 上设的 `Authorization` 怎么办？',
    opts: [
      '单次传 `headers=` 会把 `s.headers` 全部清空覆盖，只剩 `X-Trace`',
      '两层字典会**合并**（最终同时包含 `Authorization`、`X-Client` 和 `X-Trace`，同名键以单次为准）；若想临时剔除某默认头，只需在单次 `headers` 中把该键设为 **`None`**（如 `headers={"Authorization": None}`）！',
      '必须重新新建一个 Session 才能去掉默认头',
      '单次传入 `headers={"Authorization": ""}` 就会自动删除该请求头行'
    ],
    answer: 'B',
    explanation: '这是 `requests` 官方专门设计的精细合并规则：方法级 `headers` 与会话级 `session.headers` 合并（方法级覆盖同名键）；要想对**某一次**请求彻底去掉某个公共头不发送，在该次 `headers` 参数中传 `{"Authorization": None}` 即可删除！传空串 `""` 只会发一个值为空的头行 `Authorization: `。',
    objective: '掌握 Session headers 合并规则及用 None 临时移除单个默认头的技巧',
    scenario: '同一个 `InventoryApiClient` Session 里大部分请求带内部 Token，唯独某一次请求第三方公网 OSS 预签名链接时不能泄露内部 `Authorization` 头！',
    interviewQuestion: '如果我在用 `Session` 往第三方重定向跳转外域（如从自己 API 302 跳到阿里云 OSS 下载文件），`requests` 会傻傻把我的内部 `Authorization` 头也一起发给阿里云 OSS 吗？（好问题！默认现代版本 `requests` 在跨主域名重定向时会主动剥离 `Authorization` 头防泄密，除非重定向仍处于同一主机域！）',
    source: SOURCES.REQUESTS,
  },
  {
    id: 'HTTP-203', module: 'HTTP', topic: 'Session', type: '单选题', difficulty: '进阶应用', studyDate: '12月26日',
    title: 'requests.Session 是绝对线程安全的吗？多线程并发下的最佳实践',
    prompt: '当你想用 `concurrent.futures.ThreadPoolExecutor(max_workers=8)` 开启 8 个线程并发请求外部接口时，把**同一个**全局 `session = requests.Session()` 直接丢给 8 个线程同时跑，存在什么官方提示的隐患？正确方案是什么？',
    opts: [
      '`requests.Session` 完全是 100% 线程安全的，CookieJar 和 Adapter 都有全局锁随便共享',
      '`requests.Session` **并非完全线程安全**（尤其是修改 `cookies` CookieJar、内部适配器状态或动态写 `headers` 时存在竞态风险）；并发安全做法是使用 **`threading.local()` 为每个工作线程分配各自独立持有的 `Session`**（既享单线程内连接池复用，又零锁零线程竞争）！',
      '多线程下只能用 `requests.get()`，绝对不能使用任何 `Session`',
      'Python 有 GIL 所以多线程永远不会有竞态条件'
    ],
    answer: 'B',
    explanation: 'Requests 社区与官方 issue 长期明确指出：`Session` 对象跨多线程共享不保证严格线程安全（CookieJar 等内部可变状态在无保护并发下可能出竞争）。在 `ThreadPoolExecutor` 中结合 `threading.local()` 实现“**每线程一个复用 Session**”是既保连接池高性能又绝对线程安全的经典方案！',
    objective: '了解 requests.Session 非线程安全边界与 threading.local() 每线程复用方案',
    scenario: '用线程池批量并行同步几十页商品详情接口时避免偶发线程安全异常。',
    interviewQuestion: '为什么刚才选项 D 说“Python 有 GIL 所以多线程永远不会有竞态条件”是错的？（GIL 只保证单条字节码不崩溃，两行以上读取-修改-写回或 C/Python 混合逻辑在任意字节码间隙都会被切换抢占，照样出现数据错乱！）',
    source: SOURCES.REQUESTS,
  },
  {
    id: 'HTTP-204', module: 'HTTP', topic: 'Session', type: '单选题', difficulty: '基础应用', studyDate: '12月26日',
    title: '为 Session 挂载 urllib3 Retry 与 HTTPAdapter 配置连接池与自动重试',
    prompt: '在工程化 `requests.Session()` 中，我们经常看到如下代码：\n```python\nadapter = HTTPAdapter(pool_connections=10, pool_maxsize=20, max_retries=retry_cfg)\nsession.mount("https://", adapter)\n```\n其中 `pool_maxsize=20` 与 `Retry(allowed_methods=..., status_forcelist=...)` 各自在配置什么？',
    opts: [
      '`pool_maxsize=20` 限制每秒最多发 20 个请求',
      '`pool_maxsize=20` 设置每个主机保留在连接池里复用的最大连接数（默认只有 10，高并发线程池不够用会丢弃连接）；`Retry` 配置自动按退避策略重试幂等方法与指定瞬态错误状态码（如 `[429, 502, 503, 504]`）',
      '`session.mount` 会把远程服务器磁盘挂载到本机',
      '`allowed_methods` 用来限制服务器允许的方法'
    ],
    answer: 'B',
    explanation: '`HTTPAdapter` 是 `requests` 底层管理 `urllib3` 连接池的桥梁。默认 `pool_maxsize=10`；如果某客户端配置 30 并发却不调大 `pool_maxsize`，就会不断在日志收到 `Connection pool is full, discarding connection` 警告并退化成频建频拆！而 `urllib3.util.retry.Retry` 可以声明式配置 `total`、`backoff_factor`、`status_forcelist`、`allowed_methods` 与 `respect_retry_after_header=True`。',
    objective: '掌握 HTTPAdapter 连接池参数（pool_maxsize）与 urllib3 Retry 挂载方法',
    scenario: '构建工业级企业微服务 SDK 时统一配置连接池大小与底层网络重传策略。',
    interviewQuestion: '如果使用 `urllib3.util.retry.Retry(total=3, status_forcelist=[500, 502, 503], allowed_methods=["GET", "PUT"])`，为什么默认 `allowed_methods` **刻意不包含 `POST`**？（原因正是 HTTP `POST` 非幂等！`urllib3` 默认保守策略绝不对 `POST` 自动重发，以免造成重复创建订单！）',
    source: SOURCES.REQUESTS,
  },
  {
    id: 'HTTP-205', module: 'HTTP', topic: '文件上传与下载', type: '单选题', difficulty: '基础应用', studyDate: '12月26日',
    title: '使用 requests 上传文件（multipart/form-data）时的两大常见禁忌',
    prompt: '使用 `requests.post(url, files={"file": f}, timeout=30)` 上传本地一个商品报价 CSV 文件或 PNG 图片时，下列哪种写法是**完全正确**的？',
    opts: [
      '以普通文本模式打开 `open("data.csv", "r")` 并手动在 headers 里写死 `headers={"Content-Type": "multipart/form-data"}`',
      '以**二进制模式 `"rb"`** 打开文件（使用 `with open(..., "rb") as f:`），传给 `files={"file": ("data.csv", f, "text/csv")}`，且**绝对不要手动写死 `Content-Type: multipart/form-data`**（让 `requests` 自动生成带 `boundary=...` 分隔符的完整头！）',
      '把文件内容读出来放进 `params=` 参数里',
      '传 `json={"file": open("data.csv", "rb")}`'
    ],
    answer: 'B',
    explanation: '两大超级经典爆坑：1）**必须用 `"rb"` 二进制打开**：`requests` 用二进制长度计算 `Content-Length`，用 `"r"` 文本模式打开在 Windows 下读换行符会转换破坏字节导致长度报错！2）**千万别自己瞎写 `headers={"Content-Type": "multipart/form-data"}`**：因为服务器解析 multipart 必须依靠头部里紧跟着的 `; boundary=----WebKitFormBoundary...`，一旦你手写覆盖掉了 `requests` 自动生成的 boundary，后端瞬间彻底解析失败报 400！',
    objective: '牢记文件上传两原则：“rb”二进制打开 + 绝不手写覆盖带 boundary 的 Content-Type',
    scenario: '向后端图片/CSV 批量导入接口上传商品主图或盘点表格。',
    interviewQuestion: '如果想在一次 `multipart/form-data` 上传请求里，**除了上传文件**还要顺便带两个普通表单字段（如 `category="office"`, `operator="alice"`），应该传什么参数配合 `files=`？（同时传入 `data={"category": "office", "operator": "alice"}` 和 `files={...}`，`requests` 会自动把它们一起打包成同一个 multipart 报文的多个 part！）',
    source: SOURCES.REQUESTS,
  },
  {
    id: 'HTTP-206', module: 'HTTP', topic: '文件上传与下载', type: '单选题', difficulty: '基础应用', studyDate: '12月26日',
    title: '用 stream=True + iter_content 分块流式下载大文件的规范写法',
    prompt: '要从远程下载一个 500MB 的历史订单备份 ZIP 包保存到本地磁盘，为了防止内存瞬间吃满 OOM 并避免中途网络断开留下看似完整实则残缺的坏文件，最标准的写法是？',
    opts: [
      '`Path("backup.zip").write_bytes(requests.get(url, timeout=30).content)`',
      '使用 `with requests.get(url, stream=True, timeout=(3, 15)) as r:`，先 `r.raise_for_status()`，再通过 `r.iter_content(chunk_size=65536)` 循环边收边写入临时文件 `backup.zip.tmp`，全部写完校验无误后再原子重命名为 `backup.zip`',
      '用 `r.iter_lines()` 按行读取 ZIP 包',
      '先调 `r.text` 再编码写入'
    ],
    answer: 'B',
    explanation: '三重安全防线：1）`with requests.get(..., stream=True)` 既避免一次性读入 500MB 内存，又确保无论中途成败都能安全释放连接；2）`.iter_content(chunk_size=65536)` 按块边收边落盘；3）先写 `.tmp` 临时文件最后 `os.replace` 重命名，防止下载到一半断网留下残废的半截正式文件！',
    objective: '掌握 stream=True + with 上下文 + iter_content + 临时文件原子落盘的大文件下载最佳实践',
    scenario: '在 `Inventory_Manager_test` 中增加“从远端下载备份包或供应商大目录压缩包”的安全下载功能。',
    interviewQuestion: '如果下载接口返回的响应体正好经过了 `Content-Encoding: gzip` 压缩，`r.iter_content(chunk_size=8192)` 和 `r.raw.read(8192)` 哪个会自动帮你解压、哪个拿到的还是未解压的原始压缩流？（`r.iter_content(..., decode_unicode=False)` 默认自动透明解压传输压缩流，非常方便；而 `r.raw` 默认不会自动解压，极易踩坑！）',
    source: SOURCES.REQUESTS,
  },
  {
    id: 'HTTP-207', module: 'HTTP', topic: 'Python requests', type: '单选题', difficulty: '基础应用', studyDate: '12月30日',
    title: '结合 Inventory_Manager_test：外部商品同步落地前的校验与原子保存顺序',
    prompt: '在 `12月30日` 的端到端集成任务中，你用 `requests` 从外部价格接口拉取了一批更新后的商品 JSON 数据，准备合并写入本地 `data/products.json`。以下哪种数据落盘流程才是唯一防损坏的工程正道？',
    opts: [
      '拿到 `resp.text` 不管是不是有效数据，直接 `"w"` 覆盖写进 `data/products.json`',
      '1）校验状态码并 `resp.json()`；2）用商品数据校验函数清洗过滤合法条目（拒绝负价格/负库存/缺 SKU）；3）在内存中与现有商品安全合并并生成快照副本；4）使用**写临时文件 + `flush/fsync` + `os.replace`** 原子保存机制更新 `data/products.json`，并把失败脏条目写日志告警',
      '用 `"a"` 模式直接追加到 `products.json` 末尾',
      '先清空删除旧的 `products.json` 再发起 HTTP 请求'
    ],
    answer: 'B',
    explanation: '这条流水线把过去两周学的 Python（数据校验、异常防护、JSON 序列化、原子文件写入、`logging`）与 HTTP（`requests` 超时、状态校验、安全解析）完美融合在一起！先网络校验清洗再原子替换，永远保证哪怕中途断网或对方返回脏数据，本地核心库存文件也纹丝不动绝不损坏！',
    objective: '贯通“网络拉取 -> 校验清洗 -> 异常隔离 -> 原子落盘”全链路后端工程思想',
    scenario: '`12月30日` `Inventory_Manager_test` 综合联调核心架构设计。',
    interviewQuestion: '为什么绝对不要像选项 D 那样“先删或先清空本地旧 `products.json` 再去请求外部 API”？（一旦外部 API 超时、返回 500 或断网，本地仅存的商品历史数据也顺带全部灰飞烟灭了！）',
    source: SOURCES.PY_JSON,
  },
  {
    id: 'HTTP-208', module: 'HTTP', topic: 'Python requests', type: '单选题', difficulty: '基础应用', studyDate: '12月30日',
    title: '用 pytest 测试调用外部 requests API 的代码时为什么不能直接请求真实外网？',
    prompt: '为 `Inventory_Manager_test` 中负责调用外部汇率/商品接口的函数编写 `pytest` 自动化测试时，最核心的原则与工具组合是？',
    opts: [
      '直接连真实外网测试，外网挂了测试就跟着挂掉算了',
      '单元测试与 CI 测试**绝不能依赖不稳定的真实公网服务器**；应使用 `pytest` 内置 **`monkeypatch`**（或 `unittest.mock.patch` / `responses` 库）把 `requests.get` / `session.get` 替换成受控模拟响应对象，或用构造依赖注入假客户端同时覆盖正常 `200`、异常 `404`/`500` 与 `Timeout` 分支！',
      '把联网代码全部删掉注释掉，只测不需要网络的部分',
      '在测试代码里写 `time.sleep(60)` 等真实外网'
    ],
    answer: 'B',
    explanation: '依赖真实公网的测试既慢又极其脆弱（断网、限流、对方改数据就假报警失败），而且测不出很难人为触发的 `ReadTimeout` 和 `502 HTML` 错误分支！用 `monkeypatch` 或依赖注入模拟，10 毫秒内 100% 确定性测遍所有异常路径。',
    objective: '掌握测试 HTTP 客户端代码时用 monkeypatch / Mock / 依赖注入隔离外部网络的工程铁律',
    scenario: '`tests/` 目录下补充集成外部 HTTP 同步模块的自动化 pytest 用例。',
    interviewQuestion: '使用 `monkeypatch.setattr` 打补丁模拟 `requests.get` 时，容易掉进哪个作用域路径大坑？（假设 `sync.py` 顶部写了 `from requests import get`，测试里去 patch `requests.get` 往往拦不住，必须 patch **`sync.get`**——即“Patch where it is looked up, not where it is defined”！）',
    source: SOURCES.PYTEST,
  },
  {
    id: 'HTTP-209', module: 'HTTP', topic: '文件上传与下载', type: '单选题', difficulty: '基础应用', studyDate: '12月26日',
    title: '解析后端下载接口返回的 Content-Disposition 响应头安全提取文件名',
    prompt: '用 `requests` 请求文件导出接口时，服务端返回响应头 `Content-Disposition: attachment; filename="orders_2026.csv"`。如果不小心遇到恶意第三方返回的头是 `filename="../../.ssh/authorized_keys"`，提取并保存文件到本地目录 `downloads/` 时必须做哪道安全防线？',
    opts: [
      '直接拿字符串拼 `Path("downloads") / raw_filename` 保存',
      '仅取纯净基础文件名 **`Path(raw_filename).name`** 并做非法字符清洗，再通过 `(target_dir / safe_name).resolve().is_relative_to(target_dir.resolve())` 验证落盘路径死死锁在 `downloads/` 目录内部，严防 **目录穿越（Path Traversal）**！',
      '只把开头的 `/` 替换掉就够了',
      '直接信任任何 `Content-Disposition` 里的路径'
    ],
    answer: 'B',
    explanation: '永远不要信任外部 HTTP 响应头给的原始文件名！用 `Path(...).name` 剥离所有上级目录前缀并用 `.resolve().is_relative_to(...)` 二次校验绝对路径归属，彻底堵死任意文件覆盖漏洞。',
    objective: '防范解析远程 Content-Disposition 文件名时的目录穿越写入安全漏洞',
    scenario: '编写自动下载第三方对账单 CSV 到本地工作目录的脚本。',
    interviewQuestion: '如果遇到中文文件名编码标准格式 `Content-Disposition: attachment; filename*=UTF-8\'\'%E8%AE%A2%E5%8D%95.csv`，那串 `%E8%AE%A2%E5%8D%95` 怎么用 Python 标准库解码还原？（用 `urllib.parse.unquote(...)`！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-210', module: 'HTTP', topic: 'Session', type: '单选题', difficulty: '基础应用', studyDate: '12月26日',
    title: 'requests 请求链路中禁用系统环境代理与 .netrc 隐式干扰：session.trust_env',
    prompt: '很多开发者在 Windows 电脑开了全局代理软件，调试本地 `http://127.0.0.1:8000` FastAPI 接口时脚本莫名其妙报 `ProxyError` 或连不上本地端口。在 `requests.Session()` 中只需设置哪一行就能彻底无视系统 `HTTP_PROXY`/`HTTPS_PROXY` 和 `.netrc` 直连？',
    opts: [
      '`session.verify = False`',
      '`session.trust_env = False`',
      '`session.proxies = {"all": "direct"}`',
      '`session.allow_redirects = False`'
    ],
    answer: 'B',
    explanation: '非常实用的 Windows 排错技巧！本地开梯子/公司代理环境变量时，`requests` 默认 `trust_env=True` 会自动把流量全先甩去系统代理服务器（哪怕有时候代理没配置好 bypass `127.0.0.1`），加上 `session.trust_env = False` 即可干净直连不被任何环境环境变量劫持！',
    objective: '掌握 session.trust_env = False 排查 Windows 本地代理干扰与 .netrc 认证覆盖坑',
    scenario: 'Windows 本地运行脚本调用局域网或本机 127.0.0.1 接口莫名报 ProxyError 时秒解。',
    interviewQuestion: '除了设置 `session.trust_env = False`，在单次 `requests.get()` 调用里怎么等效忽略系统代理？（传入 `proxies={"http": None, "https": None}`，不过无法同时关掉 `.netrc` 读取，还是用 `Session` 配 `trust_env = False` 最彻底！）',
    source: SOURCES.REQUESTS,
  },
  {
    id: 'HTTP-211', module: 'HTTP', topic: 'Python requests', type: '单选题', difficulty: '基础应用', studyDate: '12月31日',
    title: '12月31日综合收官：从 Git 拉取 -> 本地编码校验 -> 接口通信 -> pytest 全绿的工程闭环',
    prompt: '在 `12月31日` 为你的 `Inventory_Manager_test` 交付一个“从供应商 HTTP 接口自动同步新商品并提交代码到 GitHub”的完整迭代需求，以下工程协作闭环顺序最专业规范的是？',
    opts: [
      '直接在 `main` 分支修改代码、不写测试直接强推上 GitHub',
      '1）`git switch -c feat/http-sync` 基于最新干净主干开特性分支；2）编写含超时/校验/安全异常/原子保存的同步模块；3）使用 `monkeypatch` 编写离线 `pytest` 测试覆盖正常与超时/404/脏数据分支并跑通全绿；4）`git status` / `git diff` 核查确保 `.gitignore` 屏蔽了 `.env`/临时文件与任何 Token；5）规范 `git commit` 并推送建 PR Review 合并',
      '先把 Token 硬编码进 `sync.py` 提交上去，等合并完再删掉最后一次 commit',
      '只在自己本地运行一次 `print` 看结果就说完成了'
    ],
    answer: 'B',
    explanation: '这就是 16 天作战计划想要为你铸造的完整后端工程师工作流：**分支隔离 -> 稳健代码与数据校验 -> 可靠 HTTP 通信与文件安全落盘 -> 离线自动化 pytest 保护网 -> 密钥零泄露 Git 规范提交**！',
    objective: '把 16 天学习的 Python、Git、HTTP 三大支柱凝练成可展示的真实项目工程闭环',
    scenario: '年末收官交付标准与面试讲述项目亮点的完整蓝图。',
    interviewQuestion: '为什么选项 C 说“先把 Token 硬编码提交上去，再新增一个 commit 删掉”依然属于重大安全泄露事故？（因为 Git 历史是永久完整保存的，那个旧 Commit 里的密钥依然赤裸裸躺在仓库历史里，任何人 `git log -p` 或用扫描器 1 秒就能挖出来！）',
    source: SOURCES.GITHUB_SKILLS,
  },
  {
    id: 'HTTP-212', module: 'HTTP', topic: '文件上传与下载', type: '单选题', difficulty: '基础应用', studyDate: '12月26日',
    title: '为什么上传超大文件时直接传 requests files={"file": open(..., "rb")} 通常不会一次性把大文件全读进内存？',
    prompt: '关于在 `requests` 中流式发送/上传较大文件体，下列理解最准确的是？',
    opts: [
      '`requests` 原生会在内存中把文件复制 3 份才开始发包',
      '当给 `files=` 传入打开的二进制文件对象（`open(path, "rb")`）时，一般文件仍需先构建 multipart 请求头 boundary 与读取分块，对于真正几百 MB 以上的超大直传文件（如 `PUT` 上传到云存储预签名 URL），直接传 `data=f`（打开的二进制文件句柄）给 `requests.put(presigned_url, data=f)` 即可流式读取边读边发不占满内存！',
      '只能先把文件 base64 编码放进 URL 里上传',
      '必须把文件拆成 1KB 一个的小文件再循环发'
    ],
    answer: 'B',
    explanation: '如果是超大文件做标准 `multipart/form-data` 上传，原生 `requests` 默认拼接整个 multipart 到内存（官方明确推荐此时搭配 **`requests-toolbelt` 的 `MultipartEncoder`** 流式分块生成 multipart 数据传给 `data=`）；而如果是云对象存储（OSS/S3）提供的 `PUT` 直传链接，直接传打开的二进制文件句柄 `data=f` 即可零内存膨胀流式上传！',
    objective: '了解普通 files= multipart 限制与超大文件 PUT data=file / MultipartEncoder 流式上传方案',
    scenario: '上传几百 MB 的数据库快照或大视频/压缩包到后端或对象存储。',
    interviewQuestion: '如果你用 `data=open("big.bin", "rb")` 流式上传文件，服务端是怎么提前知道总字节数 `Content-Length` 的？（`requests` 会自动通过 `os.fstat(f.fileno()).st_size` 探测磁盘文件总大小来填入 `Content-Length`！）',
    source: SOURCES.REQUESTS,
  },

  // === 多选题 (5) ===
  {
    id: 'HTTP-213', module: 'HTTP', topic: 'Session', type: '多选题', difficulty: '基础应用', studyDate: '12月26日',
    title: 'requests.Session 的核心功能与工程用法',
    prompt: '关于 `requests.Session()` 的作用和最佳实践，以下哪些描述是正确的？（多选）',
    opts: [
      '在同一台主机复用底层 HTTP/1.1 Keep-Alive 连接池，大幅减少高频请求时的 TCP 与 TLS 握手开销',
      '自动维护 CookieJar，一次登录收到 `Set-Cookie` 后，同会话后续合规请求会自动携带对应 Cookie',
      '通过 `session.headers.update(...)` 配置全会话公共请求头（如 `Authorization`、`User-Agent`）',
      '使用 `with requests.Session() as s:` 确保任务完成后自动关闭释放所有底层连接池资源'
    ],
    answer: ['A', 'B', 'C', 'D'],
    explanation: 'A、B、C、D 全面准确覆盖了 `requests.Session()` 的四项核心工程收益。',
    objective: '全面掌握 Session 的四大价值与生命周期关闭',
    scenario: '在同步脚本及客户端类封装中替代零散孤立的 `requests.get/post`。',
    interviewQuestion: '把公共接口封装成一个类 `InventoryApiClient` 时，通常怎么配合 Python 上下文管理器协议（`__enter__` / `__exit__`）来管理内部的 `self.session`？（实现 `__enter__(self) -> Self` 返回 `self`，在 `__exit__` 里调用 `self.close()` 即 `self.session.close()`，完美支持 `with InventoryApiClient(...) as client:`！）',
    source: SOURCES.REQUESTS,
  },
  {
    id: 'HTTP-214', module: 'HTTP', topic: '文件上传与下载', type: '多选题', difficulty: '基础应用', studyDate: '12月26日',
    title: 'requests 大文件流式下载与安全落盘的关键要点',
    prompt: '使用 `requests` 下载未知尺寸大文件并保存到本地磁盘时，哪些做法是正确的？（多选）',
    opts: [
      '使用 `with requests.get(url, stream=True, timeout=(3, 15)) as resp:` 确保流式按需读取并在结束时关闭连接',
      '先调用 `resp.raise_for_status()`，避免把对方 `404`/`500` 的报错页面写入目标文件变成假下载文件',
      '配合 `resp.iter_content(chunk_size=65536)` 边下载边写 `.tmp` 临时文件，全部完整收完后再 `os.replace` 覆盖正式文件名',
      '若文件名来自响应头 `Content-Disposition`，须剥离路径前缀做目录穿越校验后再保存'
    ],
    answer: ['A', 'B', 'C', 'D'],
    explanation: 'A/B/C/D 构成完整的安全流式下载闭环：连接释放 + 错误状态阻断 + 内存平稳 + 原子防半截文件 + 防目录穿越。',
    objective: '全面掌握大文件下载健壮性与安全性四道防线',
    scenario: '实现稳健的导出报表/备份拉取下载器。',
    interviewQuestion: '为什么很多初级脚本下载完一个图片发现打不开，用记事本打开里面竟然写着 `"404 Not Found"` HTML？（正是漏了 `resp.raise_for_status()` 直接把报错页面写进了 `.jpg` 文件！）',
    source: SOURCES.REQUESTS,
  },
  {
    id: 'HTTP-215', module: 'HTTP', topic: 'Python requests', type: '多选题', difficulty: '基础应用', studyDate: '12月30日',
    title: '12月30日综合项目集成：外部接口数据同步进 Inventory_Manager_test 应做的校验',
    prompt: '在编写脚本将外部 HTTP 接口拉回来的商品列表合并进 `Inventory_Manager_test` 本地数据时，必须对拉回来的每条数据执行哪些清洗与防御？（多选）',
    opts: [
      '校验必填字段存在且类型正确（警惕 Python 中 `isinstance(True, int)` 为 `True` 混入数字库存/价格！）',
      '清洗字符串前后空白、统一 SKU 规范格式，校验 `price > 0`（且防 `NaN`/`inf`）和 `stock >= 0`',
      '使用局部 `try/except` 隔离单条脏数据，跳过并记录错误详情日志，不让单条坏数据导致已校验合格批次全部作废或破坏现有库存文件',
      '落盘采用原子写入（临时文件 + `os.replace`）并保留操作审计日志'
    ],
    answer: ['A', 'B', 'C', 'D'],
    explanation: '绝不盲目信任外部 HTTP 接口返回的 JSON！哪怕对方也是公司内部系统，同样要过本地边界防御校验（A/B/C/D）再安全原子落盘。',
    objective: '践行“对外部 API 响应做 Zero-Trust 防御式数据校验”后端原则',
    scenario: '升级 `Inventory_Manager_test` 增加外部数据同步导入模块。',
    interviewQuestion: '如果外部 API 把价格传成了浮点数 `19.99`，你在导入 `Inventory_Manager_test` 内部财务结算计算时如果不想遇上 `0.1 + 0.2 = 0.30000000000000004` 精度误差，应该转成什么类型？（转成 `Decimal(str(raw_price))` 或整数分 `int(round(raw_price * 100))`！）',
    source: SOURCES.PY_DECIMAL,
  },
  {
    id: 'HTTP-216', module: 'HTTP', topic: '文件上传与下载', type: '多选题', difficulty: '基础应用', studyDate: '12月26日',
    title: 'requests multipart 文件上传（files= 参数）的完整传参语法形式',
    prompt: '调用 `requests.post(url, files=...)` 时，官方支持且正确的 `files` 传参格式有？（多选）',
    opts: [
      '简单单文件：`files={"file": open("report.csv", "rb")}`（用 `with` 管理关闭）',
      '显式指定上传文件名、文件流、MIME 类型与自定义 part 头：`files={"file": ("products.csv", f, "text/csv")}`',
      '一次性上传同一表单字段名下的多张商品图：`files=[("images", ("a.png", f1, "image/png")), ("images", ("b.png", f2, "image/png"))]`',
      '直接从内存字符串/字节流直接上传而无需先写硬盘临时文件：`files={"file": ("export.json", b\'{"ok": true}\', "application/json")}`'
    ],
    answer: ['A', 'B', 'C', 'D'],
    explanation: 'A/B/C/D 全部都是 `requests` 官方支持的正统好用语法！尤其 C（传列表支持同字段名多文件）和 D（直接传内存中 `bytes` 或 `io.BytesIO` 免写临时文件）在实际开发中极其常用。',
    objective: '熟练运用 files 参数处理单文件、自定义 MIME、多文件列表与内存字节流上传',
    scenario: '向商品管理后端上传多张商品详情图或把内存生成 CSV 直接上传给文件服务器。',
    interviewQuestion: '为什么很多开发者上传本地文件 `files={"file": open("a.csv", "rb")}` 时忘了用 `with` 关闭文件句柄，在 Windows 下紧接着尝试删除该文件时立刻报错？（因为 `open` 没关导致操作系统文件句柄一直锁死占用，在 Windows 上直接禁止删除/移动打开着的文件！必须 `with open(...) as f:` 包住整个 `requests.post` 调用！）',
    source: SOURCES.REQUESTS,
  },
  {
    id: 'HTTP-217', module: 'HTTP', topic: 'Python requests', type: '多选题', difficulty: '基础应用', studyDate: '12月31日',
    title: 'HTTP 客户端与现代异步 httpx 对比选型认知',
    prompt: '很多 55% 招聘 JD 要求 FastAPI，而在 FastAPI（异步 `async def` 路由）里面调用外部 API 时常听说要从 `requests` 换用 `httpx.AsyncClient`。关于 `requests` 与 `httpx` 的关系说法正确的有？（多选）',
    opts: [
      '`requests` 是同步阻塞库：如果在 FastAPI 的 `async def` 异步协程路由里直接同步调用 `requests.get()`，会把整个异步事件循环（Event Loop）卡死阻塞！',
      '`httpx` 拥有与 `requests` 几乎一模一样的优雅 API（`get/post/params/json/timeout/Session->Client`），同时原生支持 `async/await` 异步（`AsyncClient`）与 HTTP/2',
      '在普通的单线程同步 CLI 脚本或独立后台 Sync 进程中，`requests` 依然极其简单可靠稳定',
      'FastAPI 自带的 `TestClient` 底层正是基于 `httpx` 实现的'
    ],
    answer: ['A', 'B', 'C', 'D'],
    explanation: '四条全部准确！提前打通 `requests` -> `httpx.AsyncClient` 的知识桥梁：学会了 `requests` 的 `Client/Session`、`params`、`json`、`timeout`、`raise_for_status()` 思想，切到 FastAPI 的异步客户端 `httpx` 和 `TestClient` 几乎零成本无缝衔接！',
    objective: '理解 requests（同步阻塞）在异步 FastAPI 中的局限及向 httpx 平滑过渡的知识迁移',
    scenario: '衔接当前阶段（HTTP + requests）与下一阶段（FastAPI + 异步并发）的招聘 JD 核心知识点。',
    interviewQuestion: '在 FastAPI 中，如果某个接口路由里一时还必须调用一个暂未改造成异步的老 `requests` 同步函数，又不想卡死整个事件循环，FastAPI 提供了哪两条临时过渡路线？（定义成普通 `def` 路由让 FastAPI 自动扔进线程池跑，或在 `async def` 里用 `await asyncio.to_thread(...)`！）',
    source: SOURCES.REQUESTS,
  },

  // === 判断题 (5) ===
  {
    id: 'HTTP-218', module: 'HTTP', topic: '文件上传与下载', type: '判断题', difficulty: '入门', studyDate: '12月26日',
    title: '用 requests 上传 files= 时应该同时手动设置 headers={"Content-Type": "multipart/form-data"}',
    prompt: '判断对错：使用 `requests.post(url, files={"file": f})` 上传文件时，为了严谨起见应该同时在 `headers` 参数里显式加上 `"Content-Type": "multipart/form-data"`。（A. 正确 / B. 错误）',
    opts: [
      '正确（必须手动指定）',
      '错误（绝对不要手动指定！手写 `Content-Type: multipart/form-data` 会抹掉 `requests` 自动生成的关键 `boundary=...` 分界线参数，导致后端根本解析不出文件！）',
      '仅上传图片时需要手动写',
      '只在 Python 3.8 以下需要'
    ],
    answer: 'B',
    explanation: '这是使用 `requests` 上传文件第一大踩坑！手写 `Content-Type: multipart/form-data` 会覆盖掉自动带上的 `boundary=------...`，让服务端收到彻底损坏不可解析的报文。',
    objective: '严防手写 Content-Type 破坏 multipart boundary 的经典坑',
    scenario: '调试文件上传接口莫名报错 `Missing boundary in multipart/form-data` 时的秒解关键。',
    interviewQuestion: '那我们在 `requests` 里如果不小心在 `Session.headers` 上统一设了 `"Content-Type": "application/json"`，之后再用同一个 `session.post(url, files=...)` 上传文件会不会也冲突？（会冲突踩雷！所以**绝不要把 `"Content-Type": "application/json"` 写死进 `session.headers` 全局公共头**，而应该每次按需要传 `json=` 让它自动加！）',
    source: SOURCES.REQUESTS,
  },
  {
    id: 'HTTP-219', module: 'HTTP', topic: 'Session', type: '判断题', difficulty: '基础应用', studyDate: '12月26日',
    title: '同一个 requests.Session 对象可以放心放进 50 个多线程并发共用且完全线程安全',
    prompt: '判断对错：`requests.Session()` 内部所有状态（含 CookieJar、Adapter 与请求头）都是严格线程安全的，可以直接把同一个全局 `Session` 共享给几十个工作线程同时读写。（A. 正确 / B. 错误）',
    opts: [
      '正确（官方承诺全线程安全）',
      '错误（`requests.Session` 并非严格线程安全，多线程并发共享修改 Cookies/状态存在竞态风险；并发场景推荐结合 `threading.local()` 为每个线程单独保留一个 `Session` 实例）',
      '仅 GET 请求线程安全、POST 不安全',
      '只有在 Windows 上不安全'
    ],
    answer: 'B',
    explanation: '`threading.local()` 每线程独立持有一个 `Session`，既享长连接池复用性能，又零线程安全风险，简洁优雅！',
    objective: '掌握并发线程中使用 Session 的正确隔离模式',
    scenario: '编写多线程并发爬取/同步供应商商品接口。',
    interviewQuestion: '在 `asyncio` 单线程协程里跑并发 HTTP 请求，能直接换用 `requests.Session` 吗？（不能，因为 `requests` 底层是同步阻塞 IO，会直接卡死单线程事件循环，异步环境应换用 `httpx.AsyncClient` 或 `aiohttp.ClientSession`！）',
    source: SOURCES.REQUESTS,
  },
  {
    id: 'HTTP-220', module: 'HTTP', topic: '文件上传与下载', type: '判断题', difficulty: '基础应用', studyDate: '12月26日',
    title: '开启 stream=True 后如果中途提前 break 不读取完，只需丢弃变量无需关闭响应',
    prompt: '判断对错：使用 `r = requests.get(url, stream=True)` 后如果只读了前 1KB 就提前跳出不读了，只要 `r` 离开函数作用域，网络连接就会立刻自动归还连接池，无需使用 `with` 或 `r.close()`。（A. 正确 / B. 错误）',
    opts: [
      '正确（Python GC 会瞬间完美处理一切）',
      '错误（在开启 `stream=True` 时，`requests` 直到读完全部响应内容或显式调用 **`r.close()` / `with requests.get(...) as r:`** 之前，都不会释放底层连接回连接池，极易造成连接池耗尽泄露！）',
      '只有文件大于 100MB 才需要 close',
      '只有 HTTP/2 才需要 close'
    ],
    answer: 'B',
    explanation: 'Requests 官方文档对 `stream=True` 的醒目警告：`stream=True` 时连接保持打开状态直到消费完内容或明确 `close()`，因此**永远应该搭配 `with requests.get(url, stream=True) as r:`**！',
    objective: '养成 stream=True 必须搭配 with 上下文管理关闭的硬习惯',
    scenario: '流式读取过程中发生大小超限/超时提前退出时防止连接泄漏耗尽端口。',
    interviewQuestion: '如果遇到只读前面几行响应数据就确认完事的场景（比如检查一个 1GB 日志文件第一行），用 `with requests.get(..., stream=True) as r:` 退出 `with` 时 `r.close()` 做了什么？（直接关闭丢弃未读完的底层连接并释放套接字资源，不把未读完的 1GB 垃圾流强行排空占用带宽！）',
    source: SOURCES.REQUESTS,
  },
  {
    id: 'HTTP-221', module: 'HTTP', topic: 'Python requests', type: '判断题', difficulty: '基础应用', studyDate: '12月30日',
    title: '用 monkeypatch 测试 requests 调用代码时必须 patch 定义 requests 的模块本身而非调用模块',
    prompt: '判断对错：假设 `sync_service.py` 顶部写了 `from requests import post`，在 `pytest` 测试文件里执行 `monkeypatch.setattr(requests, "post", fake_post)` 就可以成功拦截替换 `sync_service.py` 内部的 `post` 调用。（A. 正确 / B. 错误）',
    opts: [
      '正确（全局模块属性改了哪里都跟着变）',
      '错误（`from requests import post` 已经在 `sync_service` 模块命名空间里绑定了一个独立名称引用 `sync_service.post`；后续再修改 `requests.post` 不会改变 `sync_service.post` 的指向，必须 patch 被调用所在命名空间 `"sync_service.post"`！）',
      '只在 Windows Python 3.12 上失效',
      '必须重启 pytest 才生效'
    ],
    answer: 'B',
    explanation: 'Python 测试界第一圣经原则：**"Patch where an object is looked up, not where it is defined."** 同样原因，如果 `sync_service.py` 里写的是 `import requests` 然后调 `requests.post(...)`，那么它每次动态去查 `requests` 属性，patch `requests.post` 或传 `requester=` 依赖注入就能顺利拦截！',
    objective: '彻底理解 Python 模块名称绑定机制与 Mock/monkeypatch 正确目标位置',
    scenario: '编写 `pytest` 单元测试模拟 HTTP 接口返回 500/超时时却困惑“为什么我明明 mock 了它还是真的发网络请求出去了！”。',
    interviewQuestion: '相比到处用黑魔法 `monkeypatch.setattr` 改模块全局属性，在设计 `sync_service` 函数签名时加上 `session: requests.Session | None = None` 或 `requester=...` 参数有什么额外优势？（显式**依赖注入**让测试零魔术、不污染全局状态、连并行跑测试都完全隔离互不干扰！）',
    source: SOURCES.PYTEST,
  },
  {
    id: 'HTTP-222', module: 'HTTP', topic: 'Session', type: '判断题', difficulty: '入门', studyDate: '12月26日',
    title: '用 with requests.Session() as s: 退出块后会自动清理连接池',
    prompt: '判断对错：使用 `with requests.Session() as s:` 语法块后，无论块内代码正常结束还是抛出异常退出，`Session` 都会自动调用 `.close()` 清理底层适配器与连接池资源。（A. 正确 / B. 错误）',
    opts: [
      '正确（`Session` 实现了 `__enter__` / `__exit__` 上下文管理器协议）',
      '错误（`Session` 没有实现上下文管理器协议）',
      '只有没抛异常时才会关闭',
      '退出后还会继续挂在后台保持所有连接 1 小时'
    ],
    answer: 'A',
    explanation: '`requests.Session` 原生支持 `with` 语句，这是控制会话连接生命周期最 Pythonic、最安全的方式。',
    objective: '巩固 Session 上下文管理器资源安全释放意识',
    scenario: '规范所有批处理同步任务中的 Session 使用写法。',
    interviewQuestion: '如果是写一个长期常驻的 `InventoryApiClient` 类实例在程序运行期间一直复用一个 `self.session`，什么时候去关掉它？（给类实现 `close()` 方法及 `__enter__`/`__exit__`，在服务关闭钩子 lifespan shutdown 或 `with` 退出时关闭即可！）',
    source: SOURCES.REQUESTS,
  },

  // === 填空题 (5) ===
  {
    id: 'HTTP-223', module: 'HTTP', topic: 'Session', type: '填空题', difficulty: '入门', studyDate: '12月26日',
    title: 'requests 中用于跨请求复用 TCP 连接池和保存 Cookie 的会话类',
    prompt: '在 Python `requests` 库中，通过 `with requests.________() as s:` 创建会话对象，可以跨多个请求复用底层连接池并自动持久维护 Cookies 与公共请求头。',
    answer: 'Session',
    acceptableAnswers: ['Session'],
    explanation: '注意首字母大写：`requests.Session()`。',
    objective: '熟记 requests.Session 类名拼写',
    scenario: '高频调用外部商品 API 提升性能与共享鉴权状态。',
    interviewQuestion: '在 `httpx` 中与 `requests.Session` 对应的同步/异步客户端类分别叫什么名字？（`httpx.Client` 和 `httpx.AsyncClient`！）',
    source: SOURCES.REQUESTS,
  },
  {
    id: 'HTTP-224', module: 'HTTP', topic: '文件上传与下载', type: '填空题', difficulty: '入门', studyDate: '12月26日',
    title: 'requests 下载大文件时避免一次性加载全量进内存的关键字参数',
    prompt: '使用 `with requests.get(url, ________=True, timeout=(3, 15)) as r:` 可以开启流式响应模式，配合 `r.iter_content()` 边收边写大文件而不撑爆内存。',
    answer: 'stream',
    acceptableAnswers: ['stream'],
    explanation: '`stream=True` 推迟下载响应正文，只先收取状态行和响应头。',
    objective: '熟记流式下载参数 stream=True',
    scenario: '下载大体积商品图包、CSV 报表或系统备份文件。',
    interviewQuestion: '除了下载大文件，还有什么热门场景在用 `requests` / `httpx` 时必须开 `stream=True`？（接收大模型逐字打字机式输出的 **SSE (Server-Sent Events)** 流式响应！配合 `r.iter_lines(decode_unicode=True)` 边吐边显示！）',
    source: SOURCES.REQUESTS,
  },
  {
    id: 'HTTP-225', module: 'HTTP', topic: '文件上传与下载', type: '填空题', difficulty: '入门', studyDate: '12月26日',
    title: 'requests.post 发送 multipart/form-data 文件上传时的参数名',
    prompt: '向后端文件上传接口发送本地文件时，将二进制打开的文件对象传给 `requests.post(url, ________={"file": f}, timeout=30)`，库会自动编码成 `multipart/form-data`。',
    answer: 'files',
    acceptableAnswers: ['files'],
    explanation: '`files=` 专门用来构建 `multipart/form-data` 文件上传体。',
    objective: '熟记 files= 上传参数名',
    scenario: '把本地 CSV 库存表格或商品图片上传至服务端接口。',
    interviewQuestion: '如果上传的 CSV 文件名包含中文，比如 `files={"file": ("库存表.csv", f, "text/csv")}`，部分后端旧解析器处理 `filename*="utf-8..."` 可能出错，稳妥的做法是？（服务端优先自动生成安全 UUID 存储名，原始文件名单独作为元数据字段验证清洗存储！）',
    source: SOURCES.REQUESTS,
  },
  {
    id: 'HTTP-226', module: 'HTTP', topic: 'Session', type: '填空题', difficulty: '基础应用', studyDate: '12月26日',
    title: '禁止 requests 读取系统环境代理（HTTP_PROXY）和 .netrc 的 Session 属性',
    prompt: '当 Windows 本地代理环境变量或 `~/.netrc` 干扰直连测试时，设置 `session.________ = False` 可以让该 Session 完全忽略环境变量代理和 netrc 配置直接连网。',
    answer: 'trust_env',
    acceptableAnswers: ['trust_env'],
    explanation: '`session.trust_env = False` 非常有用，尤其在内网调测或自动化测试隔离宿主机器代理环境时必用。',
    objective: '熟记 trust_env 属性名称及屏蔽环境干扰用途',
    scenario: '解决本地开启代理工具导致测试脚本连本地 `127.0.0.1` 莫名报错的问题。',
    interviewQuestion: '如果在 CI 容器或者受限内网下写健康探测脚本，除了代理环境变量，`trust_env = False` 还会顺便屏蔽哪一个默认读取本地磁盘证书环境变量的行为？（它还会屏蔽 `REQUESTS_CA_BUNDLE` 和 `CURL_CA_BUNDLE` 环境变量，回到库内置 certifi 默认 CA 集，确保高度可预期！）',
    source: SOURCES.REQUESTS,
  },
  {
    id: 'HTTP-227', module: 'HTTP', topic: 'Session', type: '填空题', difficulty: '基础应用', studyDate: '12月26日',
    title: 'requests 用于给 Session 按协议前缀挂载连接池与重试配置适配器的方法名',
    prompt: '配置好带有自定义连接池尺寸和 `Retry` 策略的 `adapter = HTTPAdapter(...)` 后，需调用 `session.________("https://", adapter)` 使其对所有 HTTPS 请求生效。',
    answer: 'mount',
    acceptableAnswers: ['mount'],
    explanation: '`session.mount("https://", adapter)` 与 `session.mount("http://", adapter)` 按最长前缀匹配挂载适配器。',
    objective: '掌握 session.mount 挂载 HTTPAdapter 的规范写法',
    scenario: '生产级 HTTP 客户端初始化配置连接池与底层重试策略。',
    interviewQuestion: '能不能只给某一个特定域名比如 `"https://api.partner.com"` 单独挂载一个专属高重试适配器，而其他域名保留默认适配器？（完全可以！`session.mount` 底层按字符串前缀长度倒序匹配，越长越精确的前缀优先级越高！）',
    source: SOURCES.REQUESTS,
  },

  // === 代码阅读题 (7) ===
  {
    id: 'HTTP-228', module: 'HTTP', topic: 'Session', type: '代码阅读题', difficulty: '基础应用', studyDate: '12月26日',
    title: '追踪 Session 默认头与单次请求 None 剔除头合并效果',
    prompt: `阅读下面使用 \`requests.Session\` 准备请求头的代码，请问第 2 个请求 \`p2\` 最终携带的请求头与第 1 个请求 \`p1\` 有何不同？

\`\`\`python
import requests

s = requests.Session()
s.headers.update({"Authorization": "Bearer secret-jwt", "X-App": "inv"})

p1 = s.prepare_request(requests.Request("GET", "https://api.a.com/me"))
p2 = s.prepare_request(requests.Request(
    "GET",
    "https://public.b.com/avatar.png",
    headers={"Authorization": None, "X-App": "public-view"},
))

print("Authorization" in p1.headers, "Authorization" in p2.headers, p2.headers["X-App"])
\`\`\`

输出结果为？`,
    opts: [
      '`True True inv`',
      '`True False public-view`（方法级 `headers` 传入 `None` 会精准删除该条 Session 默认头，传入新字符串则会覆盖原默认头值！）',
      '`True True public-view`（`None` 会变成字符串 `"None"` 发出去）',
      '抛出 `TypeError`'
    ],
    answer: 'B',
    explanation: '`requests` 源码的 `merge_setting` 函数专门约定：方法字典值为 `None` 的键会从合并后的最终头字典里 `del` 掉！这是在公共 `Session` 发往外部第三方 CDN/OSS 时防止泄漏内部 `Authorization` 令牌的极佳标准用法。',
    objective: '验证并掌握 Session.headers 与单次 headers={key: None} 剔除机制',
    scenario: '在同个客户端里安全隔离内部鉴权头不外传给第三方公开地址。',
    interviewQuestion: '如果反过来，我想永久地从 `s.headers` 本身里面删掉 `"Authorization"` 头（比如用户退出登录了），应该直接操作哪个对象？（直接写 `s.headers.pop("Authorization", None)`！）',
    source: SOURCES.REQUESTS,
  },
  {
    id: 'HTTP-229', module: 'HTTP', topic: '文件上传与下载', type: '代码阅读题', difficulty: '基础应用', studyDate: '12月26日',
    title: '诊断大文件流式下载代码中导致图片打不开的致命误用',
    prompt: `下面这段代码尝试用 \`stream=True\` 下载一张 \`logo.png\`，作者怕中途断流又写了 \`decode_unicode=True\` 想提高安全性，结果保存完文件完全损坏无法打开！原因出在哪里？

\`\`\`python
import requests

def download_logo(url: str, dest: str) -> None:
    with requests.get(url, stream=True, timeout=(3, 10)) as r:
        r.raise_for_status()
        with open(dest, "wb") as f:
            for chunk in r.iter_content(chunk_size=8192, decode_unicode=True):
                if chunk:
                    f.write(chunk)
\`\`\`

运行这段代码时最可能立刻发生什么？`,
    opts: [
      '图片正常保存成功，速度还快了 2 倍',
      '直接崩溃报错！因为 PNG 是二进制文件，`decode_unicode=True` 会尝试把随机二进制字节当文本按编码解码成 `str`，既会大概率立即触发 `UnicodeDecodeError`，就算侥幸转成 `str` 再传给 `"wb"` 打开的文件 `f.write(str)` 也会立刻抛出 **`TypeError: a bytes-like object is required, not \'str\'`**！',
      '只是图片颜色变灰了',
      '`with open(dest, "wb")` 会自动把 `str` 转回 `bytes`'
    ],
    answer: 'B',
    explanation: '下载任何二进制文件（图片、PDF、ZIP、可执行包）时，永远不要传 `decode_unicode=True`！默认 `decode_unicode=False` 吐出的就是纯粹原始 `bytes`，直接 `f.write(chunk)` 丝滑安全！（`decode_unicode=True` 只用于逐块处理纯文本/SSE 流！）',
    objective: '避开 iter_content(decode_unicode=True) 混用二进制文件的致命坑',
    scenario: '调试下载图片或压缩包抛出 `TypeError: a bytes-like object is required` 错误。',
    interviewQuestion: '为什么我们在循环里要加一句 `if chunk:` 判断再写入？（开启 `keep-alive` 分块流有时服务器会发心跳空块导致产生空字节块，`if chunk:` 过滤掉心跳空块只写入真实内容数据！）',
    source: SOURCES.REQUESTS,
  },
  {
    id: 'HTTP-230', module: 'HTTP', topic: '文件上传与下载', type: '代码阅读题', difficulty: '基础应用', studyDate: '12月26日',
    title: '排查 requests 上传文件代码在 Windows 上删文件报 PermissionError 的原因',
    prompt: `某同学在 Windows 上写了一个“上传商品 CSV 报表到中心服务器，上传成功就把本地待上传文件删掉”的脚本。运行到 \`os.remove(path)\` 时 Windows 直接报错 **\`PermissionError: [WinError 32] 另一个程序正在使用此文件，进程无法访问\`**！请看问题出在哪？

\`\`\`python
import os
import requests

def upload_and_cleanup(url: str, filepath: str) -> None:
    resp = requests.post(
        url,
        files={"file": open(filepath, "rb")},
        timeout=(3, 30),
    )
    resp.raise_for_status()
    os.remove(filepath)
\`\`\`

根因分析正确的是？`,
    opts: [
      'Windows 不允许删除 `.csv` 文件',
      '因为直接把内联的 `open(filepath, "rb")` 传进了 `files=` 却**没有使用 `with open(...) as f:` 上下文管理器**！`requests.post` 不会主动帮你关掉传入的外部文件句柄，导致该文件一直处于打开锁死状态，在 Windows 严格的强制文件锁机制下 `os.remove` 必然报 `WinError 32`！',
      '因为传了 `timeout=(3, 30)`',
      '应该改用 `open(filepath, "r")` 文本模式'
    ],
    answer: 'B',
    explanation: '这是 Windows 开发 Python 极其经典的专属踩坑体验：Linux 允许删掉正在被进程打开着的 unlinked 文件名，所以作者在 Linux 测试好好的；一搬到用户的 **Windows 电脑**就立刻报 `WinError 32`！用 `with open(filepath, "rb") as f:` 包裹住整个 `requests.post` 调用即可彻底根治。',
    objective: '养成绝不内联裸写 open() 而必用 with open() 包住上传请求的跨平台好习惯',
    scenario: '开发运行在 Windows 本地电脑上的自动报表上传清理脚本。',
    interviewQuestion: '顺便看一眼 `files={"file": open(...)}` 如果上传出错抛异常没清理，除了文件没关句柄泄漏，还会有什么危害？（如果在长期跑的定时服务进程里不断泄露未关闭文件句柄，最终会打爆操作系统进程的 `Too many open files` 文件描述符上限崩溃！）',
    source: SOURCES.REQUESTS,
  },
  {
    id: 'HTTP-231', module: 'HTTP', topic: 'Session', type: '代码阅读题', difficulty: '进阶应用', studyDate: '12月26日',
    title: '分析 urllib3 Retry 配置对 POST 请求不生效的隐蔽原因',
    prompt: `某同学为了增加第三方下单接口容错，在 \`requests.Session\` 上配置了下面的自动重试器，然后发 \`session.post("https://api.shop.com/orders", json={...}, timeout=5)\`。结果服务端返回一次 \`502 Bad Gateway\`，客户端**根本没有自动重试**直接就报错返回了！仔细看代码是哪行默认行为拦住了它？

\`\`\`python
import requests
from requests.adapters import HTTPAdapter
from urllib3.util.retry import Retry

retry = Retry(total=3, backoff_factor=0.5, status_forcelist=[500, 502, 503, 504])
s = requests.Session()
s.mount("https://", HTTPAdapter(max_retries=retry))
resp = s.post("https://api.shop.com/orders", json={"sku": "P1", "qty": 1}, timeout=5)
\`\`\`

为什么 \`502\` 没有触发自动重试？`,
    opts: [
      '因为 `status_forcelist` 必须传字符串 `["502"]`',
      '因为 **`Retry` 的 `allowed_methods`（老版本叫 `method_whitelist`）默认只包含幂等方法 `HEAD, GET, PUT, DELETE, OPTIONS, TRACE`，故意排除了非幂等的 `POST` 与 `PATCH`**！所以 `POST` 遇到 `502` 不会自动重发！',
      '因为 `backoff_factor` 必须大于 `1` 才会重试',
      '因为 `https://` 挂载时必须去掉冒号斜杠写成 `"https"`'
    ],
    answer: 'B',
    explanation: '`urllib3` 设计得非常严谨负责：它默认保护你不小心对非幂等 `POST` 自动重发造成双倍扣款！如果某个接口是带着 `Idempotency-Key` 或者明确安全的只读查询型 `POST`（比如复杂的 Elasticsearch/GraphQL POST 查询）确实允许重试，才需要显式传 `allowed_methods=frozenset(["GET", "POST", ...])`（注意仅在确认操作真幂等时放开！）。',
    objective: '读懂 urllib3 Retry 对非幂等 POST 默认不重试的安全保护机制',
    scenario: '排查为什么只读 POST 搜索接口挂了 Retry 却没重试，同时警惕绝不随便给下单 POST 开启自动重试。',
    interviewQuestion: '对于同时配置了 `total=3` 和 `read=0` 或 `connect=3` 的 `Retry` 参数，如果我希望“连接超时、读超时或状态码匹配全都共享最多重试 3 次，且绝不因为 `POST` 重复扣款”，最稳妥的写法是什么？（保持默认 `allowed_methods` 不含 `POST`；把包含 `Idempotency-Key` 的幂等写入放进单独封装或显式安全白名单，或者给只读搜索接口放开！）',
    source: SOURCES.REQUESTS,
  },
  {
    id: 'HTTP-232', module: 'HTTP', topic: 'Python requests', type: '代码阅读题', difficulty: '基础应用', studyDate: '12月30日',
    title: '阅读外部商品同步与校验合并模块：找出隐藏的布尔值混入整数坑',
    prompt: `阅读下面将远端 API 商品合并进本地 \`Inventory_Manager_test\` 目录的清洗函数。假如远端脏接口某天抽风返回了一件商品 \`{"sku": "P99", "name": "笔", "price": 12.5, "stock": True}\`（后端不小心把 \`stock\` 序列化成了布尔 \`True\`！），这个函数会拦截掉它还是放行写入？

\`\`\`python
def validate_remote_product(item: dict) -> dict | None:
    sku = str(item.get("sku", "")).strip()
    name = str(item.get("name", "")).strip()
    price = item.get("price")
    stock = item.get("stock")
    if not sku or not name:
        return None
    if not isinstance(price, (int, float)) or price <= 0:
        return None
    if not isinstance(stock, int) or stock < 0:
        return None
    return {"sku": sku, "name": name, "price": round(float(price), 2), "stock": stock}
\`\`\`

结果会如何？`,
    opts: [
      '成功拦截返回 `None`，因为 `True` 不是整数',
      '**放行漏洞！** 在 Python 中 `bool` 是 `int` 的子类（`isinstance(True, int) == True` 且 `True < 0` 为 `False`），因此这个函数会错误地让 `"stock": True` 通过校验混进本地 `products.json`！同样 `price = True` 也会变成 `1.0` 通过！',
      '会在 `round(float(price), 2)` 报错崩溃',
      '`str(None)` 返回空字符串'
    ],
    answer: 'B',
    explanation: '在校验外部 JSON API 返回数据时极其容易中招！JSON 里明明合法的布尔值 `true` 转成 Python `True` 后，直接用 `isinstance(x, int)` 会完美通过！防线永远要写：`isinstance(x, bool) or not isinstance(x, int)`（另外对 `float` 还要顺手加一句 `math.isfinite(price)` 防住 `NaN` 和 `Infinity`！）。',
    objective: '在对外部 HTTP JSON 响应做类型校验时严防 bool 继承 int 与 NaN 陷阱',
    scenario: '12月30日端到端测试检验上游 API 脏数据容错清洗器。',
    interviewQuestion: '另外注意看函数开头的 `str(item.get("sku", "")).strip()`：如果对方故意传了 `{"sku": None}`（键存在但值是 `null`），`item.get("sku", "")` 返回的是 `""` 还是 `None`？（返回 `None`！然后 `str(None)` 竟然变成了合法非空字符串 `"None"` 通过了 `not sku` 检验，这也是经典大坑！必须先判 `isinstance(raw_sku, str)`！）',
    source: SOURCES.PY_DOCS,
  },
  {
    id: 'HTTP-233', module: 'HTTP', topic: 'Python requests', type: '代码阅读题', difficulty: '基础应用', studyDate: '12月30日',
    title: '阅读使用 pytest monkeypatch 离线测试 requests 同步函数',
    prompt: `阅读下面 \`tests/test_sync.py\` 测试代码。被测文件 \`sync_client.py\` 中使用了 \`import requests\` 并调用 \`requests.get(...)\`。请问跑 \`pytest\` 时第 2 个测试用例想测试“服务器返回 503 错误码时函数会抛出 RuntimeError”能否准确按预期通过？

\`\`\`python
# sync_client.py
import requests

def fetch_rate(url: str) -> float:
    try:
        r = requests.get(url, timeout=(2, 5))
        r.raise_for_status()
        return float(r.json()["rate"])
    except requests.RequestException as exc:
        raise RuntimeError(f"获取失败: {exc}") from exc

# tests/test_sync.py
import pytest
import requests
from sync_client import fetch_rate

def test_fetch_rate_503(monkeypatch):
    def fake_get(url, timeout):
        r = requests.Response()
        r.status_code = 503
        r._content = b"Service Unavailable"
        return r

    monkeypatch.setattr(requests, "get", fake_get)
    with pytest.raises(RuntimeError, match="获取失败"):
        fetch_rate("https://mock.local/rate")
\`\`\`

运行该测试的结果是？`,
    opts: [
      '失败，因为 `requests.Response()` 必须联网才能 `raise_for_status()`',
      '**完全通过！** 构造好的 `Response` 对象在 `status_code = 503` 时调用 `r.raise_for_status()` 真实抛出 `HTTPError`（属于 `RequestException` 子类），随后被 `fetch_rate` 捕获并转换成符合预期的 `RuntimeError`！',
      '失败，因为 `monkeypatch.setattr` 对 `requests` 无效',
      '失败，因为 `fake_get` 返回的响应没有设置 `r.url`'
    ],
    answer: 'B',
    explanation: '这是极其干净、零外部第三方 Mock 依赖（只用 pytest 自带 `monkeypatch` + `requests.Response`）的离线 HTTP 测试样板！（提示：如果更优雅，给 `r.url = url` 也顺手赋上更好，这样 `HTTPError` 字符串里就会完整打印出出错 URL，注意在真实构造 Response 时 `r.raise_for_status()` 会读取 `self.url` 拼异常文本，就算 `None` 也不会崩溃）。',
    objective: '掌握利用 requests.Response + pytest monkeypatch 编写高质量零联网单测',
    scenario: '为 `Inventory_Manager_test` 所有对接外部 HTTP 接口的代码编写完整 pytest 回归测试。',
    interviewQuestion: '如果想在这个测试文件里再多加一个 `test_fetch_rate_timeout`，怎么用 `fake_get` 100% 模拟触发 `requests.ReadTimeout`？（只需要在 `fake_get` 函数体里直接写 `raise requests.ReadTimeout("mock read timeout")` 即可！）',
    source: SOURCES.PYTEST,
  },
  {
    id: 'HTTP-234', module: 'HTTP', topic: 'Python requests', type: '代码阅读题', difficulty: '进阶应用', studyDate: '12月31日',
    title: '端到端综合排错：找出一份完整同步脚本中的 3 处生产隐患',
    prompt: `在年末代码审查中，你收到组员提交的“定时从外部 API 拉取最新商品并原子写入本地 \`products.json\`”最终上线脚本：

\`\`\`python
import json, requests
from pathlib import Path

def sync_job():
    s = requests.Session()
    resp = s.get("https://supplier.example.com/api/items")
    data = resp.json()
    Path("data/products.json").write_text(json.dumps(data), encoding="utf-8")
\`\`\`

以下哪一项最完整指出了该代码上线必踩的致命缺陷集合？`,
    opts: [
      '唯一的问题是没有用 `print("done")` 打印完成提示',
      '至少存在 4 个严重生产隐患：1）未设 **`timeout`** 遇到对方挂起永久卡死；2）未校验 **`resp.raise_for_status()`** 且未校验返回结构/字段合法性（万一返回 500 或脏数据直接覆盖摧毁本地库存！）；3）直接 `Path.write_text` **非原子覆写**，写到一半断电/中断直接把原文件砍半损毁；4）新建 `Session` 既未用 **`with`** 关闭也只用了一次，且未处理单条脏数据隔离与异常日志',
      '只差没有加上 `verify=False`',
      '因为 `json.dumps` 默认没有传 `sort_keys=True`'
    ],
    answer: 'B',
    explanation: '如果一个初级工程师交出那 6 行代码，在面试或实际项目中立刻暴露缺少超时防御、状态与 Schema 防御、原子落盘与资源清理四重工程意识；反过来能把这 4 条补齐，就是合格甚至优秀的 Python 后端工程代码！',
    objective: '培养对外部数据同步全链路“网络超时 + 响应状态 + 数据校验 + 原子落盘 + 资源释放”五重防线的系统审查眼光',
    scenario: '12月31日综合评审并重构 `Inventory_Manager_test` 全项目核心模块。',
    interviewQuestion: '除了上面 4 条，如果外部接口拉回来的 `data` 正常但里面一条商品都没有（`[]` 空列表），是不是直接把本地原本有的 500 个商品全覆盖清零比较好？（危险！应当结合业务设“全量保护阈值”，如返回空列表可能是上游数据库抽风，先告警拒绝全盘清零本地库！）',
    source: SOURCES.REQUESTS,
  },

  // === 编程题 (8) ===
  {
    id: 'HTTP-235', module: 'HTTP', topic: 'Session', type: '编程题', difficulty: '基础应用', studyDate: '12月26日',
    title: '构建带 HTTPAdapter 连接池、Retry 策略与默认超时的工厂函数 create_http_session',
    prompt: '请编写工程级会话工厂函数 `create_http_session(*, bearer_token: str | None = None, pool_maxsize: int = 20, max_retries: int = 3, trust_env: bool = False) -> requests.Session`：1）创建 `Session` 并设置 `session.trust_env = trust_env`；2）若提供 `bearer_token`，更新头 `Authorization: Bearer {bearer_token}`（注意不要在 `session.headers` 里写死 `Content-Type`！）；3）使用 `urllib3.util.retry.Retry` 配置：`total=max_retries`、`backoff_factor=0.5`、`status_forcelist=[429, 500, 502, 503, 504]`、`allowed_methods=frozenset(["HEAD", "GET", "PUT", "DELETE", "OPTIONS"])`（刻意排除非幂等 POST！）、`respect_retry_after_header=True`；4）用 `HTTPAdapter(pool_connections=pool_maxsize, pool_maxsize=pool_maxsize, max_retries=retry)` 同时挂载到 `"https://"` 和 `"http://"` 并返回该 `Session`。',
    answer: '见参考代码与验收标准',
    explanation: '这份 `create_http_session()` 可以直接放进你真实项目的 `utils/http_client.py` 里作为整个项目复用底盘！既隔离了宿主机代理干扰、放大了并发连接池、配好了安全幂等重试，又绝不误把 `Content-Type` 写死或对 `POST` 乱重试！',
    objective: '能亲手写出可直接用于真实生产项目的 requests.Session 标准化配置工厂',
    scenario: '为 `Inventory_Manager_test` 搭建统一的 `utils/http_client.py` 底座模块。',
    referenceCode: `import requests
from requests.adapters import HTTPAdapter
from urllib3.util.retry import Retry

def create_http_session(
    *,
    bearer_token: str | None = None,
    pool_maxsize: int = 20,
    max_retries: int = 3,
    trust_env: bool = False,
) -> requests.Session:
    session = requests.Session()
    session.trust_env = trust_env
    session.headers.update({"Accept": "application/json", "User-Agent": "InventoryManager/1.0"})
    if bearer_token:
        session.headers["Authorization"] = f"Bearer {bearer_token}"

    retry = Retry(
        total=max_retries,
        backoff_factor=0.5,
        status_forcelist=[429, 500, 502, 503, 504],
        allowed_methods=frozenset(["HEAD", "GET", "PUT", "DELETE", "OPTIONS"]),
        respect_retry_after_header=True,
    )
    adapter = HTTPAdapter(
        pool_connections=pool_maxsize,
        pool_maxsize=pool_maxsize,
        max_retries=retry,
    )
    session.mount("https://", adapter)
    session.mount("http://", adapter)
    return session`,
    interviewQuestion: '为什么在这份工厂函数里特意注释不要把 `"Content-Type": "application/json"` 放进 `session.headers`？（因为一旦以后拿同一个 Session 去发 `files=` 上传图片或 `data=` 发表单登录，默认头里的 `application/json` 就会和 multipart/form 冲突！）',
    source: SOURCES.REQUESTS,
    codingSpec: {
      inputReq: '可选 bearer_token、pool_maxsize、max_retries、trust_env',
      outputReq: '配置完毕且挂载好 http/https HTTPAdapter 的 requests.Session 对象',
      constraints: '不写死 Content-Type；allowed_methods 排除 POST；respect_retry_after_header=True',
      example: 's = create_http_session(bearer_token="t1") -> "POST" not in s.adapters["https://"].max_retries.allowed_methods',
      testCases: [
        { input: 'bearer_token="abc", trust_env=False', expected: 'Authorization 为 Bearer abc 且 s.trust_env is False' },
        { input: '检查挂载的 Retry 策略', expected: 'status_forcelist 含 429/500/502/503/504 且不含 POST 方法' },
        { input: '检查 session.headers', expected: '不含 Content-Type 默认键' }
      ],
      acceptanceCriteria: [
        '正确创建并挂载 HTTPAdapter 至 http:// 与 https://',
        '严格把 POST 排除在自动重试白名单外',
        '连接池与 trust_env 按参数设置生效'
      ],
      approach: '实例化 Session 并设置 trust_env 与公共非 Content-Type 头，构建 Retry 与 HTTPAdapter 挂载双协议前缀。'
    }
  },
  {
    id: 'HTTP-236', module: 'HTTP', topic: '文件上传与下载', type: '编程题', difficulty: '进阶应用', studyDate: '12月26日',
    title: '实现安全流式文件下载器 download_file_safely（防半截文件、限大小、防目录穿越）',
    prompt: '请编写生产级下载保存函数 `download_file_safely(session: requests.Session, url: str, dest_dir: Path, filename: str, *, max_bytes: int = 20 * 1024 * 1024, timeout: tuple[float, float] = (3.0, 15.0)) -> Path`：1）先校验 `filename` 纯净合法：`safe_name = Path(filename).name`，拒绝空名、`.`、`..`，并验证 `(dest_dir / safe_name).resolve().is_relative_to(dest_dir.resolve())` 防目录穿越；2）创建目录 `dest_dir.mkdir(parents=True, exist_ok=True)`；3）用 `with session.get(url, stream=True, timeout=timeout) as resp:` 发起请求并 `resp.raise_for_status()`；4）检查 `Content-Length` 与实际累加读取字节均不超过 `max_bytes`（超限抛 `ValueError`）；5）边读边写同目录下的临时文件 `tmp_path = dest_dir / f".{safe_name}.{uuid4().hex}.tmp"`，全部写完后 `os.replace(tmp_path, final_path)` 返回 `final_path`；6）如果中途发生任何异常，**`finally` 中必须清理删掉残留的 `.tmp` 临时文件**绝不留垃圾！',
    answer: '见参考代码与验收标准',
    explanation: '这道题把文件安全（防穿越）、流式内存安全（`stream=True` + `max_bytes`）、磁盘原子写入（`.tmp` + `os.replace`）以及异常回滚清理临时文件四合一全部落到实处！',
    objective: '掌握企业级安全下载落盘函数全部细节（目录穿越校验 + 流式限额 + 原子替换 + 临时文件清理）',
    scenario: '下载供应商商品资料包或历史备份文件至 `Inventory_Manager_test/data/`。',
    referenceCode: `import os
from pathlib import Path
from uuid import uuid4
import requests

def download_file_safely(
    session: requests.Session,
    url: str,
    dest_dir: Path,
    filename: str,
    *,
    max_bytes: int = 20 * 1024 * 1024,
    timeout: tuple[float, float] = (3.0, 15.0),
) -> Path:
    if not filename or filename in {".", ".."} or Path(filename).name != filename:
        raise ValueError(f"非法文件名或包含路径分隔符: {filename!r}")

    dest_dir_resolved = dest_dir.resolve()
    dest_dir_resolved.mkdir(parents=True, exist_ok=True)
    final_path = (dest_dir_resolved / filename).resolve()
    if not final_path.is_relative_to(dest_dir_resolved):
        raise ValueError("检测到路径穿越风险")

    tmp_path = dest_dir_resolved / f".{filename}.{uuid4().hex}.tmp"
    received = 0
    try:
        with session.get(url, stream=True, timeout=timeout) as resp:
            resp.raise_for_status()
            raw_cl = resp.headers.get("Content-Length")
            if raw_cl and raw_cl.isdigit() and int(raw_cl) > max_bytes:
                raise ValueError(f"文件声明大小 {raw_cl} 超过限制 {max_bytes}")

            with open(tmp_path, "wb") as f:
                for chunk in resp.iter_content(chunk_size=65536):
                    if not chunk:
                        continue
                    received += len(chunk)
                    if received > max_bytes:
                        raise ValueError(f"下载大小 {received} 超过限制 {max_bytes}")
                    f.write(chunk)
        os.replace(tmp_path, final_path)
        return final_path
    finally:
        if tmp_path.exists():
            tmp_path.unlink(missing_ok=True)`,
    interviewQuestion: '为什么我们在生成临时文件名时还要加上 `uuid4().hex`（如 `.orders.csv.a1b2c3.tmp`），而不直接固定写死 `orders.csv.tmp`？（防止两个线程或定时任务并发同时下载同名文件时互相踩死覆盖彼此正在写一半的临时文件！）',
    source: SOURCES.PY_PATHLIB,
    codingSpec: {
      inputReq: 'session、url、dest_dir (Path)、filename、max_bytes、timeout',
      outputReq: '落盘后的 final_path；任何失败清理临时文件并抛出相应异常',
      constraints: '拦截 ../ 路径穿越；stream=True 下载限 max_bytes；临时文件原子 replace；finally 删残留 tmp',
      example: 'filename="../../evil" -> 立即抛 ValueError 不发网络请求',
      testCases: [
        { input: 'filename="../secret.txt"', expected: '抛 ValueError 且零网络请求、目标无文件' },
        { input: '下载流中途抛出 ReadTimeout', expected: '向上抛 Timeout，dest_dir 内既无正式文件也无残留 .tmp' },
        { input: '正常下载 10KB 数据', expected: '返回 final_path 且内容完整、无 .tmp 残留' }
      ],
      acceptanceCriteria: [
        '严格拦截任何含路径前缀或 .. 的 filename',
        '全程流式限字节读取不撑爆内存',
        '异常退出零临时垃圾文件残留'
      ],
      approach: '先验证纯净文件名与归属目录，with session.get 流式读写入唯一 tmp 文件，os.replace 提交，finally 清理残留 tmp。'
    }
  },
  {
    id: 'HTTP-237', module: 'HTTP', topic: '文件上传与下载', type: '编程题', difficulty: '基础应用', studyDate: '12月26日',
    title: '编写安全封装的多文件/附带表单上传函数 upload_product_image',
    prompt: '请编写 `upload_product_image(session: requests.Session, upload_url: str, sku: str, image_path: Path, *, max_bytes: int = 5 * 1024 * 1024, timeout: tuple[float, float] = (3.0, 30.0)) -> dict`：1）先校验 `image_path.is_file()` 存在、文件后缀仅限 `{".png", ".jpg", ".jpeg", ".webp"}`（不区分大小写）、文件体积 `0 < size <= max_bytes`（不合法立即抛 `ValueError`）；2）根据后缀映射正确的 MIME（如 `.jpg`/`.jpeg` -> `"image/jpeg"`，`.png` -> `"image/png"`，`.webp` -> `"image/webp"`）；3）使用 **`with open(image_path, "rb") as f:`** 保证 Windows 下用完立刻解锁关闭句柄，发 `session.post(upload_url, data={"sku": sku}, files={"image": (image_path.name, f, mime)}, timeout=timeout)`；4）调用 `resp.raise_for_status()` 后返回 `resp.json()`。',
    answer: '见参考代码与验收标准',
    explanation: '本地前置校验文件是否存在、大小和后缀，既给用户毫秒级报错又节省无用网络传输；严格 `with open(..., "rb")` 则杜绝了 Windows 文件句柄泄露和死锁问题。',
    objective: '写出兼具本地前置校验、正确 MIME、表单附加字段及跨平台句柄安全关闭的上传函数',
    scenario: '为 `Inventory_Manager_test` 增加上传商品主图到后端媒体服务的功能。',
    referenceCode: `from pathlib import Path
import requests

_MIME_MAP = {
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp",
}

def upload_product_image(
    session: requests.Session,
    upload_url: str,
    sku: str,
    image_path: Path,
    *,
    max_bytes: int = 5 * 1024 * 1024,
    timeout: tuple[float, float] = (3.0, 30.0),
) -> dict:
    if not sku or not sku.strip():
        raise ValueError("sku 不能为空")
    if not image_path.is_file():
        raise FileNotFoundError(f"图片文件不存在: {image_path}")

    ext = image_path.suffix.lower()
    if ext not in _MIME_MAP:
        raise ValueError(f"不支持的图片格式: {ext}")

    size = image_path.stat().st_size
    if size <= 0 or size > max_bytes:
        raise ValueError(f"图片文件大小异常 ({size} bytes)，需在 1..{max_bytes} 之间")

    mime = _MIME_MAP[ext]
    with open(image_path, "rb") as f:
        resp = session.post(
            upload_url,
            data={"sku": sku.strip()},
            files={"image": (image_path.name, f, mime)},
            timeout=timeout,
        )
    resp.raise_for_status()
    return resp.json()`,
    interviewQuestion: '如果遇到某个坏心眼用户把一个木马 `.exe` 脚本重命名为 `hack.png` 传上来，光在前端或客户端脚本里校验 `image_path.suffix` 够安全吗？（绝对不够！**服务端**必须校验文件头魔数 Magic Bytes 如 PNG 开头 `\\x89PNG` 甚至重编码图片，不能只信文件名后缀和客户端传来的 `Content-Type`！）',
    source: SOURCES.REQUESTS,
    codingSpec: {
      inputReq: 'session、upload_url、sku、image_path、max_bytes、timeout',
      outputReq: '服务端返回的 JSON dict，校验不通过抛 FileNotFoundError / ValueError',
      constraints: '必须验证文件存在、非空且不超 max_bytes、后缀白名单；必用 with open(..., "rb")',
      example: 'upload_product_image(s, url, "P01", Path("p.jpg")) -> 发送 mime="image/jpeg" 且 data={"sku":"P01"}',
      testCases: [
        { input: '不存在路径或 .exe 后缀或 0 字节文件', expected: '本地拦截抛异常不发网络请求' },
        { input: '合法 .JPG（大写后缀）', expected: '正常匹配 MIME image/jpeg 且发送后文件句柄已释放' }
      ],
      acceptanceCriteria: [
        '大小写无关校验图片后缀并精准映射 MIME',
        'with open("rb") 安全管理文件句柄',
        '同时传递 data={"sku": ...} 与 files={"image": ...}'
      ],
      approach: '先后验证 sku、文件存在性、小写后缀白名单及 stat().st_size 范围，with 二进制打开后连同 data/files 发 post 并检查状态。'
    }
  },
  {
    id: 'HTTP-238', module: 'HTTP', topic: 'Session', type: '编程题', difficulty: '进阶应用', studyDate: '12月26日',
    title: '使用 threading.local() 实现多线程安全复用 requests.Session 的并发抓取器',
    prompt: '要使用 `ThreadPoolExecutor` 多线程并发拉取 50 个商品 SKU 详情而不破坏 `requests.Session` 线程安全性。请编写 `fetch_skus_concurrently(skus: list[str], base_url: str, *, max_workers: int = 4, session_factory=create_session_stub) -> dict[str, dict | None]`：1）使用 `threading.local()` 为每个工作线程延迟创建并缓存专属 `Session`（存在 `thread_local.session`），同时用一个列表记录创建过的所有 Session，在 `finally:` 中统一逐个 `s.close()` 防止线程销毁泄漏连接池！2）单条任务遇到 `404` 返回 `None`，遇到其他异常捕获记录为 `{"error": str(exc)}` 保证单个 SKU 失败不弄垮整批并发；3）返回 `{sku: result}` 映射字典。',
    answer: '见参考代码与验收标准',
    explanation: '`threading.local()` + `created_sessions` 注册表统一 `finally: close()` 是 Python 多线程下安全管理非线程安全资源池（数据库连接 / `requests.Session`）的标准经典范式！',
    objective: '掌握多线程并发下借助 threading.local() 安全隔离 Session 并统一回收连接池资源的完整写法',
    scenario: '高并发批量补全或同步几十个 SKU 的外部商品与价格详情。',
    referenceCode: `from concurrent.futures import ThreadPoolExecutor, as_completed
import threading
from typing import Callable
import requests

def fetch_skus_concurrently(
    skus: list[str],
    base_url: str,
    *,
    max_workers: int = 4,
    session_factory: Callable[[], requests.Session] = requests.Session,
) -> dict[str, dict | None]:
    tls = threading.local()
    created_sessions: list[requests.Session] = []
    lock = threading.Lock()

    def get_thread_session() -> requests.Session:
        sess = getattr(tls, "session", None)
        if sess is None:
            sess = session_factory()
            tls.session = sess
            with lock:
                created_sessions.append(sess)
        return sess

    def fetch_one(sku: str) -> tuple[str, dict | None]:
        sess = get_thread_session()
        try:
            resp = sess.get(f"{base_url.rstrip('/')}/products/{sku}", timeout=(2.0, 5.0))
            if resp.status_code == 404:
                return sku, None
            resp.raise_for_status()
            return sku, resp.json()
        except Exception as exc:
            return sku, {"error": str(exc)}

    results: dict[str, dict | None] = {}
    try:
        with ThreadPoolExecutor(max_workers=max_workers) as pool:
            futures = [pool.submit(fetch_one, sku) for sku in skus]
            for fut in as_completed(futures):
                sku, data = fut.result()
                results[sku] = data
        return results
    finally:
        for sess in created_sessions:
            sess.close()`,
    interviewQuestion: '为什么我们在往 `created_sessions.append(sess)` 里追加记录的时候还要特别加一把 `threading.Lock()`？（因为多个工作线程几乎同一毫秒第一次启动时可能同时执行 `append`，显式加锁是严谨并发编程的黄金习惯！）',
    source: SOURCES.REQUESTS,
    codingSpec: {
      inputReq: 'skus 列表、base_url、max_workers、session_factory',
      outputReq: '{sku: json_dict | None | {"error": ...}}',
      constraints: '使用 threading.local()；所有创建的 session 必须在 finally 中调用 .close()；404 返 None，其它单条错局部捕获',
      example: '4 个线程跑 20 个 SKU 最多只调用 4 次 session_factory 且全部关闭',
      testCases: [
        { input: 'skus=["P1", "P2", "P404", "P500"] max_workers=2', expected: 'P404->None, P500含error, 其他正常且全部 session 已 close' },
        { input: '多次任务运行在 max_workers=2', expected: 'session_factory 最多被调用 2 次（真正做到了每线程复用！）' }
      ],
      acceptanceCriteria: [
        '每个工作线程只创建复用一个专属 Session',
        '退出后无论成败全部 Session 均已 close',
        '单条失败不中断其他并发 SKU 拉取'
      ],
      approach: 'threading.local 懒加载线程私有 Session 并加锁登记到列表，ThreadPoolExecutor 并发调度后 finally 遍历关闭全部 Session。'
    }
  },
  {
    id: 'HTTP-239', module: 'HTTP', topic: 'Python requests', type: '编程题', difficulty: '进阶应用', studyDate: '12月30日',
    title: '综合实战：编写从外部商品 API 拉取、清洗校验并原子合并到本地 JSON 的同步器',
    prompt: '请编写 `Inventory_Manager_test` 的核心外部同步函数 `sync_products_from_api(session: requests.Session, api_url: str, target_json_path: Path, *, timeout: tuple[float, float] = (3.0, 10.0)) -> dict`：1）调用 `session.get(api_url, timeout=timeout)`，执行 `resp.raise_for_status()` 后解析 JSON（必须校验最外层是个非空 `list`，若为空 `list` 或非 `list` 抛出 `ValueError` 保护本地库存不被清空）；2）遍历每条原始商品字典做严格白名单清洗：`sku`（非空去白 `str`）、`name`（非空去白 `str`）、`price`（非 `bool` 数字且 `math.isfinite` 且 `> 0`，转 `round(float(price), 2)`）、`stock`（非 `bool` 整数且 `>= 0`）；不合格的记录入 `rejected_skus` 跳过，不中断合格商品；3）若 `target_json_path` 已存在则读取原有列表按 `sku` 建字典，用合格新商品更新合并（同 SKU 更新、新 SKU 新增，若原文件不存在则视为空库）；4）若合格更新数 `> 0`，采用**同目录 `.tmp` 写入 + `os.replace`** 原子保存到 `target_json_path`；5）返回统计摘要 `{"fetched": int, "updated": int, "rejected": int}`。',
    answer: '见参考代码与验收标准',
    explanation: '这道题就是 `12月30日` 项目实战的浓缩精华！短短几十行把网络状态校验、防空列表清库保护、防御性类型清洗（拒 `bool`/`NaN`/负库存）、增量合并更新和原子文件保存全部打通，真正做到“拉不回来不坏库、拉回脏数据不入库、写入断电不毁库”！',
    objective: '完成 Python + JSON 原子落盘 + 数据校验 + HTTP requests 端到端集成函数编写',
    scenario: '作为 `Inventory_Manager_test` 的外部商品同步服务核心逻辑。',
    referenceCode: `import json
import math
import os
from pathlib import Path
from uuid import uuid4
import requests

def _clean_product(raw: object) -> dict | None:
    if not isinstance(raw, dict):
        return None
    raw_sku, raw_name = raw.get("sku"), raw.get("name")
    if not isinstance(raw_sku, str) or not raw_sku.strip():
        return None
    if not isinstance(raw_name, str) or not raw_name.strip():
        return None

    price, stock = raw.get("price"), raw.get("stock")
    if isinstance(price, bool) or not isinstance(price, (int, float)) or not math.isfinite(price) or price <= 0:
        return None
    if isinstance(stock, bool) or not isinstance(stock, int) or stock < 0:
        return None

    return {
        "sku": raw_sku.strip(),
        "name": raw_name.strip(),
        "price": round(float(price), 2),
        "stock": stock,
    }

def sync_products_from_api(
    session: requests.Session,
    api_url: str,
    target_json_path: Path,
    *,
    timeout: tuple[float, float] = (3.0, 10.0),
) -> dict:
    resp = session.get(api_url, timeout=timeout)
    resp.raise_for_status()
    payload = resp.json()
    if not isinstance(payload, list) or len(payload) == 0:
        raise ValueError("远端返回商品列表格式异常或为空，已中止覆盖本地库存")

    valid_items: list[dict] = []
    rejected = 0
    for row in payload:
        cleaned = _clean_product(row)
        if cleaned is None:
            rejected += 1
        else:
            valid_items.append(cleaned)

    existing_map: dict[str, dict] = {}
    if target_json_path.exists():
        old_data = json.loads(target_json_path.read_text(encoding="utf-8"))
        for item in old_data:
            existing_map[item["sku"]] = item

    for item in valid_items:
        existing_map[item["sku"]] = item

    if valid_items:
        target_json_path.parent.mkdir(parents=True, exist_ok=True)
        tmp_path = target_json_path.parent / f".{target_json_path.name}.{uuid4().hex}.tmp"
        try:
            tmp_path.write_text(
                json.dumps(list(existing_map.values()), ensure_ascii=False, indent=2),
                encoding="utf-8",
            )
            os.replace(tmp_path, target_json_path)
        finally:
            if tmp_path.exists():
                tmp_path.unlink(missing_ok=True)

    return {"fetched": len(payload), "updated": len(valid_items), "rejected": rejected}`,
    interviewQuestion: '如果远端 API 这次一共发回来 3 条记录，结果 3 条全都不合格（`updated == 0`），看上面代码的 `if valid_items:` 逻辑，它有没有多余去重写 `products.json`？（没有！一条合法更新都没有时连磁盘写操作都跳过，保护原有文件内容和修改时间戳！）',
    source: SOURCES.PY_JSON,
    codingSpec: {
      inputReq: 'session、api_url、target_json_path、timeout',
      outputReq: '{"fetched": int, "updated": int, "rejected": int}，远端非 list 或空 list 抛 ValueError',
      constraints: '防 bool/NaN/None 混入；单条脏数据跳过计数不阻断合格数据；原子 os.replace 写入且不删除原有未涉及 SKU',
      example: '远端 2 合格 + 1 负库存 -> 更新 2 条并保留原库其余 SKU，返回 {"fetched":3,"updated":2,"rejected":1}',
      testCases: [
        { input: '远端返回 [] 空列表', expected: '抛 ValueError 且原 JSON 纹丝不动' },
        { input: '远端含 1 条 stock=True 脏数据 + 1 条正常数据', expected: 'rejected=1, updated=1，仅正常条目入库' },
        { input: '网络超时抛 ReadTimeout', expected: '向上传播异常，本地 JSON 完全未受损' }
      ],
      acceptanceCriteria: [
        '远端结构防空列表清空保护',
        '严格白名单类型清洗（含 bool/NaN 防御）',
        '与原库增量合并并临时文件原子 os.replace'
      ],
      approach: '先请求校验并拦空列表，逐条白名单清洗分类计数，读取已有数据按 SKU 合并后原子落盘。'
    }
  },
  {
    id: 'HTTP-240', module: 'HTTP', topic: 'Python requests', type: '编程题', difficulty: '基础应用', studyDate: '12月30日',
    title: '为上述 API 同步函数编写完整离线 pytest 测试集（覆盖正常、脏数据与超时保护）',
    prompt: '请编写 `pytest` 测试函数集合（利用 `tmp_path` 与自定义假 `Session` / `Response`），在**完全断网**的情况下全面验证 `sync_products_from_api`：1）`test_sync_merges_valid_and_skips_dirty`：在 `tmp_path / "products.json"` 预先写入 1 个旧商品 `P001`；模拟远端返回 3 条（新 `P002`、更新 `P001` 价格、脏数据 `{"sku": "BAD", "name": "坏", "price": 10, "stock": True}`），断言返回统计 `updated == 2, rejected == 1`，且磁盘 JSON 中 `P001` 已更新、`P002` 已新增、`BAD` 未入库；2）`test_sync_preserves_local_file_on_timeout`：模拟 `session.get` 抛出 `requests.ReadTimeout`，断言抛出 `ReadTimeout` 且原来 `tmp_path / "products.json"` 里的旧内容**原封不动丝毫未损**！',
    answer: '见参考代码与验收标准',
    explanation: '用 `pytest` 的 `tmp_path` + 轻量级假 Session 类（连 `monkeypatch` 都不用侵入全局），测试既清晰易读又完全跨平台安全，跑完自动回收临时目录！',
    objective: '掌握用 pytest tmp_path + FakeSession 验证 HTTP 集成与故障回滚完整性的实战测试写法',
    scenario: '`Inventory_Manager_test/tests/` 目录下验证 HTTP 集成与文件持久化的核心测试样例。',
    referenceCode: `import json
from pathlib import Path
import pytest
import requests

class _FakeSession:
    def __init__(self, response=None, exc=None):
        self._response = response
        self._exc = exc

    def get(self, url, timeout=None):
        assert timeout is not None, "必须显式传递 timeout"
        if self._exc is not None:
            raise self._exc
        return self._response

def _make_json_resp(status_code: int, payload) -> requests.Response:
    r = requests.Response()
    r.status_code = status_code
    r._content = json.dumps(payload, ensure_ascii=False).encode("utf-8")
    return r

def test_sync_merges_valid_and_skips_dirty(tmp_path: Path):
    db_file = tmp_path / "products.json"
    initial = [{"sku": "P001", "name": "旧鼠标", "price": 50.0, "stock": 10}]
    db_file.write_text(json.dumps(initial, ensure_ascii=False), encoding="utf-8")

    remote_payload = [
        {"sku": "P001", "name": "新鼠标", "price": 59.9, "stock": 15},
        {"sku": "P002", "name": "机械键盘", "price": 299, "stock": 5},
        {"sku": "BAD", "name": "布尔库存", "price": 10, "stock": True},
    ]
    fake_sess = _FakeSession(response=_make_json_resp(200, remote_payload))
    stats = sync_products_from_api(fake_sess, "https://fake.local/items", db_file)

    assert stats == {"fetched": 3, "updated": 2, "rejected": 1}
    saved = {item["sku"]: item for item in json.loads(db_file.read_text(encoding="utf-8"))}
    assert saved["P001"]["price"] == 59.9
    assert "P002" in saved
    assert "BAD" not in saved

def test_sync_preserves_local_file_on_timeout(tmp_path: Path):
    db_file = tmp_path / "products.json"
    original_text = json.dumps([{"sku": "P001", "name": "稳", "price": 10.0, "stock": 3}])
    db_file.write_text(original_text, encoding="utf-8")

    fake_sess = _FakeSession(exc=requests.ReadTimeout("slow supplier"))
    with pytest.raises(requests.ReadTimeout):
        sync_products_from_api(fake_sess, "https://fake.local/items", db_file)

    assert db_file.read_text(encoding="utf-8") == original_text`,
    interviewQuestion: '注意看 `_FakeSession.get` 里面悄悄加了一句 `assert timeout is not None`！在测试里验证被测函数确实传了 `timeout`、路径和参数，在测试方法论里叫什么？（行为/契约断言，防止日后有人不小心手滑删掉了 `timeout=timeout` 参数测试依然傻傻通过！）',
    source: SOURCES.PYTEST,
    codingSpec: {
      inputReq: 'pytest tmp_path、_FakeSession、sync_products_from_api',
      outputReq: '两个独立测试用例全绿且校验合并/过滤脏数据/超时不毁旧库',
      constraints: '零真实网络连接；断言 timeout 非空；使用 tmp_path 隔离文件',
      example: 'pytest tests/test_sync.py -> 2 passed',
      testCases: [
        { input: '运行 test_sync_merges_valid_and_skips_dirty', expected: '统计准确且 BAD 未写入磁盘' },
        { input: '运行 test_sync_preserves_local_file_on_timeout', expected: '抛 ReadTimeout 且磁盘内容 100% 保持原样' }
      ],
      acceptanceCriteria: [
        '构建完整伪造 Response 覆盖 JSON 与状态码',
        '断言同步调用确实传入了 timeout',
        '验证故障时本地文件零受损'
      ],
      approach: '设计极简 _FakeSession 验证入参并可注入响应或异常，结合 tmp_path 测试合并写入与超时回滚保护。'
    }
  },
  {
    id: 'HTTP-241', module: 'HTTP', topic: 'Python requests', type: '编程题', difficulty: '基础应用', studyDate: '12月26日',
    title: '实现支持自定义头与可选 Bearer 鉴权的 SSE 流式行解析辅助函数（为大模型/Agent 做好铺垫）',
    prompt: '未来学习 FastAPI 与大模型 / Agent Tool Calling 时，流式输出几乎全用 **SSE（Server-Sent Events）** 协议（`Content-Type: text/event-stream`，每条事件形如 `data: {"delta": "你"}` 或结束标志 `data: [DONE]`）。请编写 `iter_sse_json_events(resp: requests.Response) -> Iterator[dict]`（假定 `resp` 为开启 `stream=True` 的 SSE 响应）：1）先调用 `resp.raise_for_status()`；2）通过 `resp.iter_lines(decode_unicode=True)` 逐行迭代（注意显式传 `encoding` 避免默认乱码或直接传 UTF-8 解码，也可在进入前设 `resp.encoding = "utf-8"`）；3）忽略空行和以 `:` 开头的 SSE 注释心跳行；4）只解析以 `"data:"` 开头的行，去掉前缀并 `.strip()`；5）遇到 `"[DONE]"` 立即停止终止迭代；6）其余有效 JSON 行 `json.loads(...)` 后 `yield` 产出字典（最后在 `finally` 里确保 `resp.close()`）。',
    answer: '见参考代码与验收标准',
    explanation: '用今天学扎实了的 `requests` + `stream=True` + `iter_lines()`，几十行就能手写出一个纯正的 OpenAI / 通义 / DeepSeek 流式对话事件解析器——学透 HTTP 和 `requests` 后，后面的大模型后端开发其实是水到渠成的事！',
    objective: '把 requests 流式响应能力自然延伸至后续 AI Agent / LLM 流式接口（SSE）消费场景',
    scenario: '用标准 `requests` 手动消费流式 API 响应逐字接收增量内容。',
    referenceCode: `import json
from typing import Iterator
import requests

def iter_sse_json_events(resp: requests.Response) -> Iterator[dict]:
    resp.raise_for_status()
    if resp.encoding is None:
        resp.encoding = "utf-8"
    try:
        for raw_line in resp.iter_lines(decode_unicode=True):
            if not raw_line:
                continue
            line = raw_line.strip()
            if line.startswith(":") or not line.startswith("data:"):
                continue
            payload = line[len("data:"):].strip()
            if not payload or payload == "[DONE]":
                break
            yield json.loads(payload)
    finally:
        resp.close()`,
    interviewQuestion: '为什么我们在这段代码开头特意写了 `if resp.encoding is None: resp.encoding = "utf-8"`？（因为 SSE 响应头 `Content-Type: text/event-stream` 常常不带 `; charset=utf-8`，若不设成 `utf-8`，`iter_lines(decode_unicode=True)` 会按 `ISO-8859-1` 解码导致流出来的中文全变成乱码！）',
    source: SOURCES.REQUESTS,
    codingSpec: {
      inputReq: '开启 stream=True 的 SSE Response（或模拟 iter_lines 对象）',
      outputReq: '逐条 yield 解析后的 dict，遇 [DONE] 终止并关闭连接',
      constraints: '补全 UTF-8 编码防中文乱码；忽略空行与 : 心跳行；finally 保证关闭连接',
      example: 'lines=[": ping", "data: {\\"text\\": \\"好\\"}", "data: [DONE]"] -> [{"text": "好"}]',
      testCases: [
        { input: '含 : keepalive 心跳行、空行、data: {"a": 1}、data: [DONE]、data: {"a": 2}', expected: '只 yield {"a": 1}，遇 [DONE] 立即停止且触发 resp.close()' },
        { input: 'Content-Type 为 text/event-stream 未写 charset 含中文 UTF-8 字节', expected: '正确解出中文不乱码' }
      ],
      acceptanceCriteria: [
        '正确设置默认 UTF-8 编码避免 iter_lines 中文乱码',
        '过滤 SSE 注释心跳与空行',
        '生成器退出或异常时自动 close 连接'
      ],
      approach: '校验状态并兜底 UTF-8 编码，在 try...finally 中迭代 iter_lines 跳过注释与空行，剥离 data: 前缀解析 JSON 并遇 [DONE] 终止。'
    }
  },
  {
    id: 'HTTP-242', module: 'HTTP', topic: 'Python requests', type: '编程题', difficulty: '基础应用', studyDate: '12月31日',
    title: '实现带本地 ETag 文件缓存的轻量级 GET JSON 同步客户端 fetch_json_with_etag',
    prompt: '为节省外部商品 API 调用配额，请编写 `fetch_json_with_etag(session: requests.Session, url: str, cache_file: Path, *, timeout: tuple[float, float] = (3.0, 10.0)) -> tuple[bool, object]`（返回 `(from_cache, data)`）：1）若 `cache_file` 存在，读取其中的 `{"etag": str, "data": ...}`，发出带请求头 `If-None-Match: cached["etag"]` 的 GET 请求（若缓存不存在或损坏，则发普通不带条件的 GET）；2）调用 `resp.raise_for_status()`；3）若 `resp.status_code == 304` 且本地已有完整 `cached["data"]`，直接返回 `(True, cached["data"])`（不写盘！）；4）若收到 `200`，解析 `data = resp.json()`，提取响应头 `ETag`（若有），原子写入更新 `cache_file`（`{"etag": etag, "data": data}`）并返回 `(False, data)`。',
    answer: '见参考代码与验收标准',
    explanation: '这是把第 14 天（HTTP ETag / 304）和第 11/15 天（Python 文件原子保存 + `requests` 客户端）融会贯通的精彩小工具：既能白嫖服务端 304 不耗带宽和配额，又靠原子持久化把本地缓存跨重启留存下来！',
    objective: '打通 HTTP 协商缓存（ETag / 304）与本地 JSON 原子持久化客户端协同实现',
    scenario: '定时轮询外部商品目录或配置中心接口时节省 90%+ 流量和 API 配额。',
    referenceCode: `import json
import os
from pathlib import Path
from uuid import uuid4
import requests

def fetch_json_with_etag(
    session: requests.Session,
    url: str,
    cache_file: Path,
    *,
    timeout: tuple[float, float] = (3.0, 10.0),
) -> tuple[bool, object]:
    cached_etag: str | None = None
    cached_data = None
    has_cache = False

    if cache_file.exists():
        try:
            cached_obj = json.loads(cache_file.read_text(encoding="utf-8"))
            if isinstance(cached_obj, dict) and "data" in cached_obj:
                cached_etag = cached_obj.get("etag")
                cached_data = cached_obj["data"]
                has_cache = True
        except (OSError, ValueError):
            has_cache = False

    headers = {"If-None-Match": cached_etag} if (has_cache and cached_etag) else {}
    resp = session.get(url, headers=headers, timeout=timeout)
    resp.raise_for_status()

    if resp.status_code == 304 and has_cache:
        return True, cached_data

    data = resp.json()
    new_etag = resp.headers.get("ETag")
    if new_etag:
        cache_file.parent.mkdir(parents=True, exist_ok=True)
        tmp_path = cache_file.parent / f".{cache_file.name}.{uuid4().hex}.tmp"
        try:
            tmp_path.write_text(
                json.dumps({"etag": new_etag, "data": data}, ensure_ascii=False),
                encoding="utf-8",
            )
            os.replace(tmp_path, cache_file)
        finally:
            if tmp_path.exists():
                tmp_path.unlink(missing_ok=True)

    return False, data`,
    interviewQuestion: '如果本地缓存文件里原本的 `data` 不小心被人删损坏了（`has_cache` 为 `False`），上面代码发请求时会带旧 `ETag` 吗？（不会！因为只有确认本地 `has_cache` 完好可读时才附上 `If-None-Match`，彻底杜绝拿到 304 却没数据的尴尬！）',
    source: SOURCES.MDN_HTTP,
    codingSpec: {
      inputReq: 'session、url、cache_file (Path)、timeout',
      outputReq: '(from_cache: bool, data: object)',
      constraints: '缓存损坏时降级无条件请求；命中 304 返 (True, cached_data) 且不重写盘；200 带 ETag 时原子写盘更新缓存',
      example: '第1次 200 带 ETag -> (False, data)；第2次带 If-None-Match 收 304 -> (True, data)',
      testCases: [
        { input: 'cache_file 损坏为乱码文本', expected: '不崩溃、不发 If-None-Match，正常 200 重新覆盖恢复缓存' },
        { input: 'cache 有效，服务端返回 304', expected: '返回 (True, cached_data) 且不调用 cache_file 写操作' }
      ],
      acceptanceCriteria: [
        '缓存损坏自动优雅降级全量拉取',
        '只有实体 data 完整存在才发 If-None-Match',
        '新 ETag 更新采用临时文件原子 os.replace'
      ],
      approach: '安全尝试读取本地缓存体和 etag，按需组装 If-None-Match 请求，分支处理 304 命中和 200 原子更新缓存。'
    }
  },

  // === 场景分析题 (5) ===
  {
    id: 'HTTP-243', module: 'HTTP', topic: 'Session', type: '场景分析题', difficulty: '基础应用', studyDate: '12月26日',
    title: '场景分析：为什么循环拉取 500 次外部 API 时脚本越来越慢，甚至在 Windows 上报错端口耗尽？',
    prompt: '同事写了一个脚本在一个 `for sku in skus_500:` 循环里连续 500 次调用 `requests.get(f"https://api.example.com/p/{sku}", timeout=5)`。不仅每次耗时都慢得要命（每次 400ms 共 200 秒），跑到几千次时 Windows 下甚至报错 `WinError 10048: 通常每个套接字地址(协议/网络地址/端口)只允许使用一次`！请问底层发生了什么，改一句什么代码立刻解决？',
    answer: '每次裸调 `requests.get()` 都会**新建一个临时 `Session` -> TCP 三次握手 -> TLS 握手 -> 请求 -> 立刻关闭丢弃连接**！这既浪费了 90% 的时间在重复建连上，又在操作系统留下大量进入 `TIME_WAIT` 状态未回收的本地随机端口，跑得太快时直接打满 Windows 临时端口池（`WinError 10048`）！',
    explanation: '只需把循环放进 **`with requests.Session() as session:`** 改调 `session.get(...)`，只要服务端支持 `Keep-Alive`（HTTP/1.1 默认支持），这 500 次 HTTPS 请求会复用**同一条**已经握手好的 TCP/TLS 长连接发送，耗时往往直接从 200 秒暴降到二三十秒，本地端口始终只占用 1 个！',
    objective: '从操作系统 TCP TIME_WAIT 与 TLS 握手成本视角理解 Session 连接池的巨大价值',
    scenario: 'Windows 电脑高并发/大循环跑接口测试或批量数据同步脚本排错。',
    interviewQuestion: '如果遇到个别小作坊服务器明确返回 `Connection: close` 响应头拒绝持久连接，那用 `requests.Session()` 还能复用 TCP 连接吗？（不能，服务器要求断就得断，此时只有控制并发速率或升级服务端配置 Keep-Alive 才能彻底避免 `TIME_WAIT` 堆积！）',
    source: SOURCES.REQUESTS,
  },
  {
    id: 'HTTP-244', module: 'HTTP', topic: '文件上传与下载', type: '场景分析题', difficulty: '基础应用', studyDate: '12月26日',
    title: '场景分析：脚本下载 200MB 商品报表压缩包运行到一半崩溃，留下一份“假完整”损坏文件害惨下游！',
    prompt: '定时任务 `0 2 * * *` 凌晨两点用 `open("daily_stock.zip", "wb")` 边收流边往正式路径文件里写。结果那天凌晨两点零一分机房网络波动断连抛出 `ChunkedEncodingError` 退出；下游定时解压脚本只检查 `if Path("daily_stock.zip").exists():` 就直接拿那半截 87MB 的损坏压缩包去解压导入，引发数据灾难！怎么改才能彻底根治？',
    answer: '绝对禁止直接流式写入正式文件名！必须使用**“.tmp 临时文件 + 完整校验（加 SHA-256 或内容长度校验）+ `os.replace` 原子重命名 + `finally` 清理残留”**！',
    explanation: '在磁盘上，`os.replace(tmp_path, final_path)` 在同分区/同目录下是操作系统级原子操作。只有当全部 200MB 数据流圆满收完（如果服务端在响应头还提供了 `Content-Length` 或 `Content-MD5`/`ETag`/校验和文件，一并核对无误）后，正式文件名 `daily_stock.zip` 才会在一瞬间完整出现；任何半途中断只会清理删掉 `.tmp`，下游永远不可能看见“半截假文件”！',
    objective: '建立“流式下载绝不直写最终文件名，必须先 tmp 再原子 replace”的数据完整性铁律',
    scenario: '设计高可靠定时同步文件落地与跨程序交接机制。',
    interviewQuestion: '为什么强调 `.tmp` 临时文件必须建在和最终目标文件**同一个目录/同一个磁盘分区**下面，而不是偷懒放进系统 `/tmp` 或 `C:\\Temp` 再移动过去？（因为同分区内 `os.replace` 才是原子瞬间修改目录指针不复制数据；如果跨磁盘分区比如从 `C:` 移到 `D:`，`os.replace` 会直接报错 `OSError` 或退化成慢吞吞的非原子拷贝！）',
    source: SOURCES.PY_PATHLIB,
  },
  {
    id: 'HTTP-245', module: 'HTTP', topic: 'Python requests', type: '场景分析题', difficulty: '基础应用', studyDate: '12月30日',
    title: '场景分析：用 Python logging 记录外部接口同步异常时，如何避免既丢了堆栈又泄露了密钥？',
    prompt: '在重构 `Inventory_Manager_test` 的外部同步模块时，你在捕获到 `requests.RequestException` 后想用 Python `logging` 记录故障：既要方便明天早上运维打开日志一眼定位“哪个外部接口、传了什么非敏感参数、出了什么详细报错堆栈”，又绝不能把请求头里的 `Authorization: Bearer ...` 或 URL Query 里的 `api_key=...` 写进明文日志文件。你会怎么写这几行日志记录代码？',
    answer: '使用 `logger.exception("外部接口同步失败: method=%s url=%s", method, redact_url_secrets(url))`（在 `except` 块里 `logger.exception` 会自动附上完整 Python 异常栈），并确保打印前对 `url` 中的密钥参数和 `headers` 中的 `Authorization`/`Cookie`/`X-API-Key` 执行脱敏替换，同时在配置日志时避免随意把整个未脱敏的 `exc.request.headers` 整坨塞进日志！',
    explanation: '很多同学踩过一个小坑：自己代码里小心翼翼屏蔽了 `headers`，结果开启了 `urllib3` 底层 `DEBUG` 级别全量抓包日志，或者直接 `str(resp.request.headers)` 打印出去照样把密钥泄露在日志系统里！**生产环境切勿全局打开 `http.client.HTTPConnection.debuglevel = 1`**，统一通过专门的脱敏辅助函数输出结构化日志。',
    objective: '做到结构化排障日志与生产凭据脱敏安全合规兼得',
    scenario: '12月30日将 `print` 调试全面升级为规范 `logging` 时处理 HTTP 模块日志安全。',
    interviewQuestion: '为什么我们推荐写 `logger.exception("同步失败: url=%s", safe_url)` 传占位符参数，而不是 `logger.exception(f"同步失败: url={safe_url}")`？（除了延迟格式化性能更好，占位符传参也更利于结构化日志采集分析！）',
    source: SOURCES.PY_DOCS,
  },
  {
    id: 'HTTP-246', module: 'HTTP', topic: 'Python requests', type: '场景分析题', difficulty: '基础应用', studyDate: '12月31日',
    title: '场景分析：从本地 JSON 脚本架构演进到未来 FastAPI + 数据库项目，现在的代码组织该怎么铺路？',
    prompt: '回看你现在的项目目录：\n`Inventory_Manager_test/` 下有 `main.py`、`managers/product_manager.py`、`managers/order_manager.py`、`utils/file_handler.py`、`tests/`。当你明年学完 FastAPI 和 SQL 数据库后，怎么才能以**最小改动成本**把现在这套库存管理系统升级成真正的 Web 后端 API 服务？现在的 Python 模块分层做对了哪些事？',
    answer: '你现在的分层已经非常专业地迈出了最关键的一步：**业务管理逻辑（`managers/`）与数据存取层（`utils/file_handler.py`）和交互入口（`main.py`）三层解耦**！只要确保 `managers/` 里的核心业务方法（增删改查校验、扣库存、抛业务异常如 `ProductNotFoundError` / `InsufficientStockError`）**里面没有任何 `input()`、`print()` 和直接写死的 `requests` HTTP 响应对象**，未来只需把 `main.py` 换成 FastAPI 路由入口（把业务异常映射成 404/409/422 状态码）、把 `file_handler.py` 换成 SQL Repository，核心 `managers/` 业务逻辑和 `tests/` 几乎可以原封不动直接复用！',
    explanation: '这正是软件工程中著名的**分层解耦（Separation of Concerns）**：核心领域层（Domain/Managers）不依赖外围传输协议（CLI `input` 还是 HTTP FastAPI）也不死绑存储介质（JSON 文件还是 PostgreSQL），才叫真正“面向后续架构演进”的高质量代码！',
    objective: '把当前 `Inventory_Manager_test` 架构与未来 FastAPI / SQL 升级路线清晰打通，成为面试介绍项目的王牌亮点',
    scenario: '12月31日复盘总结项目架构，准备向面试官自信阐述项目分层设计哲学。',
    interviewQuestion: '如果面试官紧接着问：“你现在把商品存 JSON 文件，以后上并发多线程多个请求同时进来扣库存，单纯用读 JSON + 改字典 + `os.replace` 会出什么大问题？”你会怎么答？（会出**并发写丢失更新 Lost Update / 超卖问题**！A 和 B 同时读出库存 5 各扣 3，后写的覆盖先写的导致库存变成 2 实际卖了 6 件！单机临时可用文件锁或内存锁缓解，真正企业级解药正是引入支持 ACID 事务与行锁 `SELECT ... FOR UPDATE` 或原子 `UPDATE ... WHERE stock >= qty` 的 **SQL 数据库**和 **Redis**！）',
    source: SOURCES.PY_DOCS,
  },
  {
    id: 'HTTP-247', module: 'HTTP', topic: 'Python requests', type: '场景分析题', difficulty: '基础应用', studyDate: '12月31日',
    title: '场景分析：为什么在 Windows 电脑双击本地网站或跑脚本经常遇到编码或路径坑？三大跨平台防坑总结',
    prompt: '很多同学在自己的 Windows 笔记本上开发 `Inventory_Manager_test` 并准备把代码推送到 Linux 服务器/GitHub Actions CI 上跑 `pytest`。总结一下 Windows 与 Linux 开发跨平台最容易在 **Python 文件读写、Git 换行符、路径分隔符** 上踩的三个雷及一劳永逸的防坑代码写法？',
    answer: '三大跨平台雷区与治本之道：1）**文件编码坑**：Windows 中文系统 Python 老版本 `open()` 默认编码经常是 `GBK/cp936` 而非 Linux 的 `utf-8`，所以**所有 `open()`/`read_text()`/`write_text()` 一律显式传 `encoding="utf-8"`**；2）**路径分隔符坑**：Windows 用 `\\` 而 Linux 用 `/`，一律告别手拼 `"data\\\\products.json"`，改用 **`pathlib.Path("data") / "products.json"`**；3）**Git 换行符坑**：Windows 提交的 `CRLF (\\r\\n)` 会导致 Shell/CI 脚本或 `git diff` 报全篇改动，在项目根目录配好 **`.gitattributes`（`* text=auto eol=lf`）** 统一仓库存储与跨端行为！',
    explanation: '把这 3 条跨平台细节讲给面试官或落地到你自己的项目仓库，立刻展现出你是一个真正写过、跑过、部署测试过跨端项目的实战派，而不是只会纸上谈兵！',
    objective: '彻底扫除 Windows -> Linux 开发与测试中的编码、路径、CRLF 三大隐形坑',
    scenario: 'Windows 本地开发 Python + Git + HTTP 项目交付与 CI 运行。',
    interviewQuestion: '除了编码、路径、CRLF 之外，在 Windows 上写文件还有哪第 4 个很容易在 Linux 上发现不了的独有坑？（Windows 文件名**大小写不敏感**且对**正在被打开的文件句柄加强制排它锁**，例如未用 `with open()` 关闭就尝试 `os.remove()` 或 `os.replace()` 会报 `PermissionError [WinError 32]`！）',
    source: SOURCES.PY_PATHLIB,
  },

  // === 面试口述题 (3) ===
  {
    id: 'HTTP-248', module: 'HTTP', topic: 'Session', type: '面试口述题', difficulty: '面试实战', studyDate: '12月26日',
    title: '面试口述：requests.Session 底层是怎么优化性能的？多线程下直接共用 Session 有什么坑？',
    prompt: '面试官提问：“我看你在爬虫/外部接口同步脚本里用了 `requests.Session()`，它底层到底做了什么优化为什么比裸调 `requests.get()` 快？如果我想开多线程并发去调接口，把一个全局 Session 丢给 10 个线程一起用行吗？”',
    answer: '`requests.Session()` 核心靠底层 `urllib3` 的 **HTTPAdapter 连接池** 维护 TCP + TLS 的 **`Keep-Alive` 长连接复用**，省去了大量重复三次握手和 TLS 加密握手耗时并减少了 `TIME_WAIT` 端口堆积，同时自动托管 `CookieJar` 与公共默认请求头。但它**不是严格线程安全的**（共享修改 Cookies/状态存在竞争），多线程并发时应当用 `threading.local()` 为每个线程分配独立的 `Session` 并在退出时统一关闭！',
    explanation: '把性能原理（连接池 + Keep-Alive 省掉握手与端口耗尽）和并发安全边界（非线程安全 -> `threading.local()`）两个维度同时讲透，无懈可击。',
    objective: '深度掌握 Session 性能优化原理与并发安全边界',
    scenario: 'Python 后端工程师/爬虫/集成开发面试必问深度题。',
    interviewQuestion: '追问：既然 `Session` 可以复用长连接，那是不是连接池里永远留几万条连接不关闭最好？服务端或防火墙会怎么对待长时间闲置的连接？（当然不是！服务端 Nginx/负载均衡往往有 `keepalive_timeout` 比如 60 秒后主动发 FIN 关掉闲置连接，所以 `HTTPAdapter` 里要合理配置 `pool_maxsize`，且遇到复用极老的闲置连接偶发远端刚断开引发 `ConnectionResetError` 时适度重连或结合幂等重试！）',
    source: SOURCES.REQUESTS,
    interviewRubric: {
      structure: ['1. 裸调 requests.get 的隐形成本（每请求建拆独立连接）', '2. Session 连接池与状态管理两大核心优化机制', '3. 多线程并发下的线程安全性陷阱与 threading.local() 正解'],
      keyPoints: [
        '单次 `requests.get()` 每次请求内部临时新建 `Session`、建 TCP + TLS 连接、发完立即关闭，循环请求开销大且在操作系统留下大量 `TIME_WAIT` 端口耗尽',
        '`Session` 通过 `HTTPAdapter` 维护 `urllib3` 连接池（默认 `pool_maxsize=10` 可调优）复用 HTTP/1.1 `Keep-Alive` 长连接，大幅减少握手指数量级延迟；同时内置 `CookieJar` 和 `session.headers` 公共默认头合并（及单次传 `None` 剔除）',
        '多线程直接共享同一全局 `Session` **并非线程安全**（CookieJar 写入和部分内部状态竞争）；标准安全写法是用 **`threading.local()`** 让每个工作线程懒加载并复用自己专属的一份 `Session`，任务结束后统一 `close()` 释放'
      ],
      commonMistakes: [
        '以为 Session 只是“用来保存 Cookie 的字典”，不知道它底层的 TCP/TLS 连接池复用价值',
        '以为有 GIL 所以全局共享 Session 多线程一定线程安全'
      ],
      sampleAnswer: '`requests.Session()` 比直接裸调 `requests.get()` 快得多，原因在于单次 `requests.get()` 其实每次都在内部临时创建一个 Session、走完一整套 TCP 三次握手和 TLS 握手、拿完响应就拆掉关闭，高频请求时不仅慢，还很容易在 Windows/Linux 上造成大量 `TIME_WAIT` 端口耗尽。而显式复用 `requests.Session()` 后，它会通过底层 `HTTPAdapter` 和 `urllib3` 连接池维持 `Keep-Alive` 长连接，同一主机后续请求直接拿现成的连接发包，同时还能自动维护 `CookieJar` 和统一默认请求头（还能配置 `Retry` 策略和调大 `pool_maxsize`）。不过要特别注意，**`requests.Session()` 并不是严格线程安全的**，如果在并发操作 Cookies 或内部状态时直接把同一个全局 Session 扔给十几个线程共用，存在竞态风险。所以多线程并发下的标准做法是用 **`threading.local()`**，让每个工作线程各自持有和复用一个自己的专属 `Session`（既保连接复用又彻底无竞争），并在任务结束 `finally` 时逐一关闭清理；如果是异步 FastAPI 项目，则直接换用原生异步的 `httpx.AsyncClient`。'
    }
  },
  {
    id: 'HTTP-249', module: 'HTTP', topic: 'Python requests', type: '面试口述题', difficulty: '面试实战', studyDate: '12月30日',
    title: '面试口述：你在自己的 Inventory_Manager_test 项目中是如何串联 Python、Git 和 HTTP 保证代码质量的？',
    prompt: '面试官提问：“我看你简历上写了库存管理系统项目 `Inventory_Manager_test`，还拓展对接了外部 HTTP 接口同步功能。请向我介绍一下这个项目的架构分层、你是怎么防数据损坏和防脏数据的，以及平时开发是怎么用 Git 和 pytest 保障质量的？”',
    answer: '从四大工程维度展开真实项目亮点：1）**三层清晰解耦**（交互入口 `main.py` -> 领域业务与自定义异常 `managers/` -> 原子文件/HTTP 工具 `utils/`，无缝平滑衔接后续 FastAPI + SQL）；2）**数据与存储零损坏防线**（严苛白名单校验拒 `bool`/`NaN`/负库存 + 金额精度控制 + 同目录 `.tmp` + `os.replace` 原子写盘 + 外部同步空列表拒覆盖）；3）**健壮 HTTP 客户端**（Session 连接池 + 双元超时 + 分级重试排除非幂等 POST + 凭据日志脱敏）；4）**工程化护栏**（Git `feat/*` 分支隔离 + `.gitignore` 阻断密钥与运行数据 + `pytest` 配合 `tmp_path` 与 `FakeSession` 100% 离线覆盖正常/脏数据/超时不毁库测试）。',
    explanation: '这是帮你把这 16 天辛苦打磨出来的真实项目直接变成面试场上“最闪亮的 3 分钟自我项目陈述”的实战话术模板！一定要用自己真写过验证过的代码细节来讲，底气十足！',
    objective: '打磨面向真实后端求职面试的 3 分钟高含金量项目架构陈述',
    scenario: '求职面试开场介绍自身实践项目经历的核心高光题。',
    interviewQuestion: '追问：如果明天业务突增要从单机脚本改造成多用户同时在线访问的 Web 后台，你当前用 JSON 文件存储的方案哪个环节最先顶不住，怎么平滑替换升级？（并发写入文件锁冲突与跨进程库存扣减超卖问题最先顶不住；因为已经做好了 `utils` 持久化层隔离，只需将文件读写层平滑替换为 PostgreSQL 事务 + 行级锁/条件更新，上层业务与测试框架核心逻辑均可复用！）',
    source: SOURCES.PY_DOCS,
    interviewRubric: {
      structure: ['1. 项目定位与三层解耦架构设计', '2. 两大核心技术防线（数据校验与原子存储 + 健壮 HTTP 客户端）', '3. 工程化保障（离线 pytest 覆盖 + Git 分支规范与安全防泄露）', '4. 架构演进清醒认知（何时从 JSON 升级至 SQL/FastAPI）'],
      keyPoints: [
        '架构解耦：`main.py` 入口、`managers/`（商品与订单核心业务、自定义异常如库存不足/商品不存在）与 `utils/`（安全原子文件持久化、HTTP 客户端）职责清晰分离，核心业务不死绑具体 IO/网络入口',
        '数据与存储安全：入库前对 SKU、价格（防 `bool`/`NaN`/负值与浮点误差）、库存做强校验；写文件坚决不用不安全的直接覆盖或 `"a"` 追加，全部通过同目录 `.tmp` 写完再 `os.replace` 原子替换；HTTP 同步时防空列表覆写并隔离单条脏数据',
        'HTTP 客户端健壮性：`requests.Session` 复用连接池、强制 `(connect, read)` 超时、区分幂等性不盲目重试非幂等 POST、密钥日志脱敏',
        '质量与协作：使用 `pytest`（结合 `tmp_path` 隔离文件、用 Fake/monkeypatch 离线验证超时与 5xx 故障绝不破坏本地旧库存）；Git 遵循 `feat/*` 分支开发、PR/review 合并、`.gitignore` 屏蔽 `.env`/本地数据/临时文件且严禁密钥入史'
      ],
      commonMistakes: [
        '只会干巴巴念目录名（“我有个 main.py 和 products.json，实现了增删改查”），说不出任何工程防坑思考和演进局限'
      ],
      sampleAnswer: '`Inventory_Manager_test` 虽然是从单机库存管理起步，但我在设计时刻意按企业后端的工程标准来做分层和防坑。结构上我做了三层解耦：`main.py` 只负责交互入口，商品和订单校验、扣减以及自定义异常（比如商品不存在、库存不足）全收口在 `managers/` 层，而文件原子读写和外部 HTTP 同步接口封装在 `utils/` 层——这样以后迁移到 FastAPI 和 SQL 数据库时，核心业务层几乎不用重写。在数据可靠性上我重点踩平了几个坑：比如为了防止改一半断电把 `products.json` 写碎，我没有用普通覆盖更不会用 `"a"` 模式追加，而是封装了写同目录 `.tmp` 临时文件再 `os.replace` 的原子保存；在对接外部 API 同步商品数据时，我给 `requests.Session` 强制加了建连和读超时、对返回字段做防 `bool` 和 `NaN` 混入的严格白名单校验、如果上游抽风返回空列表或超时就直接阻断并保证本地库存文件纹丝不动。平时开发我都用 Git 开独立 `feat/*` 分支提交，用 `.gitignore` 严格管住 `.env` 和运行时数据文件绝不把密钥带入历史，并用 `pytest` 的 `tmp_path` 和离线模拟客户端把正常合入、脏数据跳过、超时回滚这些分支全都跑通测试才合并。当然我也清楚 JSON 文件只适合单机演示，真到高并发多用户Web 服务时必须切到关系型数据库事务来彻底解决并发超卖问题。'
    }
  },
  {
    id: 'HTTP-250', module: 'HTTP', topic: 'Python requests', type: '面试口述题', difficulty: '面试实战', studyDate: '12月31日',
    title: '面试口述：12月31日终极收官复盘——如果今天从零排查一个“前端点击提交订单没反应、后端没入库”的全链路故障，你怎么查？',
    prompt: '面试官最后考一道端到端排错综合题：“假设你以后写的后端服务上线了，客服反馈用户点击‘创建订单’没反应，库存也没扣。涵盖浏览器前端、网络/HTTP、后端 Python 代码、Git 最近发布这几个环节，你拿到问题后从外到内（或从表到里）的完整排错排查路线图是什么？”',
    answer: '按“**前端表现 & 抓包 HTTP 报文 -> 网关/CORS/TLS 传输 -> 后端入口校验与业务异常日志 -> 数据持久化与并发状态 -> Git 近期变更回溯**”五个层次逐级定位：先看浏览器 Network 面板确认请求有没有发出去、发向哪个 URL/方法、是不是卡在 `OPTIONS` CORS 或 401/422；再对请求 ID 查后端结构化日志看有没有进到路由、抛出的是 `ValidationError`、`HTTPError`、`ReadTimeout` 还是持久化失败；最后结合 `git log -n 5` 与 `git bisect` 快速定位问题提交并验证单元测试或安全回滚！',
    explanation: '这道终极压轴题把 16 天学习的全部功力（HTTP 状态码/方法/请求体/CORS/超时 + Python 异常堆栈/数据校验/logging/文件或数据库写入 + Git 日志对比/回退/pytest 复现）拧成了一股真正能解决线上复杂故障的后端工程作战能力！',
    objective: '打通跨前端抓包、HTTP 协议、Python 后端代码与 Git 变更排查的全链路故障定位思维',
    scenario: '真实工作第一周接手线上 Bug 反馈时的标准排查思维流（SOP）。',
    interviewQuestion: '如果在排查时用 `git log` 确认是昨晚某次上线引入的 Bug，在生产应急时为了 1 分钟止血，应该先用 `git reset --hard` 强推、还是用 `git revert` 生成一个反向提交重新发布？（公共生产主分支永远用 **`git revert`** 保留审计记录且零破坏他人历史！）',
    source: SOURCES.MDN_HTTP,
    interviewRubric: {
      structure: ['1. 第一层：浏览器抓包与 HTTP 报文核查（发了没？方法/头/体/状态码？）', '2. 第二层：网络中间件与 CORS/鉴权/超时边界排查', '3. 第三层：后端 Python 应用日志与业务校验/持久化排查', '4. 第四层：Git 变更溯源、最小 pytest 复现与安全止血恢复'],
      keyPoints: [
        '浏览器 F12 Console + Network 抓包：确认按钮点击到底有没有发出请求（前端 JS 报错？）；若发出，看 URL/Method 是否正确（有没有发错成 GET 或 404/405？）、有没有 `OPTIONS` 预检报 CORS 拦截、还是返回了 `401`/`422`/`500`/`504` 超时',
        '若请求进了后端却没扣库：按 `X-Request-ID` 查后端 `logging` 结构化日志和异常堆栈，核对是不是请求体字段不符校验失败（`422`）、业务校验拦下（库存不足/重复幂等键 `409`）、下游超时（`Timeout`），还是写存储时出现异常或忘记提交保存/原子写入失败',
        '代码变更溯源：利用 `git log -n 10` / `git diff` 核查最近上线改动（疑难回归可用 `git bisect` 二分定位），优先通过 `git revert` 安全回滚线上故障提交止血，随后在本地特性分支编写能复现该故障的 `pytest` 回归测试用例修复并全绿后再重新上线'
      ],
      commonMistakes: [
        '只会盲目喊“重启一下服务器试试”或者不看抓包状态码直接埋头在几百行后端代码里乱加 `print`'
      ],
      sampleAnswer: '遇到这种全链路反馈“点提交没反应、数据没入库”的问题，我会严格按照从请求源头到存储落地的四步分层排查。第一步看**浏览器与 HTTP 现场**：打开 F12 Console 看有没有前端脚本报错，切到 Network 看点击时请求到底发没发出去——如果发出了，重点看请求方法、URL、`Content-Type`（比如是不是表单当成 JSON 报了 422）、请求体是否正确，以及响应是 `OPTIONS` CORS 报错、401 未登录、409 冲突还是 5xx/超时。第二步进**后端日志与代码**：确认请求确实穿过网关进了 Python 服务后，按 Trace/Request ID 查后端 `logging` 日志与完整异常堆栈，看是不是请求校验拦截、自定义业务异常被捕获处理、调用第三方依赖没设短超时挂住，还是最后写存储时忘了持久化保存或发生写入权限/异常回滚。第三步做**变更溯源**：用 `git log` 和 `git diff` 对比最近一次发版到底动了哪几行配置或代码，复杂隐患还可以用 `git bisect` 二分定位引入提交。如果线上影响面大，先在主干用 `git revert` 优雅生成反向提交紧急恢复服务；然后再在本地特性分支写一条专门复现这个 Bug 的 `pytest` 用例，修完跑全绿测试再重新发布。'
    }
  }
]);
