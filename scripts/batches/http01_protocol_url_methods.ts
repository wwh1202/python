import { buildBatch, SOURCES } from './schema';

export const http01 = buildBatch([
  // === 单选题 (13) ===
  {
    id: 'HTTP-001', module: 'HTTP', topic: 'HTTP 基本概念', type: '单选题', difficulty: '入门', studyDate: '12月27日',
    title: 'HTTP 的请求-响应（Request-Response）与无状态（Stateless）特性',
    prompt: '关于 HTTP 协议“无状态（Stateless）”本质的准确理解是？',
    opts: [
      'HTTP 协议每次请求都会把服务器硬盘上的数据全部清空',
      '服务器在协议层面不会自动记住前后两次 HTTP 请求是否来自同一个客户端，因此每次请求都必须携带完成处理所需的全部上下文信息（如 Cookie、Authorization Token）',
      'HTTP 协议不能传输任何 JSON 文本数据',
      '无状态意味着底层 TCP 连接每发一个字节就断开一次'
    ],
    answer: 'B',
    explanation: 'HTTP 协议本身不保存跨请求的会话状态，极大降低了服务端扩展与负载均衡复杂度；当业务需要识别“当前登录用户是谁”时，便通过请求头携带 `Cookie` 或 `Authorization: Bearer <token>` 来人工维持会话上下文。',
    objective: '准确理解 HTTP 无状态协议特点及其与状态维持机制（Cookie/Token）的关系',
    scenario: '为未来的 FastAPI 库存系统接口设计鉴权与请求上下文传递方案。',
    interviewQuestion: 'HTTP 是无状态协议，那为什么浏览器打开电商网站登录后，刷新页面或点下一个商品页面还能认出你是已登录状态？',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-002', module: 'HTTP', topic: 'URL 结构', type: '单选题', difficulty: '入门', studyDate: '12月27日',
    title: '完整 URL 各组成部分精准拆解（Scheme / Host / Port / Path / Query / Fragment）',
    prompt: '对于 URL `https://api.inventory.local:8443/v1/products/P001?currency=CNY&active=true#stock-info`，其中的 `currency=CNY&active=true` 与 `#stock-info` 分别属于哪个部分、哪一部分**不会随 HTTP 请求发送到服务端**？',
    opts: [
      '两者都会随请求路径发往后端服务器',
      '前者是 Query String（查询参数）会发往服务端；后者是 Fragment（锚点片段），仅供浏览器客户端本地定位页面元素，绝对不会随 HTTP 请求发送到服务器！',
      '前者是路径参数，后者是请求体 Body',
      'Fragment 会自动放进请求头 Referer 里发给服务器'
    ],
    answer: 'B',
    explanation: 'URL 结构：`scheme://host:port/path?query#fragment`。`?` 后面的 Query 参数会放进 HTTP 请求行发往后端（如筛选条件、分页）；而 `#` 后面的 Fragment 仅用于浏览器端路由或页面滚动锚点，HTTP 请求报文中完全不包含 `#...`！',
    objective: '精准识别 URL 六大组件及 Fragment 仅留客户端的协议细节',
    scenario: '调试发现前端带 `#token=...` 跳转回调时后端路由拿不到 `#` 后面的内容。',
    interviewQuestion: '如果用户需要查询一个名称本身就包含 `&` 或中文空格的商品名（比如 `name="A&B 键盘"`），直接拼进 URL `?q=A&B 键盘` 会破坏参数解析，应该做什么处理？（Percent-encoding URL 百分号编码，Python 里用 `urllib.parse.urlencode` 或 `requests` 的 `params=` 自动处理！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-003', module: 'HTTP', topic: '请求报文', type: '单选题', difficulty: '入门', studyDate: '12月27日',
    title: 'HTTP 请求报文（Request Message）的四部分标准物理结构',
    prompt: '一条标准 HTTP/1.1 文本请求报文自上而下的完整结构顺序是？',
    opts: [
      '请求头 -> 请求行 -> 空行 -> 请求体',
      '请求行（Method + Request-Target + HTTP-Version）-> 若干请求头（Headers）-> **必须有一个空行（CRLF）** -> 可选请求体（Body）',
      '状态行 -> 响应头 -> 请求体',
      'URL -> 状态码 -> JSON'
    ],
    answer: 'B',
    explanation: '请求报文 = `请求行`（如 `POST /api/products HTTP/1.1`）+ `请求头`（`Host:`、`Content-Type:` 等多行 `Key: Value`）+ **一个空行 `\\r\\n` 作为头部与正文的明确分隔界限** + `请求体`（如 JSON 载荷）。',
    objective: '掌握 HTTP 请求报文精确文本结构与空行分隔边界',
    scenario: '看懂浏览器 DevTools、curl -v 或抓包工具展示的原始 HTTP 请求报文。',
    interviewQuestion: '在 HTTP 响应或请求头里写完所有 Header 之后，为什么要硬性规定必须紧跟一个空行（`\\r\\n\\r\\n`）才能开始 Body？',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-004', module: 'HTTP', topic: '响应报文', type: '单选题', difficulty: '入门', studyDate: '12月27日',
    title: 'HTTP 响应报文状态行组成与 5 大类状态码区间',
    prompt: '后端服务器返回响应报文的起始状态行 `HTTP/1.1 404 Not Found` 中，状态码第一位数字 `1xx / 2xx / 3xx / 4xx / 5xx` 各自的语义归类，以下完全正确的一组是？',
    opts: [
      '2xx=重定向、3xx=客户端错误、4xx=成功、5xx=服务器错误',
      '1xx=信息提示、2xx=成功、3xx=重定向、4xx=客户端请求错误、5xx=服务端处理错误',
      '2xx=仅用于 GET、4xx=仅用于 POST、5xx=网络彻底断线',
      '3xx=认证失败、4xx=服务器宕机、5xx=缓存命中'
    ],
    answer: 'B',
    explanation: '清晰界定责任归属是后端开发的基本功：4xx 代表**客户端发来的请求有误**（如未登录、没权限、资源不存在、校验不通过），5xx 代表**服务端内部代码异常、崩溃或上游挂掉**！',
    objective: '精准区分 1xx~5xx 状态码责任归属（尤其是 4xx 客户端错 vs 5xx 服务端错）',
    scenario: '在 FastAPI 接口中区分参数非法返回 400/422 还是代码捕获未处理崩溃返回 500。',
    interviewQuestion: '为什么很多新手写的后端接口一遇到“商品 SKU 找不到”或“密码错误”不返回 404/401 而是代码直接崩溃吐出 500，会被前端和监控报警天天骂？',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-005', module: 'HTTP', topic: 'GET / POST / PUT / PATCH / DELETE', type: '单选题', difficulty: '入门', studyDate: '12月27日',
    title: 'GET 与 POST 请求在语义、安全性与载荷位置上的核心区别',
    prompt: '在 `Inventory_Manager_test` 未来提供的 Web API 中，按关键词分页查询商品列表与提交创建新商品订单分别应选用哪种 HTTP 方法？最符合协议规范的说法是？',
    opts: [
      '查询必须用 POST 传 Body；创建商品用 GET 拼在 URL 里',
      '查询用 GET（安全、可缓存、参数放在 URL Query 中）；创建资源用 POST（非幂等、将 JSON 数据放进请求体 Body）',
      'GET 永远绝对不能有 Body，而 POST 绝对不能在 URL 上带任何 Query 参数',
      'GET 比 POST 更安全加密，密码应该放在 GET URL 里'
    ],
    answer: 'B',
    explanation: 'GET 用于**安全只读**的获取资源（不修改服务器状态），参数通常放 URL Query；POST 用于提交实体创建资源或触发非幂等动作，载荷放 Request Body（而且千万别把密码放 GET URL 里，因为 URL 会明文留在浏览器历史、Nginx 访问日志和代理日志中！）。',
    objective: '掌握 GET 与 POST 的语义分工、参数载体与安全常识',
    scenario: '设计商品搜索 API 与新增订单 API。',
    interviewQuestion: '如果面试官追问：“HTTP 协议标准规定 GET 请求体里绝对不能带 Body 吗？”该怎么严谨回答？（标准未绝对禁止，但多数代理/网关/浏览器库直接忽略或拒绝带 Body 的 GET，例如 Elasticsearch 早年特例外，标准 REST 接口绝不给 GET 塞 Body）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-006', module: 'HTTP', topic: 'GET / POST / PUT / PATCH / DELETE', type: '单选题', difficulty: '基础应用', studyDate: '12月27日',
    title: 'PUT（全量替换更新）与 PATCH（局部字段更新）的精确语义区分',
    prompt: '商品 `P001` 当前完整属性为 `{"sku": "P001", "name": "机械键盘", "price": 299.0, "stock": 10}`。如果客户端只想发送 `{"stock": 25}` 仅把库存改为 25 而保留其它字段原封不动，最贴合 HTTP 语义的方法是？',
    opts: ['GET', 'PUT', 'PATCH', 'DELETE'],
    answer: 'C',
    explanation: '`PUT` 语义是“把客户端提供的完整新资源整体替换覆盖目标位置（通常要求传全部字段，缺省字段会被重置或报错）”；`PATCH` 语义是“对已有资源执行局部补丁修改（只传要变的 `stock` 字段）”。',
    objective: '精准区分 PUT 全量覆盖与 PATCH 局部更新的 RESTful 语义',
    scenario: '设计调价/改库存单字段接口 `PATCH /api/products/{sku}` vs 全量编辑表单 `PUT /api/products/{sku}`。',
    interviewQuestion: '如果某个 API 允许用 `PUT /api/products/P999` 创建还不存在的资源，那客户端连续发两次一模一样的 `PUT` 请求，服务器最终状态会变成 2 个商品还是依然只有 1 个？（依然 1 个！所以 PUT 是幂等的，而 POST 创建会变成 2 个！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-007', module: 'HTTP', topic: '请求方法', type: '单选题', difficulty: '基础应用', studyDate: '12月27日',
    title: 'HEAD 与 OPTIONS 请求方法的各自核心用途',
    prompt: '以下关于 HTTP 辅助方法 `HEAD` 和 `OPTIONS` 的描述，完全正确的是？',
    opts: [
      'HEAD 会返回完整的文件下载二进制流和响应头',
      'HEAD 与 GET 完全相同但不返回响应体（仅返回响应头），适合检查资源是否存在、大小 `Content-Length` 或 ETag；OPTIONS 用于询问目标支持哪些通信方法以及浏览器 CORS 跨域预检（Preflight）',
      'OPTIONS 用于向服务器上传用户头像文件',
      'HEAD 用于删除服务器上的缓存'
    ],
    answer: 'B',
    explanation: '`HEAD` 极省流量（只拿头部，用来探测下载大文件前获取 `Content-Length` 和 `Last-Modified` 极其好用）；`OPTIONS` 最常见于浏览器跨源发送带自定义头/JSON POST 前自动先发的 CORS 预检请求。',
    objective: '掌握 HEAD 元数据探测与 OPTIONS 能力询问/CORS 预检职责',
    scenario: '用 `requests.head()` 先查大文件体积，以及在浏览器 Network 面板认出 `OPTIONS` 预检请求。',
    interviewQuestion: '如果服务端路由正常实现了 `GET /items/1`，发一个 `HEAD /items/1` 返回的 `Content-Length` 应该是多少？（应该是如果发 GET 时响应体本来该有的字节长度，即便 HEAD 实际没有发回任何 Body！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-008', module: 'HTTP', topic: '状态码', type: '单选题', difficulty: '入门', studyDate: '12月27日',
    title: '200 OK、201 Created 与 204 No Content 成功状态码的精确选型',
    prompt: '在设计库存管理系统后端 API 响应状态码时：1）`POST /api/products` 成功创建一个新商品；2）`DELETE /api/products/P001` 成功删除商品且无需返回 JSON 正文。最符合规范的 HTTP 状态码组合分别是？',
    opts: [
      '200 和 200',
      '201 Created（通常附带 Location 响应头指向新资源 URI）和 204 No Content（响应体必须为空）',
      '204 和 201',
      '301 和 404'
    ],
    answer: 'B',
    explanation: '`200 OK` 通用成功（有响应体）；`201 Created` 专用于创建型请求成功新建资源；`204 No Content` 专用于删除或保存操作成功且**刻意不返回任何响应体**（千万别在返回 204 时又硬塞一段 JSON，很多客户端和 FastAPI 会直接拒绝或忽略 204 响应体！）。',
    objective: '精准区分 200 / 201 / 204 成功状态码各自适用场景及响应体约束',
    scenario: '设计符合业界规范的 CRUD 接口返回码。',
    interviewQuestion: '如果你在 Python `requests` 收到一个 `204 No Content` 响应，紧接着直接调用 `resp.json()` 会发生什么？（会抛 `requests.exceptions.JSONDecodeError`，因为响应体是空的！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-009', module: 'HTTP', topic: '状态码', type: '单选题', difficulty: '基础应用', studyDate: '12月27日',
    title: '400 Bad Request、401 Unauthorized、403 Forbidden 与 404 Not Found 的精准区别',
    prompt: '调用库存扣减接口时分别遇到以下 4 种情况，应该返回哪个状态码？\n- 情况甲：请求根本没带认证 Token，或 Token 过期无效\n- 情况乙：带了有效普通员工 Token，但该员工没有“删除仓库”管理员权限\n- 情况丙：请求的 SKU `P999` 在仓库里不存在\n- 情况丁：请求体 JSON 语法错误或字段类型不合法',
    opts: [
      '甲 403 / 乙 401 / 丙 400 / 丁 404',
      '甲 401 / 乙 403 / 丙 404 / 丁 400（或校验语义错误 422）',
      '全部统一返回 200 并在 JSON 里写 `{"code": -1}` 最好',
      '甲 404 / 乙 400 / 丙 403 / 丁 500'
    ],
    answer: 'B',
    explanation: '记忆口诀：`401` = “你是谁？请先登录/认证”（Authentication 未通过）；`403` = “我知道你是谁，但你权限不够”（Authorization 被拒，重新登录同一账号也没用）；`404` = 目标资源不存在；`400`/`422` = 客户端请求语法或字段语义校验不通过。',
    objective: '彻底分清 400/422、401、403、404 四大高频客户端错误状态码',
    scenario: '在后端异常处理器中将不同业务/认证异常映射成标准 HTTP 状态码。',
    interviewQuestion: '401 的英文名字叫 `Unauthorized`，但实际规范中它表达的是“未认证（Unauthenticated）”，而 `403 Forbidden` 才真正表达“未授权”——面试官经常拿这组词考察是否真的理解两者区别，你能一句话说清楚吗？',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-010', module: 'HTTP', topic: '状态码', type: '单选题', difficulty: '基础应用', studyDate: '12月27日',
    title: '301 / 302 与 307 / 308 重定向的核心差异（是否保留原请求方法）',
    prompt: '某 POST 接口 `/v1/orders` 迁移到了 `/v2/orders`。如果服务器返回 `302 Found` 某些旧客户端会擅自把后续重定向请求从 POST 变成 GET 导致请求体丢失！现代 HTTP 中要求**严格保持原请求方法和请求体不变**的“永久重定向”和“临时重定向”状态码分别是？',
    opts: ['301 和 302', '308 Permanent Redirect 和 307 Temporary Redirect', '304 和 303', '300 和 305'],
    answer: 'B',
    explanation: '历史上浏览器把 `301`/`302` 遇到 POST 时经常偷偷降级改发 GET（这也是 `303 See Other` 的标准行为，适合登录提交表单后跳回 GET 首页）；为了彻底明确不准改方法，HTTP 规范新增了 **`307`（临时）和 `308`（永久）**，强制保留原有请求方法（如 POST/PUT）和请求体重定向！',
    objective: '区分 301/302/303 与严格保留方法的 307/308 重定向状态码',
    scenario: '设计 API 网关路径迁移或表单 Post-Redirect-Get 模式。',
    interviewQuestion: '如果一个用户刚刚成功提交了创建订单表单 `POST /orders`，你想引导浏览器接着自动去打开 `GET /orders/123` 成功页防止用户按 F5 刷新重复下单，该返回 `303`（或 `302`）还是 `307`？',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-011', module: 'HTTP', topic: '状态码', type: '单选题', difficulty: '基础应用', studyDate: '12月27日',
    title: '500、502、503、504 四大服务端故障状态码排查定位',
    prompt: '运维报警线上网关返回了大量 `504` 与少量 `502`，而昨天发布时见过 `500`。这几个 5xx 状态码各自指向的最常见故障位置分别是？',
    opts: [
      '全部都是客户端传错参数',
      '`500` 后端应用代码自身未捕获异常崩溃；`502 Bad Gateway` 反向代理/网关收到上游后端无效/挂断响应；`503 Service Unavailable` 服务过载限流或维护不可用；`504 Gateway Timeout` 网关等上游后端处理超时',
      '`502` 代表客户端 JSON 错；`504` 代表静态资源 404',
      '`503` 代表数据库表不存在'
    ],
    answer: 'B',
    explanation: '精准看懂 500/502/503/504 能帮后端工程师在 10 秒内定位故障层次：`500` 查自己应用日志 Traceback；`502` 查后端进程是否崩了/端口没起 Nginx 连不上或吐乱码；`503` 查限流熔断或停机维护；`504` 查慢 SQL/死锁/外部请求超时拖死了代理等待窗口！',
    objective: '通过 500/502/503/504 快速判断故障是在业务代码、进程存活、过载还是超时',
    scenario: '线上部署 FastAPI + Nginx 遇到网关报错时的第一反应排查方向。',
    interviewQuestion: '如果在本地用 `requests` 请求一个经过 Nginx 反向代理的后端接口突然收到 `502 Bad Gateway`，通常说明 Nginx 自己活着还是挂了？（Nginx 活着，是它后面的 Python/FastAPI 应用进程没启动、崩溃或超时挂断了！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-012', module: 'HTTP', topic: '请求头和响应头', type: '单选题', difficulty: '入门', studyDate: '12月27日',
    title: 'Content-Type 与 Accept 内容协商头部的分工',
    prompt: '当 Python 客户端向服务端发送一条 JSON 请求体，并且告诉服务端“我希望你返回的响应也请给我 JSON 格式”时，这两个请求头各自负责什么？',
    opts: [
      '`Accept` 声明客户端自己发送的请求体格式；`Content-Type` 声明客户端想收到的响应格式',
      '`Content-Type: application/json` 声明“**我当前携带的报文正文（Body）是什么格式**”；`Accept: application/json` 声明“**客户端希望服务端返回什么格式**”',
      '两个请求头完全等价可以只写 Accept 就发 JSON 请求体',
      '`Content-Type` 只能出现在响应头里，不能放在请求头里'
    ],
    answer: 'B',
    explanation: '`Content-Type` 描述“我自己这一端正在发出去的 Body 是什么类型”（请求发给服务端和响应发回客户端都会带各自相应的 `Content-Type`）；`Accept` 是客户端发出的“期望接收类型清单”。若发 JSON 请求时漏设 `Content-Type: application/json`，FastAPI 等服务端会返回 `422` 或拒绝解析 JSON！',
    objective: '清晰分辨 Content-Type（当前载荷媒体类型）与 Accept（内容协商期望类型）',
    scenario: '手写 curl 或调试接口报 `415 Unsupported Media Type` 时快速排查漏设 Content-Type。',
    interviewQuestion: '如果客户端硬发了一份表单文本给只接受 JSON 的接口，服务端按 HTTP 规范拒绝不支持的请求体格式时应返回什么 4xx 状态码？（`415 Unsupported Media Type`！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-013', module: 'HTTP', topic: '状态码', type: '单选题', difficulty: '进阶应用', studyDate: '12月27日',
    title: '409 Conflict 与 429 Too Many Requests 高价值业务状态码',
    prompt: '在库存管理和外部 API 调用中常遇见 `409 Conflict` 和 `429 Too Many Requests`。它们各自最恰当的触发场景是？',
    opts: [
      '409=认证过期；429=服务器内存溢出',
      '409=资源状态冲突（例如新增商品时 SKU 已存在重复，或扣库存版本号并发冲突）；429=触发限流（客户端请求太频繁，常配合响应头 `Retry-After` 提示多少秒后再试）',
      '409=请求体太大；429=URL 路径太长',
      '两者都表示网络彻底断开'
    ],
    answer: 'B',
    explanation: '`409 Conflict` 非常契合 `DuplicateSkuError` 或“库存不足/乐观锁版本冲突”；而 `429 Too Many Requests` 在调用第三方 API（包括大模型 API、GitHub API）时极为常见，配合 `Retry-After` 响应头指导客户端合理退避重试。',
    objective: '掌握 409（业务状态/唯一键冲突）与 429（限流 + Retry-After）的工程实战用法',
    scenario: '处理 `Inventory_Manager_test` 重复 SKU 冲突返回码，以及编写防封号限流客户端。',
    interviewQuestion: '当你的 Python 爬虫或接口同步脚本收到外部平台返回的 `429` 且响应头里带了 `Retry-After: 5`，客户端应该怎么优雅配合？',
    source: SOURCES.MDN_HTTP,
  },

  // === 多选题 (5) ===
  {
    id: 'HTTP-014', module: 'HTTP', topic: '请求方法', type: '多选题', difficulty: '基础应用', studyDate: '12月27日',
    title: 'HTTP 方法的“安全性（Safe）”与“幂等性（Idempotent）”分类对照',
    prompt: '按 HTTP 协议 RFC 标准定义，以下关于方法“安全（不修改服务端资源状态）”与“幂等（执行 1 次和连续重复执行 N 次效果一致）”的判断正确的有？（多选）',
    opts: [
      '`GET`、`HEAD`、`OPTIONS` 既安全（Safe）又幂等（Idempotent）',
      '`PUT` 和 `DELETE` 不安全（会改动或删资源），但按协议语义设计应当是**幂等**的',
      '`POST` 既不安全通常也不幂等（连续发 3 次 `POST /orders` 默认会创建出 3 笔不同订单）',
      '`PATCH` 协议规范强制规定永远一定是幂等的，不可能是非幂等的'
    ],
    answer: ['A', 'B', 'C'],
    explanation: 'A/B/C 是 HTTP 协议标准核心表格！D 错误：`PATCH` 是否幂等取决于补丁操作语义——如 `{"price": 99}` 是幂等的，但 `{"stock_delta": -1}` 连续发两次扣成 `-2` 就不是幂等的，因此标准将 `PATCH` 归类为“不一定幂等”。',
    objective: '准确掌握 Safe 与 Idempotent 的官方定义及六大方法的归属',
    scenario: '设计订单扣减接口和决定客户端超时自动重试安全边界（网络抖动重发 PUT 安全，盲目重发 POST 创建订单则会重复下单！）。',
    interviewQuestion: '为什么 HTTP 客户端或网关在请求超时时，敢自动重试 `GET` 和 `PUT`，却绝不敢随便自动重试 `POST`？',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-015', module: 'HTTP', topic: '请求头和响应头', type: '多选题', difficulty: '入门', studyDate: '12月27日',
    title: '常见核心 HTTP 请求头与响应头职责配对',
    prompt: '关于常见 HTTP 首部字段作用的配对，正确的有哪些？（多选）',
    opts: [
      '`Host`（请求头）：在 HTTP/1.1 中必传，指明目标域名和端口，使单台 IP 服务器能靠反向代理托管多个不同域名网站',
      '`User-Agent`（请求头）：标识发起请求的客户端软件/SDK 类型与版本（如浏览器或 `python-requests/2.32`）',
      '`Authorization`（请求头）：携带认证凭据（如 `Bearer <jwt_token>`）',
      '`Content-Length`（通用头）：按**字符数**（而不是字节数）统计 Body 长度'
    ],
    answer: ['A', 'B', 'C'],
    explanation: 'A/B/C 均正确；D 是经典坑！`Content-Length` 必须按**UTF-8 编码后的精确字节数（bytes）**计算（比如一个中文占 3 字节，不能用 Python `len(str)` 字符数，否则服务端截断报错！）。',
    objective: '熟悉核心 HTTP Header 用途并避开 Content-Length 字符数 vs 字节数坑',
    scenario: '构建和调试 HTTP 请求头、排查虚拟主机 400 Bad Request 缺 Host 头或中文截断故障。',
    interviewQuestion: '如果后端响应大小在发送前还不知道（比如流式生成输出 / 大文件分块），不用 `Content-Length` 时 HTTP/1.1 靠哪个响应头分块传输？（`Transfer-Encoding: chunked`）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-016', module: 'HTTP', topic: 'URL 结构', type: '多选题', difficulty: '基础应用', studyDate: '12月27日',
    title: 'URL 编码（Percent-Encoding）与默认端口号知识',
    prompt: '关于 URL 语法与编码规则，以下说法正确的有？（多选）',
    opts: [
      '`http://` 的默认端口是 `80`，`https://` 的默认端口是 `443`；写默认端口在浏览器中通常可省略',
      'URL 中允许出现的非保留字符外，中文、空格、`&`、`?`、`=` 等特殊字符作为参数值传递时必须进行百分号编码（如空格编码为 `%20` 或表单中 `+`）',
      'Query 参数中的键值对顺序一般不保证有固定意义，同名键如 `?tag=a&tag=b` 可在部分后端被解析为列表 `["a", "b"]`',
      'HTTPS 仅仅把 HTTP 默认端口换成了 443，传输内容本身和 HTTP 一样完全明文'
    ],
    answer: ['A', 'B', 'C'],
    explanation: 'A/B/C 正确；D 严重错误，HTTPS 是在 HTTP 与 TCP 之间加上了 **TLS/SSL 加密层**，对通信内容加密、校验完整性并基于数字证书验证服务端身份，绝不是只换了个端口号！',
    objective: '掌握 URL 默认端口、参数编码原则及 HTTPS/TLS 本质',
    scenario: '构造含中文关键词的搜索请求 URL 及多选筛选 Query 参数。',
    interviewQuestion: '用 Python `requests.get(url, params={"q": "机械 键盘", "tag": ["办公", "外设"]})` 时，为什么建议把参数放进 `params` 字典里让 `requests` 自动编码，而不是自己用 f-string 手拼 URL？',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-017', module: 'HTTP', topic: 'HTTP 基本概念', type: '多选题', difficulty: '基础应用', studyDate: '12月27日',
    title: '在浏览器中输入一个 HTTPS URL 到看到后端 JSON/页面期间经历的核心阶段',
    prompt: '从浏览器或 `requests` 发起一次 `https://api.example.com/products` 请求，底层顺次经历的关键网络步骤包括？（多选）',
    opts: [
      'DNS 解析：将域名 `api.example.com` 解析为目标服务器 IP 地址（先查本地 hosts/缓存再到各级 DNS）',
      'TCP 三次握手建立可靠传输连接，紧接着若是 HTTPS 还需进行 TLS 握手验证服务器证书与协商加密会话密钥',
      '发送加密封装后的 HTTP 请求报文（请求行 + 请求头 + 空行 + 请求体），等待服务器处理并返回 HTTP 响应报文',
      '每次发一个 HTTP 请求完，TCP 连接都强制立即四次挥手断开绝不复用'
    ],
    answer: ['A', 'B', 'C'],
    explanation: 'A -> B -> C 是标准网络请求全链路；D 错误！从 HTTP/1.1 起默认开启持久连接 `Connection: keep-alive`（以及 HTTP/2 多路复用），TCP 连接会被连接池复用多次请求，大幅节省握手开销！',
    objective: '打通 DNS -> TCP -> TLS -> HTTP 请求/响应 -> 连接复用的端到端网络视角',
    scenario: '解释一次 HTTPS 请求耗时构成及为什么 `requests.Session()` 能比裸 `requests.get()` 快得多。',
    interviewQuestion: '如果发现一个外部接口第一次请求要 300ms，后续用同一连接再请求只要 40ms，前面多出来的 260ms 大概率花在了哪里？（DNS 解析 + TCP 三次握手 + TLS 握手！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-018', module: 'HTTP', topic: '状态码', type: '多选题', difficulty: '基础应用', studyDate: '12月27日',
    title: '常见易混 4xx 状态码实战判断清单',
    prompt: '以下接口报错场景与状态码选型，合理规范的有？（多选）',
    opts: [
      '`404 Not Found`：路径拼错或者请求具体商品 `/products/P999` 不存在',
      '`405 Method Not Allowed`：路由 `/products` 存在但只支持 GET/POST，客户端却发了 DELETE 请求（响应常带 `Allow: GET, POST`）',
      '`415 Unsupported Media Type`：接口要求 `application/json` 请求体，客户端却发了 `text/plain` 或 `multipart/form-data`',
      '`422 Unprocessable Content`（FastAPI 默认校验错误码）：请求体是合法 JSON，但字段值/类型不满足业务或 Pydantic 规则（如负价格）'
    ],
    answer: ['A', 'B', 'C', 'D'],
    explanation: '404（无资源）、405（方法不对）、415（媒体格式不对）、422（语法对但字段语义校验失败）是后端接口设计中极其精准优雅的四枚 4xx 状态码，在 FastAPI 中直接原生高频出现！',
    objective: '精确对应前端请求各类错误到最贴切的 4xx 状态码以便前端和联调迅速定位',
    scenario: '为未来学 FastAPI 时自动响应的 404/405/422 打下扎实协议直觉。',
    interviewQuestion: '在调试接口时收到服务器返回 `405 Method Not Allowed` 时，第一反应应该检查什么？（看自己发请求的方法 GET/POST/PUT 有没有写反，或者 URL 末尾斜杠是否匹配到了不同路由！）',
    source: SOURCES.MDN_HTTP,
  },

  // === 判断题 (5) ===
  {
    id: 'HTTP-019', module: 'HTTP', topic: '请求头和响应头', type: '判断题', difficulty: '入门', studyDate: '12月27日',
    title: 'HTTP 请求头与响应头的字段名称是否区分大小写',
    prompt: '判断：根据 HTTP 协议规范，HTTP 头部字段名称（Header Names）是**大小写不敏感**的（例如 `Content-Type` 与 `content-type` 语义完全等价），且 HTTP/2 更是强制传输时统一转成全小写；但头部字段的值（如 `Bearer Token` 值和 URL Path 路径）通常是区分大小写的！',
    opts: ['正确', '错误', 'Header Name 必须严格首字母大写否则后端无法识别', 'URL Path 和 Header Value 也完全不区分大小写'],
    answer: 'A',
    explanation: '正确！Header 名大小写无关（Python `requests` 的 `resp.headers` 专门实现成了大小写不敏感字典 `CaseInsensitiveDict`，你写 `resp.headers["content-type"]` 或 `resp.headers["Content-Type"]` 都能取到）；而 URL 路径 `/Products` vs `/products` 以及 Token 字符串通常严格区分大小写！',
    objective: '准确记忆 HTTP 各部分大小写敏感性规则（Header 名不敏感 vs 路径与凭据敏感）',
    scenario: '看懂 HTTP/2 抓包全小写请求头，以及避免在代码里用普通 `dict` 硬匹配 Header 名。',
    interviewQuestion: '如果你在手写一个简易 HTTP 工具函数接收 `headers: dict` 查找 `"Authorization"`，为什么先统一转小写遍历比直接写 `headers.get("Authorization")` 更稳妥？',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-020', module: 'HTTP', topic: 'HTTP 基本概念', type: '判断题', difficulty: '入门', studyDate: '12月27日',
    title: 'HTTP 与 HTTPS 在应用层报文语义上是否一致',
    prompt: '判断：HTTPS 并不是一套全新的独立应用层语义协议，它本质上是把标准 HTTP 报文放进 TLS/SSL 加密安全通道里传输（即 `HTTP over TLS`），因此请求方法、状态码、Header、REST 语义在 HTTP 与 HTTPS 下完全一致。',
    opts: ['正确', '错误', 'HTTPS 没有状态码 200 和 404', 'HTTPS 不能使用 POST 和 JSON'],
    answer: 'A',
    explanation: '正确。TLS 在 TCP 之上、HTTP 之下提供加密、防篡改和服务器身份认证保护，应用层的请求行、Header 与 Body 解析规则完全不变。',
    objective: '明确 HTTPS = HTTP + TLS 分层架构定位',
    scenario: '理解开发环境本地 `http://localhost:8000` 到线上 `https://api.xxx.com` 无缝切换原理。',
    interviewQuestion: 'HTTPS 除了“防止中途被偷看（机密性）”，还能防止哪两类网络攻击？（防止报文被半路偷偷篡改“完整性”，以及通过 CA 数字证书验证防止连到假冒钓鱼服务器“身份认证”！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-021', module: 'HTTP', topic: '状态码', type: '判断题', difficulty: '基础应用', studyDate: '12月27日',
    title: '返回 200 OK 且在 JSON 里包一层 code: 500 的反模式争议',
    prompt: '判断：在编写遵循标准 RESTful 风格或对外 SDK 友好的接口时，即使业务失败（如商品不存在或内部异常）也一律返回 HTTP 状态码 `200 OK` 再在 JSON 里写 `{"code": 404, "msg": "not found"}`，会导致 `requests` 的 `raise_for_status()`、HTTP 缓存、API 网关监控和浏览器网络面板全部误判成“请求成功”，因此标准 REST 接口应尽量按语义使用真实 HTTP 4xx/5xx 状态码。',
    opts: ['正确', '错误', 'HTTP 规定所有业务错误都必须返回状态码 200', '4xx 状态码不能附带 JSON 错误说明体'],
    answer: 'A',
    explanation: '正确！4xx/5xx 响应一样完全可以携带丰富的 JSON 错误详情体（如 `{"detail": "商品 P999 不存在", "error_code": "PRODUCT_NOT_FOUND"}`）！既享受网关/监控/SDK 对 HTTP 状态码的天然生态支持，又有详尽的业务错误码。',
    objective: '破除“返回 4xx 就没法传 JSON 错误详情”的误解，理解真实 HTTP 状态码生态价值',
    scenario: '设计清晰、自解释且兼容网关报警与 FastAPI 习惯的错误响应格式。',
    interviewQuestion: '如果接手一个历史遗留的外部第三方接口确实总是返回 HTTP 200 + `{"success": false, "errCode": 1002}`，你用 Python `requests` 调用它时需要注意什么？（不能只靠 `resp.raise_for_status()`，必须接着解析 JSON 检查 `data["success"]`！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-022', module: 'HTTP', topic: 'GET / POST / PUT / PATCH / DELETE', type: '判断题', difficulty: '入门', studyDate: '12月27日',
    title: 'GET 请求绝不应在服务器端产生“扣减库存/创建订单/删数据”等修改状态副作用',
    prompt: '判断：在开发后端接口时，绝对不能把“删除商品”或“扣减库存”做成 `GET /products/delete?sku=P1`，因为浏览器预加载插件、搜索引擎爬虫或链接预览机器人随时可能无意中预请求 GET 链接，造成数据被莫名删光！',
    opts: ['正确', '错误', '只要 URL 起名叫 delete，GET 也能安全使用', '爬虫会自动跳过包含 delete 字样的 GET 链接'],
    answer: 'A',
    explanation: '正确！协议赋予 `GET` “安全只读”契约正是为了允许代理、浏览器预读、刷新重试与缓存放心地随时重发 GET；把写/删操作挂在 GET 上曾多次引发真实的线上删库事故。',
    objective: '坚守“绝不用 GET 执行状态变更/删除操作”的 Web 安全开发铁律',
    scenario: '审查并设计所有增删改操作必须使用 POST/PUT/PATCH/DELETE。',
    interviewQuestion: '如果一个 Web 后台页面上写了一个 `<a href="/logout">退出登录</a>`（默认发 GET）问题不大，但如果写成 `<a href="/api/products/P1/delete">` 直接 GET 删商品，还额外容易遭受哪种 Web 安全攻击？（CSRF 跨站请求伪造极易用 `<img src="...">` 触发任意 GET！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-023', module: 'HTTP', topic: '请求报文', type: '判断题', difficulty: '基础应用', studyDate: '12月27日',
    title: 'HTTP/1.1 的 Host 请求头是强制必需字段',
    prompt: '判断：在 HTTP/1.1 协议中，客户端发出的每一条请求报文都**必须**包含 `Host` 请求头（例如 `Host: api.example.com`），否则合规服务器会直接返回 `400 Bad Request`；这让一台物理服务器能利用一个 IP 托管多个不同域名的虚拟主机。',
    opts: ['正确', '错误', 'Host 请求头是可选的，只有服务器响应才带 Host', '一台服务器只能绑一个域名'],
    answer: 'A',
    explanation: '正确。DNS 把域名解析成 IP 后，TCP 包里只有目标 IP 和端口，服务器收到包后正是靠 HTTP 请求头里的 `Host` 才知道用户想访问的是哪一个站点域名（例如 Nginx 依据 `Host` 路由到不同的 `server_name` 虚拟主机配置）。',
    objective: '理解为什么同一台云服务器 IP 上可以同时运行十几个不同域名网站',
    scenario: '用 telnet/socket 手拼测试 HTTP 请求或配置 Nginx 反向代理多域名路由。',
    interviewQuestion: '在使用 `requests.get("https://api.example.com/v1/items")` 时，如果偶尔遇到需要直连某台特定后端机器 IP `10.0.0.5` 测试灰度版本，为什么可以把 URL 写成 IP 再额外传 `headers={"Host": "api.example.com"}`？',
    source: SOURCES.MDN_HTTP,
  },

  // === 填空题 (5) ===
  {
    id: 'HTTP-024', module: 'HTTP', topic: '状态码', type: '填空题', difficulty: '入门', studyDate: '12月27日',
    title: '客户端未登录认证（缺少或无效 Token）应返回的标准状态码',
    prompt: '当请求一个受保护的库存修改接口但未提供有效认证凭据（如缺失 Token 或 Token 已过期）时，应返回状态码 `________`（Unauthorized）。',
    answer: '401',
    acceptableAnswers: ['401'],
    explanation: '401 表示请求缺乏有效身份认证凭据；与之相对，已登录但权限不足应返回 403。',
    objective: '准确记忆认证失败返回 401',
    scenario: '保护创建/删除商品接口拦截未认证请求。',
    interviewQuestion: '规范的 401 响应通常会额外附带哪个响应头告诉客户端支持何种认证方案（如 `Bearer`）？（`WWW-Authenticate`）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-025', module: 'HTTP', topic: '状态码', type: '填空题', difficulty: '基础应用', studyDate: '12月27日',
    title: '创建新资源成功时最具语义性的 2xx 状态码',
    prompt: '向 `POST /api/products` 发送新增商品请求并在服务端成功写入存储后，最精准符合 REST 语义的成功状态码是 `________`（Created）。',
    answer: '201',
    acceptableAnswers: ['201'],
    explanation: '201 Created 专用于表示请求已成功处理并**新建**了至少一个新资源，通常可配合 `Location` 响应头指明新资源的查询地址。',
    objective: '记住 POST 新建成功优先返回 201',
    scenario: 'FastAPI 创建商品与创建订单接口装饰器 `status_code=201` 设定。',
    interviewQuestion: '在 FastAPI 中，`@app.post("/products", status_code=status.HTTP_201_CREATED)` 如果不写 `status_code` 默认会返回多少？（默认是 `200`）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-026', module: 'HTTP', topic: '请求头和响应头', type: '填空题', difficulty: '入门', studyDate: '12月27日',
    title: '声明请求体为 UTF-8 JSON 格式的标准 Content-Type 值',
    prompt: '向 REST API 提交 JSON 请求体时，请求头 `Content-Type` 的标准媒体类型（MIME type）值应设为：`________`。',
    answer: 'application/json',
    acceptableAnswers: ['application/json', 'application/json; charset=utf-8'],
    explanation: '`application/json` 是 IANA 标准注册的 JSON 媒体类型（RFC 8259 默认要求 UTF-8 编码）。',
    objective: '准确拼写 application/json 标准 MIME 类型',
    scenario: '构造 curl、Postman 或手写请求头发送 JSON 载荷。',
    interviewQuestion: '普通网页表单默认提交、文件上传表单各自对应的 `Content-Type` 值又是什么？（`application/x-www-form-urlencoded` 和 `multipart/form-data`）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-027', module: 'HTTP', topic: 'URL 结构', type: '填空题', difficulty: '入门', studyDate: '12月27日',
    title: 'URL 查询字符串（Query String）的起始分隔符',
    prompt: '在 URL 中，路径（Path）与后面的查询参数（Query Parameters，键值对以 `&` 连接）之间使用字符 `________` 分隔。',
    answer: '?',
    acceptableAnswers: ['?'],
    explanation: '`?` 开启查询参数段，内部各参数之间用 `&` 拼接，键与值之间用 `=` 连接（注意 URL 中一般只出现一个主 `?`，值里的 `?` 应百分号编码为 `%3F`）。',
    objective: '牢记 URL 路径、查询串与锚点之间的 `?`、`&`、`#` 分隔语法',
    scenario: '解析和拼接分页检索请求路径 `/products?page=2&limit=20`。',
    interviewQuestion: '如果一个 URL 同时既有 Query 参数又有 Fragment 锚点，谁应该写在前面、谁写在后面？（必须先 `?query` 再 `#fragment`，如果把 `#` 写在 `?` 前面，整个查询参数都会被当作客户端锚点丢弃发不到服务器！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-028', module: 'HTTP', topic: '状态码', type: '填空题', difficulty: '基础应用', studyDate: '12月27日',
    title: '被网关限流时服务器返回的标准状态码',
    prompt: '当客户端单位时间内调用第三方或自有 API 次数超过限流阈值时，服务端应返回 HTTP 状态码 `________`（Too Many Requests）。',
    answer: '429',
    acceptableAnswers: ['429'],
    explanation: '429 明确告知调用方触发了速率限制（Rate Limiting），常搭配 `Retry-After` 响应头指示冷却等待时间。',
    objective: '记住 429 限流状态码以便客户端识别并实现退避重试',
    scenario: '对接外部 API 或大模型 API 遭遇限流保护时。',
    interviewQuestion: '为什么后端在返回 429 时不适合当作 `500` 处理？（因为客户端自己发太快了，客户端需要降速退避等待后再重试，而不是盲目立即疯狂死循环重发加重雪崩！）',
    source: SOURCES.MDN_HTTP,
  },

  // === 代码阅读题 (8) ===
  {
    id: 'HTTP-029', module: 'HTTP', topic: '请求报文', type: '代码阅读题', difficulty: '基础应用', studyDate: '12月27日',
    title: '逐行读懂一条原始 HTTP POST 请求报文并找出错误之处',
    prompt: '下面是一条手写构造的 HTTP/1.1 请求报文，试图给服务器新增一件商品，但它有一处致命协议错误会导致服务端根本读不到完整 JSON 或直接报错 `400/422`。问题出在哪？\n```http\nPOST /api/products HTTP/1.1\nHost: localhost:8000\nContent-Type: text/plain\nContent-Length: 42\n\n{"sku": "P001", "name": "鼠标", "price": 59}\n```',
    opts: [
      '请求行里的 `HTTP/1.1` 必须写成 `HTTPS/1.1`',
      '存在两个问题：`Content-Type` 错写成了 `text/plain`（应为 `application/json`），且含中文 UTF-8 字符串 `"鼠标"` 占 6 字节导致总字节数实际是 **46 字节**而不是字符数 `42`（`Content-Length` 算少会截断丢掉末尾 `59}`！）',
      '缺少了 `Accept` 请求头导致必定报错',
      '请求头和 JSON 之间不应该有空行'
    ],
    answer: 'B',
    explanation: '精准抓包级眼力题！1）`Content-Type` 写 `text/plain` 会让只收 JSON 的服务端拒绝解析；2）`"鼠标"` 在 Python 字符串里 `len()` 只算 2 个字符，但 UTF-8 编码后每个汉字占 **3 字节**，比 ASCII 多出 4 字节！`Content-Length` 算按字符数算成 42 会导致服务端只读前 42 字节截断破坏 JSON！',
    objective: '深刻理解原始报文中 Content-Type 与字节级 Content-Length 的决定性作用',
    scenario: '理解为什么手写 socket 发 HTTP 容易在中文长度翻车，而 `requests`/`httpx` 会自动帮我们按 UTF-8 精确算出字节数。',
    interviewQuestion: '如果 `Content-Length` 反过来**算多**了（比如实际发了 42 字节却写了 `Content-Length: 100`），服务端收完这 42 字节后会一直傻等剩下的 58 字节直到什么发生？（超时报错！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-030', module: 'HTTP', topic: '响应报文', type: '代码阅读题', difficulty: '入门', studyDate: '12月27日',
    title: '解析真实 HTTP 响应报文中的关键字段含义',
    prompt: '观察下面一条从服务端返回的真实 HTTP 响应报文，以下解读哪一项是**错误**的？\n```http\nHTTP/1.1 201 Created\r\nDate: Sat, 27 Dec 2026 08:30:00 GMT\r\nContent-Type: application/json; charset=utf-8\r\nLocation: /api/products/P009\r\nContent-Length: 48\r\n\r\n{"sku": "P009", "name": "USB Hub", "stock": 20}\n```',
    opts: [
      '服务端已成功创建了新资源 `P009`（状态码 `201`）',
      '`Location` 响应头告诉客户端可以通过 `/api/products/P009` 访问到刚刚创建好的该商品资源',
      '响应正文是一个 48 字节的 JSON 字符串',
      '`201` 响应必须跳转页面，浏览器会自动跳转打开 `/api/products/P009`'
    ],
    answer: 'D',
    explanation: 'A、B、C 全部正确解读了响应报文！D 错误：只有 **3xx**（如 `301`/`302`/`303`/`307`/`308`）状态码配合 `Location` 头才会触发浏览器自动跳转；在 `201 Created` 中 `Location` 仅作为新资源 URI 的语义指引（API 客户端按需读取即可）。',
    objective: '区分 Location 响应头在 201 Created 与 3xx Redirect 两种状态码下的不同交互行为',
    scenario: '在抓包调试与设计 REST 创建接口返回时准确理解 Location 语义。',
    interviewQuestion: '除了 `201` 和 `3xx`，注意上面 `Date` 响应头用的是格林威治标准时间（GMT/UTC）——为什么 HTTP 协议统一约定在头里传 UTC/GMT 时间而不是服务器本地东八区时间？',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-031', module: 'HTTP', topic: 'URL 结构', type: '代码阅读题', difficulty: '基础应用', studyDate: '12月27日',
    title: '用 Python urllib.parse 拆解并观察 URL 编码坑点',
    prompt: '执行下面 Python 标准库解析代码，输出的两个结果分别是什么？\n```python\nfrom urllib.parse import urlparse, parse_qs\nu1 = urlparse("https://shop.test:8080/items?q=A&B#top")\nu2 = urlparse("https://shop.test:8080/items#top?q=1")\nprint(parse_qs(u1.query), "|", repr(u2.query), "|", repr(u2.fragment))\n```',
    opts: [
      "`{'q': ['A&B']}` | `'q=1'` | `'top'`",
      "`{'q': ['A']}`（注意 `B` 没带 `=` 被丢了！因为值里的 `&` 没编码把参数劈断了！） | `''`（空的！） | `'top?q=1'`",
      "报错 ValueError",
      "`{'q': ['A', 'B']}` | `'q=1'` | `'top'`"
    ],
    answer: 'B',
    explanation: '超经典真实坑演示！1）`u1` 中 `A&B` 的 `&` 没编码成 `%26`，导致解析器认为 `q=A`、而 `B` 是另一个没有值的参数（`parse_qs` 默认 `keep_blank_values=False` 直接丢弃无值键！）；2）`u2` 把 `#top` 错写在了 `?q=1` 前面，导致从 `#` 往后全被划进了客户端 `fragment`，服务端 `query` 直接变成空串 `""`！',
    objective: '眼见为实地验证 URL 中未编码 `&` 与 `#` 位置错放的灾难性解析后果',
    scenario: '前端拼链接跳转或自己调试 URL 参数传丢时快速排查。',
    interviewQuestion: '用什么 Python 标准库函数可以把 `"A&B"` 编码成安全的 `"A%26B"`？（`urllib.parse.quote("A&B", safe="")` 或 `urllib.parse.urlencode({"q": "A&B"})`）',
    source: SOURCES.PY_DOCS,
  },
  {
    id: 'HTTP-032', module: 'HTTP', topic: 'GET / POST / PUT / PATCH / DELETE', type: '代码阅读题', difficulty: '基础应用', studyDate: '12月27日',
    title: '追踪连续发送多次 PUT vs POST 请求后的服务器资源状态差异',
    prompt: '观察下面针对商品库存服务的两组伪代码请求流（假设初始商品列表为空）：\n```text\n# 流 A:\nPOST /products  {"name": "笔", "price": 5}\nPOST /products  {"name": "笔", "price": 5}\n\n# 流 B:\nPUT /products/SKU-01  {"name": "笔", "price": 5, "stock": 10}\nPUT /products/SKU-01  {"name": "笔", "price": 5, "stock": 10}\n```\n如果服务端严格遵循 REST 幂等性规范，执行完流 A 与流 B 后各自数据库里多了几条记录？',
    opts: [
      '流 A 多了 1 条；流 B 多了 2 条',
      '流 A 多了 **2 条**不同 ID 的商品（POST 非幂等）；流 B 最终只有 **1 条** `SKU-01` 记录（第二次 PUT 幂等覆盖同一位置）',
      '两条流都多了 2 条',
      '流 B 第二次必定报错 409'
    ],
    answer: 'B',
    explanation: '`POST /products` 由服务端分配新 ID，连发两次产生两条独立资源；`PUT /products/SKU-01` 由客户端明确指定完整目标 URI 位置，连发两次只是在同一位置幂等覆盖成一模一样的资源状态！',
    objective: '通过资源数量演化对比深刻领悟 POST 非幂等与 PUT 幂等本质',
    scenario: '判断新建资源何时用 POST，何时由客户端指定确定 ID 用 PUT（或幂等 Key）。',
    interviewQuestion: '那如果对 `/products/SKU-01` 连续发送两次 `DELETE /products/SKU-01`，第一次返回 `204`，第二次返回 `404`（状态码变了），为什么协议依然说 `DELETE` 是“幂等”的？（幂等指的是**多次执行对服务端资源最终状态的影响**与执行一次相同——资源都不存在了；响应状态码允许从 204 变 404！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-033', module: 'HTTP', topic: '请求头和响应头', type: '代码阅读题', difficulty: '基础应用', studyDate: '12月27日',
    title: '分析 FastAPI / 后端框架收到错误 Content-Type 请求头时的解析行为',
    prompt: '某同学用命令行 `curl` 调试自己的商品创建接口时敲了如下命令，结果后端明明代码没问题却一直返回 `422 Unprocessable Entity`（提示 body 期望是合法字典但收到了字符串或缺失）：\n```bash\ncurl -X POST http://localhost:8000/products \\\n  -d \'{"sku": "P1", "name": "杯子", "price": 25}\'\n```\n最直接的漏写原因是什么？',
    opts: [
      'Windows/Linux 上 `curl` 默认如果只传 `-d` 而不加 `-H "Content-Type: application/json"`，它默认把请求头 `Content-Type` 设成 **`application/x-www-form-urlencoded`**！服务端按 JSON 解析就会拒绝！',
      '`-X POST` 语法写错了',
      '价格 `25` 必须写成 `"25"`',
      '端口 8000 不支持 curl 访问'
    ],
    answer: 'A',
    explanation: '这是使用 `curl` 调试 JSON 接口 99% 新手必踩坑！`curl -d ...` 默认 `Content-Type` 是表单格式 `application/x-www-form-urlencoded`，在调试 JSON API 时必须显式加上 `-H "Content-Type: application/json"`（或现代新版 `curl --json \'...\'`）。',
    objective: '解决 curl 调试后端接口常遇的默认表单 Content-Type 陷阱',
    scenario: '用命令行 curl 快速测试本地后端或外部 REST API。',
    interviewQuestion: '为什么用 Python `requests.post(url, json=dict_data)` 时不用自己手写 `Content-Type` 也不会遇到这个坑，而写成 `requests.post(url, data=json.dumps(dict_data))` 如果忘了加 `headers` 就会踩同样的坑？',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-034', module: 'HTTP', topic: '状态码', type: '代码阅读题', difficulty: '基础应用', studyDate: '12月27日',
    title: '追踪浏览器和 requests 收到 302 vs 307 重定向后的方法变化',
    prompt: '假设客户端发出 `POST /old-checkout` 携带订单 JSON 体 `{"sku": "P1"}`：\n- 服务器 A 返回 `302 Found`，`Location: /new-checkout`\n- 服务器 B 返回 `307 Temporary Redirect`，`Location: /new-checkout`\n按照主流客户端与 RFC 约定，追踪跳转向 `/new-checkout` 发出的第二条请求各自是什么方法？',
    opts: [
      'A 发 `POST`；B 发 `GET`',
      'A 经常被历史兼容行为转成 `GET`（且丢失请求体）；B 严格保证仍然发 `POST` 并携带原 JSON 请求体',
      'A 和 B 都转成 `GET`',
      'A 和 B 都直接停止跳转报错'
    ],
    answer: 'B',
    explanation: '这就是 `307`/`308` 诞生的全部原因：早期网景等浏览器实现 `301`/`302` 时把 POST 自动改成了 GET（其实只符合 `303` 语义），后来规范将其延续为事实标准并专门新创 `307`/`308` 来保证“绝对不准改变原有 HTTP 方法和 Body”。',
    objective: '准确预测不同 3xx 重定向状态码在二次请求时对 Method 与 Body 的影响',
    scenario: '排查为什么某个接口一经过域名或路径 301/302 跳转后，原本的 POST 莫名其妙变成了 GET 报错 405！',
    interviewQuestion: '经常遇到新手配接口地址少写了个尾斜杠（比如发 `POST http://api/products` 被框架重定向到 `/products/`），结果返回 307 还是 302？为什么用 `https://` 替代 `http://` 走 301 跳转有时也会把 POST 掉包变成 GET？',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-035', module: 'HTTP', topic: '状态码', type: '代码阅读题', difficulty: '进阶应用', studyDate: '12月27日',
    title: '为 Inventory_Manager_test 业务异常设计完整的 HTTP 状态码映射表',
    prompt: '阅读下面未来接入 FastAPI 时的异常映射表片段，其中哪一条映射设计明显违背了 HTTP 状态码责任语义需要立刻修改？\n```python\nERROR_STATUS_MAP = {\n    "InvalidInputError": 400,\n    "UnauthenticatedError": 401,\n    "PermissionDeniedError": 403,\n    "ProductNotFoundError": 404,\n    "DuplicateSkuError": 409,\n    "DatabaseConnectionError": 400,\n}\n```',
    opts: [
      'ProductNotFoundError -> 404',
      'DuplicateSkuError -> 409',
      'DatabaseConnectionError -> 400（数据库连接故障属于服务端基础设施错误，必须返回 **500/503** 而不是甩锅给客户端 400！）',
      'PermissionDeniedError -> 403'
    ],
    answer: 'C',
    explanation: '客户端请求本身没有任何错，是服务器自己的数据库连不上（500 或服务暂时不可用 503），绝对不能返回 4xx 让调用方以为是自己参数错了、也不能漏报 5xx 监控告警！',
    objective: '严格划清 4xx（调用方输入/权限/资源问题）与 5xx（己方服务端故障）界线',
    scenario: '构建规范的服务端全局异常映射表。',
    interviewQuestion: '在我们的库存管理项目里，如果是“下单购买 5 个但商品库存只剩 2 个（`InsufficientStockError`）”，最常映射成 `409 Conflict`、`400 Bad Request` 还是 `422`？（三者在业界均合理且属 4xx，其中 `409 Conflict` 最精准表达“与当前服务器库存资源状态冲突”，`422`/`400` 也广泛用于业务校验失败）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-036', module: 'HTTP', topic: '请求报文', type: '代码阅读题', difficulty: '进阶应用', studyDate: '12月27日',
    title: '分析纯文本解析 HTTP 请求报文第一行与头部字典提取逻辑',
    prompt: '阅读下面用 Python 解析简易 HTTP 请求文本的代码，当收到包含空体或带 `:` 值的头部（如 `Host: localhost:8000`）时，这段代码哪里隐藏着严重 Bug？\n```python\ndef parse_headers(header_lines: list[str]) -> dict[str, str]:\n    headers = {}\n    for line in header_lines:\n        k, v = line.split(":")\n        headers[k.strip()] = v.strip()\n    return headers\n```',
    opts: [
      '没有任何问题',
      '遇到 `Host: localhost:8000` 或 `Date: Sat, 27 Dec 2026 08:30:00 GMT` 这种**值本身含有冒号**的头部时，`line.split(":")` 会拆出超过 2 段直接抛出 `ValueError: too many values to unpack`！必须写 `line.split(":", 1)` 并统一键小写 `k.strip().lower()`',
      'HTTP Header 不能有空格',
      '应该返回列表而不是字典'
    ],
    answer: 'B',
    explanation: '超级经典的协议解析细节！`Host: localhost:8000`、`Referer: https://...`、`Date: 08:30:00` 里面通通带有冒号！切分 `Key: Value` 时永远必须限定最大分割次数 `split(":", 1)`，且键名规范小写以便后续大小写无关查找。',
    objective: '掌握解析 Key: Value 协议文本必写 split(":", 1) 的防崩溃铁律',
    scenario: '自己编写日志解析器、轻量 HTTP 服务器解析或处理带冒号的 HTTP Header。',
    interviewQuestion: '同样地，解析环境变量 `.env` 里的 `DATABASE_URL=postgres://user:pass@host/db` 或 URL 里带 `=` 的 Base64 值时，为什么也必须写 `line.split("=", 1)`？',
    source: SOURCES.PY_DOCS,
  },

  // === 编程题 (7) ===
  {
    id: 'HTTP-037', module: 'HTTP', topic: 'URL 结构', type: '编程题', difficulty: '入门', studyDate: '12月27日',
    title: '编写规范构建与安全校验 REST 查询 URL 的工具函数',
    prompt: '使用 Python 标准库 `urllib.parse` 编写函数 `build_search_url(base_url: str, path: str, params: dict | None = None) -> str`：1）安全拼接 `base_url` 和 `path`（避免双斜杠 `//` 或漏斜杠）；2）若 `params` 中某键值为 `None`，自动过滤掉不要拼成 `"key=None"`；3）正确对中文、空格、`&` 特殊字符进行 URL 编码（包括列表值如 `tags=["a", "b"]` 展开为 `tags=a&tags=b`，提示 `urlencode(..., doseq=True)`）。',
    answer: '见参考代码与验收标准',
    explanation: '过滤 `None` 值避免把 `"keyword=None"` 发到服务器变成真搜 `"None"` 字符串；使用 `urlencode(..., doseq=True)` 完美支持多值列表参数与安全编码。',
    objective: '熟练使用 urllib.parse 处理路径拼接、过滤空参数、多值展开与编码',
    scenario: '编写通用 API 客户端 URL 构造辅助函数。',
    referenceCode: `from urllib.parse import urlencode

def build_search_url(base_url: str, path: str, params: dict | None = None) -> str:
    clean_base = base_url.rstrip("/")
    clean_path = "/" + path.lstrip("/")
    url = f"{clean_base}{clean_path}"
    if not params:
        return url

    filtered = {k: v for k, v in params.items() if v is not None}
    if not filtered:
        return url

    query = urlencode(filtered, doseq=True)
    return f"{url}?{query}"`,
    interviewQuestion: '如果 `params` 里有个布尔参数 `in_stock=True`，`urlencode({"in_stock": True})` 默认会编码成 `in_stock=True` 还是小写 `in_stock=true`？FastAPI 都能认吗？如果要严格按小写 `"true"` 传该怎么转换一下？',
    source: SOURCES.PY_DOCS,
    codingSpec: {
      inputReq: 'base_url, path 及可选 params 字典（含 None、中文、&、列表值）',
      outputReq: '格式干净、无双斜杠、无 None 键、安全百分号编码的完整 URL 字符串',
      constraints: '使用 urllib.parse.urlencode(..., doseq=True)；保留合法 False/0 值只剔除 None',
      example: 'build_search_url("https://api.test/", "/products", {"q": "A&B", "min": None, "tag": ["x","y"]}) -> "https://api.test/products?q=A%26B&tag=x&tag=y"',
      testCases: [
        { input: 'base="https://api.test/", path="v1/items", params={"page": 0, "q": None}', expected: '"https://api.test/v1/items?page=0"' },
        { input: 'params={"q": "机械 键盘", "tag": ["a", "b"]}', expected: '空格、中文与多值列表均正确编码展开' }
      ],
      acceptanceCriteria: [
        '正确过滤 is None 而不误删 0 和 False',
        '处理 base_url 尾斜杠和 path 头斜杠不产生双斜杠',
        '支持 doseq=True 多值参数'
      ],
      approach: '规范化 base 与 path 斜杠拼接后，字典推导过滤 v is not None 并用 urlencode(..., doseq=True) 序列化。'
    }
  },
  {
    id: 'HTTP-038', module: 'HTTP', topic: '请求报文', type: '编程题', difficulty: '基础应用', studyDate: '12月27日',
    title: '编写原始 HTTP/1.1 请求报文解析器（解析请求行、大小写无关 Header 与正文）',
    prompt: '为了透彻理解后端框架底层到底帮我们解析了什么，请编写 Python 函数 `parse_http_request(raw_bytes: bytes) -> dict`：接收一段完整 HTTP/1.1 请求原始字节（以 `b"\\r\\n\\r\\n"` 分割头部和请求体），返回：`{"method": ..., "path": ..., "query": ..., "version": ..., "headers": {全小写键: 值}, "body": 解码后的文本或空串}`。遇到缺少 `\\r\\n\\r\\n` 或请求行不足 3 段的非法报文抛出 `ValueError`。',
    answer: '见参考代码与验收标准',
    explanation: '只按首次出现的 `b"\\r\\n\\r\\n"` 分割出 header 与 body（防止正文里也碰巧出现空行被误切！）；Header 用 `split(":", 1)` 保留值里的冒号并统一小写键。',
    objective: '从零手写一次 HTTP/1.1 文本协议解析，彻底消除对底层网络黑盒的神秘感',
    scenario: '理解 FastAPI / Uvicorn 收到 TCP 字节流后是如何拆解出 Request 对象的。',
    referenceCode: `def parse_http_request(raw_bytes: bytes) -> dict:
    if b"\r\n\r\n" not in raw_bytes:
        raise ValueError("无效 HTTP 报文：缺少空行分隔符")

    head_bytes, body_bytes = raw_bytes.split(b"\r\n\r\n", 1)
    lines = head_bytes.decode("utf-8").split("\r\n")
    if not lines or not lines[0]:
        raise ValueError("无效 HTTP 报文：缺少请求行")

    request_parts = lines[0].split(" ")
    if len(request_parts) != 3:
        raise ValueError(f"请求行格式错误: {lines[0]!r}")

    method, target, version = request_parts
    if "?" in target:
        path, query = target.split("?", 1)
    else:
        path, query = target, ""

    headers: dict[str, str] = {}
    for h_line in lines[1:]:
        if ":" not in h_line:
            raise ValueError(f"非法请求头格式: {h_line!r}")
        k, v = h_line.split(":", 1)
        headers[k.strip().lower()] = v.strip()

    return {
        "method": method.upper(),
        "path": path,
        "query": query,
        "version": version,
        "headers": headers,
        "body": body_bytes.decode("utf-8"),
    }`,
    interviewQuestion: '如果这个请求是连续发来两个 Keep-Alive 请求粘在同一个 `raw_bytes` 里（TCP 粘包），真实的 Web 服务器怎么知道 `body_bytes` 读多少字节就结束、后面开始下一个请求？（全靠请求头里的 `content-length` 或 `transfer-encoding: chunked`！）',
    source: SOURCES.MDN_HTTP,
    codingSpec: {
      inputReq: '标准 HTTP/1.1 原始字节报文 raw_bytes',
      outputReq: '解析输出含 method, path, query, version, headers(小写键), body 的字典',
      constraints: '使用 split(b"\\r\\n\\r\\n", 1) 与 split(":", 1)；非法格式抛 ValueError',
      example: 'GET /items?a=1 HTTP/1.1\\r\\nHost: x:80\\r\\n\\r\\n -> headers["host"]=="x:80", query=="a=1"',
      testCases: [
        { input: 'Header 含 Host: localhost:8000 且正文含空行', expected: '仅切分第一个 \\r\\n\\r\\n，Host 完整保留 localhost:8000' },
        { input: '缺少空行分隔符', expected: '抛出 ValueError' }
      ],
      acceptanceCriteria: [
        '正确按首次 \\r\\n\\r\\n 分割头与体',
        '正确用 split(":", 1) 解析带端口冒号的 Host',
        'Header 键统一转小写存储'
      ],
      approach: '先二进制分割头部与正文，再拆请求行（拆分 path 和 query）与各行头部映射为小写字典。'
    }
  },
  {
    id: 'HTTP-039', module: 'HTTP', topic: '状态码', type: '编程题', difficulty: '基础应用', studyDate: '12月27日',
    title: '实现 Inventory_Manager_test 异常与 HTTP 状态码/响应构造映射器',
    prompt: '编写函数 `map_exception_to_http_response(exc: Exception) -> tuple[int, dict]`，把库存系统内部抛出的异常精准转换成 `(HTTP状态码, JSON错误响应字典)`：1）`ProductNotFoundError` -> `(404, {"error": "PRODUCT_NOT_FOUND", "message": str(exc)})`；2）`DuplicateSkuError` / `InsufficientStockError` -> `(409, ...)`；3）`ValueError` -> `(422, {"error": "VALIDATION_ERROR", ...})`；4）其他所有未预期系统异常 -> `(500, {"error": "INTERNAL_SERVER_ERROR", "message": "服务内部错误，请稍后重试"})`（注意：**500 绝不能把底层数据库密码或内部文件绝对路径直接暴露给外部客户端！**）。',
    answer: '见参考代码与验收标准',
    explanation: '先定义精确匹配规则，同时在 500 兜底分支脱敏屏蔽内部实现细节，这是生产级 API 全局异常处理器（Exception Handler）的核心安全设计。',
    objective: '打通 Python 内部异常体系与 REST API 状态码/错误信封映射并注重 500 信息脱敏',
    scenario: '为 `Inventory_Manager_test` 接入 Web 框架前设计好统一错误响应规范。',
    referenceCode: `class InventoryError(Exception):
    pass

class ProductNotFoundError(InventoryError):
    pass

class DuplicateSkuError(InventoryError):
    pass

class InsufficientStockError(InventoryError):
    pass

def map_exception_to_http_response(exc: Exception) -> tuple[int, dict]:
    if isinstance(exc, ProductNotFoundError):
        return 404, {"error": "PRODUCT_NOT_FOUND", "message": str(exc)}
    if isinstance(exc, DuplicateSkuError):
        return 409, {"error": "DUPLICATE_SKU", "message": str(exc)}
    if isinstance(exc, InsufficientStockError):
        return 409, {"error": "INSUFFICIENT_STOCK", "message": str(exc)}
    if isinstance(exc, ValueError):
        return 422, {"error": "VALIDATION_ERROR", "message": str(exc)}
    return 500, {"error": "INTERNAL_SERVER_ERROR", "message": "服务内部错误，请稍后重试"}`,
    interviewQuestion: '虽然返回给用户的 500 JSON 里脱敏隐藏了内部文件路径，那作为开发者我们自己后续怎么排查这个 500 错误到底发生在哪一行？（在异常处理器里同时用 `logger.exception(...)` 记入服务端日志，并返回给前端一个仅用于查日志的 `request_id`！）',
    source: SOURCES.MDN_HTTP,
    codingSpec: {
      inputReq: '传入各类已知业务异常、ValueError 及未知 RuntimeError/OSError',
      outputReq: '返回标准 (status_code, json_body) 元组',
      constraints: '未知异常必须脱敏返回 500，不得将 str(exc) 里的内部路径/敏感异常信息直接返回客户端',
      example: 'OSError("/etc/secret/db failure") -> (500, {"error":"INTERNAL_SERVER_ERROR", ...})',
      testCases: [
        { input: 'ProductNotFoundError("P99")', expected: '404 且 message 含 "P99"' },
        { input: 'DuplicateSkuError / InsufficientStockError', expected: '409' },
        { input: 'RuntimeError("secret SQL failed at /app/db.py")', expected: '500 且返回文本中不包含 "/app/db.py" 或 "SQL"' }
      ],
      acceptanceCriteria: [
        '精确区分 404 / 409 / 422 / 500',
        '500 响应体完全脱敏',
        '统一错误信封含 error code 与 message'
      ],
      approach: '按从具体业务子类到通用 ValueError 再到兜底 500 依次匹配映射。'
    }
  },
  {
    id: 'HTTP-040', module: 'HTTP', topic: '请求头和响应头', type: '编程题', difficulty: '基础应用', studyDate: '12月27日',
    title: '实现大小写无关 HTTP 头部容器与多头解析（支持多个 Set-Cookie）',
    prompt: '在 HTTP 响应中，绝大多数头部唯一，但 `Set-Cookie` 等头部常常在同一份报文中连续出现多行（不能后者覆盖前者！）。请编写函数 `parse_response_headers(raw_lines: list[str]) -> dict[str, list[str]]` 及辅助获取方法 `get_header(headers, name) -> str | None`：将重复头部保留进列表中，键名全小写；`get_header` 不区分传入 `name` 大小写，若有单值返回字符串、多值用 `", "` 拼接（或按规范返回）。',
    answer: '见参考代码与验收标准',
    explanation: '遵循 RFC 9110：除 `Set-Cookie` 外，重复同名头部允许以逗号合并，同时以 `list[str]` 存储完整保留 `Set-Cookie` 多条记录不被覆盖！',
    objective: '掌握多条同名 HTTP 头部的真实协议存储与大小写无关查询方法',
    scenario: '处理网关或认证服务一次性下发多条 `Set-Cookie`（如 `session_id` 与 `csrf_token`）时防止后者覆盖前者。',
    referenceCode: `def parse_response_headers(raw_lines: list[str]) -> dict[str, list[str]]:
    headers: dict[str, list[str]] = {}
    for line in raw_lines:
        if not line.strip():
            continue
        k, v = line.split(":", 1)
        headers.setdefault(k.strip().lower(), []).append(v.strip())
    return headers

def get_header(headers: dict[str, list[str]], name: str) -> str | None:
    values = headers.get(name.strip().lower())
    if not values:
        return None
    return ", ".join(values)`,
    interviewQuestion: '为什么唯独 `Set-Cookie` 不能随便用 `", ".join()` 拼接成一个字符串然后用逗号拆分？（因为 `Set-Cookie` 里的 `Expires=Sat, 27 Dec 2026 ... GMT` 日期格式本身就自带一个逗号！）',
    source: SOURCES.MDN_HTTP,
    codingSpec: {
      inputReq: '多行原始响应头字符串列表（含重复 Set-Cookie 和大小写混合名）',
      outputReq: '解析为小写键对应值列表的字典，并支持大小写无关查询',
      constraints: '使用 split(":", 1)；不丢失任何一条重复头部',
      example: '["Set-Cookie: a=1", "set-cookie: b=2"] -> headers["set-cookie"] == ["a=1", "b=2"]',
      testCases: [
        { input: '两条 Set-Cookie 头部', expected: '均保留在列表中不互相覆盖' },
        { input: 'get_header(headers, "CONTENT-TYPE")', expected: '能命中 "content-type" 返回对应值' }
      ],
      acceptanceCriteria: [
        '键名统一规范小写',
        '保留全部重复头列表',
        'get_header 大小写不敏感查找'
      ],
      approach: '使用 setdefault(..., []).append(...) 收集全部同名头，查询时统一转小写查键。'
    }
  },
  {
    id: 'HTTP-041', module: 'HTTP', topic: '状态码', type: '编程题', difficulty: '基础应用', studyDate: '12月27日',
    title: '编写带白名单与最大深度限制的 HTTP 状态码诊断与重定向追踪器',
    prompt: '模拟实现一个简易的重定向决策器 `resolve_redirect_step(method: str, status_code: int, location: str | None, base_url: str) -> tuple[str, str] | None`：1）若状态码不在 `(301, 302, 303, 307, 308)` 返回 `None`（无需重定向）；2）校验 `location` 不能为空并借助 `urllib.parse.urljoin(base_url, location)` 解析相对路径（如 `Location: /v2/items` 补全域名）；3）按协议语义返回重定向后的 `(新Method, 绝对URL)`：若原本是 `POST` 遇 `301`/`302`/`303` 降级转为 `"GET"`，遇 `307`/`308` 严格保持原方法 `"POST"`！',
    answer: '见参考代码与验收标准',
    explanation: '综合运用 `urllib.parse.urljoin` 处理相对/绝对 `Location` 头，并精准编码 301/302/303 vs 307/308 的方法变换矩阵！',
    objective: '透彻实现浏览器与 HTTP 客户端底层重定向状态机规则',
    scenario: '排查自动重定向丢请求体问题或定制安全跳转追踪逻辑。',
    referenceCode: `from urllib.parse import urljoin

REDIRECT_CODES = {301, 302, 303, 307, 308}

def resolve_redirect_step(
    method: str,
    status_code: int,
    location: str | None,
    base_url: str,
) -> tuple[str, str] | None:
    if status_code not in REDIRECT_CODES:
        return None
    if not location or not location.strip():
        raise ValueError(f"重定向状态码 {status_code} 缺少有效 Location 响应头")

    next_url = urljoin(base_url, location.strip())
    upper_method = method.upper()
    if status_code in (307, 308):
        next_method = upper_method
    elif upper_method == "HEAD":
        next_method = "HEAD"
    elif status_code in (301, 302, 303) and upper_method != "GET":
        next_method = "GET"
    else:
        next_method = upper_method
    return next_method, next_url`,
    interviewQuestion: '如果在真实客户端追踪跨域名重定向（比如从 `https://my-api.com` 跳到了第三方 `https://cdn.other.com`），为了安全，客户端在自动跟着跳转时必须剥离哪个敏感请求头？（`Authorization` 和 `Cookie`！防止将令牌泄露给第三方跳转目标！）',
    source: SOURCES.MDN_HTTP,
    codingSpec: {
      inputReq: '当前 method, status_code, location, base_url',
      outputReq: '非重定向返回 None；否则返回 (next_method, absolute_next_url)',
      constraints: '使用 urljoin 正确处理相对 Location；精确区分 301/302/303 vs 307/308 对 POST 的处理',
      example: 'resolve_redirect_step("POST", 307, "/v2", "https://api.test/v1") -> ("POST", "https://api.test/v2")',
      testCases: [
        { input: 'POST 遇到 302 跳转 /home', expected: '("GET", "https://api.test/home")' },
        { input: 'POST 遇到 308 跳转 /v2/orders', expected: '("POST", "https://api.test/v2/orders")' },
        { input: 'status_code=200', expected: 'None' }
      ],
      acceptanceCriteria: [
        '准确处理 307/308 保留方法',
        '用 urljoin 解析相对路径 Location',
        '缺失 Location 时抛出清晰错误'
      ],
      approach: '校验状态码与 Location 后用 urljoin 解析目标，依据状态码决定保留方法还是转为 GET。'
    }
  },
  {
    id: 'HTTP-042', module: 'HTTP', topic: '响应报文', type: '编程题', difficulty: '基础应用', studyDate: '12月27日',
    title: '编写标准 HTTP 响应报文格式化生成器（构建请求日志与模拟响应）',
    prompt: '编写函数 `build_http_json_response(status_code: int, payload: dict | list | None = None, extra_headers: dict[str, str] | None = None) -> bytes`：1）自动映射常见原因短语（如 200 OK、201 Created、204 No Content、400 Bad Request、404 Not Found、409 Conflict、500 Internal Server Error）；2）若有 `payload`（且非 204），将其 `json.dumps(..., ensure_ascii=False)` 编码为 UTF-8 字节并精确计算字节级 `Content-Length` 与 `Content-Type: application/json; charset=utf-8`；3）204 响应强制空正文且不塞 Content-Type；4）按 `\\r\\n` 拼装完整合法 HTTP/1.1 响应字节流。',
    answer: '见参考代码与验收标准',
    explanation: '严格计算 `len(body_bytes)`（而非 `len(json_str)`）并遵循 204 No Content 无正文规范，拼出完全合规的原始 HTTP 响应字节。',
    objective: '从序列化编码到精确字节长度计算彻底掌握 HTTP 响应构造规范',
    scenario: '编写轻量级测试桩或深入理解 Web 服务器发送响应的底层机制。',
    referenceCode: `import json

REASON_PHRASES = {
    200: "OK",
    201: "Created",
    204: "No Content",
    400: "Bad Request",
    401: "Unauthorized",
    403: "Forbidden",
    404: "Not Found",
    409: "Conflict",
    422: "Unprocessable Content",
    500: "Internal Server Error",
}

def build_http_json_response(
    status_code: int,
    payload: dict | list | None = None,
    extra_headers: dict[str, str] | None = None,
) -> bytes:
    reason = REASON_PHRASES.get(status_code, "Unknown")
    lines = [f"HTTP/1.1 {status_code} {reason}"]
    headers = dict(extra_headers or {})

    if status_code == 204 or payload is None:
        body_bytes = b""
    else:
        body_bytes = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        headers.setdefault("Content-Type", "application/json; charset=utf-8")
        headers["Content-Length"] = str(len(body_bytes))

    for k, v in headers.items():
        lines.append(f"{k}: {v}")

    head = ("\r\n".join(lines) + "\r\n\r\n").encode("utf-8")
    return head + body_bytes`,
    interviewQuestion: '如果 `payload` 是个空字典 `{}` 或空列表 `[]`（不是 `None`），上面的代码走 `else` 还是走 `if payload is None`？（走 `else`，因为空列表也是合法有效 JSON，这与 `None` / `204` 区分得清清楚楚！）',
    source: SOURCES.MDN_HTTP,
    codingSpec: {
      inputReq: '状态码、可选 JSON payload 及额外响应头',
      outputReq: '严格以 \\r\\n 分隔并包含准确字节 Content-Length 的 HTTP/1.1 字节流',
      constraints: '204 响应正文必须为空；Content-Length 必须按 UTF-8 编码后的 bytes 长度计算',
      example: 'build_http_json_response(201, {"name": "键盘"}, {"Location": "/p/1"})',
      testCases: [
        { input: 'payload={"name": "键盘"}（含 2 个中文字符）', expected: 'Content-Length 等于 UTF-8 字节长度（而非字符 len）' },
        { input: 'status_code=204, payload={"ignored": 1}', expected: '分隔符 \\r\\n\\r\\n 后为空 b""' },
        { input: 'status_code=200, payload=[]', expected: '正文为 b"[]" 且 Content-Length: 2' }
      ],
      acceptanceCriteria: [
        'Content-Length 精确按 UTF-8 字节计算',
        '204 响应体严格为空',
        '正确区分空列表 [] 与 None'
      ],
      approach: '先根据状态码和 payload 判断是否序列化为 UTF-8 bytes，计算准确字节长写入头部后按 CRLF 拼接。'
    }
  },
  {
    id: 'HTTP-043', module: 'HTTP', topic: 'GET / POST / PUT / PATCH / DELETE', type: '编程题', difficulty: '基础应用', studyDate: '12月27日',
    title: '根据操作语义与网络重试安全性编排客户端方法与重试决策器',
    prompt: '在编写 Python HTTP 客户端中间件时，哪些请求在遭遇网络瞬断（未确定是否已送达或处理一半超时）时允许框架自动重试？请编写 `is_safe_to_auto_retry(method: str, has_idempotency_key: bool = False) -> bool`：按 HTTP 语义判定：`GET`、`HEAD`、`OPTIONS`、`PUT`、`DELETE` 原生幂等返回 `True`；`POST` 与 `PATCH` 默认非幂等返回 `False`，但当请求明确携带了业务防重幂等键（`has_idempotency_key=True`，如 `Idempotency-Key` 头）时允许安全重试返回 `True`！',
    answer: '见参考代码与验收标准',
    explanation: '把 HTTP 协议幂等性理论直接落地为客户端自动化重试护栏，防止超时重试把用户一笔扣款订单变成三笔！',
    objective: '将方法幂等性与 Idempotency-Key 设计转化为清晰可测的工程保护逻辑',
    scenario: '设计高可靠微服务/支付/下单客户端的自动重试中间件规则。',
    referenceCode: `IDEMPOTENT_METHODS = {"GET", "HEAD", "OPTIONS", "PUT", "DELETE"}
NON_IDEMPOTENT_METHODS = {"POST", "PATCH"}

def is_safe_to_auto_retry(method: str, has_idempotency_key: bool = False) -> bool:
    upper = method.strip().upper()
    if upper in IDEMPOTENT_METHODS:
        return True
    if upper in NON_IDEMPOTENT_METHODS:
        return bool(has_idempotency_key)
    raise ValueError(f"不支持或未知的 HTTP 方法: {method!r}")`,
    interviewQuestion: '假设客户端给 `POST /orders` 带上了 `Idempotency-Key: uuid-123` 头并重试了一次，服务端后台要怎么配合保存和校验这个 Key 才真的不会扣两次库存？',
    source: SOURCES.MDN_HTTP,
    codingSpec: {
      inputReq: 'HTTP 方法字符串及是否带 Idempotency-Key 标记',
      outputReq: '准确返回是否可自动安全重试，非法未知方法抛 ValueError',
      constraints: '大小写不敏感处理 method；POST/PATCH 仅在带幂等键时允许自动重试',
      example: 'is_safe_to_auto_retry("post", False) -> False; is_safe_to_auto_retry("POST", True) -> True',
      testCases: [
        { input: 'method="put", has_idempotency_key=False', expected: 'True' },
        { input: 'method="post", has_idempotency_key=False', expected: 'False' },
        { input: 'method="POST", has_idempotency_key=True', expected: 'True' }
      ],
      acceptanceCriteria: [
        '正确归类五大幂等方法与 POST/PATCH',
        '支持 Idempotency-Key 豁免规则',
        '拒绝非法 HTTP 方法名称'
      ],
      approach: '规范化方法名大写后匹配集合，针对 POST/PATCH 检查幂等键开关，未知方法早失败抛异常。'
    }
  },

  // === 场景分析题 (5) ===
  {
    id: 'HTTP-044', module: 'HTTP', topic: '状态码', type: '场景分析题', difficulty: '基础应用', studyDate: '12月27日',
    title: '场景分析：为什么前后端联调时，接口“全返回 200 OK”会让排查和运维变得极其痛苦？',
    prompt: '某新手团队约定：“为了省事，所有 API 不管成功还是报错、参数错还是数据库挂了，HTTP 状态码全都返回 `200 OK`，然后在 JSON 里写个 `{"ok": false, "msg": "出错了"}`。”请分析这种做法在实际工程中会引发哪些连锁问题，并对比标准 HTTP 状态码的做法。',
    answer: '“伪 200”废掉了整个 HTTP 基础设施生态：网关监控看不出 5xx 告警、CDN/浏览器可能误缓存错误结果、Python `requests.raise_for_status()` 与前端拦截器全失效、Swagger 接口文档语义模糊。',
    explanation: '具体四大痛点：1）**监控与报警失明**：Nginx 访问日志、云平台监控看板全显示“200 成功率 100%”，哪怕后端数据库早已崩溃报错一整天也触发不了 5xx 报警；2）**客户端通用拦截器失效**：前端 axios、`requests.raise_for_status()` 本能基于 4xx/5xx 分流异常，伪 200 迫使每个调用点都要多写重复判断；3）**缓存与代理灾难**：中间代理/浏览器绝不会缓存 500 报错，但极易顺手缓存了某条伪 200 错误页！4）**正确姿势**：用真 HTTP 状态码区分责任层次（2xx/4xx/5xx），同时在 4xx/5xx 的 JSON 正文里附带详尽的内部业务错误码 `error_code` 和 `message`！',
    objective: '全面理解遵循 HTTP 状态码标准对可观测性、网关和客户端生态的决定性意义',
    scenario: '与前端或第三方对接确定 API 响应规范时据理力争。',
    interviewQuestion: '如果遇到公司某个老旧外部支付接口就是“HTTP 200 + 里面 JSON code != 0”，你在写调用客户端时该如何封装兜底？',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-045', module: 'HTTP', topic: 'GET / POST / PUT / PATCH / DELETE', type: '场景分析题', difficulty: '基础应用', studyDate: '12月27日',
    title: '场景分析：把高危险动作做成 GET 链接引发的真实线上删数据事故',
    prompt: '某后台管理系统为了开发省事，在商品管理列表页每个商品旁边放了一个普通 `<a href="/admin/products/delete?sku=P001">删除</a>` 链接（浏览器点击发 `GET` 请求删除商品）。某天安全扫描插件或浏览器预加载拓展打开了这个列表页，瞬间整个仓库商品被删了一大半！请复盘原因及正确整改方案。',
    answer: '核心违背了“GET 方法必须安全只读（Safe）”的 HTTP 铁律！任何预读爬虫、链接预览或 CSRF 恶意图片标签都会无条件触发 GET 请求。',
    explanation: '根治措施：1）所有会修改/删除后端状态的操作，在 API 层面必须改为 `DELETE /api/products/P001`（或表单/操作走 `POST`）；2）不能只靠前端藏一个跳转链接，后端路由自身就必须只注册 `@app.delete(...)` 而拒绝 `GET`（返回 `405 Method Not Allowed`）；3）配合登录身份认证（401）、管理员权限校验（403）和 CSRF 防护，才能彻底杜绝误触发与越权攻击！',
    objective: '通过真实故障场景牢记安全方法（Safe Methods）不可变更状态的架构底线',
    scenario: '设计后台管理与 REST API 时划定动词方法红线。',
    interviewQuestion: '为什么浏览器里敲地址栏直接回车永远只能发出 `GET` 请求，却不能直接敲出 `DELETE` 或带 JSON Body 的 `POST`？',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-046', module: 'HTTP', topic: '请求头和响应头', type: '场景分析题', difficulty: '基础应用', studyDate: '12月27日',
    title: '场景分析：线上突然大量报 413 Payload Too Large 或 504 Gateway Timeout 怎么分诊？',
    prompt: '未来你用 FastAPI 写好了库存批量导入接口并挂在 Nginx 反向代理后面上线。运营上传一个 25MB 的商品清单 CSV 时界面报错 `413`；而导入一个 10 万行的校验任务处理了 75 秒后浏览器收到 `504`。请分别解释这两个状态码说明卡在哪一层以及如何解决。',
    answer: '`413` 是 Nginx/网关拦截了超过默认体大小上限（如 Nginx 默认 `client_max_body_size 1m`）的上传请求；`504` 是 Nginx 等上游 FastAPI 响应超过了代理超时阈值（如默认 `proxy_read_timeout 60s`）。',
    explanation: '分诊解法：1）针对 `413`：按业务合理放宽网关限制（如 `client_max_body_size 20m;`）并在接口做明确文件大小校验提示（而不是放开到无限大被恶意发 10GB 攻击打爆磁盘）；2）针对 `504`：不能只一味调大 Nginx 超时到 10 分钟让用户干等——真正正确的后端架构是把“10 万行批量导入”做成**异步任务**（接口毫秒级收下文件返回 `202 Accepted` + `task_id`，后台 Worker 处理，前端轮询任务进度接口查结果！）。',
    objective: '学会通过 413 / 504 精准区分大小上限与超时瓶颈，并初步接触“长耗时导入用 202 异步化”架构思维',
    scenario: '理解从本地脚本到 Web 服务后上传文件大小与处理耗时的真实生产限制。',
    interviewQuestion: '刚才提到的状态码 **`202 Accepted`** 是什么语义？（已接收请求并放入后台处理队列，但此时尚未处理完成！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-047', module: 'HTTP', topic: 'URL 结构', type: '场景分析题', difficulty: '基础应用', studyDate: '12月27日',
    title: '场景分析：把用户敏感查询条件或身份 Token 塞在 URL Query 里带来的三大隐患',
    prompt: '某开发者设计了一个登录校验接口 `GET /api/login?username=alice&password=MySecret123`，或者在跳转 URL 里附带 `?api_key=sk_live_xxx`。请分析把密码或高敏凭据放进 URL Query String 里有哪些严重信息泄露隐患？应该怎么改？',
    answer: 'URL 在整个网络链路中默认以明文路径形式广泛留痕（即使走了 HTTPS 加密传输，到达服务器后一样会被原封不动记录！），绝不能放密码或高危密钥。',
    explanation: '三大明文留痕处：1）浏览器地址栏肉眼可见且自动存进本机历史记录/自动补全；2）Nginx / 网关 / 负载均衡默认访问日志（Access Log）整条记录完整的 `GET /api/login?password=...`；3）用户点页面外链时可能通过 `Referer` 请求头把当前带 Token 的完整 URL 泄露给第三方统计/外链网站！**整改：登录等凭据提交必须用 `POST` + HTTPS Request Body；后续接口认证密钥必须放 `Authorization` 请求头或 `HttpOnly` Cookie！**',
    objective: '筑牢“绝不在 URL 中传递密码或高危静态凭据”的安全意识',
    scenario: '设计登录接口与第三方接口鉴权调用方式。',
    interviewQuestion: '为什么同样是走 HTTPS 加密连接，放到 HTTPS Request Body 或 `Authorization` Header 里的密码比放到 HTTPS URL Query 里的密码安全得多？（因为 HTTPS 加密保护传输途中不被窃听，但两端网关/Nginx 日志默认记整个 URL Path+Query 却不记录 Body 和 Authorization 头！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-048', module: 'HTTP', topic: 'HTTP 基本概念', type: '场景分析题', difficulty: '基础应用', studyDate: '12月27日',
    title: '场景分析：在浏览器 DevTools Network 面板看一次完整接口调用失败该重点核查哪几项？',
    prompt: '联调时前端同事发来消息：“你那个新增商品接口调不通报错了！” 作为后端工程师，你在自己本机打开浏览器 F12（Network 面板）或要求对方截图导出信息时，哪 5 个核心位置信息必须在第一时间核对，才能 10 秒定位问题在前端还是后端？',
    answer: '必须核对：**Request URL（路径/Query 有无拼错斜杠或域名）、Request Method（是不是错发了 GET/OPTIONS）、Status Code（4xx 还是 5xx）、Request Headers & Payload（Content-Type、Authorization 与实际发出的 JSON 字段名）、Response Headers & Body（后端返回的真实报错 detail）**。',
    explanation: '新手常犯错误是“只看页面弹出的一句笼统提示‘操作失败’”就开始盲猜改后端代码！先打开 Network 面板（或看后端访问日志），80% 的联调故障一眼就能发现：比如 URL 多了个空格、Method 写成了 GET、字段名传成了 `productName` 而不是后端要求的 `name`、或者漏带了 `Content-Type: application/json`。',
    objective: '建立以 HTTP 报文证据为核心的高效前后端联调排障方法',
    scenario: '日常 Web 开发与接口调试最高频动作。',
    interviewQuestion: '在 Chrome/Edge DevTools Network 面板里选中那条失败请求右键选择 **Copy as cURL** 有什么神效？（一秒把前端当时发出的一模一样的 URL、方法、Header 和 Body 复制到终端命令行或导入 Postman 独立复现，立刻分清锅在前端还是后端！）',
    source: SOURCES.MDN_HTTP,
  },

  // === 面试口述题 (2) ===
  {
    id: 'HTTP-049', module: 'HTTP', topic: 'GET / POST / PUT / PATCH / DELETE', type: '面试口述题', difficulty: '面试实战', studyDate: '12月27日',
    title: '面试口述：GET、POST、PUT、PATCH、DELETE 有什么区别？什么叫安全性和幂等性？',
    prompt: '面试官提问：“请系统讲一下 HTTP 常用的五种请求方法 GET、POST、PUT、PATCH、DELETE 的各自语义区别，顺便解释一下什么是 HTTP 方法的‘安全性’和‘幂等性’？”',
    answer: '五种方法分别对应查、增、全量替换、局部更新、删五种资源语义。安全性（Safe）指不改变服务器资源状态（GET/HEAD/OPTIONS）；幂等性（Idempotent）指同一请求发送 1 次与连续发送 N 次对服务器最终资源状态影响一致（GET/PUT/DELETE 幂等，POST 非幂等，PATCH 视实现而定）。',
    explanation: '结构化回答：先逐个点明 CRUD 语义与载荷位置 -> 再精准定义 Safe 与 Idempotent 两个概念 -> 最后点出这组概念在“网络超时自动重试与防重复下单”中的实际工程意义。',
    objective: '将面试官最常问的 HTTP 基础概念讲得既有协议深度又有后端工程落地价值',
    scenario: '后端开发岗位一面必考基础题（招聘 JD HTTP 出现率 71%）。',
    interviewQuestion: '追问：既然 PUT 是全量更新而 PATCH 是局部更新，那我在真实开发里全部用 POST 代替 PUT 和 DELETE 可以吗，RESTful 接口坚持区分这些方法的意义在哪里？',
    source: SOURCES.MDN_HTTP,
    interviewRubric: {
      structure: ['1. 五大方法核心职责与参数承载位置', '2. 安全性（Safe）与幂等性（Idempotent）精准定义及分类', '3. 工程实战意义（超时重试与防止重复扣款/下单）'],
      keyPoints: [
        'GET 获取资源（参数在 URL，无 Body）；POST 创建资源或触发动作（载荷在 Body）；PUT 全量替换目标 URI 资源；PATCH 局部修补部分字段；DELETE 删除指定资源',
        '安全性（Safe）：请求本身不修改服务器资源状态（只读），GET/HEAD/OPTIONS 是安全的，绝对不能把删除逻辑写成 GET',
        '幂等性（Idempotent）：连续发送多次相同请求与只发送一次相比，服务器资源的最终状态完全相同——GET、PUT、DELETE 是幂等的；POST 不是幂等的（连发两次通常建出两条新记录）；PATCH 不保证幂等（例如局部替换值幂等，但递增/扣减 delta 不幂等）',
        '工程价值：幂等性决定了网关或客户端遇到网络超时时能否安全自动重试（GET/PUT 可放心重试，POST 必须依赖业务 Idempotency-Key 才能重试）'
      ],
      commonMistakes: [
        '停留在表面：“GET 把参数放 URL 有长度限制，POST 放 Body 更安全（其实明文 HTTP 下抓包一样看得见！）”',
        '混淆安全与幂等（比如误以为 PUT/DELETE 也算 Safe，或者误以为幂等就是两次返回 HTTP 状态码一模一样）'
      ],
      sampleAnswer: '这五个方法在语义上各自对应资源的查询和变更操作：GET 用于查询获取资源，参数放 URL 查询串；POST 常用于提交新建资源或非幂等动作，数据放请求体 Body；PUT 语义是按客户端指定的完整路径做**全量替换更新**；PATCH 则是对资源做**局部字段修改**；DELETE 用于删除指定资源。理解它们最重要的两个协议维度是“安全性”和“幂等性”。安全性（Safe）是指请求只读不改变服务端资源状态，比如 GET、HEAD 就是安全的，所以工程上绝不能把删数据写在 GET 里，否则爬虫预加载都能误删数据。幂等性（Idempotent）是指同样的请求连续执行一次和执行 N 次，对服务端**最终资源状态产生的副作用是完全一样的**——GET、PUT（重复覆盖成同一份完整内容）和 DELETE（删完再删结果还是不存在）按协议都是幂等的；而 POST 连续发两次通常会创建出两条订单，所以非幂等；PATCH 则看具体补丁写法，不一定幂等。在工程上，幂等性直接指导客户端和网关遇到网络超时时敢不敢自动重试——GET、PUT 可以安全重试，而 POST 创建订单想要抗重发，就必须额外配合服务端幂等键（Idempotency-Key）。'
    }
  },
  {
    id: 'HTTP-050', module: 'HTTP', topic: '状态码', type: '面试口述题', difficulty: '面试实战', studyDate: '12月27日',
    title: '面试口述：常见 HTTP 状态码有哪些？401 和 403、301 和 302/307、502 和 504 怎么区分？',
    prompt: '面试官提问：“请分类说一下你最熟悉的 HTTP 状态码，重点解释一下 401 和 403 的区别、重定向 301/302/307 的区别，以及线上看到 500、502、503、504 分别怎么定位排查？”',
    answer: '按 2xx(200/201/204)、3xx(301/302/304/307/308)、4xx(400/401/403/404/405/409/422/429)、5xx(500/502/503/504) 清晰分组作答，重点落到“责任界定（4xx 客户端错 vs 5xx 服务端错）”与线上故障分层定位。',
    explanation: '不要像背电话号码一样一口气乱报 30 个冷门数字，要抓出最核心的三组经典对比（401 vs 403、301/302 vs 307/308、500 vs 502 vs 503 vs 504）展示排障实战感。',
    objective: '做到状态码信手拈来、重点对比精准且具备线上分层排障直觉',
    scenario: 'HTTP 协议基础核心高概率必考面试题。',
    interviewQuestion: '追问：在接口开发里遇到一个用户请求缺少必填字段或者价格传了负数，除了 `400 Bad Request`，为什么 FastAPI 默认会返回 `422`？',
    source: SOURCES.MDN_HTTP,
    interviewRubric: {
      structure: ['1. 五大区间概览与 2xx 关键码（200/201/204）', '2. 3xx 重定向与缓存（304，301/302 vs 307/308 保留方法差异）', '3. 4xx 重点对比（400/422、401 未认证 vs 403 没权限、404、409、429）', '4. 5xx 排障定位四剑客（500 代码崩、502 代理连上游失败、503 过载维护、504 代理等上游超时）'],
      keyPoints: [
        '2xx 成功：`200` 通用成功，`201` 创建新资源成功，`204` 处理成功且无响应体（如删除）',
        '3xx 重点：`304 Not Modified` 协商缓存命中；`301`(永久)与 `302`(临时)遇到 POST 重定向时历史上常被客户端改成 GET，而 `307`(临时)与 `308`(永久)严格保证不改变原方法和 Body',
        '4xx 重点：`401 Unauthorized` 实际语义是“未认证（没登录或 Token 无效）”，换个有效账号登录就能过；`403 Forbidden` 是“已认出你是谁，但你的角色没权限操作”；`400`/`422` 请求语法/参数校验错；`404` 找不到；`409` 状态冲突（如重复 SKU）；`429` 触发限流',
        '5xx 定位：`500` 自己后端代码未捕获异常崩溃；`502` 反向代理（如 Nginx）活着，但上游后端进程没起、崩了或返了坏包；`503` 服务暂时过载限流或维护；`504` 网关等待上游后端处理超时'
      ],
      commonMistakes: [
        '把 401 和 403 反着说或者说成一回事',
        '说不清 502（连不上/上游坏响应）和 504（连上了但上游处理太慢超时）的排查差异'
      ],
      sampleAnswer: '我一般按五大分类结合日常接口设计和排障来看状态码。2xx 里除了 `200 OK`，新建商品或订单常返回 `201 Created`，删除不需要响应体用 `204 No Content`。3xx 里缓存命中用 `304`，重定向则重点区分 `301/302` 和 `307/308`：`301`（永久）与 `302`（临时）在客户端处理 POST 重定向时经常被历史习惯偷偷变成 GET 丢掉请求体，所以需要严格保持原方法和请求体不变的重定向会用 `307`（临时）和 `308`（永久）。4xx 代表客户端请求有误，最经典对比是 `401` 和 `403`：`401` 实际上是“未认证”（比如没带 Token 或过期了，重新登录就行），而 `403` 是“已认证但无权限”（比如普通账号想删整个仓库）；另外请求体 JSON 错常用 `400`、字段规则校验错（如 FastAPI 默认）常用 `422`，SKU 唯一键或库存状态冲突用 `409`，限流用 `429`。至于 5xx 代表服务端自身问题，线上排查非常管用：`500` 说明后端业务代码自身抛未捕获异常了直接查 Traceback；`502 Bad Gateway` 是网关活着但背后 Python 进程挂了或返回了无效响应；`503` 通常是过载限流或维护；`504` 则是后端处理太慢（比如慢 SQL 或卡死外部调用）把 Nginx 等超时了。'
    }
  }
]);
