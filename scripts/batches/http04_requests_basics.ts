import { buildBatch, SOURCES } from './schema';

export const http04 = buildBatch([
  // === 单选题 (12) ===
  {
    id: 'HTTP-151', module: 'HTTP', topic: 'Python requests', type: '单选题', difficulty: '入门', studyDate: '12月26日',
    title: 'requests 库中为什么绝对不能用 f-string 手动拼接 Query 参数？',
    prompt: '需要用 Python `requests` 请求搜索商品接口 `https://api.example.com/products`，传入搜索关键字 `q = "C++ & 100% 纯棉"` 和分页 `page = 2`。最安全规范的写法是？',
    opts: [
      '`requests.get(f"https://api.example.com/products?q={q}&page={page}", timeout=5)`',
      '`requests.get("https://api.example.com/products", params={"q": q, "page": page}, timeout=5)`（由 `requests` 自动对 `&`、`+`、`%` 和中文做安全 URL 百分号编码）',
      '把 `q` 放进 `data={"q": q}` 发 GET 请求',
      '先手动把空格替换成下划线再拼接'
    ],
    answer: 'B',
    explanation: '如果用 f-string 直接拼接，`q` 里面的 `&` 会把参数强行截断成两个未知参数，`+` 会被服务端解码成空格，`%` 可能直接引发服务端 URL 解码报错！使用 `params=...` 交给 `requests` 底层标准百分号编码，既安全又防参数注入。',
    objective: '养成用 params 字典传 Query 参数而非手动拼串的铁律',
    scenario: '从外部供应商 API 按关键字检索中文或特殊符号商品。',
    interviewQuestion: '如果同一个 Query 参数名要传多次（例如 `?tag=promo&tag=hot`），`params` 字典怎么传？（`params={"tag": ["promo", "hot"]}` 或元组列表 `[("tag", "promo"), ("tag", "hot")]`！）',
    source: SOURCES.REQUESTS,
  },
  {
    id: 'HTTP-152', module: 'HTTP', topic: 'GET / POST 请求', type: '单选题', difficulty: '入门', studyDate: '12月26日',
    title: 'requests.post 中 json= 与 data= 的本质区别',
    prompt: '调用一个接收标准 JSON 请求体的 REST 接口 `POST /api/v1/products`，以下哪种 `requests.post` 调用最符合协议规范？',
    opts: [
      '`requests.post(url, data={"sku": "P1", "price": 99}, timeout=5)`',
      '`requests.post(url, json={"sku": "P1", "price": 99}, timeout=5)`（自动 `json.dumps` 并自动设置请求头 `Content-Type: application/json`）',
      '`requests.post(url, params={"sku": "P1", "price": 99}, timeout=5)`',
      '`requests.post(url, body={"sku": "P1", "price": 99}, timeout=5)`'
    ],
    answer: 'B',
    explanation: '传 `data=dict` 时 `requests` 会把它编码成 HTML 表单格式 `sku=P1&price=99` 并设置 `Content-Type: application/x-www-form-urlencoded`，导致 FastAPI/Flask 期待 JSON 时直接返回 **`422` 或 `415`**！只有传 `json=dict` 才会真正自动序列化成 JSON 字符串并带上 `Content-Type: application/json`。',
    objective: '彻底分清 requests.post 的 data=（表单/原始字节）与 json=（JSON 序列化+头）',
    scenario: '新手用 `requests.post(url, data=payload)` 调自己写的 FastAPI JSON 接口却老收 422 Unprocessable Entity。',
    interviewQuestion: '如果遇到某个极其严格的签名接口，要求你必须按自己指定的 `json.dumps(payload, separators=(",", ":"), ensure_ascii=False)` 计算签名后再发一模一样的字节串，这时应该用 `json=` 还是 `data=`？（此时必须自己序列化好 `.encode("utf-8")` 传给 `data=`，并手动加上 `headers={"Content-Type": "application/json"}`，确保签名原文与发送字节一字不差！）',
    source: SOURCES.REQUESTS,
  },
  {
    id: 'HTTP-153', module: 'HTTP', topic: 'timeout', type: '单选题', difficulty: '入门', studyDate: '12月26日',
    title: '不传 timeout 参数调用 requests.get 的线上灾难隐患',
    prompt: '在 Python 生产代码或定时同步脚本里写了一句 `requests.get("https://partner.example.com/stock")` 而**没有传 `timeout`**。当对方服务器发生半死不活的 TCP 挂起（连上了但死活不回数据）时，会发生什么？',
    opts: [
      '`requests` 默认会在 10 秒后自动超时退出',
      '`requests` 的默认 `timeout` 是 **`None`（永不超时！）**，当前线程或整个后台同步进程可能会无限期死死卡住直到操作系统底层 TCP 崩溃或进程被强杀',
      '会自动重试 3 次后返回 `None`',
      '会立刻抛出 `ConnectionError`'
    ],
    answer: 'B',
    explanation: 'Requests 官方文档醒目黑体警告：**Requests 几乎所有函数默认没有全局超时限制！** 线上无数 Worker 进程打满雪崩事故的元凶，就是漏写一个 `timeout=...` 参数导致几个第三方慢接口把所有工作线程永久拖死！',
    objective: '把“每一次 requests 调用必传 timeout”刻入编码肌肉记忆',
    scenario: 'Code Review 定时拉取供应商库存或调用第三方支付/AI 接口代码。',
    interviewQuestion: '为什么很多代码静态扫描工具（如 ruff / flake8 / pylint）都会专门有一条规则报错提示 `requests` 调用缺少 `timeout`？（因为默认 `None` 极易造成进程永久阻塞挂死！）',
    source: SOURCES.REQUESTS,
  },
  {
    id: 'HTTP-154', module: 'HTTP', topic: 'timeout', type: '单选题', difficulty: '基础应用', studyDate: '12月26日',
    title: 'requests 中双元元组 timeout=(connect, read) 的精确含义',
    prompt: '调用 `requests.get(url, timeout=(2.0, 8.0))` 时，里面的 `2.0` 和 `8.0` 分别限制的是什么阶段的时间？',
    opts: [
      '最多等 2 秒，如果慢了再额外送 8 秒合计 10 秒总时长',
      '`2.0` 秒限制 **Connect Timeout（建立 TCP + TLS 连接握手的最长等待时间）**；`8.0` 秒限制 **Read Timeout（连接建好后，等待服务器两次连续数据包之间吐出响应数据的最长空闲等待时间）**',
      '`2.0` 是发送时间，`8.0` 是解析 JSON 时间',
      '总下载时间绝对不能超过 8 秒'
    ],
    answer: 'B',
    explanation: '超级高频误区澄清：**`timeout=(2, 8)` 并不是“整个大文件下载总耗时不能超过 8 秒”**！`read_timeout` 是指“服务器两次 `recv` 数据块之间的静默无响应间隙”不能超过 8 秒；如果对方每秒稳稳回 1KB（哪怕共传了 100 秒），`ReadTimeout` 并不会触发！需要控制**整体绝对总耗时**时还要在流式循环里用 `time.monotonic()` 自己计总预算！',
    objective: '准确掌握 connect_timeout 与 read_timeout（单次字节间等待）的底层语义',
    scenario: '对接慢响应 AI/报表导出接口时合理设置快速建连超时 `(3, 30)` 与总截止时间控制。',
    interviewQuestion: '如果一个接口每 1 秒吐 1 个字节给你，设置了 `timeout=(3, 5)`，结果对方一共吐了 60 秒才完，你的 `requests.get()` 会不会触发 `ReadTimeout`？（不会！因为每次间隔都只有 1 秒小于 5 秒，需结合 `stream=True` 与 `time.monotonic()` 手动防慢速拖死攻击！）',
    source: SOURCES.REQUESTS,
  },
  {
    id: 'HTTP-155', module: 'HTTP', topic: '异常处理', type: '单选题', difficulty: '基础应用', studyDate: '12月26日',
    title: '为什么服务端返回 404/500 时 requests.get 不会主动抛出异常？',
    prompt: '用 `resp = requests.get("https://api.example.com/products/NOT_EXIST", timeout=5)` 请求了一个不存在的商品，服务端返回了 `404 Not Found`。紧接着 `try/except requests.RequestException:` 代码块为什么**没有**捕获到异常？',
    opts: [
      '因为 `404` 不属于 `RequestException` 继承树',
      '因为 HTTP 正常收到了服务端发回的 404 报文（网络通信本身成功了！），`requests` 不会自动因 `4xx/5xx` 状态码抛异常，必须显式调用 **`resp.raise_for_status()`** 才会对 `400 <= status_code < 600` 抛出 `HTTPError`',
      '因为只有 `500` 才会自动抛异常，`404` 不会',
      '因为没传 `raise_error=True` 参数'
    ],
    answer: 'B',
    explanation: '记住：`requests` 认为只要拿到了 HTTP 响应（哪怕是 `502 Bad Gateway`），传输层就算成功完成了！紧跟一句 `resp.raise_for_status()`（或者根据具体状态码分支处理 `404`/`429`/`5xx`），是防止把服务端返回的 HTML 错误页当成正常 JSON 去解析崩溃的关键动作！',
    objective: '掌握 resp.raise_for_status() 与 4xx/5xx 显式校验习惯',
    scenario: '防止同步上游商品数据时因为对方 502 没抛异常导致后续 `resp.json()` 直接抛 `JSONDecodeError`。',
    interviewQuestion: '`resp.ok` 在遇到状态码 `302` 和 `404` 时分别返回 `True` 还是 `False`？（`resp.ok` 当且仅当 `status_code < 400` 时为 `True`，因此 `2xx` 和 `3xx` 为 `True`，`4xx` 和 `5xx` 为 `False`！）',
    source: SOURCES.REQUESTS,
  },
  {
    id: 'HTTP-156', module: 'HTTP', topic: 'Python requests', type: '单选题', difficulty: '基础应用', studyDate: '12月26日',
    title: 'resp.text、resp.content 与 resp.json() 的正确分工与中文乱码陷阱',
    prompt: '用 `requests.get()` 下载一张商品缩略图 PNG，或者拉取一个响应头故意漏写了 `charset=utf-8` 的中文网页导致 `resp.text` 中文全变成 `æ–‡ä»¶` 乱码。分别应当如何处理？',
    opts: [
      '图片用 `resp.text` 保存；乱码用 `resp.json()`',
      '二进制文件（图片/PDF/ZIP）必须取 **`resp.content`**（`bytes`）；当服务器未声明 charset 导致 `requests` 默认按 `ISO-8859-1` 解码 `text/*` 出现乱码时，可先设置 `resp.encoding = "utf-8"`（或 `resp.apparent_encoding`）再读取 `resp.text`，或直接对 `resp.content.decode("utf-8")`',
      '直接调用 `resp.raw.text`',
      '把 `resp.text` 写成 `"gbk"` 即可保存 PNG 图片'
    ],
    answer: 'B',
    explanation: '一条古老的 HTTP 坑：当响应头写了 `Content-Type: text/html` 却漏写 `; charset=utf-8` 时，`requests` 按 RFC 2616 默认假定是 `ISO-8859-1`（Latin-1），把 UTF-8 中文拆解成乱码！而对于 **`application/json`**，`resp.json()` 底层会自动按标准直接从字节探测 UTF-8/UTF-16/UTF-32！保存任何二进制文件则永远只碰 `resp.content`（或流式 `iter_content`）。',
    objective: '精通 resp.content (bytes) / resp.text (str + encoding) / resp.json() 三剑客',
    scenario: '批量抓取中文商品详情及下载商品图片落地保存到 `Inventory_Manager_test`。',
    interviewQuestion: '为什么有人把 `resp.text` 写成图片文件 `open("a.png", "w").write(resp.text)` 之后图片彻底损坏打不开？（因为 PNG 二进制字节经过字符编解码替换后字节早已面目全非，必须用 `"wb"` 模式写入原始 `bytes` 即 `resp.content`！）',
    source: SOURCES.REQUESTS,
  },
  {
    id: 'HTTP-157', module: 'HTTP', topic: '异常处理', type: '单选题', difficulty: '基础应用', studyDate: '12月26日',
    title: 'requests 异常捕获继承树顺序陷阱（HTTPError vs Timeout vs RequestException）',
    prompt: '在 `requests.exceptions` 异常继承关系中，下面哪种 `try / except` 多分支捕获写法能够正确区分“连接或读取超时”、“服务端返回了 4xx/5xx”、“其他所有网络错误”？',
    opts: [
      '把 `except requests.RequestException:` 写在最第一行，后面再写 `except requests.Timeout:`',
      '把**子类精确异常**写在前面：`except requests.Timeout:` -> `except requests.HTTPError:` -> `except requests.ConnectionError:` -> 最后兜底 `except requests.RequestException:`',
      '用 `except OSError:` 就够捕获 `HTTPError` 了',
      '捕获 `ValueError` 可以抓到 `JSONDecodeError` 就不能抓 `Timeout`'
    ],
    answer: 'B',
    explanation: '`RequestException` 是 `requests` 几乎所有网络与 HTTP 异常的**共同基类**（包括 `ConnectionError`、`Timeout`（其下还有 `ConnectTimeout` 和 `ReadTimeout`）、`HTTPError`、`TooManyRedirects`；新版 `requests` 的 `JSONDecodeError` 也同时继承了 `RequestException` 和标准 `json.JSONDecodeError`！）。如果把基类写在第一行，后面的子类分支永远进不去！',
    objective: '掌握 requests.exceptions 类层次与正确的先细后粗异常捕获顺序',
    scenario: '设计高可靠的外部接口调用客户端，针对 `Timeout`/`5xx` 可重试、针对 `400/404` 不盲目重试。',
    interviewQuestion: '如果我想写一个“**只对网络连接错误、超时或 `5xx/429` 触发重试，但对 `400`/`404` 客户端错误绝不傻等重试**”的逻辑，捕获 `HTTPError` 后怎么知道具体状态码？（通过 `exc.response.status_code` 读取！）',
    source: SOURCES.REQUESTS,
  },
  {
    id: 'HTTP-158', module: 'HTTP', topic: 'Python requests', type: '单选题', difficulty: '基础应用', studyDate: '12月26日',
    title: '用 requests 读响应 JSON 时的空响应体或 HTML 报错页陷阱',
    prompt: '某接口正常创建或删除时返回 `204 No Content`（响应体完全为空字节 `b""`），或者网关崩了返回 `502 Bad Gateway`（响应体是一段 Nginx HTML 网页）。此时直接调用 `resp.json()` 会发生什么？',
    opts: [
      '自动安全返回 `None` 或 `{}`',
      '直接抛出 **`requests.exceptions.JSONDecodeError`**（同时也是 `json.JSONDecodeError` / `ValueError` 的子类）导致程序崩溃！应当先检查 `resp.raise_for_status()`、状态码是否为 `204`，再安全 `try...except` 解析 JSON',
      '会返回原始 HTML 字符串',
      '会自动重新发一次请求'
    ],
    answer: 'B',
    explanation: '`204 No Content` 的 Body 是空的，调 `resp.json()` 必炸 `Expecting value: line 1 column 1`！很多 502/504 网关错吐的也是 HTML 而不是 JSON，所以在调用 `resp.json()` 前先 `raise_for_status()` + 判空/`204` + 捕获 `JSONDecodeError` 才是生产健壮写法。',
    objective: '防住空响应体（204）与非 JSON 报错页直接调用 resp.json() 导致的崩溃',
    scenario: '调用 `DELETE /api/products/{sku}`（返回 204）或遇上游网关吐 HTML 错误页时优雅处理。',
    interviewQuestion: '如果在 `requests` 里调用了 `resp.raise_for_status()`，但对方确实是 `422` 并且在 Body 里返回了宝贵的详细 JSON 错误说明 `{"details": [...]}`，怎么把这份错误详情打印到日志里而不是只看见干巴巴的 `422 Client Error`？（可以在 `except requests.HTTPError as e:` 里安全读取 `e.response.text` 或尝试 `e.response.json()`！）',
    source: SOURCES.REQUESTS,
  },
  {
    id: 'HTTP-159', module: 'HTTP', topic: 'GET / POST 请求', type: '单选题', difficulty: '基础应用', studyDate: '12月26日',
    title: 'requests 中发送自定义 Headers 与认证头的标准用法',
    prompt: '向需要认证且要求明确声明客户端标识的 REST 接口发请求时，如何正确传递 `Authorization` 和 `User-Agent`？',
    opts: [
      '`requests.get(url, auth_token="abc", timeout=5)`',
      '`requests.get(url, headers={"Authorization": f"Bearer {token}", "User-Agent": "InventoryClient/1.0"}, timeout=5)`（且响应 `resp.headers` 支持**大小写不敏感**字典读取如 `resp.headers.get("content-type")`）',
      '`requests.get(url, params={"Authorization": "Bearer abc"}, timeout=5)`',
      '把头名全部放进 `cookies` 字典里'
    ],
    answer: 'B',
    explanation: '`headers` 接收普通字符串键值字典；而 `resp.headers` 是 `requests.structures.CaseInsensitiveDict`，无论服务器吐的是 `Content-Type`、`content-type` 还是 `CONTENT-TYPE`，你用 `resp.headers.get("content-type")` 都能一次准确取到！',
    objective: '掌握 headers 传参及 CaseInsensitiveDict 大小写无关响应头读取',
    scenario: '编写对接标准 Bearer Token 接口的 Python 客户端函数。',
    interviewQuestion: '为什么不要把每条请求都带敏感 `Authorization` Token 的日志直接 `print(resp.request.headers)` 打到公开日志文件里？（会在日志中永久泄露线上有效访问令牌，打印前必须对 `Authorization`/`Cookie`/`X-API-Key` 做掩码脱敏！）',
    source: SOURCES.REQUESTS,
  },
  {
    id: 'HTTP-160', module: 'HTTP', topic: 'Python requests', type: '单选题', difficulty: '基础应用', studyDate: '12月26日',
    title: 'HTTPBasicAuth / auth=(user, pass) 参数做了什么事？',
    prompt: '调用某个支持 HTTP Basic Auth 的接口时，写了 `requests.get(url, auth=("admin", "s3cr3t"), timeout=5)`。`requests` 底层实际上往请求报文里添加了什么？',
    opts: [
      '把用户名密码拼进 URL `?user=admin&pass=s3cr3t`',
      '把 `"admin:s3cr3t"` 做 **Base64 编码**后，自动生成并放入请求头：`Authorization: Basic YWRtaW46czNjcjN0`',
      '用 AES-256 加密后放进请求体',
      '自动去请求登录页拿 Cookie'
    ],
    answer: 'B',
    explanation: 'HTTP Basic Auth 就是把 `username:password` 进行 Base64 编码（注意：**Base64 是编码不是加密**，因此 Basic Auth 绝对必须运行在 **HTTPS** 加密通道上！）。`requests` 传元组 `auth=(user, password)` 即可自动完成生成。',
    objective: '认清 auth=(u, p) 生成 Authorization: Basic <base64> 的本质及其对 HTTPS 的依赖',
    scenario: '对接监控告警接口、内网 Prometheus/Harbor/Jenkins 等 Basic Auth 接口。',
    interviewQuestion: '为什么有人用 `requests` 传了一个 `headers={"Authorization": "Bearer xxx"}` 同时又配置了 `.netrc` 文件，结果自己的 Bearer 头神秘消失被覆盖了？（这是一个极经典的 `requests` 坑：`requests` 默认 `trust_env=True`，若本机 `~/.netrc` 存在目标主机条目，会悄悄用 netrc 覆盖 `Authorization`！需要时应设 `session.trust_env = False`！）',
    source: SOURCES.REQUESTS,
  },
  {
    id: 'HTTP-161', module: 'HTTP', topic: '异常处理', type: '单选题', difficulty: '基础应用', studyDate: '12月26日',
    title: 'requests 中 SSLError 与错误地设置 verify=False 的安全警告',
    prompt: '测试环境对接自签名 HTTPS 接口报错 `requests.exceptions.SSLError: certificate verify failed`。很多网上的劣质回答建议直接写成 `requests.get(url, verify=False)`。为什么这种写法**绝对严禁带到生产代码**？',
    opts: [
      '因为 `verify=False` 会让请求速度变慢 10 倍',
      '因为 `verify=False` 会**彻底关闭 TLS 服务端证书与主机名校验**，使整个 HTTPS 形同虚设，任何人都能在咖啡馆/机房中间人（MITM）伪造证书窃听 Token 与篡改商品数据！正确做法是给 `verify="/path/to/ca-bundle.crt"` 指定内部受信任根证书路径',
      '因为 `verify=False` 不支持 POST 请求',
      '因为 Python 3.12 已经删掉了 `verify` 参数'
    ],
    answer: 'B',
    explanation: '永远不要把 `verify=False` 写死提交到业务代码里！公司内网自签证书应当把公司内部 CA 证书导出 `.pem`/`.crt` 文件路径传给 `verify=ca_path`（或仅在本地显式测试环境变量控制下使用），既解决证书报错又守住加密防中间人底线。',
    objective: '掌握 HTTPS 证书校验失败的正确安全解法（指定 CA 证书路径而非关闭 verify=False）',
    scenario: '在企业内网 HTTPS 服务间调用遇到自签证书时做出安全合规处理。',
    interviewQuestion: '除了用 `verify="/path/to/ca.pem"`，如果内网接口还要求“双向 TLS（mTLS，服务端也要校验客户端身份证书）”，`requests` 该传什么参数？（传 `cert=("/path/client.crt", "/path/client.key")`！）',
    source: SOURCES.REQUESTS,
  },
  {
    id: 'HTTP-162', module: 'HTTP', topic: 'GET / POST 请求', type: '单选题', difficulty: '入门', studyDate: '12月26日',
    title: 'requests 中发送 PATCH / DELETE 请求与处理 204 空响应',
    prompt: '使用 `requests` 对接 RESTful 商品接口做部分更新库存和删除下架商品时，最标准的调用方式是？',
    opts: [
      '只能用 `requests.get` 和 `requests.post`，其他方法不支持',
      '直接调用对应的动词函数：`requests.patch(f"{base}/products/{sku}", json={"stock": 50}, timeout=5)` 和 `requests.delete(f"{base}/products/{sku}", timeout=5)`',
      '用 `requests.post(url, method="DELETE")`',
      '用 `requests.update(url, json=...)`'
    ],
    answer: 'B',
    explanation: '`requests` 原生提供 `get`、`post`、`put`、`patch`、`delete`、`head`、`options` 全套快捷方法（底层都转发到 `requests.request(method, url, ...)`）。注意 `requests` 里**没有** `requests.update()` 这个方法！',
    objective: '熟记 requests 全部标准 HTTP 动词函数名',
    scenario: '编写 `Inventory_Manager_test` 的 HTTP 客户端封装模块。',
    interviewQuestion: '调用 `requests.delete(...)` 收到 `204 No Content` 后，如果客户端直接写 `return resp.json()` 会怎样，怎么封装统一解析辅助函数？（空体调 `resp.json()` 会抛 `JSONDecodeError`，统一封装在 `raise_for_status()` 之后先判断 `if resp.status_code == 204 or not resp.content: return None`！）',
    source: SOURCES.REQUESTS,
  },

  // === 多选题 (5) ===
  {
    id: 'HTTP-163', module: 'HTTP', topic: 'timeout', type: '多选题', difficulty: '基础应用', studyDate: '12月26日',
    title: 'requests 生产环境网络调用必选健壮性规范清单',
    prompt: '在后端服务或数据同步任务中通过 `requests` 调用外部 HTTP API 时，以下哪些属于必须落地的工程规范？（多选）',
    opts: [
      '每次请求显式设置合理 `timeout`（如 `timeout=(3.0, 10.0)`），严禁依赖默认 `None`',
      '查询参数用 `params=` 字典、JSON 体用 `json=` 参数，绝不用字符串拼接制造非法 URL 或非法 JSON',
      '检查状态码或调用 `resp.raise_for_status()` 后再安全解析 `resp.json()`（考虑 `204` 空体或 `JSONDecodeError`）',
      '将敏感认证头脱敏后记录结构化日志（含方法、脱敏 URL、状态码、耗时、异常类型）便于线上排障'
    ],
    answer: ['A', 'B', 'C', 'D'],
    explanation: 'A/B/C/D 四条合起来就是一份满分工业级 Python HTTP 客户端编写规范清单！',
    objective: '建立完整的生产级 HTTP 客户端质量标准意识',
    scenario: '给 `Inventory_Manager_test` 撰写对外同步库存 API 客户端模块前的技术验收标准。',
    interviewQuestion: '如果在打日志时把完整请求 URL `https://api.example.com/data?api_key=sk-123456` 直接记录进日志文件，有没有风险？（有！若认证参数不小心在 Query 中必须先脱敏再入日志！）',
    source: SOURCES.REQUESTS,
  },
  {
    id: 'HTTP-164', module: 'HTTP', topic: '异常处理', type: '多选题', difficulty: '基础应用', studyDate: '12月26日',
    title: 'requests 常见异常类及其真实触发原因对应关系',
    prompt: '关于 `requests.exceptions` 下各类异常的真实触发场景，说法正确的是？（多选）',
    opts: [
      '`ConnectTimeout`（`Timeout` 和 `ConnectionError` 公共?注：在 `requests` 中 `ConnectTimeout` 同时继承自 `ConnectionError` 和 `Timeout`）：TCP 建立连接握手超过指定 `connect` 秒数仍未连上',
      '`ReadTimeout`（继承自 `Timeout`）：连接已建立，但等待服务器返回下一个字节超过 `read` 秒数',
      '`HTTPError`：收到 `4xx/5xx` 响应后手动调用了 `resp.raise_for_status()` 时抛出',
      '`TooManyRedirects`：连续 3xx 重定向次数超过默认上限（默认 30 次，常见于循环跳转死循环）'
    ],
    answer: ['A', 'B', 'C', 'D'],
    explanation: '四条全部准确！值得一提的是个冷知识验证：`ConnectTimeout` 确实在 `requests` 源码中**多重继承自 `(ConnectionError, Timeout)`**，所以无论 `except Timeout` 还是 `except ConnectionError` 都能抓到建连超时；而 `ReadTimeout` 只继承 `Timeout` 不继承 `ConnectionError`！',
    objective: '精确认知 requests 各类网络异常对应的底层物理事件',
    scenario: '根据监控告警异常名称一秒区分“对方服务器挂了连不上”、“对方接口太慢算超时”还是“对方返回了 4xx/5xx 业务报错”。',
    interviewQuestion: '如果一个写着 `POST /orders` 创建扣款接口触发了 **`ReadTimeout`**（不是 `ConnectTimeout`），你能安全地认为“服务端肯定没收到我的订单，我直接原样重试再发一笔非幂等 POST”吗？（**绝对不能直接盲目重试！** `ReadTimeout` 说明 TCP 早就连上且你的 POST 请求大概率早就发给对方正在处理甚至已经写库成功了，只是回包慢！非幂等接口遇到 `ReadTimeout` 盲目重发会制造双倍重复扣款，必须依赖 `Idempotency-Key` 才敢安全重试！）',
    source: SOURCES.REQUESTS,
  },
  {
    id: 'HTTP-165', module: 'HTTP', topic: 'Python requests', type: '多选题', difficulty: '基础应用', studyDate: '12月26日',
    title: 'Response 对象常用核心属性与方法总结',
    prompt: '拿到 `resp = requests.get(...)` 返回的 `Response` 对象后，下列属性或方法的作用描述正确的有？（多选）',
    opts: [
      '`resp.status_code`：整数 HTTP 状态码（如 `200`, `404`）',
      '`resp.headers`：大小写不敏感的响应头字典 `CaseInsensitiveDict`',
      '`resp.elapsed`：`datetime.timedelta` 对象，记录从发送请求到收到响应头（或完整响应）花费的时间',
      '`resp.url`：经过所有自动重定向跟踪后的最终实际请求 URL'
    ],
    answer: ['A', 'B', 'C', 'D'],
    explanation: 'A、B、C、D 全部是日常调试与接口监控极其好用的 `Response` 内置属性（`resp.elapsed.total_seconds()` 常用来打接口耗时监控日志，`resp.history` 还能看到中间历次 301/302 重定向链！）。',
    objective: '全面熟悉 requests.Response 对象内置观测与解析属性',
    scenario: '构建带耗时统计和跳转链审计的 API 健康探测工具。',
    interviewQuestion: '如果接口从 `http://a.com` 跳了一次 `301` 到 `https://a.com`，怎么查看中间经历过的历史跳转状态码列表？（查看 `resp.history`，里面是历次中间重定向 `Response` 对象列表！）',
    source: SOURCES.REQUESTS,
  },
  {
    id: 'HTTP-166', module: 'HTTP', topic: 'GET / POST 请求', type: '多选题', difficulty: '基础应用', studyDate: '12月26日',
    title: 'requests 自动重定向（allow_redirects）在不同方法下的默认行为',
    prompt: '关于 `requests` 处理 `3xx` 重定向时的默认策略，下列哪些说法是正确的？（多选）',
    opts: [
      '对于 `GET`、`POST`、`PUT` 等大多数请求方法，`requests` 默认 `allow_redirects=True` 自动跟踪 `Location`',
      '对于 `HEAD` 请求，`requests` 默认 `allow_redirects=False`（不会自动跟踪重定向）',
      '如果接口是用于探测是否被重定向（或防范 SSRF 跳转到内网 IP），可以显式传入 `allow_redirects=False` 并检查 `resp.status_code` 与 `resp.headers.get("Location")`',
      '遇到 `301`/`302` 重定向响应时，`requests` 一定会把原有的 `POST` 继续用 `POST` 转发过去'
    ],
    answer: ['A', 'B', 'C'],
    explanation: 'A、B、C 均准确无误（`requests.head` 的源码默认 `allow_redirects=False`，与 `get` 不同是个著名面试细节！）。D 错误：遇到 `301`/`302` 时 `requests` 对 `POST` 跳转会改用 `GET` 转发，只有 `307`/`308` 才保留 `POST`。',
    objective: '掌握 allow_redirects 默认差异（HEAD vs GET）及防 SSRF 关闭自动跳转的工程用法',
    scenario: '安全测试或抓取仅需拿跳转地址的短链接服务。',
    interviewQuestion: '为什么安全工程师在服务端允许用户输入外部 URL 并由后端用 `requests.get()` 去抓取内容时，经常要求先解析 DNS 校验不是内网 IP 后还必须设置 **`allow_redirects=False`**？（防止攻击者填一个公网域名 `http://attacker.com/r` 绕过第一次 IP 校验，然后在请求响应里返回一个 `302 Location: http://169.254.169.254/latest/meta-data/` 诱导 `requests` 自动跳转偷云元数据！）',
    source: SOURCES.REQUESTS,
  },
  {
    id: 'HTTP-167', module: 'HTTP', topic: 'Python requests', type: '多选题', difficulty: '基础应用', studyDate: '12月26日',
    title: '在 requests 中正确设置与读取 Cookies 的方式',
    prompt: '关于用 `requests` 传递和读取 Cookie 的说法，正确的有？（多选）',
    opts: [
      '单次请求临时携带 Cookie 可以传 `requests.get(url, cookies={"sid": "abc"}, timeout=5)`',
      '读取服务端本次响应下发的 Cookie 可直接通过 `resp.cookies.get("sid")`',
      '如果要跨多个连续请求自动像浏览器一样保存并回传服务端下发的 `Set-Cookie`，应该使用 `requests.Session()` 而不是手写全局字典去拼',
      '传入 `cookies` 字典就自动开启了防 XSS 的 `HttpOnly` 浏览器执行引擎'
    ],
    answer: ['A', 'B', 'C'],
    explanation: 'A、B、C 是 `requests` 操作 Cookie 的核心方法。Python `requests` 不是浏览器 JS 引擎，不存在 DOM/XSS 问题，也不会自动像浏览器那样跑前端脚本（D 错误）。',
    objective: '掌握单次 cookies 参数、resp.cookies 读取与 Session 自动 Cookie Jar 管理的区分',
    scenario: '调用需要先 POST 登录接口拿 Cookie、再连续查订单列表接口的自动化测试脚本。',
    interviewQuestion: '如果单次 `requests.get(..., cookies=...)` 调用的网址发生了一次站内 `302` 跳转，你传的 `cookies` 字典默认行为会怎么样，和 `Session().cookies` 比有何不同？（使用 `Session()` 管理的 CookieJar 会严格遵守域名/路径/Secure 规则随会话保持；单次传入的 `cookies` 字典并不会持久保存到下一次独立请求里。）',
    source: SOURCES.REQUESTS,
  },

  // === 判断题 (5) ===
  {
    id: 'HTTP-168', module: 'HTTP', topic: 'timeout', type: '判断题', difficulty: '入门', studyDate: '12月26日',
    title: 'requests 默认拥有内置 30 秒超时保护不会永远卡住',
    prompt: '判断对错：Python `requests.get(url)` 如果不传 `timeout` 参数，库内部默认会在 30 秒后自动超时抛出异常，不用担心卡死线程。（A. 正确 / B. 错误）',
    opts: [
      '正确（内置 30 秒默认超时）',
      '错误（`requests` 默认 `timeout=None`，如果不显式传入 `timeout`，遇到对方连接静默不回包时调用线程将无限期挂起卡死！）',
      'GET 默认 30 秒，POST 默认不超时',
      'Python 3.11 以后自动改成 10 秒了'
    ],
    answer: 'B',
    explanation: '千万别错信“有默认超时”！Requests 官方明确把无默认超时写在最显眼的注意事项第一条：**Always pass a `timeout`!**',
    objective: '强化必传 timeout 的肌肉记忆',
    scenario: '排查生产 Celery/FastAPI 后台任务莫名其妙卡死不退出的常见元凶。',
    interviewQuestion: '为什么很多同学习惯写 `timeout=5`，这一个单数字表示什么意思？（`timeout=5` 等效于 `timeout=(5, 5)`，即连上建连最多等 5 秒 + 每次读数据块间隙最多等 5 秒。）',
    source: SOURCES.REQUESTS,
  },
  {
    id: 'HTTP-169', module: 'HTTP', topic: '异常处理', type: '判断题', difficulty: '入门', studyDate: '12月26日',
    title: 'resp.raise_for_status() 遇到 2xx 或 3xx 会抛出异常',
    prompt: '判断对错：如果服务端正常返回了 `201 Created` 或 `304 Not Modified`，调用 `resp.raise_for_status()` 时会因为状态码不等于 `200` 而抛出 `HTTPError`。（A. 正确 / B. 错误）',
    opts: [
      '正确（只要不是 200 就抛异常）',
      '错误（`raise_for_status()` 仅在状态码为 `4xx` 客户端错误或 `5xx` 服务端错误时抛出 `HTTPError`；对 `2xx` 和 `3xx` 一律安然无恙正常返回 `None`）',
      '对 `201` 不抛但对 `304` 必抛',
      '只在状态码 >= 500 时才抛'
    ],
    answer: 'B',
    explanation: '看源码即知：`raise_for_status()` 严格检查 `400 <= self.status_code < 600` 才抛出 `HTTPError`，`200`、`201`、`204`、`304` 都畅通无阻！（注意：如果你关闭了重定向 `allow_redirects=False` 想把 `302` 当报错拦下来，就不能只靠 `raise_for_status()` 而要手动检查 `status_code`！）',
    objective: '准确知晓 raise_for_status() 仅对 400..599 生效',
    scenario: '在对接 `POST` 返回 `201` 或协商缓存返回 `304` 的接口时正确编写状态检查。',
    interviewQuestion: '既然 `raise_for_status()` 在 `304` 时不抛异常，那么客户端收到 `304 Not Modified` 后如果顺手调 `resp.json()` 会发生什么？（因为 304 没有响应体，直接调 `resp.json()` 会立刻抛 `JSONDecodeError`！必须先单独判断 `if resp.status_code == 304:` 走缓存读取！）',
    source: SOURCES.REQUESTS,
  },
  {
    id: 'HTTP-170', module: 'HTTP', topic: 'GET / POST 请求', type: '判断题', difficulty: '入门', studyDate: '12月26日',
    title: 'requests.post(url, data={"a": 1}) 会自动把 Content-Type 设为 application/json',
    prompt: '判断对错：给 `requests.post()` 传入字典参数 `data={"sku": "P1"}` 时，`requests` 会自动把它转成 JSON 格式并将 `Content-Type` 设为 `application/json`。（A. 正确 / B. 错误）',
    opts: [
      '正确（data 和 json 参数效果完全一样）',
      '错误（传 `data=dict` 发送的是 `application/x-www-form-urlencoded` 表单格式；传 `json=dict` 才会转 JSON 并设置 `application/json`）',
      '只有传列表时才会设成 JSON',
      '会设为 `text/plain`'
    ],
    answer: 'B',
    explanation: '新手调试 JSON 接口最常犯的错误就是把 `json=payload` 写成了 `data=payload`！',
    objective: '彻底消除 data= 与 json= 混淆',
    scenario: '用 Python 脚本自测 FastAPI JSON POST 接口返回 422 时的第一时间定位。',
    interviewQuestion: '如果遇到某个老接口确实要求 `application/x-www-form-urlencoded` 表单格式提交登录账密（例如 OAuth2 Password Flow 的 `/token` 接口），此时必须传 `data=` 还是 `json=`？（必须传 `data={"username": u, "password": p}`！）',
    source: SOURCES.REQUESTS,
  },
  {
    id: 'HTTP-171', module: 'HTTP', topic: 'Python requests', type: '判断题', difficulty: '基础应用', studyDate: '12月26日',
    title: '如果调用 requests.post 时既传 json= 又传 data=，会只发 json 忽略 data 吗？',
    prompt: '判断对错：在 `requests` 中，`resp.json()` 每次都会直接把 `resp.text` 的缓存重新解析一遍，因此为了省内存不应该用来读非 UTF-8 编码响应。（A. 正确 / B. 错误）',
    opts: [
      '正确',
      '错误（`resp.json()` 底层直接读取原始 `resp.content` 字节按 JSON RFC 标准探测编码解码，比先过 `resp.text` 的 Latin-1 默认假设更准确！）',
      '仅支持 ASCII',
      '必须先设置 `resp.encoding` 才能调 `resp.json()`'
    ],
    answer: 'B',
    explanation: '`requests` 源码中 `resp.json()` 会先调用 `guess_json_utf(self.content)` 直接从原始字节自动检测 UTF-8 / UTF-16 / UTF-32 并解码解析，完全不受服务端 `Content-Type: application/json` 未写 `; charset=utf-8` 导致 `resp.text` 乱码的影响！',
    objective: '了解 resp.json() 比 resp.text 更懂 JSON UTF-8 编码探测的底层优势',
    scenario: '拉取未写明 charset 的 JSON 接口时优先直接调 `resp.json()` 而不要 `json.loads(resp.text)`。',
    interviewQuestion: '为什么很多老手不推荐写 `json.loads(resp.text)`，而推荐直接写 `resp.json()`？（如果响应头没带 `charset=utf-8`，`resp.text` 可能用 `ISO-8859-1` 解乱中文，再 `json.loads` 出来全都是乱码；`resp.json()` 直接从 `resp.content` 字节按 UTF-8 解码，中文完美无缺！）',
    source: SOURCES.REQUESTS,
  },
  {
    id: 'HTTP-172', module: 'HTTP', topic: '异常处理', type: '判断题', difficulty: '基础应用', studyDate: '12月26日',
    title: 'except requests.RequestException 可以捕获 ConnectionError 和 Timeout',
    prompt: '判断对错：`requests.exceptions.RequestException` 是 `ConnectionError`、`Timeout`、`HTTPError` 等几乎所有 requests 异常的基类，用 `except requests.RequestException:` 可以统一兜底捕获它们。（A. 正确 / B. 错误）',
    opts: [
      '正确（它是整个 requests 异常继承树的根异常类）',
      '错误（`HTTPError` 不继承自 `RequestException`）',
      '只捕获 `ConnectionError` 不捕获 `Timeout`',
      '`Timeout` 是内置 `TimeoutError` 的子类但不继承 `RequestException`'
    ],
    answer: 'A',
    explanation: '在 `requests.exceptions` 中，`RequestException(IOError)` 位于顶层，涵盖 `HTTPError`、`ConnectionError`、`Timeout`（`ConnectTimeout`/`ReadTimeout`）、`TooManyRedirects`、`URLRequired` 等，是写统一底层请求重试或兜底日志的理想基类。',
    objective: '确认 RequestException 基类在异常兜底设计中的统一地位',
    scenario: '封装全局 `safe_http_get()` 统一捕获网络异常并转为业务友好错误。',
    interviewQuestion: '如果是旧版本 `requests (< 2.27)` 或某些情况下的 `json.JSONDecodeError`，它是否总是 `RequestException` 的子类？（在旧版 `requests` 中 `resp.json()` 抛的是标准库 `json.JSONDecodeError` 即 `ValueError` 子类，并不是 `RequestException` 子类！新版 2.27+ 引入了同时继承两者的 `requests.exceptions.JSONDecodeError`，所以分别捕获 `(requests.RequestException, ValueError)` 最稳健跨版本！）',
    source: SOURCES.REQUESTS,
  },

  // === 填空题 (5) ===
  {
    id: 'HTTP-173', module: 'HTTP', topic: 'Python requests', type: '填空题', difficulty: '入门', studyDate: '12月26日',
    title: 'requests 自动为 4xx/5xx 响应抛出 HTTPError 的方法',
    prompt: '拿到 `resp = requests.get(url, timeout=5)` 后，为了在返回 `4xx` 或 `5xx` 状态码时主动抛出 `HTTPError` 异常防止把错误页当正常数据处理，应紧接着调用：`resp.________________()`。',
    answer: 'raise_for_status',
    acceptableAnswers: ['raise_for_status'],
    explanation: '`resp.raise_for_status()` 是 `requests` 代码中最标准的响应状态检验习惯。',
    objective: '熟练拼写 raise_for_status',
    scenario: '编写每一条 `requests` 接口调用后的第一行状态校验代码。',
    interviewQuestion: '如果把这句校验放进全局封装函数里，遇到 `404 Not Found` 时你一定希望它直接抛异常还是有时想直接当 `None` 返回？（对于单个详情查询 `get_product_by_sku`，遇到 `404` 常直接显式判断后返回 `None`，其它 `4xx/5xx` 再调用 `raise_for_status()`！）',
    source: SOURCES.REQUESTS,
  },
  {
    id: 'HTTP-174', module: 'HTTP', topic: 'GET / POST 请求', type: '填空题', difficulty: '入门', studyDate: '12月26日',
    title: 'requests.post 发送标准 JSON 数据时应使用的关键字参数名',
    prompt: '使用 `requests.post(url, ____=payload, timeout=5)` 可以自动将 Python 字典 `payload` 序列化为 JSON 字符串并自动附加 `Content-Type: application/json` 请求头。',
    answer: 'json',
    acceptableAnswers: ['json'],
    explanation: '必须用 `json=payload` 而非 `data=payload` 来发送 JSON 请求体。',
    objective: '牢记 json= 关键字参数',
    scenario: '向 RESTful API 提交新建商品 JSON 数据。',
    interviewQuestion: '如果 `payload` 字典里包含了 `datetime` 对象或 `Decimal` 对象，直接传给 `requests.post(..., json=payload)` 会成功还是报错？（会抛 `TypeError: Object of type Decimal is not JSON serializable`！必须先用 `json.dumps(..., default=...)` 手动转换好再用 `data=` + `Content-Type` 头发送！）',
    source: SOURCES.REQUESTS,
  },
  {
    id: 'HTTP-175', module: 'HTTP', topic: 'Python requests', type: '填空题', difficulty: '入门', studyDate: '12月26日',
    title: '获取 HTTP 响应原始二进制字节流的属性名',
    prompt: '当使用 `requests.get()` 请求下载一张商品 PNG 图片、PDF 发票或 ZIP 压缩包时，应读取 `resp.________` 属性获取原始 `bytes` 内容并写入 `"wb"` 模式打开的文件中（切勿读取 `.text`）。',
    answer: 'content',
    acceptableAnswers: ['content'],
    explanation: '`resp.content` 返回未经过字符集解码破坏的原始 `bytes`；而 `resp.text` 返回的是经过解码后的 Python `str`。',
    objective: '区分 resp.content (bytes) 与 resp.text (str)',
    scenario: '下载供应商接口返回的产品图片或 Excel 报表。',
    interviewQuestion: '如果下载的是一个 2GB 的超大压缩包，直接用普通 `requests.get(url)` 然后写 `resp.content` 到硬盘会有什么致命后果？（会把整个 2GB 瞬间全部撑进内存引起 OOM 崩溃！大文件必须传 `stream=True` 并配合 `resp.iter_content(chunk_size=8192)` 边收边写！）',
    source: SOURCES.REQUESTS,
  },
  {
    id: 'HTTP-176', module: 'HTTP', topic: 'timeout', type: '填空题', difficulty: '基础应用', studyDate: '12月26日',
    title: 'requests 显式区分建连超时与读取超时的参数传法',
    prompt: '如果希望 TCP 建连最多等 2 秒，建连成功后等待服务器回包的数据间隔最多等 10 秒，调用 `requests.get` 时应传参数：`timeout=________`（填写二元组形式）。',
    answer: '(2, 10)',
    acceptableAnswers: ['(2, 10)', '(2,10)', '(2.0, 10.0)', '(2.0,10.0)'],
    explanation: '`timeout=(connect_timeout, read_timeout)` 既能防对方宕机时死等建连（2 秒快速失败），又能给需要运算一会的慢查询接口预留足额读取等待（10 秒）。',
    objective: '掌握 timeout 二元组标准语法',
    scenario: '针对外部 API 接口制定精细化超时容忍策略。',
    interviewQuestion: '如果把 `timeout=10` 拆成 `(2, 10)`，一般 `connect_timeout` 为什么强烈建议设得比 `read_timeout` 小得多（比如 2~3 秒）？（正常网络 TCP+TLS 握手几百毫秒内就完成了，连 2~3 秒都建不起连接几乎就是机器挂了或网络不通，没必要白白等 10 秒！）',
    source: SOURCES.REQUESTS,
  },
  {
    id: 'HTTP-177', module: 'HTTP', topic: 'Python requests', type: '填空题', difficulty: '基础应用', studyDate: '12月26日',
    title: '自动根据响应字节内容推测编码解决 text 乱码的属性名',
    prompt: '当网页或接口返回的 `Content-Type: text/html` 忘记写 `charset=utf-8` 导致 `resp.text` 出现乱码时，可以把 `requests` 通过 `chardet/charset_normalizer` 从正文内容探测出的推测编码赋值回去：`resp.encoding = resp.________________`。',
    answer: 'apparent_encoding',
    acceptableAnswers: ['apparent_encoding'],
    explanation: '`resp.encoding` 取自响应头（头没写时对 `text/*` 默认猜 `ISO-8859-1`）；`resp.apparent_encoding` 则通过底层字符检测库直接分析响应字节真实编码（如 `utf-8` 或 `gb2312`），或者直接按已知编码赋值为 `"utf-8"`。',
    objective: '掌握 apparent_encoding 修复缺失 charset 响应头带来的中文乱码',
    scenario: '抓取老旧中文物流查询页面或供应商遗留 GBK/UTF-8 未标明编码页面。',
    interviewQuestion: '直接写 `resp.encoding = "utf-8"` 和 `resp.encoding = resp.apparent_encoding` 相比，在性能与准确率上各有啥优缺点？（`apparent_encoding` 需要扫描响应体统计字节频率，大页面稍耗 CPU 且短文本偶尔会猜偏；确定就是 UTF-8 的 API 直接指定 `"utf-8"` 最快最稳！）',
    source: SOURCES.REQUESTS,
  },

  // === 代码阅读题 (7) ===
  {
    id: 'HTTP-178', module: 'HTTP', topic: 'GET / POST 请求', type: '代码阅读题', difficulty: '基础应用', studyDate: '12月26日',
    title: '诊断 requests.post 参数错用与缺少 timeout 的三处连环 Bug',
    prompt: `某新手写了下面一段脚本向本地 \`Inventory_Manager_test\` 服务新增一条商品，结果服务端一直报错 \`422\` 或脚本偶尔卡死：

\`\`\`python
import requests

def create_product(base_url: str, sku: str, price: float):
    resp = requests.post(
        f"{base_url}/api/products?sku={sku}",
        data={"sku": sku, "price": price},
    )
    return resp.json()
\`\`\`

这段短函数里存在哪几处明确缺陷？`,
    opts: [
      '没有任何问题，可以直接上生产',
      '存在 4 处典型问题：1）漏传 **`timeout`** 存在无限卡死风险；2）用 **`data=`** 而不是 `json=` 发送字典，导致以表单编码发送而非 `application/json` 触发 422；3）没调用 **`resp.raise_for_status()`** 检查状态码就直接 `.json()` 易崩；4）多余地把 `sku` 用 f-string 硬拼进了 Query 参数（若含特殊字符还会被破坏）',
      '只是变量名 `base_url` 拼错了',
      '因为不能在函数里 `return resp.json()`'
    ],
    answer: 'B',
    explanation: '这段短短 6 行代码集齐了初学者调用 `requests` 几乎所有经典错误：无 `timeout`、`data=` 当 `json=`、不做状态码校验、手拼 URL 查询串。',
    objective: '形成对不良 requests 调用代码的一眼排雷嗅觉',
    scenario: 'Code Review 组员提交的外部 API 联调脚本。',
    interviewQuestion: '如果这个脚本不仅要连发 1 个商品，而是要在一个 `for` 循环里连续导入 500 个商品，上面还有哪一项重大性能优化点没用上？（应该创建并复用同一个 **`requests.Session()`** 来复用底层 TCP/TLS 连接池！）',
    source: SOURCES.REQUESTS,
  },
  {
    id: 'HTTP-179', module: 'HTTP', topic: '异常处理', type: '代码阅读题', difficulty: '基础应用', studyDate: '12月26日',
    title: '分析异常捕获分支顺序错误导致 ReadTimeout 被吞掉',
    prompt: `阅读下面代码，当远程接口连接成功但**后端卡住 15 秒没有回包（触发 \`ReadTimeout\`）**时，函数最终返回什么值？

\`\`\`python
import requests

def fetch_stock(url: str) -> str:
    try:
        r = requests.get(url, timeout=(2, 5))
        r.raise_for_status()
        return "ok"
    except requests.RequestException:
        return "general_net_err"
    except requests.Timeout:
        return "timeout_retry"
    except requests.HTTPError:
        return "http_err"
\`\`\`

最终返回值是？`,
    opts: [
      '`"timeout_retry"`',
      '`"general_net_err"`（因为 `RequestException` 是 `Timeout` 和 `HTTPError` 的父类，且被排在了第一个 `except` 分支，导致后面两个精确分支变成永远执行不到的死代码！）',
      '`"http_err"`',
      '直接未捕获崩溃'
    ],
    answer: 'B',
    explanation: 'Python `try...except` 严格自上而下匹配第一个符合 `isinstance` 的分支！由于 `ReadTimeout` -> `Timeout` -> `RequestException`，写在最上面的基类 `RequestException` 会把所有超时和 HTTP 错误全部吞进 `"general_net_err"` 分支里！',
    objective: '严防异常父类挡在子类之前导致的逻辑失效 Bug',
    scenario: '调试为什么“我明明专门写了超时重试逻辑，结果一超时全走了普通报错降级分支”。',
    interviewQuestion: '怎么在编写阶段或 CI 自动揪出这类“被父异常遮蔽的 dead except branch”？（除了人工仔细把最具体子类放最前，Pylint / Ruff 等 Lint 工具也会报 `unreachable` / `bad-except-order`！）',
    source: SOURCES.REQUESTS,
  },
  {
    id: 'HTTP-180', module: 'HTTP', topic: 'Python requests', type: '代码阅读题', difficulty: '基础应用', studyDate: '12月26日',
    title: '阅读并判断 requests.get 传入 headers 时大小写与自定义覆盖行为',
    prompt: `阅读下面使用模拟响应对象或 \`requests\` 逻辑的代码，分析 \`headers\` 字典覆盖和大小写读取行为：

\`\`\`python
import requests

r = requests.Response()
r.status_code = 200
r.headers = requests.structures.CaseInsensitiveDict({
    "Content-Type": "application/json; charset=utf-8",
    "X-RateLimit-Remaining": "58",
})
r._content = b'{"sku": "P100", "name": "\\xe9\\x94\\xae\\xe7\\x9b\\x98"}'

print(r.headers.get("x-ratelimit-remaining"))
print(r.json()["name"])
\`\`\`

上述代码运行输出为？`,
    opts: [
      '打印 `None` 和乱码',
      '打印 `58` 和 `键盘`（`CaseInsensitiveDict` 无视大小写精准查出 `"58"`，`r.json()` 直接按 UTF-8 解析原始字节 `_content` 得到中文 `"键盘"`）',
      '抛出 `AttributeError: can\'t set attribute`',
      '抛出 `UnicodeDecodeError`'
    ],
    answer: 'B',
    explanation: '`b"\\xe9\\x94\\xae\\xe7\\x9b\\x98"` 正是 `"键盘"` 的 UTF-8 字节序列；虽然这里甚至没设置 `r.encoding`，`r.json()` 照样精准按 UTF-8 完美解出 `"键盘"`，而 `CaseInsensitiveDict` 保证用小写 `"x-ratelimit-remaining"` 也能顺利命中 `"X-RateLimit-Remaining"`！',
    objective: '深入理解 Response 对象内部 _content、CaseInsensitiveDict 与 json() 解码机制',
    scenario: '在写 `pytest` 单元测试构造 mock `requests.Response` 对象时非常有用的实战技巧！',
    interviewQuestion: '写 `pytest` 测 `Inventory_Manager_test` 外部 HTTP 调用函数时，如何不用真的联网就能伪造一个几乎一模一样的 `requests.Response` 返回给被测函数？（就像上面那样实例化 `r = requests.Response(); r.status_code = 200; r._content = json.dumps(...).encode("utf-8")`，这样连 `r.raise_for_status()` 和 `r.json()` 都能真实执行！）',
    source: SOURCES.REQUESTS,
  },
  {
    id: 'HTTP-181', module: 'HTTP', topic: 'Python requests', type: '代码阅读题', difficulty: '基础应用', studyDate: '12月26日',
    title: '分析 params 传列表中包含 None 值时的 requests 序列化行为',
    prompt: `设计搜索接口封装函数 \`search_products\` 时，允许 \`category\` 和 \`min_price\` 为可选参数。观察下方代码：

\`\`\`python
import requests

def build_prepared_url(category=None, min_price=100, keywords=None):
    req = requests.Request(
        "GET",
        "https://api.example.com/products",
        params={"category": category, "min_price": min_price, "tag": keywords or []},
    ).prepare()
    return req.url

print(build_prepared_url(category=None, min_price=100, keywords=["hot", "sale"]))
\`\`\`

调用 \`build_prepared_url\` 后生成的最终完整请求 URL 是什么？`,
    opts: [
      '`https://api.example.com/products?category=None&min_price=100&tag=%5B%27hot%27%2C+%27sale%27%5D`',
      '`https://api.example.com/products?min_price=100&tag=hot&tag=sale`（`requests` 会**自动跳过值为 `None` 的键** `category`，并把列表 `["hot", "sale"]` 自动展开成重复键 `tag=hot&tag=sale`！）',
      '`https://api.example.com/products?category=&min_price=100&tag=hot,sale`',
      '会直接抛出 `TypeError`'
    ],
    answer: 'B',
    explanation: '这是 `requests` 非常人性化的设计亮点：`params` 中值为 `None`（或空列表 `[]`）的键值对会被优雅地**自动过滤掉不拼进 URL**！而多值列表 `["hot", "sale"]` 会自动展开为标准 `tag=hot&tag=sale` 多值查询参数。相反，如果想明确传空字符串 `?category=` 才传 `""`（但小心数字 `0` 不要被错误判断成 falsy 漏掉！）。',
    objective: '掌握 requests 对 params 中 None（忽略）、[]（忽略）、非空 list（展开多键）的处理规则',
    scenario: '优雅编写带多个可选筛选条件（分类、最低价、标签列表）的 API 客户端查询函数。',
    interviewQuestion: '如果某个可选筛选参数叫 `min_stock = 0`（库存大于等于 0），写成 `if min_stock:` 来决定是否放进 `params` 会犯什么错？（`0` 是 falsy，写成 `if min_stock:` 会把 `0` 丢掉！正确写法永远是 `if min_stock is not None:` 或者直接交给 `params={"min_stock": min_stock}` 让 requests 只剔除 `None`！）',
    source: SOURCES.REQUESTS,
  },
  {
    id: 'HTTP-182', module: 'HTTP', topic: '异常处理', type: '代码阅读题', difficulty: '进阶应用', studyDate: '12月26日',
    title: '分析 4xx 错误响应体提取辅助函数在面对 502 HTML 页时的表现',
    prompt: `阅读下面处理 \`requests\` HTTP 错误的辅助代码，当上游接口恰好返回 **\`502 Bad Gateway\` 且 Body 是 Nginx HTML 文本 \`<html>502</html>\`** 时，执行结果是什么？

\`\`\`python
import requests

def extract_error_detail(resp: requests.Response) -> str:
    try:
        resp.raise_for_status()
        return "OK"
    except requests.HTTPError as exc:
        body = exc.response.json()
        return f"HTTP {exc.response.status_code}: {body.get('detail')}"
\`\`\`

当收到 \`502\` + HTML Body 时会发生什么？`,
    opts: [
      '返回 `"HTTP 502: None"`',
      '在 `except` 块内部执行 `exc.response.json()` 时立刻二次引爆抛出未捕获的 **`JSONDecodeError`**（掩盖掉原来的 `502 HTTPError`！），导致上层看到的报错堆栈是 JSON 解析失败而不是 502 网关故障！',
      '自动重试 1 次后返回 `"OK"`',
      '返回 `"OK"`'
    ],
    answer: 'B',
    explanation: '极其真实的线上排查痛点！在错误处理 `except` 代码块里做二次 `json()` 解析却不加防备，一旦服务端（或中间代理 Nginx/WAF）返回一段 HTML 或纯文本错误，原本想提取详细错误反而炸出了一个让人一头雾水的 `JSONDecodeError`！正确做法是在 `except HTTPError` 内先 `try: ... except ValueError: body_preview = exc.response.text[:200]`。',
    objective: '避免错误处理块自己二次抛异常掩盖原始 HTTP 状态码',
    scenario: '编写能同时兼容 JSON 业务错（422）和代理 HTML 错（502/504）的 API 调用日志报错封装。',
    interviewQuestion: '记录非 JSON 错误响应体 `exc.response.text` 到日志时，为什么要做一个切片限制比如 `[:300]`？（因为万一上游 500 报错页是个几百 KB 的完整调试 HTML 页甚至包含完整页面源码，直接整段打日志会瞬间刷爆日志文件甚至撑爆单条日志长度上限！）',
    source: SOURCES.REQUESTS,
  },
  {
    id: 'HTTP-183', module: 'HTTP', topic: 'timeout', type: '代码阅读题', difficulty: '进阶应用', studyDate: '12月26日',
    title: '识别仅使用 requests timeout 元组却无法限制总下载时长的慢流隐患',
    prompt: `阅读下面从第三方供应商下载全量商品大 JSON 的代码。假定供应商服务器被黑或极端网络拥塞，**每间隔 4 秒才缓慢挤出 10 个字节**，且一共准备吐 10MB 数据。下面这段设置了 \`timeout=(2, 5)\` 的代码会如作者期望的那样“超过 5 秒就断开保护自己”吗？

\`\`\`python
import requests

def fetch_all_products(url: str) -> bytes:
    resp = requests.get(url, timeout=(2, 5))
    resp.raise_for_status()
    return resp.content
\`\`\`

准确判断是？`,
    opts: [
      '会，第 5 秒准时抛出 `ReadTimeout`',
      '**不会！** 因为每 4 秒就收到 10 字节，始终没超过“两次数据块之间最长 5 秒空闲”的 `read_timeout` 门槛，这段代码会硬生生卡住几十万秒（数天！）直到下完或对方断线，必须配合 `stream=True` + 分块读取循环 + `time.monotonic()` 检查总耗时截止点！',
      '只卡在第 2 秒触发 `ConnectTimeout`',
      '下载超过 1MB 会自动抛出 `MemoryError`'
    ],
    answer: 'B',
    explanation: 'Requests 官方文档高级章节特别注明：**`timeout` is not a time limit on the entire response download**! 它只限制底层 `socket` 单个 `connect` 或单次 `read` 的阻塞间隔。真正需要“整个接口绝对不能耗时超过 N 秒”时，必须用 `stream=True` 分块迭代并在循环里核对 `time.monotonic() - start > max_total_seconds` 及时 `resp.close()`。',
    objective: '破除 timeout=(c, r) 能限制总体下载耗时的常见误解，掌握 stream+monotonic 总限时护栏',
    scenario: '防止恶意“Slowloris 慢速响应”或卡顿第三方大接口拖垮任务调度池。',
    interviewQuestion: '除了限制总时长，使用 `stream=True` 分块接收响应时通常还要顺手防备哪另一个资源炸弹？（限制最大允许接收字节数 `max_bytes`！防对方宣称 JSON 却恶意返回一个 50GB 的无限流把本机内存直接撑爆 OOM！）',
    source: SOURCES.REQUESTS,
  },
  {
    id: 'HTTP-184', module: 'HTTP', topic: 'Python requests', type: '代码阅读题', difficulty: '基础应用', studyDate: '12月26日',
    title: '分析 requests.Request + Session.send（PreparedRequest）查看真实发包报文',
    prompt: `在本地不真正连网的情况下调试验证自己即将发出的 HTTP 报文是否拼接无误，可以用 \`PreparedRequest\`。观察下面代码输出：

\`\`\`python
import requests

req = requests.Request(
    "POST",
    "https://api.inv.local/v1/orders",
    headers={"Authorization": "Bearer secret-tok"},
    json={"sku": "P01", "qty": 2},
)
prepared = req.prepare()
print(prepared.method)
print(prepared.headers["Content-Type"])
print(prepared.body.decode("utf-8") if isinstance(prepared.body, bytes) else prepared.body)
\`\`\`

上述三行输出分别是？`,
    opts: [
      '`POST` / `KeyError` / `None`',
      '`POST` / `application/json` / `{"sku": "P01", "qty": 2}`',
      '`POST` / `application/x-www-form-urlencoded` / `sku=P01&qty=2`',
      '`GET` / `application/json` / `{}`'
    ],
    answer: 'B',
    explanation: '记住 `req.prepare()` 这个超实用调试技巧：`Request(...).prepare()` 不发任何网络流量就在本地内存把最终完整 `url`、`headers`（含自动补充的 `Content-Type` 与 `Content-Length`）和二进制 `body` 全部渲染出来，写签名算法或排查拼接问题神器！',
    objective: '学会利用 Request().prepare() 离线检查最终生成的真实请求头、URL 和 Body',
    scenario: '调试需要按完整 HTTP 请求体做 HMAC 签名的第三方开放平台接口。',
    interviewQuestion: '注意看刚才代码的最后一行我为什么写了 `isinstance(prepared.body, bytes)` 兼容？最新版和部分情况下 `json=` 准备出来的 `prepared.body` 是 `bytes` 类型对吗？（是的，传 `json=` 后 `prepared.body` 会被编码为 UTF-8 `bytes` 类型！）',
    source: SOURCES.REQUESTS,
  },

  // === 编程题 (8) ===
  {
    id: 'HTTP-185', module: 'HTTP', topic: 'Python requests', type: '编程题', difficulty: '基础应用', studyDate: '12月26日',
    title: '封装带超时、状态校验与安全 JSON 解析的通用客户端 fetch_json 函数',
    prompt: '请编写生产级 HTTP JSON 请求辅助函数 `fetch_json(method: str, url: str, *, params: dict | None = None, json_body: dict | None = None, headers: dict[str, str] | None = None, timeout: tuple[float, float] = (3.0, 10.0), requester=requests.request) -> dict | list | None`：1）调用 `requester(method=method.upper(), url=url, params=params, json=json_body, headers=headers, timeout=timeout)`；2）遇到 `Timeout` / `ConnectionError` / `RequestException` 抛出带上下文信息的 `RuntimeError`（保留异常链 `from exc`）；3）调用 `resp.raise_for_status()`，若发生 `HTTPError` 则安全抽取状态码与截断前 200 字符响应体抛出 `RuntimeError`；4）若 `resp.status_code == 204` 或 `not resp.content` 返回 `None`，否则返回 `resp.json()`（若抛 `ValueError` 则转成带前 200 字符预览的 `RuntimeError`）。（留出 `requester` 依赖注入参数便于单元测试直接模拟！）',
    answer: '见参考代码与验收标准',
    explanation: '加上默认的 `requester=requests.request` 依赖注入参数是工程中非常高级的习惯：平时调用直接 `fetch_json("GET", url)` 走真实 `requests`，单元测试时只需传入一个 fake 函数就能把超时、`204`、502 HTML、422 JSON 全部分支零联网 100% 测透！',
    objective: '写出一份集超时、依赖注入可测性、错误处理防二次崩于一体的标准请求封装',
    scenario: '作为 `Inventory_Manager_test` 连接外部供应链或电商平台 API 的统一底层客户端函数。',
    referenceCode: `from typing import Any, Callable
import requests

def fetch_json(
    method: str,
    url: str,
    *,
    params: dict | None = None,
    json_body: dict | None = None,
    headers: dict[str, str] | None = None,
    timeout: tuple[float, float] = (3.0, 10.0),
    requester: Callable[..., requests.Response] = requests.request,
) -> Any:
    try:
        resp = requester(
            method=method.upper(),
            url=url,
            params=params,
            json=json_body,
            headers=headers,
            timeout=timeout,
        )
        resp.raise_for_status()
    except requests.Timeout as exc:
        raise RuntimeError(f"请求超时 ({method.upper()} {url}): {exc}") from exc
    except requests.HTTPError as exc:
        status = exc.response.status_code if exc.response is not None else "unknown"
        preview = (exc.response.text[:200] if exc.response is not None else "").replace("\\n", " ")
        raise RuntimeError(f"HTTP 状态异常 {status} ({url}): {preview}") from exc
    except requests.RequestException as exc:
        raise RuntimeError(f"网络请求失败 ({method.upper()} {url}): {exc}") from exc

    if resp.status_code == 204 or not resp.content:
        return None

    try:
        return resp.json()
    except ValueError as exc:
        preview = resp.text[:200].replace("\\n", " ")
        raise RuntimeError(f"响应不是有效 JSON ({url}): {preview}") from exc`,
    interviewQuestion: '为什么我们在 `raise RuntimeError(...)` 结尾都写上了 `from exc`？（保留了 `__cause__` 原始异常链，排查问题时既能看到业务层的可读错误，又能顺藤摸瓜看见底层 socket/HTTP 堆栈根因！）',
    source: SOURCES.REQUESTS,
    codingSpec: {
      inputReq: 'HTTP 方法、URL、可选 params/json_body/headers、timeout 元组与可注入 requester',
      outputReq: '204/空体返回 None，合法 JSON 返回解析对象，各类异常统一抛出带上下文的 RuntimeError',
      constraints: '严禁缺失 timeout；捕获 4xx/5xx 后不得因错误体是 HTML 二次崩于 JSONDecodeError；使用 from exc',
      example: 'fetch_json("DELETE", url) 收到 204 -> None',
      testCases: [
        { input: 'requester 抛 ReadTimeout', expected: 'RuntimeError 含 "请求超时" 且 __cause__ 为 ReadTimeout' },
        { input: 'requester 返回 502 + "<html>bad</html>"', expected: 'RuntimeError 含 "HTTP 状态异常 502" 而非 JSONDecodeError' },
        { input: 'requester 返回 200 + 非 JSON 纯文本 "OK"', expected: 'RuntimeError 含 "响应不是有效 JSON"' }
      ],
      acceptanceCriteria: [
        'timeout 显式透传给底层 requester',
        '204 或空 content 安全返回 None',
        '保留异常链且错误响应体截断预览防止刷爆日志'
      ],
      approach: 'try 调用并 raise_for_status，分层捕获 Timeout/HTTPError/RequestException，判空后 try 解析 JSON。'
    }
  },
  {
    id: 'HTTP-186', module: 'HTTP', topic: '异常处理', type: '编程题', difficulty: '进阶应用', studyDate: '12月26日',
    title: '编写带总时长预算限制与字节上限防护的流式安全下载函数',
    prompt: '为防止遇到恶意慢速响应或超大垃圾流把 `Inventory_Manager_test` 拉取脚本内存打爆，请编写 `safe_read_bytes(resp: requests.Response, max_bytes: int = 5 * 1024 * 1024, max_total_seconds: float = 15.0) -> bytes`（假定 `resp` 是已开启 `stream=True` 的响应对象）：1）如果响应头包含 `Content-Length` 且解析出的整数已大于 `max_bytes`，直接关闭 `resp.close()` 并抛出 `ValueError("响应体超过最大允许尺寸")`；2）在 `try ... finally: resp.close()` 块内用 `resp.iter_content(chunk_size=8192)` 循环读取；3）每次累计接收字节一旦超过 `max_bytes` 立即抛 `ValueError`，每次判断 `time.monotonic() - start > max_total_seconds` 立即抛 `TimeoutError`；4）读完返回拼接好的 `bytes`。',
    answer: '见参考代码与验收标准',
    explanation: '流式读取用 `try...finally: resp.close()` 确保即便中途提前因超限或超时中断退出，底层 TCP 连接也一定会立即归还/关闭不会泄漏文件描述符！',
    objective: '掌握在 stream=True 模式下同时守护总字节上限与总耗时上限的工业级下载模板',
    scenario: '对接不受完全信任的第三方图片链接或大导出接口时防止 OOM 与线程拖死。',
    referenceCode: `import time
import requests

def safe_read_bytes(
    resp: requests.Response,
    max_bytes: int = 5 * 1024 * 1024,
    max_total_seconds: float = 15.0,
) -> bytes:
    start = time.monotonic()
    raw_cl = resp.headers.get("Content-Length")
    if raw_cl is not None:
        try:
            if int(raw_cl) > max_bytes:
                resp.close()
                raise ValueError(f"Content-Length ({raw_cl}) 超过最大允许限制 {max_bytes}")
        except ValueError as exc:
            if "超过最大允许限制" in str(exc):
                raise

    chunks: list[bytes] = []
    received = 0
    try:
        for chunk in resp.iter_content(chunk_size=8192):
            if time.monotonic() - start > max_total_seconds:
                raise TimeoutError(f"下载总耗时超过限制 {max_total_seconds}s")
            if not chunk:
                continue
            received += len(chunk)
            if received > max_bytes:
                raise ValueError(f"实际接收字节 ({received}) 超过最大允许限制 {max_bytes}")
            chunks.append(chunk)
        return b"".join(chunks)
    finally:
        resp.close()`,
    interviewQuestion: '为什么有了开头检查 `Content-Length > max_bytes`，循环里却依然还要累加 `received > max_bytes`？（因为很多流式响应走 `Transfer-Encoding: chunked` 根本没有 `Content-Length` 头，或者恶意服务端可以谎报一个很小的 `Content-Length` 然后狂发几十 GB 数据！）',
    source: SOURCES.REQUESTS,
    codingSpec: {
      inputReq: '开启 stream=True 的 Response（或兼容 iter_content 的模拟对象）、max_bytes、max_total_seconds',
      outputReq: 'bytes 内容；超尺寸抛 ValueError，超总时长抛 TimeoutError',
      constraints: '使用 time.monotonic()；无论成功还是异常中止都必须确保调用 resp.close()',
      example: '收到 100KB 在 max_bytes=1024 时抛 ValueError 并触发 resp.close()',
      testCases: [
        { input: 'Content-Length="10000000", max_bytes=1024', expected: '立即抛 ValueError 且调用了 resp.close()' },
        { input: '分块每次返回 600 字节发 3 块, max_bytes=1024', expected: '第 2 块后累计 1200 > 1024 抛 ValueError 且关闭连接' },
        { input: '总耗时超出 max_total_seconds', expected: '抛出 TimeoutError 且关闭连接' }
      ],
      acceptanceCriteria: [
        'Content-Length 前置快速拦截',
        '分块循环实时校验累计字节与 monotonic 总耗时',
        'finally 中保证关闭连接防止句柄泄漏'
      ],
      approach: '前置校验 Content-Length，记录 monotonic 起点并在 try...finally 中迭代 iter_content 累计数与计时。'
    }
  },
  {
    id: 'HTTP-187', module: 'HTTP', topic: 'Python requests', type: '编程题', difficulty: '基础应用', studyDate: '12月26日',
    title: '实现基于编码回退的智能中文文本解码器（修复缺失 charset 头乱码）',
    prompt: '拉取未规范返回 `charset` 的老接口文本时，`resp.text` 常变成乱码。请编写 `decode_response_text(content: bytes, content_type: str | None) -> str`：1）若 `content_type` 中显式包含 `charset=...`（如 `text/html; charset=gbk` 或 `application/json; charset="utf-8"`），提取该编码并尝试严格解码；2）若未声明或解码失败，按优先级依次尝试 `"utf-8"`、`"gb18030"`（兼容 GBK/GB2312 中文）解码；3）如果全部严格解码都失败，最后兜底使用 `content.decode("utf-8", errors="replace")` 确保函数永不崩溃！',
    answer: '见参考代码与验收标准',
    explanation: '不要轻易迷信 `ISO-8859-1` 默认值！在中文业务环境里，一旦服务端漏写 charset，先试最通用的 `utf-8` 严格解码（`utf-8` 字节规则极其严格，非 UTF-8 的 GBK 中文几乎必抛 `UnicodeDecodeError`），再 fallback 到超集 `gb18030`，既快又准！',
    objective: '掌握手工处理 HTTP 响应体编码回退与 errors="replace" 兜底策略',
    scenario: '对接老旧第三方物流单号查询或供应商老系统文本接口出现乱码时兜底修复。',
    referenceCode: `import re

_CHARSET_RE = re.compile(r'charset\\s*=\\s*["\\\']?([a-zA-Z0-9._-]+)["\\\']?', re.IGNORECASE)

def decode_response_text(content: bytes, content_type: str | None) -> str:
    candidates: list[str] = []
    if content_type:
        m = _CHARSET_RE.search(content_type)
        if m:
            candidates.append(m.group(1).strip())

    for enc in ("utf-8", "gb18030"):
        if enc not in [c.lower() for c in candidates]:
            candidates.append(enc)

    for enc in candidates:
        try:
            return content.decode(enc)
        except (LookupError, UnicodeDecodeError):
            continue

    return content.decode("utf-8", errors="replace")`,
    interviewQuestion: '为什么捕获异常里除了 `UnicodeDecodeError` 还特意加上了 `LookupError`？（因为万一远端瞎写了个不存在的编码名比如 `Content-Type: text/plain; charset=utf8-invalid`，Python `bytes.decode()` 会抛 `LookupError: unknown encoding`！）',
    source: SOURCES.REQUESTS,
    codingSpec: {
      inputReq: '原始字节 content 与可选 content_type 响应头字符串',
      outputReq: '准确解码后的 Python str，永不因编码问题崩溃',
      constraints: '优先尊重声明的 charset（容忍引号与空格）；其次依次试 utf-8、gb18030；兜底 replace',
      example: 'b"\\xc9\\xcc\\xc6\\xb7"（GBK "商品"）无声明 charset -> "商品"',
      testCases: [
        { input: '"商品".encode("utf-8"), None', expected: '"商品"' },
        { input: '"商品".encode("gbk"), "text/html"', expected: '"商品"' },
        { input: 'b"\\xff\\xfe\\x80", "text/plain; charset=bad_enc"', expected: '不抛 LookupError，正常兜底返回带替换符字符串' }
      ],
      acceptanceCriteria: [
        '正则安全提取带/不带引号的 charset',
        '捕获 LookupError 与 UnicodeDecodeError',
        'GBK 编码字节在无声明头时成功通过 gb18030 还原'
      ],
      approach: '正则抽出 header 声明编码加入候选队列首部，追加 utf-8/gb18030 逐个尝试严格解码，最终 replace 兜底。'
    }
  },
  {
    id: 'HTTP-188', module: 'HTTP', topic: 'GET / POST 请求', type: '编程题', difficulty: '基础应用', studyDate: '12月26日',
    title: '实现带分页自动拉取的供应商商品全量同步迭代器',
    prompt: '某上游供应商分页商品 API `GET /api/supplier/products?page=1&page_size=50` 返回结构为 `{"items": [...], "has_next": bool}`。请编写 `fetch_all_supplier_products(base_url: str, *, page_size: int = 50, max_pages: int = 100, requester=requests.get) -> list[dict]`：1）从 `page=1` 开始循环拉取，传 `params={"page": page, "page_size": page_size}` 与 `timeout=(3, 10)`；2）调用 `raise_for_status()` 校验后读取 `items` 累加到结果；3）当 `has_next` 为 `False` 或 `not items`（防止坏接口无限空分页死循环！）时退出循环；4）如果超过 `max_pages` 依然 `has_next=True`，主动抛出 `RuntimeError("分页数量超出安全上限")` 防止无限分页死循环！',
    answer: '见参考代码与验收标准',
    explanation: '写翻页拉取客户端有两个超级经典的保命护栏：**判空页提前止损**（`if not items: break`）与 **`max_pages` 最大页数封顶**！避免第三方接口 bug 永远返回 `"has_next": true` 把你的同步脚本锁进无限循环打死对方服务器！',
    objective: '掌握 REST 分页全量同步循环的三大防死循环护栏设计',
    scenario: '定期从供应商 API 全量拉取并导入 `Inventory_Manager_test` 商品目录。',
    referenceCode: `from typing import Callable
import requests

def fetch_all_supplier_products(
    base_url: str,
    *,
    page_size: int = 50,
    max_pages: int = 100,
    requester: Callable[..., requests.Response] = requests.get,
) -> list[dict]:
    all_items: list[dict] = []
    endpoint = f"{base_url.rstrip('/')}/api/supplier/products"

    for page in range(1, max_pages + 1):
        resp = requester(
            endpoint,
            params={"page": page, "page_size": page_size},
            timeout=(3.0, 10.0),
        )
        resp.raise_for_status()
        payload = resp.json()
        items = payload.get("items") or []
        if not items:
            break
        all_items.extend(items)
        if not payload.get("has_next"):
            return all_items
    else:
        raise RuntimeError(f"分页拉取超过安全上限 max_pages={max_pages}")

    return all_items`,
    interviewQuestion: '注意在 `for ... else:` 循环里如果正常中途 `break`（遇到空 `items`）会不会走 `else`？如果 `has_next` 为 `False` 返回了呢？（`for...else` 只有在循环自然跑完 `max_pages` 耗尽没 `break` 也没有 `return` 时才进入 `else` 抛出超过上限告警，极其地道 Pythonic！）',
    source: SOURCES.REQUESTS,
    codingSpec: {
      inputReq: 'base_url、page_size、max_pages 与可注入 requester',
      outputReq: '合并后的全部商品字典列表，超 max_pages 抛 RuntimeError',
      constraints: '必须传递 params 与 timeout；空 items 或 has_next=False 及时结束；防无限翻页死循环',
      example: '2 页各 2 条且第 2 页 has_next=False -> 返回共 4 条记录',
      testCases: [
        { input: '第1页2条 has_next=True, 第2页1条 has_next=False', expected: '共调用2次返回3条' },
        { input: '接口 Bug 一直返回 has_next=True 且 max_pages=3', expected: '调用3次后抛出 RuntimeError' },
        { input: '返回 has_next=True 但 items=[]', expected: '安全提前 break 不进入死循环' }
      ],
      acceptanceCriteria: [
        '正确传递 page/page_size 与 timeout',
        '每页均做 raise_for_status 检查',
        '双重防死循环保护（空 items + max_pages）'
      ],
      approach: '在 bounded for range(1, max_pages+1) 循环内请求并累积 items，判空/判 has_next 退出，耗尽走 else 报错。'
    }
  },
  {
    id: 'HTTP-189', module: 'HTTP', topic: '异常处理', type: '编程题', difficulty: '进阶应用', studyDate: '12月26日',
    title: '实现可区分重试条件（只重试超时/连接错/429/5xx）的 requests 指数退避请求器',
    prompt: '对**幂等 GET 接口**请求失败时不应该盲目对 `400`/`404` 重试，而只应该对网络波动或临时服务端拥塞重试。请编写 `get_with_backoff(url: str, *, max_attempts: int = 3, base_delay: float = 0.5, sleeper: Callable[[float], None] = time.sleep, requester=requests.get) -> requests.Response`：1）允许重试的条件：`Timeout`、`ConnectionError`，或收到状态码属于 `{429, 500, 502, 503, 504}`；2）遇到 `400`、`401`、`403`、`404`、`422` 等客户端确定性错误立即 `raise_for_status()` 抛出不等待不重试；3）如果收到 `429` 且响应头带有正整数 `Retry-After`，等待秒数取 `int(Retry-After)`，否则按指数退避 `base_delay * (2 ** (attempt - 1))`；4）耗尽 `max_attempts` 后抛出最后一次异常。',
    answer: '见参考代码与验收标准',
    explanation: '加上 `sleeper` 注入是编写重试算法单元测试的杀手锏：线上调用真实 `time.sleep`，单测传入 `delays.append` 毫秒级跑完并能精确断言退避序列 `[0.5, 1.0]` 与 `Retry-After` 是否完全命中！',
    objective: '写出符合生产 API 礼仪与重试工程规范（不重试 4xx、遵守 Retry-After、指数退避）的重试装饰/封装',
    scenario: '健壮调用容易限流或偶发抖动的外部商品/大模型 HTTP API。',
    referenceCode: `import time
from typing import Callable
import requests

RETRYABLE_STATUS = {429, 500, 502, 503, 504}

def get_with_backoff(
    url: str,
    *,
    max_attempts: int = 3,
    base_delay: float = 0.5,
    sleeper: Callable[[float], None] = time.sleep,
    requester: Callable[..., requests.Response] = requests.get,
) -> requests.Response:
    for attempt in range(1, max_attempts + 1):
        try:
            resp = requester(url, timeout=(3.0, 10.0))
        except (requests.Timeout, requests.ConnectionError):
            if attempt == max_attempts:
                raise
            sleeper(base_delay * (2 ** (attempt - 1)))
            continue

        if resp.status_code in RETRYABLE_STATUS:
            if attempt == max_attempts:
                resp.raise_for_status()
            delay = base_delay * (2 ** (attempt - 1))
            if resp.status_code == 429:
                ra = resp.headers.get("Retry-After", "").strip()
                if ra.isdigit() and int(ra) > 0:
                    delay = float(int(ra))
            sleeper(delay)
            continue

        resp.raise_for_status()
        return resp

    raise RuntimeError("Unexpected retry exit")`,
    interviewQuestion: '为什么生产环境上万个客户端同时被限流后一起重试时，光写纯粹确定性的指数退避 `0.5s -> 1s -> 2s` 还不够，通常还要加一点随机值（Jitter 抖动，例如乘 `random.uniform(0.8, 1.2)`）？（为了避免所有客户端在同一个毫秒同步醒来再度一起冲垮刚喘口气的服务端——即“惊群效应 Thundering Herd”！）',
    source: SOURCES.REQUESTS,
    codingSpec: {
      inputReq: 'url、max_attempts、base_delay、sleeper、requester',
      outputReq: '成功的 Response；确定性 4xx 立即抛 HTTPError 不重试；耗尽次数抛最后异常',
      constraints: '不重试 400/401/403/404/422；429 优先尊重正整数 Retry-After；可测 sleeper 注入',
      example: '前两次返回 503，第 3 次返回 200 -> 睡 [0.5, 1.0] 后成功返回',
      testCases: [
        { input: '第1次返回 404, max_attempts=3', expected: '仅请求 1 次立即抛 HTTPError，sleeper 0次' },
        { input: '第1次返回 429 带 Retry-After: "3", 第2次 200', expected: 'sleeper 收到 3.0 后成功返回' },
        { input: '连续 3 次 ReadTimeout', expected: '睡 [0.5, 1.0] 后第 3 次直接向上抛出 ReadTimeout' }
      ],
      acceptanceCriteria: [
        '400/404 零重试立即失败',
        '5xx 与网络超时按指数退避重试',
        '429 尊重整数 Retry-After 头部'
      ],
      approach: '在 1..max_attempts 循环内区分网络异常、可重试状态码与其他状态码，按规则计算 sleep 时长后重试或末次直接抛出。'
    }
  },
  {
    id: 'HTTP-190', module: 'HTTP', topic: 'Python requests', type: '编程题', difficulty: '基础应用', studyDate: '12月26日',
    title: '编写安全脱敏的 HTTP 请求与响应日志格式化器（隐藏敏感 Token 与 Cookie）',
    prompt: '为满足公司安全合规要求，打印 `requests` 请求/响应审计日志前必须抹除密钥凭据。请编写 `format_safe_http_log(method: str, url: str, headers: dict[str, str], status_code: int, elapsed_ms: float) -> str`：1）若 `headers` 中包含 `Authorization`、`Cookie`、`Set-Cookie`、`X-API-Key`（大小写不敏感！），将值替换为 `"***REDACTED***"`（若不修改原字典，返回副本脱敏）；2）若 `url` 中包含名为 `token`、`api_key`、`secret`、`password`（大小写不敏感）的 Query 参数，把对应参数值替换为 `"***"` 再重新拼回 URL；3）返回单行结构化日志字符串，格式包含方法、脱敏 URL、状态码与耗时（保留 1 位小数 ms）。',
    answer: '见参考代码与验收标准',
    explanation: '用 `urllib.parse.urlsplit` / `parse_qsl` / `urlencode` / `urlunsplit` 结构化拆解重组 URL Query，比写脆弱的正则表达式更能严谨应对参数先后顺序和编码问题；同时记得绝对不能原地修改调用方传进来的 `headers` 字典导致后面真正发请求时 Token 也变成 `***`！',
    objective: '学会对 HTTP Header 与 URL Query 中的敏感凭据进行不破坏原对象的安全日志脱敏',
    scenario: '为 `Inventory_Manager_test` 的所有对外 HTTP 交互添加符合企业安全审计的请求日志。',
    referenceCode: `from urllib.parse import parse_qsl, urlencode, urlsplit, urlunsplit

SENSITIVE_HEADERS = {"authorization", "cookie", "set-cookie", "x-api-key"}
SENSITIVE_QUERY_KEYS = {"token", "api_key", "secret", "password"}

def redact_url_secrets(url: str) -> str:
    parts = urlsplit(url)
    if not parts.query:
        return url
    pairs = parse_qsl(parts.query, keep_blank_values=True)
    redacted = [
        (k, "***" if k.lower() in SENSITIVE_QUERY_KEYS else v)
        for k, v in pairs
    ]
    return urlunsplit((parts.scheme, parts.netloc, parts.path, urlencode(redacted), parts.fragment))

def format_safe_http_log(
    method: str,
    url: str,
    headers: dict[str, str],
    status_code: int,
    elapsed_ms: float,
) -> str:
    safe_headers = {
        k: ("***REDACTED***" if k.lower() in SENSITIVE_HEADERS else v)
        for k, v in headers.items()
    }
    safe_url = redact_url_secrets(url)
    return f"{method.upper()} {safe_url} status={status_code} elapsed={elapsed_ms:.1f}ms headers={safe_headers}"`,
    interviewQuestion: '为什么不能直接在函数里写 `headers[k] = "***REDACTED***"` 原地修改传入字典？（因为如果日志函数是在发请求前打印审计用的，原地修改会把真正要发出去的 `Authorization` 令牌直接改没，接口立刻报 401！）',
    source: SOURCES.REQUESTS,
    codingSpec: {
      inputReq: 'method、url、headers 字典、status_code、elapsed_ms',
      outputReq: '单行脱敏日志字符串',
      constraints: '不原地修改入参 headers；大小写无关脱敏 Header 与 Query 参数；elapsed 保留 1 位小数',
      example: 'Authorization: Bearer secret -> Authorization: ***REDACTED***',
      testCases: [
        { input: 'headers={"authorization": "Bearer abc", "Accept": "application/json"}', expected: '原字典值未变，输出中 authorization 为 ***REDACTED*** 且保留 Accept' },
        { input: 'url="https://x.com/p?sku=1&api_key=sk123"', expected: 'sku=1 保留，api_key=***' }
      ],
      acceptanceCriteria: [
        '大小写不敏感匹配敏感 Header 与敏感 Query 键',
        '原字典保持只读不被污染',
        'URL 其余参数与路径保留完整'
      ],
      approach: 'urlsplit+parse_qsl 结构化替换敏感 query 参数，字典推导式构建脱敏 headers 副本并格式化单行日志。'
    }
  },
  {
    id: 'HTTP-191', module: 'HTTP', topic: 'GET / POST 请求', type: '编程题', difficulty: '基础应用', studyDate: '12月26日',
    title: '实现库存系统 API 客户端封装类 InventoryApiClient（同步查询与新增商品）',
    prompt: '请面向 `Inventory_Manager_test` 编写一个干净的 HTTP 客户端类 `InventoryApiClient`：1）`__init__(self, base_url: str, api_token: str, timeout: tuple[float, float] = (3.0, 8.0), session: requests.Session | None = None)`：若未传 `session` 则新建一个，并在其默认头部挂上 `Authorization: Bearer {api_token}` 与 `Accept: application/json`；2）`get_product(self, sku: str) -> dict | None`：发起 GET 请求 `.../api/v1/products/{sku}`（对 `sku` 用 `urllib.parse.quote(sku, safe="")` 编码防路径穿越/斜杠注入！），收到 `404` 直接返回 `None`，其余异常调用 `raise_for_status()` 后返回 `resp.json()`；3）`create_product(self, sku: str, name: str, price: float, stock: int = 0) -> dict`：校验 `price > 0` 与 `stock >= 0`，发 POST `json=...` 请求并返回创建后的 JSON 字典。',
    answer: '见参考代码与验收标准',
    explanation: '注意看第 2 条的细节：`quote(sku, safe="")`！如果外部传入的 `sku` 不巧包含 `/`、`?` 或 `../admin` 字符，不编码直接写 `f"{base}/products/{sku}"` 会把路径彻底搞乱甚至跳到别的接口路由上！',
    objective: '能用面向对象风格封装一个安全、规范的业务 API SDK 类',
    scenario: '当 `Inventory_Manager_test` 拆分为服务端 + CLI/同步客户端时封装对接 SDK。',
    referenceCode: `from urllib.parse import quote
import requests

class InventoryApiClient:
    def __init__(
        self,
        base_url: str,
        api_token: str,
        timeout: tuple[float, float] = (3.0, 8.0),
        session: requests.Session | None = None,
    ) -> None:
        self.base_url = base_url.rstrip("/")
        self.timeout = timeout
        self.session = session or requests.Session()
        self.session.headers.update({
            "Authorization": f"Bearer {api_token}",
            "Accept": "application/json",
        })

    def get_product(self, sku: str) -> dict | None:
        safe_sku = quote(sku, safe="")
        resp = self.session.get(
            f"{self.base_url}/api/v1/products/{safe_sku}",
            timeout=self.timeout,
        )
        if resp.status_code == 404:
            return None
        resp.raise_for_status()
        return resp.json()

    def create_product(self, sku: str, name: str, price: float, stock: int = 0) -> dict:
        if price <= 0 or stock < 0:
            raise ValueError("price 必须 > 0 且 stock 必须 >= 0")
        resp = self.session.post(
            f"{self.base_url}/api/v1/products",
            json={"sku": sku, "name": name, "price": price, "stock": stock},
            timeout=self.timeout,
        )
        resp.raise_for_status()
        return resp.json()`,
    interviewQuestion: '为什么 `quote(sku, safe="")` 要特别加上 `safe=""`？（因为 Python `urllib.parse.quote` 默认的 `safe="/"`，会把斜杠 `/` 放行不编码，只有 `safe=""` 才会连 `/` 也严格编成 `%2F` 防止路径注入！）',
    source: SOURCES.REQUESTS,
    codingSpec: {
      inputReq: 'base_url、api_token、timeout、可选 session；查询/新增方法入参',
      outputReq: '404 返 None，合法响应返 JSON dict，非法 price/stock 本地前置拦截抛 ValueError',
      constraints: '使用 quote(sku, safe="") 防路径注入；复用 self.session 统一带 Bearer 头与 timeout',
      example: 'client.get_product("A/B") 请求路径包含 %2F；404 时返 None 不抛错',
      testCases: [
        { input: 'sku="../admin"', expected: '路径被编码为 %2E%2E%2Fadmin 或含 %2F，未发生路径穿越' },
        { input: 'get_product 返回 404', expected: '返回 None 而非抛 HTTPError' },
        { input: 'create_product(price=-10)', expected: '本地直接抛 ValueError 不发网络请求' }
      ],
      acceptanceCriteria: [
        'Session 公共头注入 Bearer Token',
        '路径参数强制 quote(..., safe="") 编码',
        '本地基本合法性前置验证加上 404 友好转 None'
      ],
      approach: '构造函数标准化 base_url 并配置 session.headers，查询编码路径参数并特判 404，新增前置校验后发 json 请求。'
    }
  },
  {
    id: 'HTTP-192', module: 'HTTP', topic: 'Python requests', type: '编程题', difficulty: '基础应用', studyDate: '12月26日',
    title: '编写检查目标 HTTP 服务健康状态的探测工具 check_service_health',
    prompt: '在部署上线自动化脚本里，常需要先探测后端服务 `/health` 接口确认已就绪。请编写 `check_service_health(url: str, *, expected_status: int = 200, timeout: tuple[float, float] = (1.5, 3.0), requester=requests.get) -> dict`：要求绝不向上抛出未捕获网络异常，始终返回健康检查报告字典：`{"ok": bool, "status_code": int | None, "elapsed_ms": float, "error": str | None}`。只有当未发生异常、且返回状态码等于 `expected_status` 时 `"ok"` 才为 `True`。使用 `time.monotonic()` 准确计算真实耗时毫秒数。',
    answer: '见参考代码与验收标准',
    explanation: '探活工具自身必须是零崩溃的：哪怕目标端口压根没启动（`ConnectionError`）或超时（`Timeout`），也要稳稳地捕捉异常返回 `{"ok": False, "status_code": None, "elapsed_ms": ..., "error": "..."}` 让调度脚本知道服务还没起来并继续轮询或告警。',
    objective: '学会用 requests 编写不崩溃、精确计时的服务健康检查函数',
    scenario: '配合启动脚本在 CI/CD 或 Windows 启动后端服务后自动探测服务是否就绪。',
    referenceCode: `import time
from typing import Callable
import requests

def check_service_health(
    url: str,
    *,
    expected_status: int = 200,
    timeout: tuple[float, float] = (1.5, 3.0),
    requester: Callable[..., requests.Response] = requests.get,
) -> dict:
    start = time.monotonic()
    try:
        resp = requester(url, timeout=timeout, allow_redirects=False)
        elapsed_ms = round((time.monotonic() - start) * 1000, 2)
        ok = resp.status_code == expected_status
        return {
            "ok": ok,
            "status_code": resp.status_code,
            "elapsed_ms": elapsed_ms,
            "error": None if ok else f"预期状态码 {expected_status}，实际收到 {resp.status_code}",
        }
    except requests.RequestException as exc:
        elapsed_ms = round((time.monotonic() - start) * 1000, 2)
        return {
            "ok": False,
            "status_code": None,
            "elapsed_ms": elapsed_ms,
            "error": str(exc),
        }`,
    interviewQuestion: '为什么写健康检查 `requester(url, ...)` 时我们刻意加上了 `allow_redirects=False`？（因为万一 `/health` 接口意外配错了权限中间件，返回 `302` 跳转到 `/login` 页并给出 `200 OK`！开启自动重定向会让健康检查误以为 `200` 一切健康，关掉才能揪出意外的 302 跳转！）',
    source: SOURCES.REQUESTS,
    codingSpec: {
      inputReq: 'url、expected_status、timeout、可注入 requester',
      outputReq: '{"ok": bool, "status_code": int|None, "elapsed_ms": float, "error": str|None}',
      constraints: '不抛出 RequestException；关闭自动重定向；用 time.monotonic 计时',
      example: '503 -> {"ok": False, "status_code": 503, "elapsed_ms": ..., "error": "..."}',
      testCases: [
        { input: '返回 200', expected: 'ok=True, status_code=200, error=None' },
        { input: '返回 302 跳转（未关跳转会拿到 200）', expected: '传入 allow_redirects=False 并如实判 ok=False' },
        { input: '抛出 ConnectionError', expected: '不崩溃，返回 ok=False, status_code=None, error 非空' }
      ],
      acceptanceCriteria: [
        '所有 RequestException 转为结构化失败报告',
        '传参明确禁止重定向防误报',
        '使用 monotonic 耗时计量'
      ],
      approach: '记录 monotonic 起点，try 请求并禁止跳转，核对 expected_status，异常兜底返回标准结构字典。'
    }
  },

  // === 场景分析题 (5) ===
  {
    id: 'HTTP-193', module: 'HTTP', topic: 'GET / POST 请求', type: '场景分析题', difficulty: '基础应用', studyDate: '12月26日',
    title: '场景分析：为什么用 requests 调自己写的 FastAPI POST 接口，传了参数却总是返回 422？',
    prompt: '某后端新人写了一个 FastAPI 路由 `@app.post("/products")` 接收 Pydantic `ProductCreate` JSON 模型。自己在浏览器 `/docs` 测试完全正常；但换成自己写测试脚本 `requests.post("http://127.0.0.1:8000/products", data={"sku": "P1", "name": "笔", "price": 5.0})` 后，FastAPI 死活报错 `422 Unprocessable Entity: Input should be a valid dictionary or object to extract fields from`！请问究竟错在了哪里，为什么 `/docs` 好使脚本却报错？',
    answer: '错在测试脚本传了 **`data=`** 而不是 **`json=`**！`data=dict` 发送的请求体是 `sku=P1&name=...` 表单格式且 `Content-Type` 是 `application/x-www-form-urlencoded`，而 FastAPI Pydantic 模型默认要求接收 JSON 请求体；`/docs` 自动发了 `Content-Type: application/json` 才正常。',
    explanation: '排查此类联调差异的第一反应永远是看请求的两个实际内容：`Content-Type` 请求头 + 请求体原始格式！把 `data=` 改成 `json=` 并加上 `timeout=5`，瞬间迎刃而解。',
    objective: '遇到 422 Input should be a valid dictionary 时立刻反射定位 data= vs json= 错位',
    scenario: '日后开发调试 FastAPI 后端接口时几乎每个人都会遇到一次的经典排错场景。',
    interviewQuestion: '如果我在后端就想让 `/token` 登录接口同时兼容 OAuth2 表单提交（`OAuth2PasswordRequestForm`），那时候测试脚本应该继续用 `json=` 还是 `data=`？（OAuth2 规范 `/token` 使用表单提交，那时反过来必须传 `data=`！）',
    source: SOURCES.REQUESTS,
  },
  {
    id: 'HTTP-194', module: 'HTTP', topic: 'timeout', type: '场景分析题', difficulty: '基础应用', studyDate: '12月26日',
    title: '场景分析：第三方物流查询 API 突然抖动变慢，为何拖垮了整个库存系统的其他毫不相干接口？',
    prompt: '某公司库存后台（开 4 个同步 Worker 进程）里新增了一个“点击订单页顺便实时调第三方快递公司接口查物流轨迹”的功能。代码里直接写了一句 `requests.get(kuaidi_url)`（忘记加 `timeout`）。某天快递公司机房光缆故障，接口建立连接后 10 分钟不返回数据。不到 3 分钟，整个库存系统连首页登录、查看本地商品列表都彻底打不开报 504！为什么一个非核心第三方查询能搞垮整站？',
    answer: '典型的**无超时级联雪崩故障**！因为 `requests.get` 默认 `timeout=None` 永不超时，所有点过物流的用户请求把全部 4 个 Worker 线程死死占住耗尽连接池；新来的哪怕只是查本地商品的用户请求连一个空闲 Worker 都抢不到，最终全站瘫痪！',
    explanation: '高可用服务调用外部依赖的三大保命防线：1）**严格设置短超时**：如 `timeout=(2.0, 4.0)`（哪怕加上总超时限制），绝不为了一个锦上添花的外部信息陪葬主站；2）**异常降级**：物流查询超时直接捕获返回“轨迹暂时加载中”，保障订单和库存主流程丝滑可用；3）**熔断器 / 异步隔离**：如果对方持续 1 分钟全报错，熔断器短暂直接跳过调用快速降级，不把宝贵线程池消耗在注定超时的请求上。',
    objective: '从线上事故级高度深刻理解“为什么遗漏一个 timeout 会酿成全站级联雪崩”',
    scenario: '架构设计与线上故障复盘核心认知题。',
    interviewQuestion: '如果用上刚才提到的“熔断器（Circuit Breaker）”模式，当检测到外部物流接口连续失败 10 次触发熔断打开（Open）之后，怎么在几分钟后对方修好了自己恢复回来？（经过冷却窗口期后进入半开状态 Half-Open，只放行极少数试探请求去探测，成功就闭合恢复正常！）',
    source: SOURCES.REQUESTS,
  },
  {
    id: 'HTTP-195', module: 'HTTP', topic: 'Python requests', type: '场景分析题', difficulty: '基础应用', studyDate: '12月26日',
    title: '场景分析：调用外部接口后只判断 if resp: 却把 404/500 错误当作成功处理？',
    prompt: '很多同学刚学 `requests` 时习惯顺手写一句：\n```python\nresp = requests.get(url, timeout=5)\nif resp:\n    data = resp.json()\n```\n惊讶的是：当服务端返回 **`404 Not Found`** 时，`if resp:` 竟然是 **`False`**；可是当服务端只改了一下响应状态或者有时他们改用 `if resp is not None:` 就全是 `True`！等等——在 `requests` 里 `bool(resp)` 到底底层是怎么实现的，为什么老手**不推荐**靠 `if resp:` 而推荐 `resp.raise_for_status()` 或明确判断 `resp.status_code`？',
    answer: '冷知识：`requests.Response` 重写了 `__bool__` 方法，使其直接等于 **`self.ok`**（即 `status_code < 400` 时为 `True`，`>= 400` 时为 `False`！）。然而，直接写 `if resp:` 可读性极差（同事会误以为你在判断 `resp is not None`！），且遇到 `4xx/5xx` 时不抛出任何原因上下文也没记录状态码，非常不利于排障！',
    explanation: '显式永远优于隐式（Explicit is better than implicit）：明确写出 `resp.raise_for_status()` 配合 `try/except HTTPError`，或者明确写出 `if resp.status_code == 200:` / `if not resp.ok:`，代码意图清晰百倍且能第一时间带上状态码报错定位！',
    objective: '知晓 Response.__bool__ 的冷门真相并坚持显式状态检查的工程可读性原则',
    scenario: 'Code Review 消除晦涩隐式判断，统一显式异常与状态检查风格。',
    interviewQuestion: '如果某次接口返回 `304 Not Modified`，`bool(resp)`（即 `resp.ok`）是 `True` 还是 `False`？（是 `True`，因为 304 < 400！如果你紧接着在 `if resp:` 里无脑调 `resp.json()` 照样直接炸掉，还是显式检查 `resp.status_code` 最稳！）',
    source: SOURCES.REQUESTS,
  },
  {
    id: 'HTTP-196', module: 'HTTP', topic: '异常处理', type: '场景分析题', difficulty: '基础应用', studyDate: '12月26日',
    title: '场景分析：写批量调用供应商 API 的脚本，为什么偶尔一遇到一条脏商品报错就把整批同步全炸中断了？',
    prompt: '定时同步脚本需要把上游 200 个 SKU 逐一调用 `sync_single_sku(sku)` 更新到本地 `Inventory_Manager_test`。如果采用一个大 `try...except` 包在 `for sku in sku_list:` 循环外面，只要第 37 个 SKU 在上游突然返回 `404`（已被厂商下架）或某条返回畸形 JSON，整个任务立刻半途而废，后面 163 个正常 SKU 全没更新到！请给出正确的批量容错循环设计方案。',
    answer: '把异常捕获颗粒度下沉到**单条记录循环内部**（Per-item Isolation），配合结构化结果收集与单条容错日志：正常条目继续推进更新，单条失败（404 / 422 / 脏数据）记入 `failed_items` 列表汇总报告与日志告警，同时区分若遇全局认证失效（`401`/`403`）则立即快速熔断终止无谓请求！',
    explanation: '既不能“一条脏数据拖死整批 200 条”，也不能在“Token 已失效全报 401 时还傻傻把剩下 199 次无效请求全打一遍”——按错误类型区分 **单条跳过继续（404/422） vs 全局中止（401/连续多次超时）**，并在批末返回汇总 `{succeeded, skipped, failed}` 报告，才是成熟的数据同步工程设计！',
    objective: '掌握批量 HTTP 同步任务的局部异常隔离与全局鉴权/故障早停平衡策略',
    scenario: '优化 `Inventory_Manager_test` 批量拉取外部商品或批量回传订单同步任务。',
    interviewQuestion: '在单条循环内部捕获到 200 个商品里有 180 个成功、20 个失败后，除了打日志，定时任务最后应该直接悄悄返回 `0` 假装全部成功吗？（不应该悄悄吞错！应当在任务统计报告里明确产出 `failed_count=20` 和具体 SKU 列表，或者超过一定失败阈值触发报警甚至以非零状态退出提示运维人工介入！）',
    source: SOURCES.REQUESTS,
  },
  {
    id: 'HTTP-197', module: 'HTTP', topic: 'Python requests', type: '场景分析题', difficulty: '基础应用', studyDate: '12月26日',
    title: '场景分析：本地写自动化脚本调通了某网站接口，为什么一挂到云服务器上跑就立刻被 403 拒绝？',
    prompt: '在 Windows 电脑用 `requests.get(url, timeout=5)` 请求某公开价格接口明明返回 `200`，可是同样代码放到 Linux 服务器跑定时任务却稳定收到 `403 Forbidden`！抓包对比请求报文，最先应该排查和补齐哪几个 HTTP 协议细节？',
    answer: '首先排查默认请求头差异与环境状态：`requests` 默认发送 **`User-Agent: python-requests/2.x.x`**（极易被 WAF/Cloudflare 规则一键 403 拦截！），同时排查是否缺失 `Accept` / `Accept-Language`、`Host`、IP 黑白名单（云厂商机房 IP 段常受限），以及本地无意读取了系统代理或环境变量里的某些特殊凭据。',
    explanation: '先给客户端设置清晰规范的 `User-Agent`（合规开放平台建议写明自身应用名称版本如 `InventorySyncBot/1.0`，合规授权下可配标准 UA），同时检查自己本机是不是偷偷依赖了 `.netrc`、系统环境变量 `HTTP_PROXY`（可用 `session.trust_env = False` 排除环境代理干扰对比排查）或本地已有的 Cookie！',
    objective: '具备从 HTTP 请求头完整报文与环境变量视角定位“本机能通、服务器 403”的能力',
    scenario: '解决脚本从本机 Windows 迁移到服务器部署时遇到的 HTTP 请求拦截差异。',
    interviewQuestion: '为什么很多运维脚本在部署进企业内网 Docker 时，莫名其妙就连不通本机或局域网服务了，查环境变量发现设了 `HTTP_PROXY`？怎么让 `requests` 忽略系统代理环境变量？（设置 `proxies={"http": None, "https": None}` 或者最彻底的 `session.trust_env = False`！）',
    source: SOURCES.REQUESTS,
  },

  // === 面试口述题 (3) ===
  {
    id: 'HTTP-198', module: 'HTTP', topic: 'Python requests', type: '面试口述题', difficulty: '面试实战', studyDate: '12月26日',
    title: '面试口述：在生产环境中使用 Python requests 调用外部 API 有哪些必须注意的坑和最佳实践？',
    prompt: '面试官提问：“我看你写过调用外部 API 的脚本，在 Python 生产项目里用 `requests` 调第三方接口，最容易踩哪些坑？你平时是怎么规范封装和保障稳定性的？”',
    answer: '核心五大落地实践：1）**永远显式传 `timeout=(connect, read)`** 杜绝默认无限等待拖垮服务；2）**复用 `requests.Session()`** 享受连接池 Keep-Alive 复用并统一注入公共头；3）**用 `params=` 和 `json=` 传参** 防止手动拼接和 `data=` 表单误用；4）**显式校验 `resp.raise_for_status()` 并按异常层次捕获**（且区别对待可重试超限 5xx/429 与不该重试的确定性 4xx，并防 502 HTML 页调 `.json()` 二次崩溃）；5）**流式下载防内存/慢流炸弹**与**禁止 `verify=False` 关闭证书验证**、日志对凭证严格脱敏。',
    explanation: '把“超时 + 连接池 + 传参 + 异常/重试分级 + 安全与日志脱敏”五个维度一气呵成讲透，直接拉开和只会写 `requests.get(url).json()` 的初学者的巨大差距。',
    objective: '系统输出生产级 Python requests 工程实践认知',
    scenario: 'Python 后端岗位几乎必问的工程实用性高频口述题。',
    interviewQuestion: '追问：如果你现在需要同时并发调用 100 个外部慢 API（每个接口耗时 1 秒），光用 `requests.Session()` 串行跑要 100 秒，在 Python 里你会怎么改进提速？（可用 `ThreadPoolExecutor` 配合线程本地/安全 Session 并发，或在 FastAPI 异步项目中直接换用异步原生库 **`httpx.AsyncClient`** 配合 `asyncio.gather`！）',
    source: SOURCES.REQUESTS,
    interviewRubric: {
      structure: ['1. 超时控制与防慢流防大包（杜绝无限阻塞与 OOM）', '2. 正确传参与连接复用（Session / params / json）', '3. 异常分层、幂等重试与安全脱敏合规'],
      keyPoints: [
        '**必传 `timeout`**（`requests` 默认 `None` 永不超时）：推荐 `(connect, read)` 双元元组，且知晓它限制单次读间隔而非总时长，大响应须开 `stream=True` 控制总字节与总耗时',
        '**正确传参**：Query 用 `params=` 自动百分号编码，JSON 体用 `json=` 而非 `data=`（否则发成表单触发 422）；多请求共用 `requests.Session()` 复用 Keep-Alive 连接池节省 TCP/TLS 握手',
        '**严谨错误处理与分级重试**：收到 4xx/5xx `requests` 默认不抛异常，须显式 `raise_for_status()`，捕获按子类在前（`Timeout`/`HTTPError`/`RequestException`）；在 `HTTPError` 中读 `e.response` 前提防 HTML 页造成二次 `JSONDecodeError`；仅对幂等接口在超时/5xx/429 下做带抖动的指数退避，不盲目重试 400/404 与非幂等 POST',
        '**安全红线**：绝不在线上写 `verify=False`（自签证书指定 `verify=ca_path`）；日志记录前对 `Authorization`/`Cookie`/敏感 Query 参数脱敏'
      ],
      commonMistakes: [
        '只笼统答“加 try/except 和 timeout”，说不出为什么不传 timeout 会拖垮全局、以及 `data=` 与 `json=`、4xx 与 5xx 重试区分等关键工程细节'
      ],
      sampleAnswer: '在生产里用 `requests` 绝不能只写一行 `requests.get(url).json()`，我通常会从四个层面严防踩坑。第一是**防阻塞与防 OOM**：`requests` 默认没有超时限制，必须每次传双元 `timeout=(connect, read)`，对下载大响应或不可信接口还要开启 `stream=True` 结合单调时钟限制总时长和总字节数，避免对方挂起拖死工作线程。第二是**规范传参与连接复用**：查询条件一律走 `params=` 交给底层编码，JSON 请求体必须用 `json=` 而不是容易误当表单发出去的 `data=`；高频请求用 `requests.Session()` 复用连接池省去重复握手开销。第三是**状态校验与分级容错**：`requests` 拿到 404/500 默认不抛异常，必须调用 `raise_for_status()` 并在 `204` 空响应或捕获 `HTTPError` 时防范网关吐 HTML 错误页导致调 `.json()` 二次崩溃；重试时只对幂等请求遇到的超时、连接错、5xx 或带 `Retry-After` 的 429 做指数退避，绝不盲目重试 400/404 或无幂等键的下单 POST。第四是**安全合规**：绝不使用 `verify=False` 跳过 HTTPS 证书检查，且在审计日志中一定对 `Authorization` 头和敏感 URL 参数做脱敏处理。'
    }
  },
  {
    id: 'HTTP-199', module: 'HTTP', topic: 'timeout', type: '面试口述题', difficulty: '面试实战', studyDate: '12月26日',
    title: '面试口述：requests 里的 timeout=(3, 10) 是指总请求耗时不能超过 13 秒吗？怎么限制真正的接口总超时？',
    prompt: '面试官追问：“我看你在代码里写了 `timeout=(3, 10)`，你觉得这能保证这个接口调用绝对在 13 秒以内结束返回吗？如果对方服务器每秒慢慢只给你挤 10 个字节挤了 5 分钟，会发生什么？”',
    answer: '不能保证在 13 秒内结束！`3` 秒只是 TCP+TLS 建连超时，`10` 秒只是**等待服务器连续两段数据包之间的空闲读超时（Read Timeout）**。只要对方每秒挤 10 字节不断开，单次读间隙始终不到 10 秒就不会触发 `ReadTimeout`，请求会硬卡 5 分钟！要想严格卡死总耗时，必须传 `stream=True` 配合 `iter_content` 逐块读取，并在每次循环核对 `time.monotonic() - start > max_total_seconds` 主动断开关闭。',
    explanation: '这是一道极具区分度的“真用过 vs 只背八股”实操深度题，答出来立刻能证明你读过文档并思考过真实长尾超时事故！',
    objective: '清晰解释 read_timeout（读间隙）与 total_timeout（整体截止时间）的区别与实现',
    scenario: '中高级后端工程师网络稳定性面试高频追问。',
    interviewQuestion: '如果换成现代异步 HTTP 客户端 `httpx`，它里面内置的 `Timeout` 配置支持哪四个维度？（`connect`、`read`、`write`、`pool` 四个维度，不过流式总耗时依然通常需配合 `asyncio.wait_for` 整体掐表！）',
    source: SOURCES.REQUESTS,
    interviewRubric: {
      structure: ['1. 直接澄清误区（不是 3+10=13s 总限时）', '2. 拆解 connect vs read 底层 socket 语义', '3. 给出真正限制全流程总耗时的解决方案'],
      keyPoints: [
        '明确回答**不能保证**：`3` 秒限的是 TCP 握手与 TLS 建立连接的耗时上限；`10` 秒限的是底层的 `socket.recv()` **连续两次收到数据之间的最大静默等待间隔**，并非整个 HTTP 响应传输完的总墙钟时间',
        '场景反证：只要对方服务器每秒稳稳滴流式发送 10 字节，每次间隔 `1s < 10s`，哪怕持续拖延几十分钟都不会触发 `ReadTimeout`',
        '工程解法：开启 `stream=True` 分块迭代 `iter_content()`，在请求开始前记录 `time.monotonic()` 起点，每收一块数据核对已流逝总时间是否突破总预算上限（同时校验总字节上限），超限立即抛出超时并在 `finally` 中 `resp.close()`；如果是异步 `asyncio` 代码也可用 `asyncio.wait_for(..., timeout=total)` 整体取消协程'
      ],
      commonMistakes: [
        '想当然地回答“是的，加起来最多等 13 秒就会自动超时”'
      ],
      sampleAnswer: '这是一个很容易踩的误区，**不能**。`timeout=(3, 10)` 里的 `3` 秒限制的是 TCP 建连和 TLS 握手的超时时间；而 `10` 秒指的是 `Read Timeout`，它在底层对应的其实是 socket 等待服务端**连续两次数据包到达之间的最大静默间隔**，并不是整个 HTTP 响应从开始到完全收完的总时间限制。也就是说，如果对方服务器出了异常，连接建好了并且每秒只慢悠悠吐出 10 个字节，因为每次间隔都只有 1 秒、远小于 10 秒的读空闲上限，这个 `requests.get` 就根本不会抛 `ReadTimeout`，而是会被拖住好几分钟甚至更久。要在生产中严格限制整体端到端总耗时，必须给请求开启 `stream=True` 用 `iter_content` 分块读，并在发请求前记下 `time.monotonic()` 时间戳，在循环里每读一小块就检查总耗时和总字节数是否超标，超标立刻主动抛超时并在 `finally` 中调用 `resp.close()` 断掉连接。'
    }
  },
  {
    id: 'HTTP-200', module: 'HTTP', topic: '异常处理', type: '面试口述题', difficulty: '面试实战', studyDate: '12月26日',
    title: '面试口述：遇到外部 API 失败时，为什么不能无脑对所有错误统一自动重试 3 次？应该怎么设计重试策略？',
    prompt: '面试官提问：“调外部 API 失败时大家都喜欢加个重试，那我直接写个装饰器遇到任何异常无脑重试 3 次行不行？设计接口重试机制必须遵循哪些原则？”',
    answer: '绝对不能无脑重试！必须严格把关三大维度：1）**操作幂等性（Idempotency）**：只对 `GET` 等天然幂等接口或**携带 `Idempotency-Key` 的写接口**在确认安全下重试；无保护的非幂等 `POST` 若遇到 `ReadTimeout`（服务端可能已执行成功只差回包）盲目重发会造成双倍下单扣款！2）**错误分类**：只重试瞬态可恢复错误（连接超时、网络抖动、`429`、`500`/`502`/`503`/`504`）；对 `400`/`401`/`403`/`404`/`422` 这类确定性错误重试毫无意义且浪费资源；3）**退避与止损**：采用**带随机抖动（Jitter）的指数退避**并尊重 `429` 的 `Retry-After` 响应头，同时设置总超时与熔断防惊群压垮上游。',
    explanation: '这道题直接把 HTTP 幂等性（`http01/http02`）、状态码语义（4xx vs 5xx/429）和 `requests` 异常体系（`ConnectTimeout` vs `ReadTimeout`）全部串联成一个高级工程答卷！',
    objective: '建立“幂等门槛 + 错误分级 + 指数退避加抖动 + Retry-After”四位一体重试架构观',
    scenario: '架构设计/接口可靠性面试高频题。',
    interviewQuestion: '追问：在 `ConnectTimeout` 和 `ReadTimeout` 两种超时之间，如果针对一个**没有做幂等保护的 `POST` 下单接口**，哪一种理论上是安全的、哪一种绝对禁止盲目重试？（`ConnectTimeout` 连 TCP 握手都没建立成功，请求压根没发到服务端，理论上未执行；`ReadTimeout` 请求早就发过去了，服务端极大概率已经扣库成功只是回包慢，绝对禁止无幂等键盲目重发！）',
    source: SOURCES.REQUESTS,
    interviewRubric: {
      structure: ['1. 第一铁律：幂等性安全边界（尤其是 ReadTimeout + POST 风险）', '2. 第二铁律：异常与状态码精准白名单分类（不重试 4xx）', '3. 第三铁律：指数退避 + Jitter 抖动 + Retry-After 防惊群'],
      keyPoints: [
        '**幂等安全前提**：天然幂等的 `GET/HEAD/PUT/DELETE` 可安全重试；非幂等 `POST`（下单/扣库存/发券）遇到 `ReadTimeout` 时服务端往往已经落地执行完毕只是回包迟了，未带 `Idempotency-Key` 时严禁重试（注：`ConnectTimeout` 未建立连接才未触达服务端）',
        '**错误分类**：`400` 参数错、`401/403` 鉴权权限错、`404` 不存在、`422` 校验错属于**确定性业务/调用错误**，重发 100 次还是错，必须立即失败；仅针对网络瞬态抖动、`5xx`（如 `502/503/504`）和 `429 Too Many Requests` 重试',
        '**退避与防雪崩**：间隔按 `base * 2^attempt` 指数扩大并加随机 **Jitter 抖动**错峰防惊群；遇 `429` 优先读取 `Retry-After` 头；设置最大重试次数与整体截止预算，下游持续大面积崩溃时结合熔断器停止无效重试'
      ],
      commonMistakes: [
        '忽略 `POST` 非幂等与 `ReadTimeout` 的致命重复下单风险',
        '连 `404`/`400`/`401` 也一起重试，或者写 `time.sleep(1)` 固定间隔并发齐刷刷重试放大上游故障'
      ],
      sampleAnswer: '绝对不能无脑重试，乱加全局重试有时反而会把偶发抖动放大成雪崩或造成资损。设计稳健的重试策略必须卡死三条原则。第一是**守住幂等性底线**：`GET` 等天然幂等查询可以直接重试；但如果是 `POST` 下单扣库存这类非幂等操作，一旦触发 `ReadTimeout`，请求其实大概率已经到达服务端并执行成功了，只是响应包超时，如果没有 `Idempotency-Key` 幂等保障，盲目重发会直接扣两次库存（相比之下只有 `ConnectTimeout` 说明连连接都没连上才安全）。第二是**区分确定性错误与瞬态错误**：像 `400`、`401`、`403`、`404`、`422` 这类客户端错误，重发多少次都不可能变好，必须立即失败；只对超时、连接抖动、`500/502/503/504` 以及限流 `429` 重试。第三是**保护上游服务**：采用**指数退避加随机抖动（Jitter）**错开所有客户端的唤醒高峰避免惊群效应，收到 `429` 时优先尊重 `Retry-After` 响应头，同时设好总次数与总超时上限防止把本地线程池拖干。'
    }
  }
]);
