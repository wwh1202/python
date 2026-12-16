import { buildBatch, SOURCES } from './schema';

export const http02 = buildBatch([
  // === 单选题 (12) ===
  {
    id: 'HTTP-051', module: 'HTTP', topic: 'REST API', type: '单选题', difficulty: '入门', studyDate: '12月28日',
    title: 'RESTful API URL 设计的核心原则：用名词表示资源、用 HTTP 方法表示动作',
    prompt: '为 `Inventory_Manager_test` 设计一套符合 RESTful 风格的商品与订单接口，以下哪一组路由设计最规范？',
    opts: [
      '`POST /getProducts`、`GET /deleteProduct?sku=P1`、`POST /addNewOrder`',
      '`GET /api/v1/products`（列表）、`POST /api/v1/products`（创建）、`GET /api/v1/products/{sku}`（详情）、`DELETE /api/v1/products/{sku}`（删除）',
      '`GET /api/v1/product_list_all_do`、`POST /api/v1/do_create_product_now`',
      '所有操作都统一打到 `POST /api/rpc` 一条地址上'
    ],
    answer: 'B',
    explanation: 'REST（Representational State Transfer）推崇把 URL 视作**资源名词**（常用复数名词如 `/products`、`/orders`），而把动作交给 HTTP 标准动词（GET 查、POST 建、PUT/PATCH 改、DELETE 删），避免在 URL 里堆砌 `getProduct`、`deleteOrder` 等动词！',
    objective: '掌握 RESTful 资源导向 URI 命名规范',
    scenario: '设计 `Inventory_Manager_test` 未来 FastAPI 接口文档 URL 结构。',
    interviewQuestion: '遇到“按订单结算取消”或“给某个商品补充库存”这种不太好硬套成增删改的业务动作时，REST 风格下常见的两种优雅子资源路径设计是什么？（如 `POST /orders/{order_id}/cancel` 或 `POST /products/{sku}/stock-adjustments`）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-052', module: 'HTTP', topic: '路径参数', type: '单选题', difficulty: '基础应用', studyDate: '12月28日',
    title: '路径参数（Path Params）与查询参数（Query Params）的清晰分工',
    prompt: '设计“查询库存低于阈值 `max_stock`、属于某分类 `category` 的商品列表”以及“获取具体某个商品 `P001` 的详细信息”两个接口，参数放哪儿最合理？',
    opts: [
      '全部塞进路径参数：`/products/{category}/{max_stock}` 和 `/products?sku=P001`',
      '定位唯一具体资源用**路径参数**：`GET /products/{sku}`；筛选、分页、排序等可选集合条件用**查询参数**：`GET /products?category=办公&max_stock=10&page=1`',
      '查询列表时把筛选条件放进 `GET` 的 JSON 请求体',
      '全部放在请求头 `X-Query` 里'
    ],
    answer: 'B',
    explanation: '黄金划分标准：**Path 参数用于定位和标识特定资源层级**（如 `/products/{sku}` 或 `/orders/{order_id}/items`）；**Query 参数用于集合资源的过滤、排序、搜索和分页**（可选、多组合灵活扩展不会破坏路由匹配）。',
    objective: '准确区分 Path 参数与 Query 参数的职责边界',
    scenario: '在 FastAPI 中声明 `@app.get("/products/{sku}")` 与 `@app.get("/products")` 路由函数参数。',
    interviewQuestion: '为什么不把多个可选筛选条件写成路径参数 `/products/{category}/{min_price}/{max_price}`？（因为只要其中某一个筛选条件不传，URL 位置立刻错位匹配不到正确参数！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-053', module: 'HTTP', topic: 'Cookie', type: '单选题', difficulty: '入门', studyDate: '12月28日',
    title: 'Cookie 的工作闭环（Set-Cookie 响应头 -> Cookie 请求头）',
    prompt: '服务端通过浏览器登录后下发一条会话 Cookie，此后用户再访问同站 API 时浏览器如何配合携带它？',
    opts: [
      '服务端响应返回 `Cookie: sid=abc`，前端每次必须用 JS 手动拼进 URL 参数',
      '服务端响应头返回 `Set-Cookie: sid=abc; HttpOnly; Path=/`；浏览器本地保存后，后续每次向符合域/路径/未过期的请求自动通过 **`Cookie: sid=abc`** 请求头带回给服务器',
      '浏览器只会把 Cookie 发送一次然后立刻删除',
      'Cookie 会被直接加密写入 HTML 正文里'
    ],
    answer: 'B',
    explanation: '服务端下发用 `Set-Cookie`（响应头），浏览器回传用 `Cookie`（请求头），整个保存与随同域请求自动附带过程由浏览器自动托管。',
    objective: '掌握 Set-Cookie 与 Cookie 双向协议交互机制',
    scenario: '理解基于 Cookie 的传统浏览器登录态维持方式。',
    interviewQuestion: '服务端一次想给浏览器下发两个不同的 Cookie，响应报文中是如何发送的？（写两条独立的 `Set-Cookie:` 响应头行！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-054', module: 'HTTP', topic: 'Cookie', type: '单选题', difficulty: '基础应用', studyDate: '12月28日',
    title: 'Cookie 三大安全属性：HttpOnly、Secure 与 SameSite 的防御目标',
    prompt: '为了防止存放登录 Session ID 的 Cookie 被网页恶意注入脚本（XSS）窃取、防止明文 HTTP 链路被监听以及防御跨站请求伪造（CSRF），下发 `Set-Cookie` 时应当如何配置属性？',
    opts: [
      '只写 `Set-Cookie: sid=xyz` 不加任何额外属性',
      '`HttpOnly`（禁止浏览器前端 JS 的 `document.cookie` 读取，防 XSS 盗取）+ `Secure`（仅允许在 HTTPS 加密链路下发送）+ `SameSite=Lax`（或 `Strict`，限制跨站第三方页面自动携带，强力防御 CSRF）',
      '`Max-Age=999999999` 永不过期',
      '把 Cookie 设为 `Public; Allow-JS`'
    ],
    answer: 'B',
    explanation: '安全 Cookie 三剑客：`HttpOnly` 堵住 XSS 窃听途径、`Secure` 堵住明文 HTTP 劫持、`SameSite=Lax/Strict` 堵住主流 CSRF 跨站偷带攻击（注意设 `SameSite=None` 跨站带 Cookie 时现代浏览器强制要求必须同时配 `Secure`！）。',
    objective: '精通 Cookie 安全属性各自防御的 Web 攻击类型（XSS / 明文窃听 / CSRF）',
    scenario: '生产环境下发认证 Session Cookie 时的安全加固标准配置。',
    interviewQuestion: '如果后端给会话 Cookie 加了 `HttpOnly`，那合法的前端 JavaScript 代码还能通过 `document.cookie` 读出这个 Session ID 吗？（不能！浏览器仍会在发请求时自动附带它给后端，但前端 JS 彻底摸不到它，这正是安全所在！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-055', module: 'HTTP', topic: 'Session', type: '单选题', difficulty: '基础应用', studyDate: '12月28日',
    title: 'Cookie 与 Session 的本质区别与经典协作模式',
    prompt: '面试常考对比：“Cookie 和 Session 到底是什么关系，它们各自存在哪里？”最精准的答案是？',
    opts: [
      'Cookie 和 Session 都是存储在浏览器本地的小文本',
      '**Cookie** 是客户端（浏览器）用来存储少量键值对并自动随请求回传的机制；**Session** 是服务端（如内存/Redis/数据库）维护的用户会话数据。典型模式是：**服务端保存完整用户状态并生成一个随机无意义的 `session_id` 通过 Cookie 下发给浏览器保管**',
      'Session 比 Cookie 更小，只能存 4KB',
      '启用了 Session 就完全用不到 Cookie 或 Token 了'
    ],
    answer: 'B',
    explanation: '如果把用户角色 `role=admin` 明文存在普通 Cookie 里，用户自己打开 F12 就能改掉越权；把真正敏感会话状态锁在服务端 Redis/DB 的 Session 表里，只发一枚随机高熵 `session_id` 放进 `HttpOnly` Cookie 当“存包手牌号”，既防篡改又能随时在服务端秒级踢人下线！',
    objective: '清晰对比 Cookie（客户端传输存储机制）与 Session（服务端状态存储）的协作关系',
    scenario: '分析服务端有状态 Session 登录与无状态 JWT 登录的架构权衡。',
    interviewQuestion: '为什么很多真实集群项目会把 Session 存到 **Redis** 里，而不是直接存在单个 FastAPI 进程的内存字典里？（多台后端服务器负载均衡或进程重启时，本机内存 Session 会立刻丢失或请求打到另一台机器找不到会话！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-056', module: 'HTTP', topic: 'JWT', type: '单选题', difficulty: '基础应用', studyDate: '12月28日',
    title: 'JWT（JSON Web Token）的三段式结构及致命认知误区（编码 vs 加密）',
    prompt: '一个标准 JWT 字符串形如 `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c2VyXzEiLCJleHAiOjE3NjAwMDAwMDB9.dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk`。关于 JWT 中间第二段 Payload 的安全性，说法**完全正确**的是？',
    opts: [
      'Payload 使用了不可逆哈希加密，客户端和黑客绝不可能解出里面存的 `sub` 等内容',
      'Header 和 Payload 都只是做了 **Base64URL 编码**（任何人直接解码就能明文看到内容！），绝对**不能**在 Payload 里存放用户密码、身份证号或密钥；第三段 Signature 才是用来**防篡改验签**的',
      '只要去掉第三段 Signature，服务端也一样能验证通过',
      'JWT 的长度永远固定为 32 个字节'
    ],
    answer: 'B',
    explanation: '这是 JWT 面试第一淘汰题！Base64URL 是公开可逆编码不是加密！JWT（准确叫 JWS）保证的是**防篡改与来源真实性（Integrity & Authenticity）**，并非机密性：任何拿到 JWT 的人都能直接解码出 Payload 里的 `sub`、`role`、`exp`，但只要改了哪怕 1 个字母，没有服务端私钥/Secret 就造不出匹配的 Signature，服务端验签立刻失败拒绝！',
    objective: '彻底纠正“JWT 是加密的”常见错觉，牢记 Payload 明文可见、Signature 仅防篡改',
    scenario: '设计 JWT Payload 字段清单时坚决剔除密码、手机号、敏感内部凭证。',
    interviewQuestion: '如果客户端手改了 JWT Payload 里的 `"role": "user"` 成 `"role": "admin"` 然后直接把第一段改成 `"alg": "none"` 空签名企图绕过验签，服务端代码怎么写能彻底防住这种经典 `"alg=none"` 漏洞？（验签时必须显式白名单指定允许的算法列表如 `algorithms=["HS256"]`，绝不盲信 Token Header 自报的 `alg`！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-057', module: 'HTTP', topic: 'Token', type: '单选题', difficulty: '基础应用', studyDate: '12月28日',
    title: 'Authorization: Bearer <token> 标准请求头格式',
    prompt: '前端、移动端 App 或 Python `requests` 脚本拿到登录后颁发的访问令牌 `eyJhbG...` 后，接下来调用受保护的后端 API `GET /api/orders` 时，最符合 RFC 6750 标准规范的传参方式是？',
    opts: [
      '放进 URL：`GET /api/orders?token=eyJhbG...`',
      '放进请求头：`Authorization: Bearer eyJhbG...`（注意 `Bearer` 和 token 之间有一个空格）',
      '放进 GET 请求体 Body：`{"token": "eyJhbG..."}`',
      '放进 User-Agent 头里'
    ],
    answer: 'B',
    explanation: 'OAuth 2.0 / JWT 标准规定通过 `Authorization: Bearer <token>` 传递不记名访问令牌，避免 Token 进入 URL 访问日志、支持跨域/移动端/脚本统一调用，FastAPI 的 `HTTPBearer` / `OAuth2PasswordBearer` 原生开箱解析该格式！',
    objective: '掌握 Authorization: Bearer 标准认证请求头格式',
    scenario: '用 `requests` 调用需要认证的 FastAPI / GitHub / 大模型接口。',
    interviewQuestion: '如果服务端要求 `Authorization: Bearer <token>`，但调用方忘了写前面的 `Bearer ` 词缀直接传了裸 Token，或者拼错了大小写，FastAPI 的 `HTTPBearer` 会返回什么？（`401` / `403` 未通过认证）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-058', module: 'HTTP', topic: 'JWT', type: '单选题', difficulty: '进阶应用', studyDate: '12月28日',
    title: 'JWT“无状态难主动失效/注销”的痛点及常见折中工程方案',
    prompt: '传统服务端 Session 只要在 Redis 里删掉那条 `session_id`，用户秒级下线；而纯无状态 JWT 一旦签发（比如有效期 2 小时），在到期前用户点击“退出登录”或账号被封禁，为什么服务端默认拦不住旧 JWT？主流实用解决思路是？',
    opts: [
      '让客户端自己保证会乖乖删掉，哪怕黑客偷走了也没办法',
      '采用 **“短有效期 Access Token（如 15 分钟）+ 持久化 Refresh Token（可随时吊销）+ 必要时 Redis 黑名单（存被主动注销/踢下线 Token 的 `jti` 直到其 `exp` 过期）”** 组合策略',
      '把所有 JWT 有效期全部设成 1 秒钟',
      '每次退出登录就重启一次后端服务器换掉全局签名 Secret（会导致全站所有正常用户同时掉线！）'
    ],
    answer: 'B',
    explanation: '既不能设超长无法吊销的 JWT（风险太大），也不能因为退出一个人就换全局 Secret 踢飞全站正常用户！工业界标配“双 Token（短 Access + 可控 Refresh）”+ 仅对少数提前注销/改密/封号的高危 Token 进短期 Redis 黑名单（或校验用户 `token_version`），兼顾性能与安全可控。',
    objective: '理解无状态 JWT 注销/踢人痛点与主流双 Token / 短期黑名单权衡方案',
    scenario: '面试必追问的 JWT 架构深度题。',
    interviewQuestion: '既然接入了黑名单每次校验都要查一次 Redis，那它和传统把 Session 存进 Redis 相比，各自还剩什么差异和优势？',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-059', module: 'HTTP', topic: '幂等性', type: '单选题', difficulty: '进阶应用', studyDate: '12月28日',
    title: '为非幂等 POST 创建订单接口引入 Idempotency-Key 防重复下单',
    prompt: '用户在手机端弱网点击“确认下单”按钮，前端发出了 `POST /api/orders` 但响应半路超时了，用户或客户端重发了一次完全相同的请求。为了绝不扣两次库存生成两笔订单，标准 REST 工程方案是？',
    opts: [
      '在后端随机休眠 3 秒希望网络变好',
      '由客户端为该次下单意图生成一个全局唯一 `Idempotency-Key` 请求头（如 UUID）；服务端第一次收到时在事务/原子锁中处理并缓存 `(key -> 响应结果)`，若收到相同 Key 的重试请求则直接原样返回缓存结果而不再重复扣库存下单！',
      '让用户每次点完按钮后手工打电话确认订单数',
      '把创建订单接口改成 GET 方法'
    ],
    answer: 'B',
    explanation: '`Idempotency-Key` 请求头（如 Stripe、支付与电商后端标配）把“非幂等的 POST 操作”在单次业务意图粒度上升级为严格幂等！注意还要比对重试请求体指纹是否一致（防止客户端不小心拿同一个 Key 发了完全不同的另一笔订单，应直接返回 `422`/`409`）。',
    objective: '掌握使用 Idempotency-Key 解决非幂等 POST 接口网络重试防重下单难题',
    scenario: '为 `Inventory_Manager_test` 未来 Web 下单接口设计防重放重复扣库存保护。',
    interviewQuestion: '如果第一次带同一个 `Idempotency-Key` 的请求**还在处理中（还没执行完保存结果）**，第二条完全相同的重试请求刚好在 0.1 秒后并发砸过来，服务端该怎么处理？（使用分布式锁或状态标记 `IN_PROGRESS`，并发重复请求返回 `409 Conflict` 提示正在处理稍后再查！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-060', module: 'HTTP', topic: 'JSON', type: '单选题', difficulty: '入门', studyDate: '12月28日',
    title: 'API JSON 请求体与响应体字段命名风格（snake_case vs camelCase）与结构一致性',
    prompt: '在设计 Python (FastAPI) 后端 REST JSON 响应格式时，下列哪一项实践最利于前端联调和长期向后兼容演化？',
    opts: [
      '同一个接口里有的字段用 `product_name`，有的用 `UnitPrice`，有的用 `stockCount`',
      '全项目统一采用一种清晰命名约定（Python 后端内部常用 `snake_case` 如 `created_at` 或与前端约定统一别名），列表查询尽量返回包装对象 `{"items": [...], "total": 120}` 以便未来平滑扩充汇总/分页字段而不破坏前端',
      '成功时返回 `[]`，找不到数据时直接返回空字符串 `""`',
      '把 JSON 的大金额用 `float` 反复运算后直接截断返回'
    ],
    answer: 'B',
    explanation: '保持字段命名全站统一（拒绝随机混拼），并且集合接口返回包装对象 `{items, total, ...}` 比裸顶层数组 `[...]` 更容易在不破坏兼容性的前提下扩展元数据（如 `next_cursor`、`summary`），同时禁止把空集合或报错用不同类型的 `""`/`null` 混搭。',
    objective: '培养良好的 JSON API 契约规范与向后兼容扩展设计意识',
    scenario: '定义 `Inventory_Manager_test` API 返回结构契约。',
    interviewQuestion: '在 FastAPI/Pydantic 里，如果 Python 代码习惯用蛇形命名 `unit_price`，但前端团队习惯接收驼峰 `unitPrice`，Pydantic 可以怎么轻松配置自动转换而不用手写两份字典？',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-061', module: 'HTTP', topic: '身份认证', type: '单选题', difficulty: '基础应用', studyDate: '12月28日',
    title: 'Authentication（认证）与 Authorization（授权/鉴权）的概念辨析',
    prompt: '在后端安全架构面试中，面试官问：“请区分 Authentication 和 Authorization，以及它们各自失败时对应的 HTTP 状态码。” 正确回答是？',
    opts: [
      'Authentication 是检查权限够不够（403）；Authorization 是检查密码对不对（401）',
      '**Authentication（认证，AuthN）** 验证“你是谁”（登录/校验 Token 有效，失败返 **401**）；**Authorization（授权，AuthZ）** 检查“你有没有权干这件事”（RBAC 角色/资源归属校验，失败返 **403**）',
      '两个词完全同义，都返回 401',
      '只有数据库才做 Authorization，HTTP 层只做 Authentication'
    ],
    answer: 'B',
    explanation: 'AuthN = 验明正身（401）；AuthZ = 权限放行（403）。除了角色校验（管理员 vs 普通仓管），还要特别小心 **IDOR（越权访问漏洞）**：普通用户 A 拿着自己合法的 Token 去请求 `GET /orders/属于用户B的订单ID` 时，服务端必须校验 `order.owner_id == current_user.id` 否则返回 403/404！',
    objective: '精准区分 AuthN/AuthZ 概念及常见越权（IDOR/BOLA）防护意识',
    scenario: '编写 FastAPI 接口依赖注入层 `get_current_user`（AuthN）与 `require_admin` / 资源归属检查（AuthZ）。',
    interviewQuestion: '如果用户 A 尝试请求不属于自己的私密订单 `GET /orders/999` 时，返回 `403 Forbidden` 和返回 `404 Not Found` 各有什么安全考量？（很多高安全系统会故意返回 `404`，防止黑客通过枚举 ID 返回 403 还是 404 探测出哪些订单 ID 真实存在！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-062', module: 'HTTP', topic: 'REST API', type: '单选题', difficulty: '基础应用', studyDate: '12月28日',
    title: 'REST API 版本演化策略（URI 版本号 `/api/v1/`）',
    prompt: '当库存接口上线一段时间后，需要把 `/products` 的返回结构做不兼容的破坏性大改（比如把单字段 `price` 拆成含币种对象 `{"amount": "99.00", "currency": "CNY"}`），为了不让老版本移动端 App 或对接脚本瞬间崩溃，最直观稳妥的常见做法是？',
    opts: [
      '半夜直接覆盖修改 `/products` 结构让老客户端崩溃升级',
      '引入版本前缀如保留 `/api/v1/products` 兼容过渡，同时上线新结构 `/api/v2/products`，并给 v1 响应加 `Deprecation` 提示逐步下线',
      '让客户端自己通过修改端口区分不同字段结构',
      '同时把新旧两套完全冲突的字段全塞进同一个返回值里永远不删'
    ],
    answer: 'B',
    explanation: 'API 版本控制（最常用路径前缀 `/api/v1/...`、或 Header/Query）赋予线上契约平滑升级与灰度迁移空间，新增兼容字段（如加个可选新字段）无需升级主版本号，破坏性变更才升 v2。',
    objective: '区分“向后兼容增量改动”与“破坏性契约变更需要版本化 /v2”',
    scenario: '维护长期对外提供接口的稳定性。',
    interviewQuestion: '往 JSON 响应对象里新**增加**一个普通字段（比如多返回一个 `updated_at`）通常算破坏性变更吗？反过来**删掉或重命名**一个已有字段，或者把字段类型从数字改成字符串呢？',
    source: SOURCES.MDN_HTTP,
  },

  // === 多选题 (5) ===
  {
    id: 'HTTP-063', module: 'HTTP', topic: 'JWT', type: '多选题', difficulty: '基础应用', studyDate: '12月28日',
    title: 'JWT 标准字段（Registered Claims）与使用安全红线',
    prompt: '在生成和校验 JWT 时，以下哪些规范实践和安全原则是正确的？（多选）',
    opts: [
      'Payload 中常用标准声明：`sub`（用户唯一标识主体）、`exp`（过期时间戳，必设！）、`iat`（签发时间）、`jti`（Token 唯一 ID，便于吊销追踪）',
      '必须使用足够长的高强度随机密钥（如 HS256 至少 32 字节以上随机 Secret）且严禁提交进 Git',
      '服务端验证 JWT 时必须明确指定期待算法列表（如 `algorithms=["HS256"]`）并强制校验 `exp` 过期时间',
      '可以直接在 JWT Payload 里存明文密码、完整信用卡号以节省一次数据库查询'
    ],
    answer: ['A', 'B', 'C'],
    explanation: 'A/B/C 是 JWT 规范核心安全要点；D 极度危险——JWT 仅编码未加密，任何人拿到都能解码明文读取 Payload！',
    objective: '规范设计 JWT Claims 并守住算法白名单、强制过期与零明文隐私底线',
    scenario: '使用 `PyJWT` 或 `python-jose` 为 FastAPI 编写登录发证与验签中间件。',
    interviewQuestion: '在 JWT 里设置 `exp` 过期时间时，通常用客户端本地时间还是统一 **UTC 时间戳**？（必须使用 UTC 时间戳 `datetime.now(timezone.utc)`！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-064', module: 'HTTP', topic: 'Cookie', type: '多选题', difficulty: '进阶应用', studyDate: '12月28日',
    title: '对比浏览器端存储认证凭据（HttpOnly Cookie vs localStorage）的攻防权衡',
    prompt: '在前后端分离 Web 应用中，把登录令牌放进 `HttpOnly Cookie` 还是浏览器 `localStorage` 各有显著攻防差异，以下分析正确的有？（多选）',
    opts: [
      '存在 `localStorage` 里的 Token 容易被页面中一旦出现的 **XSS** 漏洞用一句 `localStorage.getItem(...)` 直接偷走；但因为它不自动附带发送，所以天然免疫 **CSRF**',
      '存在 `HttpOnly` Cookie 里的会话/令牌完全对 JS 隐身，能大幅抵御 XSS 直接偷走令牌本体；但浏览器会自动随请求发送 Cookie，因此必须配合 `SameSite=Lax/Strict` 或 CSRF Token 防御 **CSRF**',
      '只要网站做好了完美的输入输出转义与 CSP 防护杜绝 XSS，两种方式下依然都要尽量缩短凭据有效期并配合 HTTPS `Secure`',
      '`localStorage` 里的所有数据只要用户关掉浏览器标签页就必定自动清空'
    ],
    answer: ['A', 'B', 'C'],
    explanation: 'A/B/C 清晰总结了 Web 安全经典对比（XSS vs CSRF 权衡）；D 错误，跨标签/重启依然持久保留的是 `localStorage`，关闭标签页清空的是前端 `sessionStorage`。',
    objective: '辩证权衡 HttpOnly Cookie 与 localStorage 各自的攻防威胁模型与补救措施',
    scenario: '为前后端分离项目挑选登录态载体方案。',
    interviewQuestion: '如果遇到手机原生 App（iOS/Android）或 Python 脚本调后端 API，没有浏览器也不自动管理 Cookie 跳转，这时后端一般采用哪种凭据传输方式更自然？（`Authorization: Bearer <token>` Header！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-065', module: 'HTTP', topic: 'REST API', type: '多选题', difficulty: '基础应用', studyDate: '12月28日',
    title: 'REST API 请求设计中 Path、Query、Body 的合理选择规范',
    prompt: '检查以下 4 个接口设计方案，符合 RESTful 最佳实践的有？（多选）',
    opts: [
      '`GET /api/v1/orders?status=PAID&page=2&page_size=20`：按状态筛选并分页获取订单列表',
      '`GET /api/v1/orders/ORD-20261228-01`：按唯一订单号查询单个订单详情',
      '`POST /api/v1/orders` 携带 JSON Body `{"items": [{"sku": "P1", "qty": 2}]}`：创建新订单',
      '`GET /api/v1/products/delete?sku=P1&admin_pwd=123456`：用 GET 删除商品并把管理员密码拼在 URL 上'
    ],
    answer: ['A', 'B', 'C'],
    explanation: 'A（Query 筛选分页）、B（Path 定位资源）、C（POST + Body 创建）完全符合规范；D 集齐了“GET 修改状态 + URL 含动词 + 明文密码放 URL”三大反模式！',
    objective: '熟练评判并写出符合工程美学与安全规范的 REST 接口签名',
    scenario: '设计库存系统完整 API 路由清单。',
    interviewQuestion: '如果是“查询某个特定订单下的所有商品明细列表”，嵌套资源路径在 RESTful 中通常怎么写？（`GET /api/v1/orders/{order_id}/items`）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-066', module: 'HTTP', topic: '幂等性', type: '多选题', difficulty: '进阶应用', studyDate: '12月28日',
    title: '后端接口实现幂等性（防止重复下单/重复扣库存）的常用工程方案',
    prompt: '在高可靠电商或库存系统中，保证“相同业务请求重复到达多次只生效一次”的常见工程手段包括？（多选）',
    opts: [
      '数据库唯一索引约束：例如以客户端提交的 `client_request_id` 或 `(user_id, order_no)` 建 UNIQUE 约束，重复插入由数据库原子拦截',
      '请求级 `Idempotency-Key` 缓存表/Redis：先占锁标记处理中，处理成功后把响应状态码和结果存入 Redis（带 TTL），后续同 Key 请求直接命中缓存原样返回',
      '数据库条件更新（乐观锁/状态机校验）：如 `UPDATE products SET stock = stock - 1 WHERE sku = \'P1\' AND stock >= 1` 或带 `version = old_version`',
      '只在前端按钮上加一个 500ms 防抖（Debounce）禁用点击，后端完全不做任何防重保护'
    ],
    answer: ['A', 'B', 'C'],
    explanation: '前端防抖只能改善正常点击体验，根本防不住网络超时重发、脚本并发重放或绕过页面的恶意请求！后端必须结合唯一约束、状态机乐观锁与 `Idempotency-Key` 筑牢真实幂等防线（A/B/C）。',
    objective: '掌握数据库唯一键、状态机条件更新与 Idempotency-Key 三大后端防重核心技术',
    scenario: '从当前单机项目平滑过渡到 FastAPI + SQL 并发下单防重架构认知。',
    interviewQuestion: '如果客户端用同一个 `Idempotency-Key` 先发了一次买 1 个 P1 的请求成功了，紧接着故意换个请求体改成买 10 个 P2 却还复用刚才同一个 Key，后端安全做法应该直接返回刚才买 P1 的结果还是校验哈希冲突报错？（强烈建议连同计算请求参数摘要一并存储对比，参数变了却复用老 Key 立即返回 422/409 拒绝！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-067', module: 'HTTP', topic: '身份认证', type: '多选题', difficulty: '基础应用', studyDate: '12月28日',
    title: 'API 身份认证常见方案对比（Session Cookie vs JWT Bearer vs API Key）',
    prompt: '针对不同客户端类型选择合适的认证机制，下列匹配合理的是？（多选）',
    opts: [
      '传统同域服务端渲染 Web 或内部管理后台：可用 `HttpOnly + Secure + SameSite` 的服务端 Session Cookie（易随时踢下线）',
      '前后端分离 SPA、移动端 App、多微服务间用户上下文透传：广泛使用标准 `Authorization: Bearer <JWT>`（跨端统一且自包含基础用户声明）',
      '第三方服务端对服务端（Server-to-Server）集成调用或开放平台接口：常用高熵 `API Key`（通过请求头 `X-API-Key` 或 `Authorization: Bearer` 传递，配合白名单与细粒度权限作用域/轮换）',
      '为了兼容所有端，把所有接口直接做成完全不需要任何认证的裸接口最好'
    ],
    answer: ['A', 'B', 'C'],
    explanation: '没有唯一绝对方案，而是根据端形态（浏览器 vs 原生 App vs 服务端脚本）与吊销实时性要求精准选型（A/B/C）。',
    objective: '根据业务客户端形态合理选型 Session Cookie / JWT / API Key',
    scenario: '为后台管理、移动端用户及合作伙伴 API 设计差异化鉴权方案。',
    interviewQuestion: '使用服务端 API Key（比如调用大模型接口或供应商库存同步接口）时，为什么在数据库里也像存用户密码一样存 API Key 的单向哈希（如 SHA-256），只在刚创建那一刻给用户展示一次明文？',
    source: SOURCES.MDN_HTTP,
  },

  // === 判断题 (5) ===
  {
    id: 'HTTP-068', module: 'HTTP', topic: 'JWT', type: '判断题', difficulty: '入门', studyDate: '12月28日',
    title: 'JWT 的 Payload 默认是 Base64URL 编码而非加密',
    prompt: '判断：一个标准未额外做 JWE 加密的 JWT，任何人拿到该 Token 字符串后，无需任何密钥就可以直接用 Base64URL 解码读出其中的 Header 和 Payload 内容。',
    opts: ['正确', '错误', '没有服务端密钥绝对解码不出 Payload JSON', '只有过期的 JWT 才能解码查看'],
    answer: 'A',
    explanation: '正确！这也是为什么千万不要把用户密码、手机号、银行卡号或内部秘密塞进 JWT Payload 里。签名（Signature）保护的是**“内容不能被外人篡改伪造”**，而不是“不让外人看见”。',
    objective: '刻进 DNA 的安全认知：JWT Payload = 公开明文编码，切忌存秘密',
    scenario: '审查团队生成的 JWT Claims 设计防止用户隐私明文外泄。',
    interviewQuestion: '如果真的需要连 Payload 本身内容也对持有者隐藏不让客户端看到，应该换用什么方案？（要嘛服务端存状态只发随机不透明 Token / Session ID，要嘛用 JWE 加密，通常直接发不透明随机 Token 查 Redis 更简单！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-069', module: 'HTTP', topic: 'Cookie', type: '判断题', difficulty: '基础应用', studyDate: '12月28日',
    title: '浏览器自动发送 Cookie 与路径/域名/过期时间匹配规则',
    prompt: '判断：浏览器在发送请求时，只会附带**域名匹配、路径前缀匹配、未超过有效期且满足 Secure/SameSite 策略**的 Cookie；例如针对 `http://` 明文站点，浏览器绝不会发送带有 `Secure` 属性的 Cookie（本地 `localhost` 例外视作安全上下文）。',
    opts: ['正确', '错误', '浏览器会把所有网站保存的 Cookie 一股脑全发给当前访问的站点', 'HttpOnly 会阻止浏览器向服务器自动发送该 Cookie'],
    answer: 'A',
    explanation: '正确。Cookie 严格受同源域/Domain、Path 和 Secure 约束隔离，绝不会跨站乱发；`HttpOnly` 只禁止网页里的 JavaScript 访问 `document.cookie`，不影响浏览器正常随 HTTP 请求发送！',
    objective: '准确区分 HttpOnly（防 JS 读）与 Secure（防明文 HTTP 发）的约束对象',
    scenario: '调试为什么本地 `http://127.0.0.1:8000` 或测试服务器设了 `Secure` 的 Cookie 收不到。',
    interviewQuestion: '注意刚刚提到的细节：如果本地测试服务器设了 `Secure` 属性，访问 `http://localhost:8000` 和访问局域网 `http://192.168.1.50:8000` 时现代浏览器行为可能有什么不一样？（`localhost` 被规范视为潜在可信安全源通常允许 `Secure` Cookie，而局域网明文 IP `192.168.x.x` 会直接被拒！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-070', module: 'HTTP', topic: 'REST API', type: '判断题', difficulty: '入门', studyDate: '12月28日',
    title: 'REST API 路径结尾斜杠一致性问题',
    prompt: '判断：对于严格区分路由的框架，`/api/products` 和 `/api/products/` 在 URL 字符串上是两个不同的路径——如果不统一团队规范（普遍推荐不带尾斜杠如 `/api/products`），一旦触发框架 307/301 自动补斜杠跳转就可能导致 POST 请求性能损耗或方法降级意外。',
    opts: ['正确', '错误', 'HTTP 协议规定所有路径末尾必须一律带斜杠', '框架自动重定向不会影响任何请求头和认证信息'],
    answer: 'A',
    explanation: '正确！很多开发联调时遇到的“POST 请求突然变 405 或莫名丢 Authorization 头”，根源就是客户端写错了尾斜杠触发了服务端的自动斜杠重定向！全队提前统一“一律不加尾斜杠”并保持客户端一致能省去大量排查时间。',
    objective: '重视 URL 尾斜杠一致性以消除隐蔽的重定向故障',
    scenario: '排查为什么客户端发 `POST /api/products/` 总是被 307 跳一遍才到或丢头。',
    interviewQuestion: '还记得在测试 `Authorization: Bearer ...` 时，有些 HTTP 客户端一旦遇到任何重定向跳转，为了安全会主动干什么动作？（默认剥离 `Authorization` 头！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-071', module: 'HTTP', topic: 'Session', type: '判断题', difficulty: '基础应用', studyDate: '12月28日',
    title: '登录后更换 Session ID（防 Session Fixation 会话固定攻击）',
    prompt: '判断：如果在用户未登录时服务器就已经提前分配了一个 `session_id`，那么当用户成功输入账号密码通过登录验证的那一刻，安全后端应当**重新生成一个新的 `session_id`** 替换旧编号，防止黑客提前把已知的旧 `session_id` 塞给受害者等待其登录后劫持会话（会话固定攻击）。',
    opts: ['正确', '错误', '登录前后保持同一个 session_id 不变最安全', 'HTTPS 可以直接阻止会话固定无需更换 ID'],
    answer: 'A',
    explanation: '正确。身份权限发生跃迁（未登录 -> 已登录，或普通用户 -> 管理员二次认证）时轮换 Session ID，是 OWASP Web 安全标准强制推荐实践。',
    objective: '了解身份跃迁轮换会话标识与 Session Fixation 基本防御概念',
    scenario: '编写安全稳健的登录认证模块。',
    interviewQuestion: '同理，如果用户执行了“修改密码”操作，除了当前这一次操作，系统对**该用户其他设备上的历史旧 Session / Refresh Token** 应该怎么处理？（应当全部失效踢下线，防止盗号者继续潜伏！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-072', module: 'HTTP', topic: '请求体', type: '判断题', difficulty: '基础应用', studyDate: '12月28日',
    title: '绝不能无条件信任请求体中客户端发来的 price 或 user_id',
    prompt: '判断：客户端发起下单请求 `POST /api/orders` 时，请求体 JSON 里只需要传 `sku` 和 `qty`（数量）即可；绝不能直接相信前端在请求体里发来的 `"unit_price": 0.01` 或 `"user_id": 1` 直接拿去算账下单，必须由服务端以**当前登录 Token 解析出的用户身份**以及**服务端真实商品库单价**为准！',
    opts: ['正确', '错误', '前端页面已经算好总价传过来，后端直接信任保存最省事', '只要接口用了 HTTPS，请求体里的值就不可能被用户自己篡改'],
    answer: 'A',
    explanation: '正确！HTTPS 保护的是“第三方半路别窃听修改”，但发请求的用户自己随时可以用 F12 Network / curl / Python `requests` 伪造任意 JSON 字段（例如把 9999 元手机的单价改传 `0.01` 元，把 `user_id` 改成别人账号！）。**后端永远以服务端查询的商品单价和认证 Token 中的用户 ID 为唯一可信来源！**',
    objective: '树立“永不信任客户端提交的金额、权限角色与归属 user_id”后端安全铁律',
    scenario: '设计 `Inventory_Manager_test` 订单创建接口入参结构（只接 `sku` 和 `qty`，不接 `unit_price`！）。',
    interviewQuestion: '如果用户在下订单页面打开商品页时看到了价格 100 元，两秒后点击提交订单瞬间后台刚好调价变成了 120 元，后端应该直接按 120 元扣款还是如何友好处理？（前端可传一个仅作校验对比的 `expected_price`，后端比对不一致返回 `409 Conflict` 提示“商品价格已变动请确认”！）',
    source: SOURCES.MDN_HTTP,
  },

  // === 填空题 (5) ===
  {
    id: 'HTTP-073', module: 'HTTP', topic: 'Token', type: '填空题', difficulty: '入门', studyDate: '12月28日',
    title: 'Authorization 请求头传递 JWT 的标准认证方案前缀',
    prompt: '在 REST API 中传递 JWT 或 OAuth 访问令牌时，HTTP 请求头规范写法为：`Authorization: ________ <your_token>`。',
    answer: 'Bearer',
    acceptableAnswers: ['Bearer'],
    explanation: '`Bearer`（持票人/不记名令牌）是 OAuth 2.0 RFC 6750 规定的标准认证方案关键字（注意首字母习惯大写且后面紧跟一个空格）。',
    objective: '准确拼写 Authorization: Bearer 认证头格式',
    scenario: '配置 `requests` 请求头或 Postman Authorization 选项调用后端 API。',
    interviewQuestion: '除了 `Bearer`，你还见过哪种 `Authorization:` 方案前缀？（例如 `Basic <base64(user:pass)>`）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-074', module: 'HTTP', topic: 'Cookie', type: '填空题', difficulty: '基础应用', studyDate: '12月28日',
    title: '禁止浏览器端 JavaScript 读取 Cookie 的安全属性名',
    prompt: '服务端下发认证 Session Cookie 时，为了防止万一网站存在 XSS 漏洞导致脚本通过 `document.cookie` 窃取会话 ID，应在 `Set-Cookie` 中加上属性：`________`。',
    answer: 'HttpOnly',
    acceptableAnswers: ['HttpOnly', 'httponly'],
    explanation: '设置 `HttpOnly` 后，`document.cookie` 完全读取不到该 Cookie，仅由浏览器底层在发往同域 HTTP 请求时自动携带。',
    objective: '牢记防止 JS 访问敏感 Cookie 的关键标记 HttpOnly',
    scenario: '设置安全的服务端会话 Cookie 属性。',
    interviewQuestion: '如果确实有一个非敏感的主题偏好 Cookie（如 `theme=dark`）需要给前端 JS 读取切换皮肤，那这个 Cookie 该不该加 `HttpOnly`？（不该加！按最小必要原则敏感凭据加 `HttpOnly`，纯前端 UI 配置无需加）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-075', module: 'HTTP', topic: 'JWT', type: '填空题', difficulty: '入门', studyDate: '12月28日',
    title: 'JWT 字符串三个组成部分之间的分隔字符与段名',
    prompt: '一个标准紧凑格式的 JWT 由 Header、Payload 和 ________ 三部分组成，彼此之间使用英文点号 `.` 拼接。',
    answer: 'Signature',
    acceptableAnswers: ['Signature', '签名'],
    explanation: 'JWT 结构：`Base64Url(Header).Base64Url(Payload).Signature`，其中 Signature 是用服务端密钥/私钥对前两段拼串签名算出的防伪校验码。',
    objective: '记住 JWT 三段式组成：Header.Payload.Signature',
    scenario: '解析或调试认证中间件收到的 JWT 字符串格式合法性。',
    interviewQuestion: '如果一个字符串拆开点号 `.` 后发现连 3 段都凑不够（或者某段不是合法 Base64URL），验签前就能先直接判为什么错误？（格式非法 `401 Unauthorized`）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-076', module: 'HTTP', topic: '幂等性', type: '填空题', difficulty: '基础应用', studyDate: '12月28日',
    title: '让非幂等 POST 下单接口安全抗重试的标准自定义请求头名',
    prompt: '客户端在发起创建订单、扣款等非幂等 `POST` 请求时，为了使服务端能够识别“因网络超时而触发的重试请求”并避免重复下单，通常随请求附带一个由客户端生成的 UUID 请求头：`________-Key`（例如填写前一个单词）。',
    answer: 'Idempotency',
    acceptableAnswers: ['Idempotency', 'Idempotency-Key'],
    explanation: '`Idempotency-Key` 已成为现代 REST/支付 API（如 Stripe 与 IETF 草案规范）实现 POST 请求幂等防重的事实标准请求头。',
    objective: '记住标准幂等键请求头名称 Idempotency-Key',
    scenario: '为未来订单创建接口与客户端重试机制配套防重设计。',
    interviewQuestion: '这个 `Idempotency-Key` 应该是**客户端点击下单那一刻生成并并在重发时复用同一个值**，还是**服务端自己生成**？（必须客户端在发起意图时生成并在本次超时重试中保持原值不变，否则服务端怎么分辨两次请求是“同一次的超时重试”还是“用户故意连买两单”！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-077', module: 'HTTP', topic: 'JWT', type: '填空题', difficulty: '基础应用', studyDate: '12月28日',
    title: 'JWT Payload 中表示过期时间的标准简写字段名',
    prompt: '在 JWT 标准注册声明（Registered Claims）中，用于指定该 Token 何时过期的 Unix 时间戳字段名简写为 `________`（3 个字母）。',
    answer: 'exp',
    acceptableAnswers: ['exp'],
    explanation: '`exp`（Expiration Time）是 RFC 7519 规定必需严格验证的过期时间戳；此外常见 `sub`（Subject 主体用户 ID）、`iat`（Issued At 签发时间）、`nbf`（Not Before 生效时间）。',
    objective: '熟练识别 JWT 标准声明缩写 exp / sub / iat / jti',
    scenario: '手写或调试 JWT 校验逻辑及设置 Token 过期周期。',
    interviewQuestion: '如果客户端拿着一个 `exp` 已经比当前 UTC 时间小的过期 JWT 请求受保护接口，服务端应该返回 `401` 还是 `403`？（`401 Unauthorized`，因为凭据已失效未通过当前认证！）',
    source: SOURCES.MDN_HTTP,
  },

  // === 代码阅读题 (7) ===
  {
    id: 'HTTP-078', module: 'HTTP', topic: 'JWT', type: '代码阅读题', difficulty: '基础应用', studyDate: '12月28日',
    title: '通过 Python 解码一段 JWT Payload 验证“Base64URL 无加密明文可见”',
    prompt: '阅读下面用标准库解码 JWT 第二段的 Python 代码，如果拿到一段真实 JWT 但完全不知道服务端密钥，执行下面代码会发生什么？\n```python\nimport base64, json\ntoken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c2VyXzQ1Iiwicm9sZSI6InN0YWZmIn0.FAKE_SIG"\npayload_b64 = token.split(".")[1]\npayload_b64 += "=" * (-len(payload_b64) % 4)  # 补齐 Base64 padding\nprint(json.loads(base64.urlsafe_b64decode(payload_b64)))\n```',
    opts: [
      '因为不知道密钥和签名是 FAKE_SIG，直接报错崩溃',
      '毫无阻碍地成功解码打印出 `{\'sub\': \'user_45\', \'role\': \'staff\'}`！——证明任何人拿到 JWT 都能读懂其内容，但服务端绝不能不验签就直接信它！',
      '输出一段乱码二进制',
      '抛出 ValueError'
    ],
    answer: 'B',
    explanation: '这两条铁律请同时刻牢：1）客户端和黑客随时都能直接解开第二段看到所有明文（所以绝不放秘密）；2）反过来，**服务端绝对不能像上面测试脚本那样直接 `b64decode` 就拿 `role` 用**——服务端必须用安全密钥验证第三段 Signature 合法且未过期才信任里面的声明！',
    objective: '通过短短 5 行标准库代码亲眼证实 Base64URL 可逆性以及验签的绝对必要性',
    scenario: '调试时查看自己 JWT 里到底签了什么声明，同时警惕不要只解码不验签（`verify_signature=False` 致命漏洞）。',
    interviewQuestion: '注意代码里的 `+= "=" * (-len(payload_b64) % 4)`：为什么 JWT 里的 Base64URL 字符串去掉了末尾的 `=` 填充符，而 Python `urlsafe_b64decode` 需要先补齐成 4 的倍数？',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-079', module: 'HTTP', topic: 'Cookie', type: '代码阅读题', difficulty: '基础应用', studyDate: '12月28日',
    title: '审查服务端下发的 Set-Cookie 安全配置缺陷',
    prompt: '某后端登录接口返回了如下响应头来保存管理员后台登录状态，以下关于它存在的**两个主要安全缺陷**判断准确的是？\n```http\nHTTP/1.1 200 OK\nSet-Cookie: admin_sid=98f7a65b; Path=/; Max-Age=2592000\nContent-Type: application/json\n\n{"ok": true}\n```',
    opts: [
      '没有设置 `Path=/` 和数字 Max-Age',
      '1）缺少 **`HttpOnly`**，一旦页面有任何 XSS 脚本就能直接用 `document.cookie` 盗走 `admin_sid`；2）缺少 **`SameSite=Lax/Strict`** 和 **`Secure`**，极易遭受 CSRF 跨站偷带攻击和明文 HTTP 链路窃听（且 30 天有效期对管理员后台偏长）',
      '`Set-Cookie` 不能和 `application/json` 一起返回',
      '应该把密码直接也写进另一个 Cookie 里'
    ],
    answer: 'B',
    explanation: '逐一查缺补漏：管理员会话 Cookie 必须加 `HttpOnly; Secure; SameSite=Lax`（或 `Strict`），且缩短空闲/绝对有效期；若需要从 JSON 接口下发，完全合法且常用。',
    objective: '能在代码/报文评审中一眼挑出缺少 HttpOnly/Secure/SameSite 的高危 Cookie 设置',
    scenario: '审查 FastAPI `response.set_cookie(...)` 安全参数配置。',
    interviewQuestion: '在 FastAPI 中调用 `response.set_cookie(key="sid", value=sid, ...)` 时，对应的那三个安全关键字参数名分别叫什么？（`httponly=True, secure=True, samesite="lax"`）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-080', module: 'HTTP', topic: '身份认证', type: '代码阅读题', difficulty: '进阶应用', studyDate: '12月28日',
    title: '识别订单查询接口中的越权访问（IDOR / 水平越权）漏洞',
    prompt: '阅读下面后端伪代码路由处理函数，虽然已经接入了 `get_current_user`（必须带合法 JWT 登录才能访问），但存在什么严重高危安全漏洞？\n```python\n@app.get("/api/orders/{order_id}")\ndef get_order(order_id: str, current_user: User = Depends(get_current_user)):\n    order = order_repo.find_by_id(order_id)\n    if not order:\n        raise HTTPException(status_code=404, detail="订单不存在")\n    return order\n```',
    opts: [
      '缺少 `status_code=201`',
      '只做了认证（AuthN：验证登录了），完全没做资源归属授权（AuthZ）！任何已登录普通用户只要把 URL 里的 `order_id` 改成别人的订单号（例如 `ORD-0001`、`ORD-0002`），就能遍历偷看全站所有人的隐私订单详情！（经典 IDOR/BOLA 漏洞）',
      '应该用 POST 请求查询订单',
      '没有返回 `Content-Length`'
    ],
    answer: 'B',
    explanation: 'OWASP API Security Top 10 连续多年稳居第一名的高危漏洞：**BOLA / IDOR（失效的对象级授权）**！拥有合法身份（AuthN 通过）不代表有权查看/修改**别人的**资源！修复只需补上归属或角色校验：`if order.user_id != current_user.id and not current_user.is_admin: raise HTTPException(403/404)`。',
    objective: '深刻警觉“只验证登录不验证资源归属”引发的水平越权灾难',
    scenario: '编写按 ID 查询、修改或取消订单等所有单资源接口时的必检安全防线。',
    interviewQuestion: '如果上面接口改成了 `DELETE /api/orders/{order_id}` 也漏了归属校验，攻击者只要登录自己的普通账号就能做什么？（遍历订单号删光全平台所有用户的订单！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-081', module: 'HTTP', topic: '请求体', type: '代码阅读题', difficulty: '基础应用', studyDate: '12月28日',
    title: '审查找出下单接口入参设计里的“信任客户端单价”严重漏洞',
    prompt: '下面下单接口接收前端提交的购物车数组并直接按请求里的单价算总金额。黑客只需要抓包把 `unit_price` 改掉会发生什么灾难？正确的修复方案是？\n```python\n# 客户端发来的请求体:\n# {"items": [{"sku": "LAPTOP-PRO", "qty": 1, "unit_price": 0.01}]}\n\ndef create_order_endpoint(payload: dict, pm: ProductManager):\n    total = sum(Decimal(str(it["unit_price"])) * it["qty"] for it in payload["items"])\n    # 扣减库存并生成已付金额 total=0.01 的订单...\n```',
    opts: [
      '没有任何漏洞，因为后端已经用了精确的 `Decimal` 计算',
      '1 分钱零元购重大资损漏洞！请求体绝不应该信任客户端传来的 `unit_price`，后端必须仅接收 `sku` 和正整数 `qty`，根据 `sku` 从后端自己的权威商品库 `pm.get_product(sku)` 查出真实单价算账！',
      '应该只验证 `unit_price > 0` 就足够了',
      '把 `unit_price` 改用 Base64 编码传过来就安全了'
    ],
    answer: 'B',
    explanation: '只防了小数精度（`Decimal`）甚至只防了 `> 0`，依然挡不住攻击者用 curl 传 `unit_price: 0.01` 一分钱买万元笔记本！金额、折扣率、权限身份等核心数据永远以服务端数据库为准。',
    objective: '学会一眼识破后端接了不该由前端决定的敏感字段（单价/折扣/用户ID）漏洞',
    scenario: '设计 `Inventory_Manager_test` 订单创建接口请求 DTO Schema。',
    interviewQuestion: '同理，如果商品库存 `stock` 剩下 10 个，黑客在 `POST /orders` 时把 `"qty"` 故意传成 `-5`，如果后端没校验 `qty > 0`，`stock -= qty` 还会闹出什么笑话？（库存倒增变成 15 个，而且算出来的订单总额是负数变成倒给黑客钱！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-082', module: 'HTTP', topic: '幂等性', type: '代码阅读题', difficulty: '进阶应用', studyDate: '12月28日',
    title: '追踪基于 Idempotency-Key 的订单防重处理伪代码分支流转',
    prompt: '阅读下面简化的幂等校验逻辑，依次发生两个请求：请求1携带 `Idempotency-Key: k1` 买 `"P1"` 1个成功；1秒后网络重试发来请求2，同样携带 `Idempotency-Key: k1`、但参数相同。请问请求2执行后的结果与库存扣减次数分别是？\n```python\nIDEMPOTENCY_STORE = {}\n\ndef handle_create_order(idem_key: str, payload: dict):\n    fp = make_fingerprint(payload)\n    if idem_key in IDEMPOTENCY_STORE:\n        cached = IDEMPOTENCY_STORE[idem_key]\n        if cached["fingerprint"] != fp:\n            return 422, {"error": "IDEMPOTENCY_KEY_REUSED_WITH_DIFFERENT_PAYLOAD"}\n        return cached["status"], cached["body"]\n\n    status, body = actually_deduct_and_create(payload)\n    IDEMPOTENCY_STORE[idem_key] = {"fingerprint": fp, "status": status, "body": body}\n    return status, body\n```',
    opts: [
      '库存被扣减了 2 次，返回新订单',
      '库存**只扣减 1 次**，请求2直接命中缓存分支返回与请求1一模一样的成功订单结果；且如果有人误拿 `k1` 传了不同商品参数则被拦截返回 `422`！',
      '请求2直接报错 500',
      '缓存里找不到 `k1`'
    ],
    answer: 'B',
    explanation: '这段精炼逻辑展示了完整幂等拦截器核心要素：1）存储请求体指纹防止同 Key 混用不同载荷；2）同 Key 同载荷重放直接短路返回原响应，零重复扣库；3）注：在真实多线程/多进程高并发下，前面还需用互斥锁或数据库 `INSERT ... ON CONFLICT` 保证“几乎同时到达的两条并发同 Key 请求”也只有一条能进入实际扣库存！',
    objective: '看懂 Idempotency-Key + Payload 指纹校验在代码层的具体实现逻辑',
    scenario: '为关键写操作接口（下单/支付/扣款）设计高可靠幂等保护。',
    interviewQuestion: '注意上面代码中如果请求1因为“商品临时校验格式错”返回了 `422` 或者因为“外部系统超时”返回了 `503`，哪些错误状态码应该存进幂等缓存直接重放，哪些瞬时网络失败错误不该锁死该 Key 应允许重试？',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-083', module: 'HTTP', topic: '路径参数', type: '代码阅读题', difficulty: '基础应用', studyDate: '12月28日',
    title: '诊断 Web 路由定义顺序引发的路径参数遮蔽静态路径 Bug',
    prompt: '在类似 FastAPI / Flask 的顺序路由框架中定义了以下两个路由，此时客户端请求 `GET /api/products/low-stock`（想看低库存预警报表），实际会命中哪个接口返回什么？\n```python\n@app.get("/api/products/{sku}")\ndef get_product(sku: str):\n    return {"sku": sku}  # 查找名为 "low-stock" 的商品 -> 404!\n\n@app.get("/api/products/low-stock")\ndef get_low_stock_report():\n    return {"items": [...]}\n```',
    opts: [
      '命中下面的 `get_low_stock_report` 返回报表',
      '命中上面的 `{sku}` 通配路径路由！把 `"low-stock"` 当成 `sku="low-stock"` 去查商品并误报 404！因为静态精确路由必须写在带参数通配路由的前面！',
      '框架启动时会直接报错拒绝运行',
      '两个路由同时执行'
    ],
    answer: 'B',
    explanation: '这是写 FastAPI/Express 路由几乎人人都踩过一次的顺序遮蔽坑！路由表按注册顺序自上而下匹配，`/products/{sku}` 会吞掉一切单个路径段，导致后面的 `/products/low-stock`、`/products/export` 永远走不到！固定规则：**静态具体路径永远注册在动态路径参数路由之前**。',
    objective: '牢记静态路由必须排在同前缀动态路径参数路由之前的经典规则',
    scenario: '在商品接口中同时提供 `/products/low-stock`、`/products/export` 与 `/products/{sku}`。',
    interviewQuestion: '类似地，在写 `/users/me`（获取当前登录用户自己）和 `/users/{user_id}`（按 ID 查某用户）时，谁必须写在前面？（`/users/me` 必须写在 `/users/{user_id}` 前面！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-084', module: 'HTTP', topic: 'Token', type: '代码阅读题', difficulty: '基础应用', studyDate: '12月28日',
    title: '解析 Authorization Bearer 请求头并防御大小写与空格格式异常',
    prompt: '阅读下面手写提取 Bearer Token 的辅助函数，当传入正常的 `"bearer  abc.def.ghi "`（小写 `bearer` 或中间多余空格）或缺失头时，这段代码哪里不够稳健，而哪一行又是正确亮点？\n```python\ndef extract_bearer_token(auth_header: str | None) -> str:\n    if not auth_header:\n        raise PermissionError("missing authorization header")\n    parts = auth_header.split(" ")\n    if len(parts) != 2 or parts[0].lower() != "bearer":\n        raise PermissionError("invalid authorization scheme")\n    return parts[1]\n```',
    opts: [
      '`parts[0].lower() != "bearer"` 正确兼容了协议方案名大小写不敏感；但 `split(" ")` 在首尾多空格或中间两空格时会出现空串导致 `len(parts) != 2` 误拒，改用 `auth_header.strip().split()`（无参 split）并检查 `parts[1]` 非空更稳妥',
      'Token 也应该一起 `.lower()` 转成小写！',
      '应该允许在没有 `Bearer` 前缀时直接返回整个字符串',
      '当缺少头时应该返回空字符串 `""` 而不是抛异常'
    ],
    answer: 'A',
    explanation: 'RFC 7235 规定认证方案名（`Bearer`/`Basic`）大小写不敏感，但后面紧跟的 **Token 字符串本身严格区分大小写（绝不能 `.lower()`！）**；用 `.strip().split()` 既能容忍意外前后空格，又能按任意连续空格精确拆出两段非空字符串。',
    objective: '掌握认证头部解析的健壮性与大小写敏感边界（Scheme 不敏感 vs Token 本体严格敏感）',
    scenario: '编写通用 API 鉴权前置校验工具函数。',
    interviewQuestion: '如果把上面 `parts[1]`（Token 本身）不小心也调用了 `.lower()`，对 JWT Base64URL 字符串和第三段签名会产生什么结果？（直接把大小写混合的 Payload 和签名全破坏掉，100% 验签失败！）',
    source: SOURCES.MDN_HTTP,
  },

  // === 编程题 (8) ===
  {
    id: 'HTTP-085', module: 'HTTP', topic: 'JWT', type: '编程题', difficulty: '基础应用', studyDate: '12月28日',
    title: '用 Python 标准库手写极简 HS256 JWT 签发与验签验证器（彻底看穿原理）',
    prompt: '不依赖第三方库，仅用 Python 标准库 `base64`、`json`、`hmac`、`hashlib`、`time`，实现极简 HS256 JWT 签发与验签的两个函数：1）`create_jwt(payload: dict, secret: str, expires_in_sec: int = 3600) -> str`：自动补上 `"iat"` 和 `"exp"`，Base64URL（无末尾 `=`）编码 Header 与 Payload 后，用 `HMAC-SHA256` 对 `"{h}.{p}"` 生成签名拼接返回三段式 JWT；2）`verify_jwt(token: str, secret: str) -> dict`：严格验证格式 3 段、头部 `alg == "HS256"`、用 `hmac.compare_digest` 恒定时间比对防时序攻击验签、并校验当前时间 `< exp`（过期抛 `ValueError`），最终返回解码后的 payload 字典。',
    answer: '见参考代码与验收标准',
    explanation: '亲手用 30 行标准库实现一遍 HS256 JWT，就能永久记住：1）前两段纯 Base64URL 明文；2）为什么绝对不能接受 Header 里自报 `alg="none"`；3）为什么要用 `hmac.compare_digest` 防止边信道时序攻击。',
    objective: '用纯标准库从底层彻悟 JWT 生成、签名、抗篡改与过期检验全流程',
    scenario: '彻底吃透现代 FastAPI / 微服务最核心的无状态鉴权令牌底层机制。',
    referenceCode: `import base64
import hashlib
import hmac
import json
import time

def _b64url_encode(data: bytes) -> str:
    return base64.urlsafe_b64encode(data).rstrip(b"=").decode("ascii")

def _b64url_decode(text: str) -> bytes:
    padded = text + "=" * (-len(text) % 4)
    return base64.urlsafe_b64decode(padded.encode("ascii"))

def create_jwt(payload: dict, secret: str, expires_in_sec: int = 3600) -> str:
    now = int(time.time())
    header = {"alg": "HS256", "typ": "JWT"}
    body = {**payload, "iat": now, "exp": now + expires_in_sec}
    h_b64 = _b64url_encode(json.dumps(header, separators=(",", ":")).encode("utf-8"))
    p_b64 = _b64url_encode(json.dumps(body, separators=(",", ":")).encode("utf-8"))
    signing_input = f"{h_b64}.{p_b64}".encode("ascii")
    sig = hmac.new(secret.encode("utf-8"), signing_input, hashlib.sha256).digest()
    return f"{h_b64}.{p_b64}.{_b64url_encode(sig)}"

def verify_jwt(token: str, secret: str, now_ts: int | None = None) -> dict:
    parts = token.split(".")
    if len(parts) != 3:
        raise ValueError("JWT 格式必须包含 3 段")
    h_b64, p_b64, s_b64 = parts
    try:
        header = json.loads(_b64url_decode(h_b64))
        payload = json.loads(_b64url_decode(p_b64))
    except Exception as exc:
        raise ValueError("JWT Base64/JSON 解析失败") from exc

    if header.get("alg") != "HS256":
        raise ValueError("不支持的签名算法（拒绝非 HS256 / none）")

    expected_sig = hmac.new(
        secret.encode("utf-8"),
        f"{h_b64}.{p_b64}".encode("ascii"),
        hashlib.sha256,
    ).digest()
    expected_b64 = _b64url_encode(expected_sig)
    if not hmac.compare_digest(s_b64, expected_b64):
        raise ValueError("JWT 签名无效，可能被篡改")

    current = int(time.time()) if now_ts is None else now_ts
    if not isinstance(payload.get("exp"), (int, float)) or current >= payload["exp"]:
        raise ValueError("JWT 已过期")
    return payload`,
    interviewQuestion: '为什么验签比对两个字符串签名时不直接写 `s_b64 != expected_b64`，而要专门调用标准库 `hmac.compare_digest`？（普通 `==` 从第一个不匹配字节就提前返回，容易遭微秒级耗时差异的“时序侧信道攻击”；`compare_digest` 恒定时间对比！）',
    source: SOURCES.MDN_HTTP,
    codingSpec: {
      inputReq: '实现 create_jwt 与 verify_jwt，支持传入测试用 now_ts 检验过期',
      outputReq: '正常签发与验签通过；篡改 Payload 任意一字符、改 alg="none"、用错 secret 或超时均抛 ValueError',
      constraints: '使用 Base64URL 去末尾 =；严格强制 header["alg"] == "HS256"；用 hmac.compare_digest',
      example: 'tok = create_jwt({"sub": "u1"}, "sec", 60); verify_jwt(tok, "sec")["sub"] == "u1"',
      testCases: [
        { input: '把 tok 中间一段任一字母替换后验签', expected: '抛出 ValueError("JWT 签名无效...")' },
        { input: '传入 now_ts = exp + 1 模拟过期', expected: '抛出 ValueError("JWT 已过期")' },
        { input: '构造 header={"alg":"none"} 无签名 Token', expected: '被拒绝抛出 ValueError' }
      ],
      acceptanceCriteria: [
        '正确实现无 padding 的 urlsafe base64 编解码',
        '阻止 alg=none 等算法降级攻击',
        '使用 hmac.compare_digest 与 exp 强制校验'
      ],
      approach: '分别实现无填充 Base64URL 辅助函数与 HMAC-SHA256 签名，验证阶段先查 3 段结构 -> 白名单查 alg -> 恒定时间比对签名 -> 查 exp。'
    }
  },
  {
    id: 'HTTP-086', module: 'HTTP', topic: 'Session', type: '编程题', difficulty: '基础应用', studyDate: '12月28日',
    title: '实现带过期与主动注销（防会话固定轮换）的内存 Session 管理器',
    prompt: '编写 `SessionManager(ttl_seconds: int = 1800)` 类模拟服务端 Session 存储（含支持注入当前时间戳函数以便单元测试）：1）`create_session(user_id: str, role: str) -> str`：使用安全随机生成器 `secrets.token_urlsafe(32)` 生成高熵不可预测 `session_id` 并存储过期时间；2）`get_session(session_id: str) -> dict | None`：不存在或已过期自动清理返回 `None`；3）`rotate_session(old_sid: str) -> str | None`：用于权限变更/登录轮换，原子销毁旧 ID 签发新 ID 继承数据防会话固定攻击；4）`revoke_session(session_id: str) -> bool`：退出登录立即销毁会话。',
    answer: '见参考代码与验收标准',
    explanation: '绝不用自增整数 `1, 2, 3` 或普通非密码学 `random` 模块做 `session_id`，必须使用标准库 `secrets.token_urlsafe(32)` 提供密码学安全不可预测随机数！',
    objective: '掌握安全随机 Session ID 生成、TTL 懒清理、会话轮换与主动注销设计',
    scenario: '深刻理解服务端 Session 状态管理器的内部实现与安全属性。',
    referenceCode: `import secrets
import time
from typing import Callable

class SessionManager:
    def __init__(
        self,
        ttl_seconds: int = 1800,
        clock: Callable[[], float] = time.time,
    ) -> None:
        self.ttl_seconds = ttl_seconds
        self._clock = clock
        self._store: dict[str, dict] = {}

    def create_session(self, user_id: str, role: str = "user") -> str:
        sid = secrets.token_urlsafe(32)
        self._store[sid] = {
            "user_id": user_id,
            "role": role,
            "expires_at": self._clock() + self.ttl_seconds,
        }
        return sid

    def get_session(self, session_id: str) -> dict | None:
        record = self._store.get(session_id)
        if record is None:
            return None
        if self._clock() >= record["expires_at"]:
            self._store.pop(session_id, None)
            return None
        return {"user_id": record["user_id"], "role": record["role"]}

    def rotate_session(self, old_sid: str) -> str | None:
        existing = self.get_session(old_sid)
        if existing is None:
            return None
        self._store.pop(old_sid, None)
        return self.create_session(existing["user_id"], existing["role"])

    def revoke_session(self, session_id: str) -> bool:
        return self._store.pop(session_id, None) is not None`,
    interviewQuestion: '为什么绝对禁止用 Python 的 `random.randint()` 或 `uuid1()`（含 MAC 地址与时间戳可预测）生成 `session_id`，而要用 `secrets.token_urlsafe(32)`？',
    source: SOURCES.PY_DOCS,
    codingSpec: {
      inputReq: '创建、查询、轮换、过期和主动销毁会话操作',
      outputReq: '密码学安全随机 sid；过期与撤销立即失效返回 None；轮换后旧 sid 失效新 sid 继承 user_id/role',
      constraints: '必须用 secrets 模块；支持注入测试用 clock 函数免 sleep',
      example: 'sid = sm.create_session("u1", "admin"); new_sid = sm.rotate_session(sid); sm.get_session(sid) is None',
      testCases: [
        { input: 'clock 推进超过 ttl_seconds 后调用 get_session', expected: '返回 None 且从 _store 清理' },
        { input: 'rotate_session 后分别查询 old_sid 和 new_sid', expected: 'old_sid 为 None，new_sid 返回完整用户角色' },
        { input: 'revoke_session(new_sid) 后再查', expected: '返回 True 且再查为 None' }
      ],
      acceptanceCriteria: [
        '使用 secrets.token_urlsafe(32)',
        'clock 依赖注入可秒测过期行为',
        'rotate_session 正确销毁旧 sid'
      ],
      approach: '用 dict 模拟 Redis KV 存储，读时检查 expires_at 惰性淘汰，轮换时先取再删旧并新建。'
    }
  },
  {
    id: 'HTTP-087', module: 'HTTP', topic: 'Cookie', type: '编程题', difficulty: '基础应用', studyDate: '12月28日',
    title: '编写安全合规的 Set-Cookie 响应头字符串生成器',
    prompt: '编写函数 `build_set_cookie_header(name: str, value: str, *, max_age: int | None = None, path: str = "/", domain: str | None = None, secure: bool = True, http_only: bool = True, same_site: str = "Lax") -> str`：1）校验 `name`/`value` 不含非法控制字符、分号或换行（防 HTTP 响应头注入 CRLF Injection！）；2）校验 `same_site` 仅限 `"Strict"`, `"Lax"`, `"None"`；若 `same_site == "None"` 而 `secure` 为 `False`，直接抛出 `ValueError`（因为现代浏览器拒绝非 Secure 的 SameSite=None）；3）按标准格式输出 `"sid=abc; Path=/; Max-Age=1800; HttpOnly; Secure; SameSite=Lax"`。',
    answer: '见参考代码与验收标准',
    explanation: '同时编码了真实浏览器标准约束（`SameSite=None` 必配 `Secure`）与防响应头换行注入安全校验！',
    objective: '通过代码落地 Cookie 属性语法规则及 CRLF Header 注入防范',
    scenario: '生成安全的 Set-Cookie 响应头或审查框架 Cookie 构造逻辑。',
    referenceCode: `def build_set_cookie_header(
    name: str,
    value: str,
    *,
    max_age: int | None = None,
    path: str = "/",
    domain: str | None = None,
    secure: bool = True,
    http_only: bool = True,
    same_site: str = "Lax",
) -> str:
    for field_val in (name, value):
        if not field_val or any(ch in field_val for ch in (";", "\r", "\n")):
            raise ValueError("Cookie 名称或值不能为空或包含分号/换行控制字符")

    normalized_ss = same_site.capitalize()
    if normalized_ss not in {"Strict", "Lax", "None"}:
        raise ValueError("same_site 仅支持 Strict / Lax / None")
    if normalized_ss == "None" and not secure:
        raise ValueError("SameSite=None 必须同时启用 Secure=True")

    parts = [f"{name}={value}", f"Path={path}"]
    if domain:
        parts.append(f"Domain={domain}")
    if max_age is not None:
        if max_age < 0:
            raise ValueError("max_age 不能为负数")
        parts.append(f"Max-Age={max_age}")
    if http_only:
        parts.append("HttpOnly")
    if secure:
        parts.append("Secure")
    parts.append(f"SameSite={normalized_ss}")
    return "; ".join(parts)`,
    interviewQuestion: '如果要立即**命令浏览器删除**之前发过的一个 Cookie，在服务端发送的 `Set-Cookie` 里应该把 `Max-Age` 设成几？（`Max-Age=0` 且 `Path` / `Domain` 必须与当初下发时一致！）',
    source: SOURCES.MDN_HTTP,
    codingSpec: {
      inputReq: 'Cookie 名值与可选安全属性关键字参数',
      outputReq: '合规的 Set-Cookie 头字符串；违背 CRLF 注入检查或 SameSite=None 无 Secure 抛 ValueError',
      constraints: '默认启用 HttpOnly 与 Secure；拦截 ; / \\r / \\n 字符',
      example: 'build_set_cookie_header("sid", "xyz", max_age=3600) -> "sid=xyz; Path=/; Max-Age=3600; HttpOnly; Secure; SameSite=Lax"',
      testCases: [
        { input: 'same_site="None", secure=False', expected: '抛出 ValueError' },
        { input: 'value="abc\\r\\nSet-Cookie: evil=1"', expected: '抛出 ValueError 防御响应头注入' }
      ],
      acceptanceCriteria: [
        '拦截 CRLF 换行与分号注入',
        '强制 SameSite=None 搭配 Secure=True',
        '属性拼接规范分号空格分隔'
      ],
      approach: '先后校验安全边界（控制符、SameSite/Secure 联动、非负 Max-Age），再按规范顺序组装属性列表。'
    }
  },
  {
    id: 'HTTP-088', module: 'HTTP', topic: '幂等性', type: '编程题', difficulty: '进阶应用', studyDate: '12月28日',
    title: '实现带锁态（IN_PROGRESS）与指纹校验的订单接口幂等管理器',
    prompt: '编写 `IdempotencyManager` 类防止高并发与弱网重试重复下单：1）`begin(key: str, payload: dict) -> dict`：若未见过该 `key`，标记为 `IN_PROGRESS` 并保存规范化请求体 SHA-256 指纹返回 `{"action": "EXECUTE"}`；若已处于 `IN_PROGRESS`（并发同 Key 重入），返回 `{"action": "CONFLICT", "status": 409}`；若已 `COMPLETED`，先比对指纹——指纹不同返回 `{"action": "CONFLICT", "status": 422}`，指纹相同返回 `{"action": "REPLAY", "status": ..., "body": ...}`；2）`complete(key: str, status: int, body: dict)` 保存结果；3）`abort(key: str)` 允许内部瞬时崩掉时释放占坑。',
    answer: '见参考代码与验收标准',
    explanation: '计算请求指纹时先用 `json.dumps(payload, sort_keys=True)` 规范键序再取 SHA-256，避免相同内容因键顺序不同误判差异；完整覆盖并发锁态、重放与参数篡改冲突！',
    objective: '实现生产级别的 Idempotency-Key 完整状态机（未见/进行中/已完成重放/异常释放）',
    scenario: '为未来 `POST /api/orders` 下单核心链路保驾护航。',
    referenceCode: `import hashlib
import json

class IdempotencyManager:
    def __init__(self) -> None:
        self._records: dict[str, dict] = {}

    @staticmethod
    def _fingerprint(payload: dict) -> str:
        canonical = json.dumps(payload, sort_keys=True, separators=(",", ":"), ensure_ascii=False)
        return hashlib.sha256(canonical.encode("utf-8")).hexdigest()

    def begin(self, key: str, payload: dict) -> dict:
        if not key or not key.strip():
            raise ValueError("Idempotency-Key 不能为空")
        fp = self._fingerprint(payload)
        existing = self._records.get(key)
        if existing is None:
            self._records[key] = {"state": "IN_PROGRESS", "fp": fp}
            return {"action": "EXECUTE"}
        if existing["fp"] != fp:
            return {"action": "CONFLICT", "status": 422, "error": "同幂等键不允许更换请求参数"}
        if existing["state"] == "IN_PROGRESS":
            return {"action": "CONFLICT", "status": 409, "error": "相同请求正在处理中，请勿并发重发"}
        return {"action": "REPLAY", "status": existing["status"], "body": existing["body"]}

    def complete(self, key: str, status: int, body: dict) -> None:
        rec = self._records.get(key)
        if rec is None:
            raise KeyError(key)
        rec["state"] = "COMPLETED"
        rec["status"] = status
        rec["body"] = body

    def abort(self, key: str) -> None:
        rec = self._records.get(key)
        if rec and rec["state"] == "IN_PROGRESS":
            self._records.pop(key, None)`,
    interviewQuestion: '注意 `_fingerprint` 里特意传了 `sort_keys=True`——如果客户端两次发来的 JSON 内容一模一样只是 `{"a":1,"b":2}` 和 `{"b":2,"a":1}` 键顺序换了，不加 `sort_keys=True` 会发生什么误判？',
    source: SOURCES.MDN_HTTP,
    codingSpec: {
      inputReq: '调用 begin / complete / abort 模拟首请求、并发重入、完成重放及同 Key 改参数',
      outputReq: '准确返回 EXECUTE / REPLAY / 409 CONFLICT / 422 CONFLICT 指令',
      constraints: '使用 sort_keys=True + sha256 计算请求指纹；IN_PROGRESS 重入返回 409；abort 仅清理未完成占坑',
      example: 'begin("k1", {"b":2,"a":1}) -> complete -> begin("k1", {"a":1,"b":2}) -> REPLAY',
      testCases: [
        { input: '首次 begin 未 complete 时第二次同参数 begin', expected: 'action="CONFLICT", status=409' },
        { input: 'complete 后用不同 payload 再 begin 同 key', expected: 'action="CONFLICT", status=422' },
        { input: 'begin 后意外故障调用 abort("k1")，再重新 begin("k1")', expected: '重新返回 EXECUTE 允许重试' }
      ],
      acceptanceCriteria: [
        '规范化排序序列化计算指纹不受字段顺序影响',
        '清晰区分 409 并发处理中 vs 422 参数篡改',
        '支持异常时 abort 释放幂等键'
      ],
      approach: '使用状态字典维护 IN_PROGRESS 与 COMPLETED 状态，结合 sort_keys SHA-256 指纹校验实现完整幂等状态机。'
    }
  },
  {
    id: 'HTTP-089', module: 'HTTP', topic: '身份认证', type: '编程题', difficulty: '基础应用', studyDate: '12月28日',
    title: '实现带越权防线（RBAC + 资源归属检查）的订单访问授权函数',
    prompt: '编写资源授权检查函数 `authorize_order_access(current_user: dict, order: dict, action: str) -> None`：`current_user` 含 `id` 和 `role`（`"admin"` | `"staff"` | `"customer"`）；`order` 含 `owner_id`；`action` 仅允许 `"read"` / `"cancel"` / `"ship"`。规则：1）`"admin"` 拥有所有操作权限；2）`"ship"`（仓库发货）仅限 `"admin"` 或 `"staff"`，普通 `"customer"` 无权操作；3）`"read"` 和 `"cancel"` 允许 `"customer"` 操作**自己名下**的订单（`order["owner_id"] == current_user["id"]`），越权访问他人订单一律抛出 `PermissionError`（对应 HTTP 403）。',
    answer: '见参考代码与验收标准',
    explanation: '将 RBAC 角色权限与基于资源归属的对象级授权（防 IDOR）收拢到统一可单测函数，避免散落在各个路由里漏写引发越权事故。',
    objective: '编写清晰的 RBAC + 资源所有权（Owner Check）统一授权守卫',
    scenario: '防止普通买家访问或取消别人的库存订单，同时放行仓管与管理员合理操作。',
    referenceCode: `ALLOWED_ACTIONS = {"read", "cancel", "ship"}

def authorize_order_access(current_user: dict, order: dict, action: str) -> None:
    if action not in ALLOWED_ACTIONS:
        raise ValueError(f"未知操作: {action}")
    role = current_user.get("role")
    if role == "admin":
        return
    if action == "ship":
        if role == "staff":
            return
        raise PermissionError("仅管理员或仓管员工可执行发货")
    if role == "staff" and action == "read":
        return
    if order.get("owner_id") == current_user.get("id"):
        return
    raise PermissionError("无权访问或操作他人订单")`,
    interviewQuestion: '注意到对于 `staff`（普通仓管员），函数放行了 `ship` 发货和 `read` 查单，但禁止了随意 `cancel` 别人订单——这种“只给完成工作所需的最小能力”遵循了什么安全设计原则？（最小权限原则 Least Privilege！）',
    source: SOURCES.MDN_HTTP,
    codingSpec: {
      inputReq: 'current_user, order 与 action ("read" / "cancel" / "ship")',
      outputReq: '授权通过返回 None；越权抛出 PermissionError；未知 action 抛 ValueError',
      constraints: '严格防御水平越权（他人订单）与垂直越权（客户尝试 ship）',
      example: 'customer u1 读 u2 的订单 -> 抛出 PermissionError',
      testCases: [
        { input: 'customer u1 cancel 自己的订单', expected: '放行返回 None' },
        { input: 'customer u1 ship 自己的订单', expected: '抛出 PermissionError（垂直越权）' },
        { input: 'customer u1 read u2 订单', expected: '抛出 PermissionError（水平越权 IDOR）' }
      ],
      acceptanceCriteria: [
        '同时覆盖垂直越权（角色）与水平越权（资源归属）',
        '未知动作默认拒绝抛 ValueError',
        '遵循最小权限原则'
      ],
      approach: '先校验合法动作集合，按 admin 全通行 -> 发货限职员 -> 自有订单放行 -> 默认拒绝 Fail-Closed 模式编写。'
    }
  },
  {
    id: 'HTTP-090', module: 'HTTP', topic: 'REST API', type: '编程题', difficulty: '基础应用', studyDate: '12月28日',
    title: '为 Inventory_Manager_test 设计并校验商品批量 API 载荷校验器（模拟服务端入口）',
    prompt: '在没有使用 Pydantic 的纯 Python 环境下，编写一个接近 FastAPI 风格的服务端入参校验函数 `validate_create_product_body(body: Any) -> tuple[int, dict]`：1）若 `body` 不是 `dict`，返回 `(400, {"error": "INVALID_JSON_OBJECT"})`；2）校验必填字段 `sku`（去空非空转大写，匹配 `^[A-Z0-9_-]{2,20}$`）、`name`（非空 1~100 字）、`price`（非 bool 数字且 `0 < price <= 1_000_000`）、`stock`（可选默认 `0`，必须是非 bool 非负整数）；3）如存在校验错误，收集全部错误字段列表 `details=[{"field": ..., "msg": ...}]` 返回 `(422, {"error": "VALIDATION_ERROR", "details": details})`；4）全部通过返回 `(200, 清洗后的标准字典)`（注意自动忽略额外未知危险字段如 `is_admin`！）。',
    answer: '见参考代码与验收标准',
    explanation: '展示 FastAPI `422` 错误详情数组格式、严格白名单提取清洗字段（防 Mass Assignment 批量赋值越权注入！）以及一次性报出所有错字段的良好开发者体验。',
    objective: '亲手写出服务端 API 入口层结构校验、Mass Assignment 白名单过滤与 422 详情格式化',
    scenario: '为未来接入 FastAPI Pydantic 前提前练熟服务端 API 入参防线思维。',
    referenceCode: `import math
import re
from typing import Any

SKU_PATTERN = re.compile(r"^[A-Z0-9_-]{2,20}$")

def validate_create_product_body(body: Any) -> tuple[int, dict]:
    if not isinstance(body, dict):
        return 400, {"error": "INVALID_JSON_OBJECT", "message": "请求体必须为 JSON 对象"}

    details: list[dict[str, str]] = []
    cleaned: dict[str, Any] = {}

    raw_sku = body.get("sku")
    if not isinstance(raw_sku, str) or not SKU_PATTERN.fullmatch(raw_sku.strip().upper()):
        details.append({"field": "sku", "msg": "SKU 必须为 2~20 位字母、数字、下划线或短横线"})
    else:
        cleaned["sku"] = raw_sku.strip().upper()

    raw_name = body.get("name")
    if not isinstance(raw_name, str) or not (1 <= len(raw_name.strip()) <= 100):
        details.append({"field": "name", "msg": "name 必须为 1~100 个字符的非空字符串"})
    else:
        cleaned["name"] = " ".join(raw_name.split())

    raw_price = body.get("price")
    if (
        isinstance(raw_price, bool)
        or not isinstance(raw_price, (int, float))
        or not math.isfinite(raw_price)
        or not (0 < raw_price <= 1_000_000)
    ):
        details.append({"field": "price", "msg": "price 必须为 (0, 1000000] 之间的有限数字"})
    else:
        cleaned["price"] = round(float(raw_price), 2)

    raw_stock = body.get("stock", 0)
    if isinstance(raw_stock, bool) or not isinstance(raw_stock, int) or raw_stock < 0:
        details.append({"field": "stock", "msg": "stock 必须为非负整数"})
    else:
        cleaned["stock"] = raw_stock

    if details:
        return 422, {"error": "VALIDATION_ERROR", "details": details}
    return 200, cleaned`,
    interviewQuestion: '刚刚刻意忽略了请求体里夹带的未知字段（例如黑客多传的 `"is_verified": true`），你知道这在 Web 安全上防的是什么漏洞吗？（Mass Assignment 批量赋值注入漏洞！）',
    source: SOURCES.MDN_HTTP,
    codingSpec: {
      inputReq: '任意客户端提交反序列化对象 body',
      outputReq: '非字典返回 400；字段错误汇总全部字段细节返回 422；合法返回 200 与白名单清洗字典',
      constraints: '一次返回全部错误字段不中断；防御 bool/NaN/inf；丢弃未声明额外字段',
      example: '{"sku": "!", "price": -5} -> (422, {"error":"VALIDATION_ERROR","details":[sku错误, price错误]})',
      testCases: [
        { input: 'body = [1, 2, 3]', expected: '状态码 400' },
        { input: 'body = {"sku": "!", "name": "", "price": True}', expected: '422 且 details 同时包含 sku、name、price 3 条报错' },
        { input: 'body 合法但额外混入 {"role": "admin"}', expected: '200 且输出字典中不含 "role"' }
      ],
      acceptanceCriteria: [
        '区分 400 结构错误与 422 字段规则错误',
        '收集全部字段错因而非只报第一个',
        '严格白名单抽取防未知字段注入'
      ],
      approach: '先验证顶级为 dict，再分字段独立检验追加 errors 列表并只往 cleaned 写入已知白名单键。'
    }
  },
  {
    id: 'HTTP-091', module: 'HTTP', topic: 'Token', type: '编程题', difficulty: '基础应用', studyDate: '12月28日',
    title: '实现高安全 API Key 签发与哈希验证器（防明文落库泄露）',
    prompt: '在企业对外开放 API 平台时，数据库里绝不存明文 API Key。请编写一对函数：1）`generate_api_key(prefix: str = "inv_live_") -> tuple[str, str]`：用 `secrets.token_hex(24)` 生成明文 Key（形如 `inv_live_...`，仅在刚生成时展示一次给用户），并用 `hashlib.sha256` 计算出服务端存储用的 `key_hash` 返回 `(raw_key, key_hash)`；2）`verify_api_key(raw_key: str, stored_hashes: set[str]) -> bool`：校验前缀合法性，将传入明文同样 SHA-256 哈希后通过 `hmac.compare_digest` 恒定时间对比是否匹配已存哈希。',
    answer: '见参考代码与验收标准',
    explanation: '由于随机 24 字节（192 bit 熵）高熵 API Key 不可暴破，服务端存储单向 SHA-256 哈希即可彻底防止哪怕数据库被脱库时客户 API Key 全盘沦陷（和用户短密码需要加盐慢哈希 bcrypt/argon2 有微妙工程区分！）。',
    objective: '掌握高熵 API Key 生成、仅显示一次、哈希落库与恒定时间校验最佳实践',
    scenario: '为合作系统调用 `Inventory_Manager_test` API 设计服务间 API Key 认证模块。',
    referenceCode: `import hashlib
import hmac
import secrets

def generate_api_key(prefix: str = "inv_live_") -> tuple[str, str]:
    raw_key = f"{prefix}{secrets.token_hex(24)}"
    key_hash = hashlib.sha256(raw_key.encode("utf-8")).hexdigest()
    return raw_key, key_hash

def verify_api_key(raw_key: str, stored_hashes: set[str], prefix: str = "inv_live_") -> bool:
    if not raw_key or not raw_key.startswith(prefix):
        return False
    candidate_hash = hashlib.sha256(raw_key.encode("utf-8")).hexdigest()
    matched = False
    for stored in stored_hashes:
        if hmac.compare_digest(candidate_hash, stored):
            matched = True
    return matched`,
    interviewQuestion: '为什么对 192 bit 高熵随机 API Key 用快速的 `SHA-256` 就足够安全，而对人类自己起的普通登录密码（如 `"123456"`）**绝不能**只用 SHA-256 而必须用 `bcrypt` / `argon2id`？（高熵随机 Key 无法彩虹表暴力枚举且每次接口请求都要验不能慢；人类弱口令极易字典爆破，必须用刻意加盐慢哈希！）',
    source: SOURCES.PY_DOCS,
    codingSpec: {
      inputReq: '生成并返回 (明文Key, 存库Hash)，再验证候选明文 Key',
      outputReq: '明文含前缀不存库，哈希匹配验证返回 True，错前缀或错值返回 False',
      constraints: '使用 secrets.token_hex 与 hmac.compare_digest；不存明文进 stored_hashes',
      example: 'raw, h = generate_api_key(); verify_api_key(raw, {h}) -> True',
      testCases: [
        { input: 'verify_api_key(raw, {h})', expected: 'True 且 raw != h' },
        { input: 'verify_api_key("wrong_prefix_123", {h})', expected: 'False' }
      ],
      acceptanceCriteria: [
        '明文 Key 高熵且带可识别前缀方便 GitHub Secret Scanning 扫描保护',
        '存储端仅保留 SHA-256 digest',
        '使用 hmac.compare_digest 比对'
      ],
      approach: 'prefix + secrets.token_hex 生成可识别高熵密钥，SHA-256 转十六进制存库并用 compare_digest 遍历验证。'
    }
  },
  {
    id: 'HTTP-092', module: 'HTTP', topic: '路径参数', type: '编程题', difficulty: '基础应用', studyDate: '12月28日',
    title: '实现 REST 分页查询与白名单排序参数安全解析器（防 SQL/字段注入）',
    prompt: '客户端访问 `GET /api/products?page=2&page_size=20&sort=-price`（负号表示降序）。请编写 `parse_list_query(query: dict[str, str]) -> dict` 解析并严格校验：1）`page` 默认 `1`（必须正整数 `>= 1`）；2）`page_size` 默认 `20`（允许范围 `1..100`）；3）`sort` 允许白名单字段仅限 `{"sku", "price", "stock", "created_at"}`（可选前导 `-` 表示降序），若客户端传了非法恶意排序字段（如 `sort=password; DROP TABLE`），立即抛出 `ValueError`！返回 `{"page": int, "page_size": int, "sort_field": str, "descending": bool}`。',
    answer: '见参考代码与验收标准',
    explanation: '在未来写 SQL `ORDER BY {col}` 时无法用 SQL 参数占位符绑定列名！所以**在 HTTP Query 参数解析层就用严格白名单集合拦截 `sort_field`**，是防止 `ORDER BY` SQL 注入的唯一治本正道！',
    objective: '掌握列表接口分页默认值、上限封顶（防一次查 100 万行打死内存）以及白名单防排序注入',
    scenario: '规范所有集合查询接口 Query 参数校验模板。',
    referenceCode: `ALLOWED_SORT_FIELDS = {"sku", "price", "stock", "created_at"}

def parse_list_query(query: dict[str, str]) -> dict:
    raw_page = query.get("page", "1")
    raw_size = query.get("page_size", "20")
    try:
        page = int(raw_page)
        page_size = int(raw_size)
    except (TypeError, ValueError) as exc:
        raise ValueError("page 与 page_size 必须为整数") from exc

    if page < 1:
        raise ValueError("page 必须 >= 1")
    if not (1 <= page_size <= 100):
        raise ValueError("page_size 必须在 1..100 之间")

    raw_sort = query.get("sort", "sku").strip()
    descending = raw_sort.startswith("-")
    sort_field = raw_sort[1:] if descending else raw_sort
    if sort_field not in ALLOWED_SORT_FIELDS:
        raise ValueError(f"不支持的排序字段: {sort_field!r}")

    return {
        "page": page,
        "page_size": page_size,
        "sort_field": sort_field,
        "descending": descending,
    }`,
    interviewQuestion: '为什么要强行限制 `page_size <= 100`？如果不设上限，恶意脚本传一句 `GET /api/products?page_size=10000000` 会把后端和数据库怎样？（一次性序列化千万条数据直接触发内存 OOM 崩溃或拖死数据库！）',
    source: SOURCES.MDN_HTTP,
    codingSpec: {
      inputReq: 'Query 字符串字典 query（含默认缺省、合法负号降序及恶意注入字段）',
      outputReq: '解析后的标准字典或 ValueError',
      constraints: 'page>=1, 1<=page_size<=100, sort_field 严格匹配白名单',
      example: 'parse_list_query({"sort": "-price"}) -> {"page":1,"page_size":20,"sort_field":"price","descending":True}',
      testCases: [
        { input: '{"page_size": "5000"}', expected: '抛出 ValueError' },
        { input: '{"sort": "id; DROP TABLE products"}', expected: '抛出 ValueError 被白名单拦截' },
        { input: '{}（空参数）', expected: 'page=1, page_size=20, sort_field="sku", descending=False' }
      ],
      acceptanceCriteria: [
        '设定合理的 page_size 上限 100',
        '白名单严格验证排序列名',
        '支持 -field 降序语法解析'
      ],
      approach: '先后解析整数校验上下界，拆解前导 - 号并用集合白名单过滤 sort_field。'
    }
  },

  // === 场景分析题 (5) ===
  {
    id: 'HTTP-093', module: 'HTTP', topic: 'JWT', type: '场景分析题', difficulty: '基础应用', studyDate: '12月28日',
    title: '场景分析：开发者误把用户隐私塞进 JWT Payload 又放进 URL 参数，出了什么双重安全事故？',
    prompt: '某新手写了一套登录跳转：签发 JWT 时把用户的 `{"email": "...", "phone": "138...", "role": "admin", "secret_note": "..."}` 全塞进了 Payload；然后登录成功跳转到控制台时又直接写成了 `https://app.example.com/dashboard?token=eyJhbGci...`。请指明这里面的安全问题并给出彻底整改方案。',
    answer: '踩中两大高危误区：1）JWT Payload 仅仅是 Base64URL 编码而非加密，任何看到 Token 的人或前端插件都能直接读出用户手机号与内部备注；2）把认证 Token 放在 URL Query 参数里会导致浏览器历史、网关日志和第三方外链 `Referer` 全盘泄露该有效管理员令牌！',
    explanation: '整改措施：1）最小化 JWT Claims：Payload 只放不透明用户主键 `sub`（如 UUID 或用户 ID）、必要短权限标识和 `exp`/`iat`/`jti`，绝不放隐私和内部备注；2）传递通道绝不放 URL Query：前端通过 `Authorization: Bearer <token>` Header 传递，或由服务端用 `HttpOnly + Secure + SameSite=Lax` Cookie 下发携带。',
    objective: '全面堵住 JWT 信息泄露与 URL 令牌泄露双重常见事故',
    scenario: '设计安全合规的登录回调与后续 API 鉴权架构。',
    interviewQuestion: '如果遇到 WebSocket 握手或文件下载链接 `<a href="/export?...">` 确实不方便直接塞自定义 `Authorization` Header，工程上怎么避免把长效主 Token 裸放进 URL？（可采用同域 `HttpOnly` Cookie，或先发一次 POST 请求换取一个 10 秒内即用即焚的一次性短效下载/Ticket 凭证！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-094', module: 'HTTP', topic: 'Session', type: '场景分析题', difficulty: '进阶应用', studyDate: '12月28日',
    title: '场景分析：为什么多台 FastAPI 服务器部署时，把用户登录 Session 存在 Python 全局字典里会随机掉线？',
    prompt: '个人项目在本地只起 1 个进程时，用全局字典 `SESSIONS = {}` 存登录态稳稳当当；可是一旦上线用 Nginx 挂了两台后端机器（或者 Gunicorn/Uvicorn `--workers 4` 多进程运行），用户刚登录完刷新一下页面就莫名其妙提示 `401 未登录`，再刷新一次竟然又登上了！请分析原因及解决方案。',
    answer: '多进程/多实例之间内存空间完全物理隔离！登录请求打到了进程 A（`SESSIONS` 存入了进程 A 内存），下一秒刷新请求被负载均衡派发到了进程 B（进程 B 的 `SESSIONS` 字典里空空如也），立即触发随机 401！',
    explanation: '两种工业级解法：1）**外置集中式状态存储**：把 Session 数据从单机进程内存搬到共享的 **Redis** 中（所有 worker/服务器共同读写同一份 Redis，同时享受到期自动淘汰和极快内存速度——这也是为什么 45% 招聘 JD 都在考 Redis！）；2）**无状态验签令牌（JWT）**：每台服务器只需共享同一份验证公钥/Secret，各自独立 CPU 验签无需查共享内存即可认出用户身份（涉及提前吊销时再辅以 Redis 黑名单）。',
    objective: '理解为什么生产环境几乎绝不将会话状态留在单机 Python 进程内存中',
    scenario: '串联起 HTTP 无状态特性、多进程扩展与 Redis/JWT 选型的核心工程原因。',
    interviewQuestion: '如果暂时不想引入 Redis 只想测试多进程，但还想坚持用 Session，把 Session 存进共享的 PostgreSQL 数据库可行吗，和 Redis 相比主要差在哪里？（可行，只是每次请求都要查一次盘数据库延迟和压力较高，因此高并发读首选内存型 Redis）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-095', module: 'HTTP', topic: '幂等性', type: '场景分析题', difficulty: '基础应用', studyDate: '12月28日',
    title: '场景分析：用户连点两次下单或弱网重传导致同一个商品被扣了两次库存！',
    prompt: '仓库商品 `P001` 只剩 5 个，用户在手机地铁里弱网点击“购买 3 个”。第一次请求发出去了其实后端已经收到扣减成功变成了 2 个并生成了订单，但返回 `201` 响应的包在半路地铁进隧道丢了；前端提示网络超时，用户紧接着又点了一次“确认购买 3 个”——后端报错 `库存不足`（或如果原本有 10 个就直接扣成了 4 个发了双倍货！）。怎么在架构上根治这个问题？',
    answer: '前端“下单页面初始化时就预先生成一个唯一的 `order_token / Idempotency-Key`（而非点击时临时随手生成不同的）”，并由后端对同一个 Key 实行严格原子幂等保护。',
    explanation: '关键细节剖析：很多团队误以为“每次发 POST 请求临时调一次 `uuid4()` 当 `Idempotency-Key`”就行了——不对！**如果是网络超时后重发或者用户在同一个确认下单页重试，必须继续沿用同一个意图 Key**（直到用户明确返回购物车新建另一笔下单意图才刷新新 Key）！后端在数据库事务或原子锁下处理首请求并留存 Key 记录结果；第二次同 Key 到达时后端直接返回第一笔已经创建好的成功订单，既不报错库存不足、也绝不多扣一分库存！',
    objective: '透彻理解 Idempotency-Key 的生命周期起点（下单页意图生成时）与弱网重放无感体验',
    scenario: '设计抗弱网抖动的订单与库存扣减系统。',
    interviewQuestion: '如果后端保存 `Idempotency-Key` 的缓存记录在 24 小时后自动过期清理了，超过 24 小时后客户端还会不小心拿旧 Key 重发吗？怎么限制 Key 的有效期窗口？',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-096', module: 'HTTP', topic: 'Cookie', type: '场景分析题', difficulty: '基础应用', studyDate: '12月28日',
    title: '场景分析：为什么普通网站即使没有 XSS 泄露密码，也要防 CSRF（跨站请求伪造）？',
    prompt: '假设你的库存管理后台用 Cookie（且还没加 `SameSite` 属性，也没有 CSRF Token）来保持登录。管理员小王在 Chrome 登录了后台，然后没关标签页又顺手打开了一个恶意网页。该网页上仅仅藏了一段自动提交隐形表单指向 `POST https://admin.yourshop.com/api/products/P1/delete`。请说明为什么恶意网页**根本不知道小王的 Cookie 是什么**，却依然能成功删掉商品？如何防御？',
    answer: '因为浏览器机制规定：只要请求目标域名匹配，浏览器就会**自动把小王电脑上保存的该站认证 Cookie 随跨站请求一起带上**！恶意页面不需要“读出”Cookie，只需“借花献佛诱导浏览器发请求”。',
    explanation: '三大有效防御手段：1）给会话 Cookie 设置 **`SameSite=Lax`**（跨站 POST 表单、AJAX、img 一律不带 Cookie；极高安全敏感站设 `Strict`）；2）服务端生成绑定当前会话的随机 **CSRF Token** 要求每次非安全请求通过自定义 Header（如 `X-CSRF-Token`）回传校验——第三方站因同源策略既读不到也无法伪造；3）关键敏感修改请求校验 `Origin`/`Referer` 头，或前后端分离架构干脆采用 `Authorization: Bearer <token>`（不依赖浏览器自动携带的 Cookie）！',
    objective: '彻底分清 XSS（注入脚本直接偷走凭据）与 CSRF（借用浏览器自动附带 Cookie 冒名发请求）',
    scenario: '保障使用 Cookie 鉴权的管理系统不被钓鱼页面暗算操作。',
    interviewQuestion: '为什么如果后端所有写接口都只接收 `Content-Type: application/json` 且前端把认证放在 `Authorization: Bearer ...` 里（不靠 Cookie 鉴权），就天然免疫传统表单 CSRF 攻击？',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-097', module: 'HTTP', topic: 'REST API', type: '场景分析题', difficulty: '基础应用', studyDate: '12月28日',
    title: '场景分析：前后端联调应该如何设计统一清晰的“接口契约（API Contract）”减少扯皮？',
    prompt: '在团队中后端还没全写完时前端就要开始画页面，经常最后联调发现：后端返回 `total_price` 是数字前端期待字符串、后端报错返回 `msg` 前端取 `message`、空列表后端有时候返回 `null` 有时候返回 `[]`！怎么在开工第一天就从工程机制上消灭这类联调摩擦？',
    answer: '采用契约优先（Contract-First）思维 + OpenAPI（Swagger）自动生成与示例固化：提前明确字段名、精确类型、必填/可空性、统一分页/错误信封与枚举状态值，且后端永远不混用 null 和空数组。',
    explanation: '具体可落地好习惯：1）空集合永远返回 `[]`，不要一会儿 `null` 一会儿 `[]`；2）金额与时间戳约定清楚统一规范（如 ISO-8601 UTC 字符串 `2026-12-28T10:00:00Z` 或毫秒时间戳，小数金额字符串或整数分）；3）统一全站错误结构（如 `{"error": "CODE", "message": "...", "details": [...]}`）；4）在 FastAPI 中直接用 Pydantic `BaseModel` 声明 Request/Response Schema，写完接口骨架 1 分钟内自动吐出最新 `/docs`（OpenAPI 3.0 Swagger 文档），前端直接看文档联调并导出 TypeScript 类型！',
    objective: '理解为什么 FastAPI + Pydantic 的 OpenAPI 自动文档在招聘 JD 中（55%）如此受欢迎',
    scenario: '连接当前 Python/HTTP 基础与下一阶段 FastAPI 核心生产力特性。',
    interviewQuestion: '在 JSON 接口设计里，关于日期时间格式为什么强烈建议采用 ISO-8601 标准字符串（如 `"2026-12-28T08:30:00Z"`）带上时区信息，而不是裸着传 `"2026-12-28 16:30:00"`？（不带时区遇到跨时区用户或夏令时客户端会直接解析错 8 小时！）',
    source: SOURCES.MDN_HTTP,
  },

  // === 面试口述题 (3) ===
  {
    id: 'HTTP-098', module: 'HTTP', topic: 'Session', type: '面试口述题', difficulty: '面试实战', studyDate: '12月28日',
    title: '面试口述：Cookie、Session 和 Token（JWT）有什么区别？各自适用什么场景？',
    prompt: '面试官提问：“请系统讲讲 Cookie、Session 和 Token（包括 JWT）这三者的关系和区别，在真实后端项目里你怎么选择身份认证方案？”',
    answer: 'Cookie 是客户端存储与随同域自动回传机制；Session 是服务端维护的状态存储（常通过 Cookie 传递 `session_id`）；Token（如 JWT）是由服务端签发、客户端主动放进 `Authorization: Bearer` 传递的自包含或受保护令牌。多端/微服务常用 JWT，注重即时可控强注销的 Web 后台常选 Redis Session + 安全 Cookie。',
    explanation: '不要把 Cookie 和 Session、JWT 对立成三个互斥物种，先点出“Cookie 是载体、Session/JWT 是两种会话方案”，再对比有状态 vs 无状态优缺点。',
    objective: '成为面试官听完频频点头的高维架构级对比回答',
    scenario: '后端所有级别面试 90%+ 必问的认证体系核心总结题。',
    interviewQuestion: '追问：既然 JWT 是无状态的不需要查数据库，那我怎么实现“强制把某个违规账号踢下线”或“用户点击退出登录后旧 JWT 立刻失效”？',
    source: SOURCES.MDN_HTTP,
    interviewRubric: {
      structure: ['1. 概念正本清源（载体机制 vs 有状态会话 vs 无状态令牌）', '2. 各自存储位置、安全风险与扩展性对比', '3. 工程场景选型建议（Web 后台 vs 多端前后端分离/微服务）'],
      keyPoints: [
        'Cookie 是浏览器提供的客户端小型存储与自动请求头附带机制（`Set-Cookie` / `Cookie`），存在浏览器本地；生产安全必须配 `HttpOnly`（防 XSS）、`Secure`（防明文窃听）和 `SameSite`（防 CSRF）',
        'Session 是服务端有状态方案：用户完整信息存在服务端内存或共享 Redis 中，只发一个高熵随机 `session_id` 放进 Cookie 当钥匙。优点是服务端掌握绝对控制权，随时一键删 Redis 记录秒踢用户下线；缺点是多机扩展需要共享 Redis 且每次请求要查存储',
        'Token（如 JWT）常走 `Authorization: Bearer` 请求头（不依赖浏览器自动带 Cookie，天然跨 App/小程序/跨域且抗传统 CSRF）：JWT 由 `Header.Payload.Signature` 三段构成，前两段只是 Base64URL 编码（**绝不能存密码等敏感隐私！**），第三段签名防篡改。优点是服务节点无需查中心存储即可本地 CPU 验签、易于水平扩展；缺点是签发后在 `exp` 过期前难以单独提前吊销（通常需用“短 Access Token + 可控 Refresh Token + 少量高危黑名单”补足）'
      ],
      commonMistakes: [
        '把 Cookie 和 Session 说成完全独立互不相干的东西',
        '误以为 JWT 是加密的，或者回答不出 JWT 无状态带来的“无法随时主动踢下线”短板'
      ],
      sampleAnswer: '首先从定位上要理清：Cookie 和另外两个并不完全在一个维度。**Cookie** 是浏览器端的一种存储与自动传输机制，服务端通过 `Set-Cookie` 下发后，浏览器会在符合域名路径时自动随请求带回。**Session** 是传统的服务端有状态方案，通常就是用 Cookie 作为载体：服务端把用户登录态和角色存在共享的 Redis 里，只把一个随机无意义的 `session_id` 塞进带 `HttpOnly; Secure; SameSite=Lax` 的 Cookie 发给浏览器，好处是服务端掌控力极强，封号或退出登录时删掉 Redis 键立刻生效；缺点是微服务或多机扩容要依赖中心 Redis 存储。而 **Token / JWT** 更偏向无状态自包含方案，常由客户端主动放在 `Authorization: Bearer <token>` 请求头里，天然支持 App、小程序、脚本和跨域调用且不受传统 Cookie CSRF 困扰。JWT 分为 `Header.Payload.Signature` 三段，要特别注意前两段只是 Base64URL 明文编码，绝对不能放密码隐私，靠第三段签名防止篡改。它的优势是服务端本地就能验签不用每请求都查库，但反过来痛点是 Token 在 `exp` 到期前想主动踢下线比较麻烦，所以线上通常配合“短有效期 Access Token + 服务端可控的 Refresh Token”，敏感注销场景再加一层短期 Redis 黑名单来折中兼顾。'
    }
  },
  {
    id: 'HTTP-099', module: 'HTTP', topic: 'REST API', type: '面试口述题', difficulty: '面试实战', studyDate: '12月28日',
    title: '面试口述：如何设计一套规范、安全、好维护的 RESTful API？以库存和订单为例',
    prompt: '面试官提问：“假如现在让你把本地脚本项目 `Inventory_Manager_test` 改成对外提供 HTTP 接口的 Web 服务，你会怎么设计商品和订单接口的 URL、方法、参数、状态码和防重/越权保护？”',
    answer: '结合 REST 资源命名（名词复数 + 动词方法）、参数分层（Path 定位资源、Query 筛选分页、Body 传 JSON 校验）、语义化状态码（200/201/204/404/409/422）、以及业务安全（服务端查单价、Idempotency-Key 防重、AuthN+Owner 归属检查）系统作答。',
    explanation: '直接把用户自己的项目 `Inventory_Manager_test` 升维展示一遍，让面试官看到候选人不仅写过本地管理项目，而且完全具备将其改造成企业级 Web API 的清晰蓝图。',
    objective: '能结合自己项目流畅完成一次微型 RESTful 接口设计白板问答',
    scenario: '后端开发岗位系统设计/接口设计入门考察题。',
    interviewQuestion: '追问：在你的设计里，如果客户端 `POST /orders` 提交了一个包含 3 件商品的订单，第 2 件商品库存不够，返回的状态码和响应体应该怎么设计，库存状态又该怎么保证安全？',
    source: SOURCES.MDN_HTTP,
    interviewRubric: {
      structure: ['1. URL 与 HTTP 方法映射（资源名词 + 标准动词）', '2. 参数分层与统一分页/错误 JSON 契约', '3. 业务异常到状态码精准映射（201/204/404/409/422）', '4. 安全性与防重设计（服务端算价、Idempotency-Key、鉴权归属检查）'],
      keyPoints: [
        '资源路径设计：`GET /api/v1/products`（Query 支持 `q`/`category`/`page`/`page_size`/`sort`）、`POST /api/v1/products`（返回 201 + Location）、`GET/PATCH/DELETE /api/v1/products/{sku}`（删除返回 204）',
        '状态码映射：`ProductNotFoundError` -> 404，`DuplicateSkuError` / `InsufficientStockError` -> 409，`ValueError` 字段校验错 -> 422（带明确 error code 和字段 details），内部故障 -> 脱敏 500 + 日志堆栈',
        '安全防篡改：`POST /api/v1/orders` 只接收 `sku` 和正整数 `qty`，绝不接收前端发来的 `unit_price` 或 `user_id`；单价以服务端库为准，用户以认证 Token 的 `sub` 为准；查删单资源严格做归属校验防 IDOR 越权',
        '抗弱网重复下单：要求下单请求携带 `Idempotency-Key` 请求头并在服务端校验指纹缓存，防止超时重发扣两次库存'
      ],
      commonMistakes: [
        '设计出 `/createOrder`、`/deleteProductById` 等 RPC 式动词 URL 并全部返回 200',
        '忘记防越权、忘记服务端算价、忘记分页上限和幂等防重'
      ],
      sampleAnswer: '如果把我的 `Inventory_Manager_test` 改造为 RESTful Web API，我会从四层来规范设计。第一是路由与方法：全部用复数名词资源路径，比如商品集合 `GET /api/v1/products`（用 Query 参数做搜索、排序白名单和限制 `page_size<=100` 的分页）、`POST /api/v1/products` 新建并返回 `201 Created`、单商品 `GET / PATCH / DELETE /api/v1/products/{sku}`（删除成功返 `204`）。第二是状态码与错误契约：把项目里原本的自定义异常精确映射过去——商品找不到返 `404`，SKU 重复或库存不足返 `409 Conflict`，价格库存边界不合法返 `422` 并带具体字段错误列表，未知异常统一记日志并对外脱敏返 `500`。第三是核心安全底线：`POST /api/v1/orders` 请求体只让客户端传 `sku` 和正整数 `qty`，绝对不相信客户端发过来的单价和 `user_id`，必须由服务端从登录 Token 取用户、从真实商品表查最新单价并整单原子扣减；查单 `GET /api/v1/orders/{id}` 一定校验订单归属权防止水平越权。第四是可靠性，给非幂等的下单接口加上 `Idempotency-Key` 请求头防重机制，避免弱网重试重复扣库存。'
    }
  },
  {
    id: 'HTTP-100', module: 'HTTP', topic: 'JWT', type: '面试口述题', difficulty: '面试实战', studyDate: '12月28日',
    title: '面试口述：JWT 为什么不能用来存敏感密码？它的签名具体防的是什么，常见漏洞有哪些？',
    prompt: '面试官提问：“我看很多同学用 JWT 存用户信息，那 JWT 安全吗？它的三部分各自有什么作用，服务端和客户端使用 JWT 时最容易出哪些安全漏洞？”',
    answer: 'JWT 前两段仅仅是 Base64URL 公开编码而非加密，仅防篡改不防偷看；第三段 Signature 保证只要 Secret/私钥不泄，任何第三方篡改 Payload 都会在验签阶段失败。常见高危漏洞包括存敏感明文、服务端未校验签名或未限定 `alg` 白名单（`alg=none` 漏洞）、不设置/不校验 `exp` 永不过期、以及把 Token 放进 URL 或被 XSS 盗取。',
    explanation: '重点展示安全攻防意识（不只是调包侠会调 `jwt.encode`/`jwt.decode`），点出 `alg=none` 与禁止存隐私两大高频考点。',
    objective: '展示全面扎实的认证安全工程认知',
    scenario: '安全敏感度加分面试题。',
    interviewQuestion: '追问：HS256（对称签名）和 RS256（非对称签名）在微服务多个服务都需要验签 JWT 时有什么架构差异？（HS256 所有要验签的服务都得共享同一个机密 Secret；RS256 只有认证中心持有私钥签发，其他几十个业务微服务只需拿可公开的公钥验签即可，私钥泄露面小得多！）',
    source: SOURCES.MDN_HTTP,
    interviewRubric: {
      structure: ['1. 三段分工澄清（编码层 vs 签名防伪层）', '2. 为什么绝对不能存敏感数据', '3. 工程实战五大常见安全漏洞与对应防线'],
      keyPoints: [
        'Header 与 Payload 只是 Base64URL 编码，任何人抓包或前端 JS 都能零成本解码出明文；Signature 是对前两段拼串做的密码学 HMAC 或非对称签名，作用是“防篡改、验证确实是由自己服务端签发的”',
        '因此绝不能往 Payload 塞密码、身份证、手机号或密钥，只放 `sub`、必要角色标识和 `exp` 等非敏感声明',
        '常见漏洞清单：1）忘校 `exp` 或不设过期导致 Token 永久有效；2）`alg="none"` 或公私钥混淆漏洞——验签端必须白名单强制指定期望算法（如 `algorithms=["HS256"]`）绝不听信 Token 自报的 `alg`；3）调试写了跳过验签（`verify_signature=False`）忘记改回上线；4）使用弱 Secret（如 `"123456"`）被离线暴力猜解；5）放进 URL 参数泄密或被 XSS 从 `localStorage` 盗走'
      ],
      commonMistakes: [
        '以为 JWT 只要用了就能防偷看',
        '说不出任何具体 JWT 实现漏洞（如 `alg=none`、弱密钥暴破、漏校 `exp`）'
      ],
      sampleAnswer: '很多人误以为 JWT 是加密的，其实标准的 JWT（JWS）并不提供保密性。它的 Header 和 Payload 两段都只是简单的 Base64URL 编码，任何人拿到 Token 字符串一秒钟就能解码看清里面的所有字段，所以绝对不能在 Payload 里放密码、手机号或者密钥。真正起安全作用的是第三段 Signature 签名——服务端用 Secret（HS256）或私钥（RS256）对前两段算出的防伪印章，它防的是“有人偷偷把 Payload 里的用户 ID 或角色改成 admin”。在实际使用 JWT 时，最常出现的漏洞有五类：第一是往 Payload 里错放了敏感信息；第二是验签时没强制指定允许的算法白名单，被攻击者把 Header 改成 `alg: "none"` 去掉签名绕过校验；第三是服务端 Secret 设得太短太弱，被拿去离线字典爆破出密钥自己随意伪造 Token；第四是没有强制设置和校验 `exp` 过期时间；第五是前端不小心把 Token 拼进 URL Query 留在日志里，或因为存在 `localStorage` 里遭遇 XSS 漏洞被窃取。'
    }
  }
]);
