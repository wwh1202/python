import { buildBatch, SOURCES } from './schema';

export const http03 = buildBatch([
  // === 单选题 (13) ===
  {
    id: 'HTTP-101', module: 'HTTP', topic: 'CORS', type: '单选题', difficulty: '入门', studyDate: '12月29日',
    title: '同源策略（Same-Origin Policy）的三要素判定规则',
    prompt: '前端页面跑在 `http://localhost:5173`，它发请求访问后端 `http://localhost:8000/api/products`。浏览器为什么会将其判定为“跨域请求（Cross-Origin）”？',
    opts: [
      '因为 URL 路径 `/api/products` 和前端路径不一致',
      '因为协议（Scheme）、主机域名（Host）、**端口（Port）**三者必须完全一致才算同源；`5173` 与 `8000` 端口不同即构成跨源',
      '只要域名都是 `localhost` 就一定同源，不会触发 CORS',
      '只有 `POST` 请求才检查同源，不同端口的 `GET` 永远同源'
    ],
    answer: 'B',
    explanation: '同源三要素：`Protocol (协议) + Host (域名/IP) + Port (端口)` 完全相同。哪怕只是 `http` vs `https`、主域 vs 子域 `api.example.com` vs `www.example.com`、或本机 `5173` vs `8000`，全部属于跨域！',
    objective: '精准掌握同源判定三要素（协议、域名、端口）',
    scenario: 'Vite 前端开发联调 FastAPI 后端接口时理解跨域拦截本质。',
    interviewQuestion: '为什么用 Python `requests` 脚本请求任何别人的网站从不报 CORS 错误，而浏览器里的 JS 却会报？（CORS 是**浏览器**出于安全替用户执行的同源策略防护，请求其实可能已经发到后端甚至被执行了，只是浏览器拒绝把响应暴露给无权跨域读取的前端 JS！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-102', module: 'HTTP', topic: 'CORS', type: '单选题', difficulty: '基础应用', studyDate: '12月29日',
    title: '触发 CORS 预检请求（Preflight OPTIONS）的典型条件',
    prompt: '前端 `http://localhost:5173` 向后端 `http://localhost:8000/api/products` 发起哪一种请求时，浏览器会在正式请求前先自动发一次 `OPTIONS` 预检请求？',
    opts: [
      '普通的 `GET /api/products`（不带任何自定义请求头）',
      '发送 `Content-Type: application/json` 的 `POST` 请求，或者携带自定义头如 `Authorization: Bearer ...` / `X-Request-ID`，或使用 `PUT`/`DELETE`/`PATCH` 方法',
      '加载一张跨域 `<img src="...">` 图片',
      '提交一个 `application/x-www-form-urlencoded` 普通 HTML `<form>`'
    ],
    answer: 'B',
    explanation: 'MDN 规定非“简单请求”（如方法不是 GET/HEAD/POST，或者 `Content-Type` 为 `application/json`，或者带了 `Authorization`、自定义 `X-*` 头）一律先发 **`OPTIONS`** 预检请求带上 `Origin`、`Access-Control-Request-Method`、`Access-Control-Request-Headers` 征求服务端许可！',
    objective: '掌握哪些现代 JSON API 请求一定会触发 OPTIONS 预检',
    scenario: '分析 Chrome DevTools Network 面板里为什么每个 POST JSON/DELETE 接口前面都跟着一条 OPTIONS。',
    interviewQuestion: '每次带 `Authorization` 和 `application/json` 都要多发一次 `OPTIONS` 预检太浪费 RTT 了，后端可以怎么配置让浏览器把预检结果缓存起来？（在预检响应里返回 `Access-Control-Max-Age: 86400`，比如缓存 24 小时！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-103', module: 'HTTP', topic: 'CORS', type: '单选题', difficulty: '基础应用', studyDate: '12月29日',
    title: 'CORS 凭证（Credentials）与 Allow-Origin: * 的经典冲突红线',
    prompt: '前端设置了 `credentials: "include"`（或 axios `withCredentials: true`）希望跨域请求携带登录 Cookie，此时后端响应头同时写了 `Access-Control-Allow-Origin: *` 和 `Access-Control-Allow-Credentials: true`。浏览器会如何处理？',
    opts: [
      '完美兼容，所有网站都可以带 Cookie 跨域访问该接口',
      '浏览器直接**报错拒绝**！CORS 规范严禁在 `Access-Control-Allow-Credentials: true` 时把 `Access-Control-Allow-Origin` 设为通配符 `*`，必须明确回显具体的单个受信任来源（如 `http://localhost:5173`）并加 `Vary: Origin`',
      '浏览器会只去掉 Cookie 但放行响应体',
      '只有 Chrome 允许 `*` 配 `Credentials: true`'
    ],
    answer: 'B',
    explanation: '这是工作中最常踩的 CORS 配置爆坑！如果要允许带 Cookie/凭证，服务端必须在白名单校验请求头 `Origin` 后动态精确回显 `Access-Control-Allow-Origin: https://your-frontend.com`，同时加上 `Vary: Origin` 防止 CDN 缓存混串。',
    objective: '牢记 Allow-Credentials: true 时绝不能使用 Allow-Origin: *',
    scenario: '排查本地开发联调 Cookie 鉴权时浏览器控制台报通配符 `*` 冲突错误。',
    interviewQuestion: '如果服务端既想支持 3 个前端域名带 Cookie 跨域，又不能写 `*`，后端中间件通常怎么安全实现？（维护一个合法 Origin 白名单集合，每次读取请求头 `Origin`，命中白名单才把该具体 `Origin` 值写入 `Access-Control-Allow-Origin` 响应头，切忌无脑照抄任意 `Origin`！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-104', module: 'HTTP', topic: 'CORS', type: '单选题', difficulty: '基础应用', studyDate: '12月29日',
    title: '让前端 JS 读到自定义响应头：Access-Control-Expose-Headers',
    prompt: '跨域下载报表接口响应返回了 `X-Total-Count: 420` 和 `Content-Disposition: attachment; filename="report.csv"`，服务端也配置了允许跨域，但前端 JS `response.headers.get("Content-Disposition")` 却总是拿到 `null`。最常见原因是？',
    opts: [
      '浏览器永远不允许前端 JS 读取任何 HTTP 响应头',
      '默认情况下浏览器只向跨域 JS 暴露少数几个“CORS 安全列出的响应头”（如 `Content-Type`、`Cache-Control` 等），需要服务端额外返回 `Access-Control-Expose-Headers: Content-Disposition, X-Total-Count` 才可读',
      '需要在前端设置 `Access-Control-Request-Headers`',
      '只有 HTTP/2 才支持自定义响应头'
    ],
    answer: 'B',
    explanation: '很多人配 CORS 只记得 Allow-Origin/Allow-Methods/Allow-Headers，忘了前端下载文件想拿后端给的文件名 `Content-Disposition` 或总数 `X-Total-Count` 时，服务端必须显式通过 **`Access-Control-Expose-Headers`** 放行暴露！',
    objective: '掌握 Access-Control-Expose-Headers 在跨域导出文件/读取分页总数头时的作用',
    scenario: '前端跨域请求 `Inventory_Manager_test` 导出接口并从响应头提取下载文件名。',
    interviewQuestion: '为什么 `Access-Control-Allow-Headers` 和 `Access-Control-Expose-Headers` 很容易搞混？（前者规定客户端**请求**允许带哪些非简单头；后者规定服务端**响应**允许前端 JS 读取哪些非默认头。）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-105', module: 'HTTP', topic: '缓存', type: '单选题', difficulty: '入门', studyDate: '12月29日',
    title: '强缓存 Cache-Control: max-age 的行为特征',
    prompt: '服务器给静态商品图片或版本号哈希文件 `app.8f3c2a.js` 返回了 `Cache-Control: public, max-age=31536000`。在有效期内客户端再次请求该资源时发生什么？',
    opts: [
      '每次还是会先给服务器发一次网络请求确认有没有改',
      '客户端**直接从本地磁盘/内存缓存命中读取（200 from disk/memory cache）**，根本不会向服务器发出 HTTP 网络请求',
      '服务器返回 `304 Not Modified`',
      '只缓存 31536 秒约 8 小时'
    ],
    answer: 'B',
    explanation: '`max-age`（单位：**秒**，`31536000` 即 1 年）属于**强缓存**：在未过期前浏览器直接拦截在本地使用缓存零网络往返开销！注意带 content-hash 的构建静态资源适合超长强缓存，而 `index.html` 入口文件则应配 `no-cache` 避免发版后用户一直看到旧页面。',
    objective: '理解强缓存零网络请求的核心特征及单位（秒）',
    scenario: '合理区分前端静态指纹资源与动态 API/HTML 的缓存策略。',
    interviewQuestion: '如果对一张头像图片设置了 `max-age=86400`，2 小时后用户在服务端上传换了新头像且 URL 还是同一个 `/avatar/123.jpg`，用户本地会发生什么问题，工程上怎么解？（会继续显示旧缓存直到过期；通常在 URL 上带内容哈希/版本号 `?v=2` 或采用 `no-cache` + ETag 协商缓存！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-106', module: 'HTTP', topic: '缓存', type: '单选题', difficulty: '基础应用', studyDate: '12月29日',
    title: 'Cache-Control: no-cache 与 no-store 的关键语义差别',
    prompt: '关于 `Cache-Control` 两个名字很像的指令 `no-cache` 和 `no-store`，面试最常考的本质区别是？',
    opts: [
      '两者完全一模一样，都是彻底不缓存',
      '`no-store` 才是**彻底禁止缓存**（磁盘和内存里一点响应副本都不许留，适合银行余额/敏感数据）；而 `no-cache` 的真实含义是**“可以存本地缓存，但每次复用前必须向源服务器发协商验证（如带上 `If-None-Match`）确认没改过才能用（命中即返 304）”**',
      '`no-cache` 禁止浏览器存，`no-store` 只禁止 CDN 存',
      '`no-store` 每次都会收到 `304`'
    ],
    answer: 'B',
    explanation: '经典字面坑！`no-cache` 并不是“不准存”，而是“不能跳过向服务端验货直接强用（No caching without revalidation）”，它是搭配 `ETag` 实现“内容一改立马生效、没改就省流量返 304”的黄金搭档！`no-store` 才是敏感隐私接口不留任何落地副本的终极禁止指令。',
    objective: '精确区分 no-cache（允许存但必协商）与 no-store（彻底禁存）',
    scenario: '为 `index.html`（用 `no-cache`）与个人订单/凭证接口（用 `no-store` 或 `private, max-age=0`）选对指令。',
    interviewQuestion: '如果某个返回用户私有商品价格的响应同时经过公共 CDN 节点，应该在 `Cache-Control` 里加上 `public` 还是 `private`？（必须用 `private` 或 `no-store`！绝不能标 `public` 让公共代理把 A 用户的私有数据缓存后发给 B 用户！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-107', module: 'HTTP', topic: 'ETag', type: '单选题', difficulty: '基础应用', studyDate: '12月29日',
    title: 'ETag 与 If-None-Match 协商缓存工作流与状态码',
    prompt: '服务端返回商品目录响应时附带响应头 `ETag: "v1-9a4b"` 及 `Cache-Control: no-cache`。客户端再次请求时应该带上什么请求头？若服务端数据未变化应返回什么状态码？',
    opts: [
      '客户端带 `ETag: "v1-9a4b"`；服务端返 `200 OK` 和空体',
      '客户端带上 **`If-None-Match: "v1-9a4b"`**；服务端比对当前资源 ETag 一致后返回 **`304 Not Modified`**（无响应体 Body），提示客户端安心复用本地缓存',
      '客户端带 `If-Match: "v1-9a4b"`；服务端返 `204`',
      '客户端带 `If-Modified-Since`；服务端返 `412`'
    ],
    answer: 'B',
    explanation: '记住配对关系：响应 `ETag` 配请求 **`If-None-Match`**（命中缓存返 `304`，省去几十 KB JSON 传输带宽；已改变则正常返 `200` + 新 JSON + 新 `ETag`）。而 `If-Match` 则是另一套用于并发更新冲突检查（乐观锁 `412 Precondition Failed`）的头！',
    objective: '掌握 ETag + If-None-Match -> 304 协商缓存完整报文闭环',
    scenario: '给高频轮询的库存/配置大列表接口加上 ETag 节省带宽。',
    interviewQuestion: '既然服务器已经生成了 `ETag`，为什么不直接靠旧的 `Last-Modified` / `If-Modified-Since` 协商缓存呢？（`Last-Modified` 精度只有 1 秒，1 秒内改多次识别不出来，或者文件重生成时间戳变了但内容没变也会白失效；`ETag` 基于内容哈希/版本号精确得多！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-108', module: 'HTTP', topic: 'Location', type: '单选题', difficulty: '入门', studyDate: '12月29日',
    title: 'Location 响应头在重定向与 201 创建中的双核心用途',
    prompt: 'HTTP 响应头 `Location` 最常出现在以下哪两类合法场景中？',
    opts: [
      '出现在 `200 OK` 表示用户当前的 GPS 经纬度',
      '1）配合 `3xx` 重定向状态码（如 `301`/`302`/`307`/`308`）指明跳转的新目标 URL；2）配合 `201 Created` 指明刚新建出来的资源 URI（如 `Location: /api/v1/products/P099`）',
      '放在浏览器请求头里告知服务器来源页面',
      '专门用于表示 DNS 服务器 IP'
    ],
    answer: 'B',
    explanation: '`Location` 是标准**响应头**，两大主战场：`3xx` 跳转目标地址 + `201 Created` 新资源直达地址（注意 `404` / `200` 一般不带 `Location`）。',
    objective: '掌握 Location 响应头的两大规范应用场景（3xx 跳转与 201 新建资源 URI）',
    scenario: '设计 `POST /api/v1/products` 返回 `201 Created` 响应头及 `requests` 跟踪跳转行为。',
    interviewQuestion: '如果后端接口返回 `302 Found` 并带着 `Location: https://internal-secret/admin`，而前端用 `requests.get(..., allow_redirects=True)` 访问会怎么样？（`requests` 默认自动跟踪重定向，在开启防 SSRF 安全校验时必须小心检查重定向目标甚至关闭 `allow_redirects=False`！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-109', module: 'HTTP', topic: 'HTTP/1.1', type: '单选题', difficulty: '基础应用', studyDate: '12月29日',
    title: 'HTTP/1.1 的 Keep-Alive 持久连接与队头阻塞（HOL Blocking）局限',
    prompt: 'HTTP/1.1 引入默认开启的持久连接（`Connection: keep-alive`）复用同一条 TCP 连接连续发请求后，在浏览器端依然普遍要同时开 6 条 TCP 连接来加快页面加载，最根本原因在于 HTTP/1.1 存在什么瓶颈？',
    opts: [
      'HTTP/1.1 不支持传输 JSON 文本',
      'HTTP/1.1 在单条 TCP 连接上基本是**串行一问一答**（哪怕开 Pipelining 也必须按请求顺序排队返回响应），前面一个慢 API 没回完，后面所有静态资源响应就被堵死——即**HTTP 应用层队头阻塞（Head-of-Line Blocking）**',
      'Keep-Alive 每条连接只能传输不超过 1MB 数据',
      'HTTP/1.1 无法跑在 HTTPS 上'
    ],
    answer: 'B',
    explanation: 'HTTP/1.1 靠 Keep-Alive 省掉了每次 TCP 三次握手，但它依然是纯文本换行分段协议、缺少请求 ID 多路复用标识，响应必须按序排队返回，于是产生**应用层队头阻塞**，迫使浏览器开 6 个并发连接甚至域名分片（Domain Sharding）。',
    objective: '深刻理解 HTTP/1.1 持久连接解决的问题与遗留的 HTTP 层队头阻塞',
    scenario: '解释为什么前端以前要做雪碧图、资源合并与域名分片，以及为什么 HTTP/2 彻底改变了这些优化手段。',
    interviewQuestion: '为什么同样用 `requests.Session()` 连续请求同一个接口 100 次，比每次裸调 `requests.get()` 快很多？（`Session` 底层 `urllib3` 维护连接池复用 `Keep-Alive` 长连接，省去了 99 次 TCP 三次握手和 TLS 握手开销！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-110', module: 'HTTP', topic: 'HTTP/2', type: '单选题', difficulty: '基础应用', studyDate: '12月29日',
    title: 'HTTP/2 核心突破：二进制分帧与单连接多路复用（Multiplexing）',
    prompt: 'HTTP/2 彻底打破了 HTTP/1.1 在单条 TCP 连接上“一前一后堵塞等待”的限制，其最核心的底层机制是？',
    opts: [
      '换成了基于 UDP 传输，彻底放弃了 TCP',
      '引入**二进制分帧层（Binary Framing）**：把每个请求和响应拆成带**独立 `Stream ID`** 的二进制帧（Frame），允许**在同一个 TCP 连接上乱序交错并行收发多个请求/响应**，接收端再按 Stream ID 重新拼装，同时用 **HPACK** 压缩重复请求头',
      '强制要求所有请求体必须采用 XML 格式',
      '把状态码从 3 位数改成了 4 位数'
    ],
    answer: 'B',
    explanation: 'HTTP/2 依然跑在 TCP 上，但通过**二进制分帧 + Stream ID 多路复用**，一个慢请求卡住时其他流的帧照样先到先组装先处理，完美消除了 **HTTP 应用层**队头阻塞；同时 **HPACK** 头部压缩（静态表+动态表+霍夫曼编码）大幅削减了反复传 `Cookie`/`User-Agent` 的流量。',
    objective: '掌握 HTTP/2 二进制分帧、Stream 多路复用与 HPACK 头部压缩三大特性',
    scenario: '分析微服务 gRPC 与现代浏览器网站为何纷纷拥抱 HTTP/2。',
    interviewQuestion: 'HTTP/2 消除了 HTTP 应用层队头阻塞，那它彻底消除**所有**队头阻塞了吗？（没有！因为底层依然共用同一条 **TCP 连接**，只要路上丢了 1 个 TCP 数据包，操作系统内核 TCP 栈就会把整条连接上后续所有 Stream 的包全部卡住等重传！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-111', module: 'HTTP', topic: 'HTTP/3', type: '单选题', difficulty: '进阶应用', studyDate: '12月29日',
    title: 'HTTP/3 为何抛弃 TCP 改用基于 UDP 的 QUIC 协议？',
    prompt: '在高铁、地铁、电梯等高丢包弱网移动环境下，HTTP/3（基于 QUIC）表现比 HTTP/2 明显更流畅，其决定性原因是什么？',
    opts: [
      'UDP 传输数据丢了就不管了，不用管重传所以很快',
      'QUIC 在 **UDP 之上在应用层自己重新实现了可靠传输、TLS 1.3 加密与独立多路流（Stream）**：某一条流的 UDP 包丢了，只阻塞重传那一条流，**其他并行流照样正常交付应用**，彻底根治了 **TCP 层队头阻塞**；还支持 0-RTT/1-RTT 快速建连和 WiFi 切 5G 不断线的**连接迁移（Connection ID）**',
      'HTTP/3 不需要域名解析就能发包',
      'UDP 报文头比 TCP 大了 10 倍'
    ],
    answer: 'B',
    explanation: '极易答错的经典陷阱：千万别说“HTTP/3 靠 UDP 不可靠传所以快”！QUIC 是**在 UDP 之上构建了更聪明的可靠传输+加密协议**（直接内嵌 TLS 1.3）：既保留了可靠校验重传，又把“流隔离”做到传输层让丢包互不连坐，并用 `Connection ID` 替代“源IP+源端口”四元组，手机从家里 Wi-Fi 走出门自动切 5G 时连接不停顿！',
    objective: '精准掌握 HTTP/3 / QUIC 解决 TCP 队头阻塞、快速握手与连接迁移的原理',
    scenario: '面试官追问“HTTP/1.1 -> HTTP/2 -> HTTP/3 演进史”时的压轴高分亮点。',
    interviewQuestion: '为什么企业以前不直接去修改操作系统内核里的 TCP 协议来修复队头阻塞，而要另起炉灶用 UDP 套壳 QUIC？（因为全世界老旧路由器、防火墙、操作系统内核升级极其缓慢“协议僵化”，UDP 在用户态代码随浏览器/App 更新即可直接部署！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-112', module: 'HTTP', topic: '缓存', type: '单选题', difficulty: '基础应用', studyDate: '12月29日',
    title: 'Vary 响应头在代理缓存中的关键防护作用',
    prompt: '同一个 URL `GET /api/products` 会根据请求头 `Accept-Encoding` 返回 gzip 压缩版或未压缩版（或根据 `Origin` 返回不同 CORS 头）。CDN 缓存该响应时必须在响应里加上什么头，才能防止把 gzip 二进制错发给不支持压缩的客户端，或把 A 域名的 CORS 头错发给 B 域名？',
    opts: [
      '`Cache-Control: immutable`',
      '`Vary: Accept-Encoding, Origin`（告诉缓存服务器：生成缓存键 Cache Key 时，除了 URL 还要把这些请求头的值纳入区分！）',
      '`Content-Length: 0`',
      '`Pragma: vary`'
    ],
    answer: 'B',
    explanation: '`Vary` 是 CDN 与反向代理缓存防“张冠李戴串包”的救命稻草！如果不加 `Vary: Origin`，A 网站触发跨域缓存后 CDN 返回 `Access-Control-Allow-Origin: https://a.com`，紧接着 B 网站来查同一接口 CDN 直接甩出 A 的头导致 B 网站跨域崩溃。',
    objective: '理解 Vary 响应头在多变体缓存区分中的核心作用',
    scenario: '配置 Nginx/CDN 缓存动态支持 CORS 或压缩协商接口。',
    interviewQuestion: '为什么绝对不要随意设置 `Vary: User-Agent` 或 `Vary: Cookie` 在高并发公共 CDN 接口上？（因为全世界浏览器 UA 版本和个人 Cookie 千差万别，会导致缓存命中率瞬间暴跌到几乎为 0！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-113', module: 'HTTP', topic: 'HTTP/2', type: '单选题', difficulty: '入门', studyDate: '12月29日',
    title: 'HTTP/2 是否支持同时明文传输与常见浏览器实际要求',
    prompt: '虽然 RFC 规范里存在明文版本的 `h2c`（HTTP/2 Cleartext），但主流现代浏览器（Chrome/Firefox/Edge）在实际访问公网网页时对 HTTP/2 的统一强制门槛是？',
    opts: [
      '浏览器默认所有 `http://` 网站都会自动升级使用 HTTP/2',
      '所有主流浏览器**只在 HTTPS（TLS + ALPN 协议协商）之上启用 HTTP/2**（`h2`）；普通明文 `http://` 默认不会走 HTTP/2',
      'HTTP/2 只支持 IE 浏览器',
      '使用 HTTP/2 必须改用 8080 端口'
    ],
    answer: 'B',
    explanation: '在实际 Web 开发中，HTTP/2 几乎与 HTTPS 强绑定：TLS 握手阶段通过 **ALPN** 扩展顺便把协议协商成 `h2`，不用额外多花一个往返！因此本地仅开 `http://localhost:8000` 测试时通常跑的是 HTTP/1.1，挂上 Nginx/Caddy HTTPS 证书后即可无痛升级 HTTP/2。',
    objective: '了解主流浏览器强制要求 HTTP/2 运行在 HTTPS/ALPN 之上',
    scenario: '排查为什么本地 `http://` uvicorn 没看到 h2 协议而线上 Nginx HTTPS 自动变成了 h2。',
    interviewQuestion: 'TLS 握手中的 **ALPN（应用层协议协商）** 在升级到 HTTP/2 时帮了什么忙？（在 TLS ClientHello/ServerHello 握手顺路商量好后续跑 `h2` 还是 `http/1.1`，省掉额外一轮升级探测延迟！）',
    source: SOURCES.MDN_HTTP,
  },

  // === 多选题 (5) ===
  {
    id: 'HTTP-114', module: 'HTTP', topic: 'CORS', type: '多选题', difficulty: '基础应用', studyDate: '12月29日',
    title: '处理 CORS 预检（OPTIONS）请求时服务端应返回的正确配置组合',
    prompt: '前端 `https://shop.example.com` 要发送带 `Authorization` 头与 `Content-Type: application/json` 的 `PATCH` 请求。后端收到预检 `OPTIONS` 时哪些做法是规范且正确的？（多选）',
    opts: [
      '校验请求 `Origin` 在白名单后返回 `Access-Control-Allow-Origin: https://shop.example.com` 与 `Vary: Origin`',
      '返回 `Access-Control-Allow-Methods: GET, POST, PATCH, DELETE, OPTIONS`',
      '返回 `Access-Control-Allow-Headers: Content-Type, Authorization`',
      '对 `OPTIONS` 预检请求自身绕过用户登录鉴权（不要求预检本身带有效登录态），直接快速返回 `204`（或 `200`）并可附带 `Access-Control-Max-Age` 缓存预检'
    ],
    answer: ['A', 'B', 'C', 'D'],
    explanation: '全部正确！特别注意 **D**：浏览器发 `OPTIONS` 预检时**绝不会把 `Authorization` Token 或业务 Cookie 值放进预检请求里**（它只发询问清单 `Access-Control-Request-Headers`），如果后端认证中间件把 `OPTIONS` 也当成未登录拦截成 `401`，CORS 必然直接报失败！',
    objective: '掌握生产级 CORS 中间件对 OPTIONS 预检的完整响应策略及免鉴权放行原则',
    scenario: '排错“为什么我前端明明传了 Token，后端却拦截 OPTIONS 报 401 并且浏览器显示 CORS error”。',
    interviewQuestion: '为什么很多新手手写鉴权装饰器/中间件时，一配到跨域带 Token 就全线挂掉？（因为把浏览器自动发出的 `OPTIONS` 预检请求也要求验 JWT，导致预检返回 401 而非 204！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-115', module: 'HTTP', topic: '缓存', type: '多选题', difficulty: '基础应用', studyDate: '12月29日',
    title: 'HTTP 强缓存与协商缓存头部对应关系',
    prompt: '关于现代 HTTP 缓存机制中各类请求头与响应头的作用，说法正确的有？（多选）',
    opts: [
      '`Cache-Control: max-age=600` 是 HTTP/1.1 优先级高于旧 `Expires` 的强缓存时间控制头',
      '`ETag`（响应）与 `If-None-Match`（请求）配对完成基于内容指纹的协商缓存验证',
      '`Last-Modified`（响应）与 `If-Modified-Since`（请求）配对完成基于秒级修改时间的协商缓存验证',
      '若服务端判定协商缓存依然有效，应返回 `304 Not Modified` 且不附带消息体（Body）'
    ],
    answer: ['A', 'B', 'C', 'D'],
    explanation: '以上 4 条精准概括了 HTTP 强缓存（`Cache-Control` > `Expires`）与两大协商缓存对（`ETag`/`If-None-Match` > `Last-Modified`/`If-Modified-Since`）以及 `304` 响应规范。',
    objective: '系统串通 HTTP 强缓存与协商缓存全部核心头部与优先级',
    scenario: '系统梳理前端静态资源与商品目录接口缓存架构。',
    interviewQuestion: '同时返回 `Expires` 和 `Cache-Control: max-age` 时听谁的？（听 `Cache-Control` 的！因为 `Expires` 依赖客户端本地系统时钟绝对时间，用户手机时间改错就乱套了。）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-116', module: 'HTTP', topic: 'ETag', type: '多选题', difficulty: '进阶应用', studyDate: '12月29日',
    title: 'ETag 在分布式与并发更新中的两项高级工程实践',
    prompt: '除了做普通静态资源的 `304` 协商缓存外，围绕 `ETag` 的实战工程用法还有哪些是真实的？（多选）',
    opts: [
      '用 `If-Match: "<current_etag>"` 配合 `PUT/PATCH` 实现**乐观锁防并发覆盖**，若别人先改过导致 ETag 不一致，服务端拒绝覆盖并返回 `412 Precondition Failed`',
      '在 Nginx/Gunicorn 多台负载均衡机器部署同一静态文件时，若各机 inode 不同可能导致各自生成的基于文件 inode 的 ETag 不一致，从而引发命中抖动（建议基于内容哈希或关闭 inode 参与）',
      '`ETag` 以 `W/"..."` 开头表示**弱 ETag（Weak ETag）**，表明语义等效但不保证字节完全一模一样（例如动态压缩变化）',
      '`ETag` 必须是 MD5 且浏览器自动会把它当作密码加密页面'
    ],
    answer: ['A', 'B', 'C'],
    explanation: 'A（`If-Match` + `412` 乐观锁）、B（多机集群关闭 inode 避免虚假失效）和 C（`W/` 弱验证器规范）都是实打实的后端中高级真题要点；D 纯属胡扯。',
    objective: '了解 ETag 弱验证器、集群一致性以及 If-Match 乐观锁 412 状态码',
    scenario: '防止两名库管员同时打开同一商品编辑页，后点保存的人把先保存的改价记录悄无声息覆盖掉。',
    interviewQuestion: '结合 `Inventory_Manager_test`，怎么用 `ETag` + `If-Match` 防止两名管理员同时修改同一件商品价格互相覆盖？（读取商品返回当前版本号 ETag，保存提交带 `If-Match`，不匹配立刻返回 `412 Precondition Failed` 提示刷新最新数据后再改！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-117', module: 'HTTP', topic: 'HTTP/2', type: '多选题', difficulty: '基础应用', studyDate: '12月29日',
    title: 'HTTP/2 相比 HTTP/1.1 带来的实际传输效率改进',
    prompt: '将服务端从 HTTP/1.1 升级到 HTTP/2 后，能获得哪些明确收益？（多选）',
    opts: [
      '二进制分帧与同一 TCP 连接上的多路复用，并行收发多个接口请求与静态资源，解决应用层队头阻塞',
      'HPACK 头部压缩，把每次请求里重复携带的几百字节 Cookie、User-Agent 等压缩成极小索引',
      '不再需要打开 6 条并行 TCP 连接去绕过队头限制，大幅减少服务器并发 TCP 句柄数与 TLS 握手次数',
      '彻底消除了网络丢包导致的操作系统底层 TCP 传输队头阻塞'
    ],
    answer: ['A', 'B', 'C'],
    explanation: 'D 是 **HTTP/3 (QUIC)** 才解决的问题；HTTP/2 依然运行在单条 TCP 连接上，因此解决不了 TCP 传输层丢包重传阻塞。A、B、C 是 HTTP/2 的真实红利。',
    objective: '准确界定 HTTP/2 能做到的优化与它的历史边界（TCP 队头阻塞）',
    scenario: '对比 HTTP/1.1、HTTP/2、HTTP/3 三代协议的核心能力矩阵。',
    interviewQuestion: '升级到 HTTP/2 后，为什么前端工程师反而不再推荐使用“把 20 张小图标拼成一张大雪碧图（CSS Sprites）”或“多域名分片”？（多路复用下并发小文件零额外握手开销且单文件可独立精细缓存，多域名分片反而破坏了单连接复用和 HPACK 头部字典命中！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-118', module: 'HTTP', topic: 'HTTP/3', type: '多选题', difficulty: '进阶应用', studyDate: '12月29日',
    title: 'HTTP/3（QUIC）的关键协议特性汇总',
    prompt: '关于 HTTP/3 与其底层 QUIC 协议，以下表述正确的是？（多选）',
    opts: [
      '运行在 UDP 之上，在用户空间实现了可靠有序流传输与流量控制',
      '把 TLS 1.3 深度内置进传输握手，首次建连一般只需 1-RTT，老连接恢复可做到 0-RTT',
      '不同 Stream 的数据包丢失互相隔离互不牵连，根治了 HTTP/2 残留的 TCP 队头阻塞',
      '使用 `Connection ID` 标识连接，客户端从 Wi-Fi 切换到 4G/5G 变更 IP 后连接可无感迁移不中断'
    ],
    answer: ['A', 'B', 'C', 'D'],
    explanation: '四条全部精准涵盖 QUIC / HTTP/3 核心工程价值：用户态 UDP 可靠流 + 内置 TLS1.3（1-RTT/0-RTT）+ 独立流消阻塞 + Connection ID 无缝切网。',
    objective: '全面掌握 HTTP/3 / QUIC 的四大核心技术亮点',
    scenario: '分析移动端 APP 与弱网视频/API 接入 HTTP/3 CDN 带来的首屏加速收益。',
    interviewQuestion: '如果公司内网防火墙出于历史安全策略把外出的 **UDP 443 端口**全封死了，开启 HTTP/3 的浏览器访问站会直接打不开吗？（不会！浏览器通常会并行回落或通过 `Alt-Svc` 探测失败后平滑降级回 HTTPS/2 over TCP！）',
    source: SOURCES.MDN_HTTP,
  },

  // === 判断题 (5) ===
  {
    id: 'HTTP-119', module: 'HTTP', topic: 'CORS', type: '判断题', difficulty: '入门', studyDate: '12月29日',
    title: '跨域 POST 报错 CORS error 就代表服务端一定没有收到且没执行该请求',
    prompt: '判断对错：前端发生跨域请求并在控制台报 CORS 拦截错误时，说明请求根本没有发出去，后端业务逻辑肯定没有被执行。（A. 正确 / B. 错误）',
    opts: [
      '正确（浏览器拦截了发送动作，后端完全无感知）',
      '错误（对于简单请求甚至许多实际请求，数据包确实已经发到后端且后端可能已写库执行，只是浏览器收到响应后检查发现缺少允许 CORS 头，才拒绝把响应内容交还给前端 JS！）',
      '仅在 HTTPS 下如此',
      '仅在 Firefox 下如此'
    ],
    answer: 'B',
    explanation: '非常重要！如果是不触发 `OPTIONS` 预检的简单跨域 `POST` 表单请求，请求会实实在在穿透到后端被执行，所以**绝不能指望靠前端“没配 CORS”来替代后端的 CSRF 防护和鉴权校验**！',
    objective: '破除“CORS 能防住后端不被未授权调用”的安全错觉',
    scenario: '理解 CORS 只是放松浏览器读取响应的开关，而不是服务端身份访问控制开关。',
    interviewQuestion: '既然后端没配 CORS 也能被简单请求打进来甚至能被 `curl` 直接调用，那 CORS 到底保护了谁？（保护的是**登录了某网站的用户浏览器不被第三方恶意网页偷读出该网站返回给用户的敏感数据**！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-120', module: 'HTTP', topic: '缓存', type: '判断题', difficulty: '入门', studyDate: '12月29日',
    title: 'Cache-Control: no-cache 会完全禁用本地一切缓存保存',
    prompt: '判断对错：`Cache-Control: no-cache` 的语义是告诉浏览器禁止在硬盘和内存中存储任何缓存副本。（A. 正确 / B. 错误）',
    opts: [
      '正确（完全不落盘不存内存）',
      '错误（`no-store` 才是完全不存；`no-cache` 允许存本地缓存，只是每次复用前必须向服务器协商校验确认没过期）',
      '在移动端正确、桌面端错误',
      '只对图片生效'
    ],
    answer: 'B',
    explanation: '再强调一遍：`no-cache` = 存但必验（Must Revalidate）；`no-store` = 彻底不存！',
    objective: '消除高频面试概念混淆',
    scenario: '配置 Nginx 静态网页入口缓存策略。',
    interviewQuestion: '如果给单页应用的 `index.html` 设置 `Cache-Control: max-age=604800`，重新打包发布新版本前端代码后用户最容易抱怨什么？（旧 `index.html` 里引用的旧哈希 JS/CSS 已经被服务器删掉了，用户打开网页强缓存加载旧 HTML 去请求已不存在的旧 JS 直接白屏 404！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-121', module: 'HTTP', topic: 'ETag', type: '判断题', difficulty: '基础应用', studyDate: '12月29日',
    title: '命中 304 Not Modified 时服务器只需发响应头不传响应体',
    prompt: '判断对错：当客户端带 `If-None-Match` 请求且命中服务器资源未修改时，服务器返回 `304 Not Modified` 并重新把完整 JSON 体再发送一遍以防损坏。（A. 正确 / B. 错误）',
    opts: [
      '正确（304 也会带着完整 Body）',
      '错误（304 响应禁止携带响应体 Body，只返回状态行和轻量头部，以此省去大体积数据的重复传输开销）',
      '仅针对图片不传 Body',
      '只有 HTTP/2 才省略 Body'
    ],
    answer: 'B',
    explanation: '如果 304 还把完整 Body 再发一遍，那协商缓存节省流量的意义就彻底归零了！304 响应根据规范绝不包含消息体。',
    objective: '明确 304 响应节省带宽的本质',
    scenario: '分析抓包里 304 响应字节数只有两三百字节的原因。',
    interviewQuestion: '按 F5 普通刷新和 Ctrl+F5 强制刷新，浏览器发出的请求头在缓存控制上有什么区别？（普通刷新常发 `Cache-Control: max-age=0` 带上 `If-None-Match` 走协商 304；Ctrl+F5 强刷则发 `Cache-Control: no-cache` 并刻意去掉协商头要求服务器吐全新 200！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-122', module: 'HTTP', topic: 'HTTP/2', type: '判断题', difficulty: '基础应用', studyDate: '12月29日',
    title: 'HTTP/2 使用二进制帧替代了 HTTP/1.1 的纯文本明文行格式',
    prompt: '判断对错：HTTP/2 不再使用换行符分隔的纯文本起始行与头部，而是把 HTTP 方法、路径、状态码等全部封装在二进制帧（Frames）里传输。（A. 正确 / B. 错误）',
    opts: [
      '正确（虽然应用语义 GET/200/Header 保持不变，但线路编码改成了二进制帧 + HPACK 首部块）',
      '错误（HTTP/2 依然是纯文本字符串行传输）',
      '仅请求体是二进制',
      'HTTP/2 把 GET 换成了二进制数字 1'
    ],
    answer: 'A',
    explanation: 'HTTP/2 做到了“**语义 100% 向后兼容 HTTP/1.1（方法/路径/状态码/头字段语义不变），但底层传输表现全面二进制分帧化**”，用 `:method`、`:path`、`:status` 等伪头部装进 HEADERS 帧，解析更高效、彻底告别文本换行解析歧义漏洞（如 HTTP 请求走私攻击大幅减少）。',
    objective: '理解 HTTP/2 二进制分帧层与“语义不变、编码升级”哲学',
    scenario: '解释为什么不能再用 `telnet` 敲纯文本字符直接连 HTTP/2 端口调试，而需要用 `curl --http2` 或抓包工具自动解码。',
    interviewQuestion: 'HTTP/2 里的 `:method`、`:path`、`:scheme`、`:status` 叫什么？（伪头部字段 Pseudo-Header Fields，必须排在普通头之前。）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-123', module: 'HTTP', topic: 'Location', type: '判断题', difficulty: '入门', studyDate: '12月29日',
    title: '301 永久重定向与 302 临时重定向的浏览器及搜索引擎缓存差异',
    prompt: '判断对错：服务器返回 `301 Moved Permanently` 时浏览器和搜索引擎倾向于长期缓存新地址并更新索引；而登录拦截跳转或灰度临时引流应当返回 `302 Found`（或 `307`）避免浏览器把跳转死死缓存住。（A. 正确 / B. 错误）',
    opts: [
      '正确（用错 301 做临时维护页跳转会导致维护结束后用户浏览器依然被强缓存卡在维护页）',
      '错误（301 和 302 浏览器缓存行为完全相同）',
      '301 只允许站内跳转',
      '302 会导致搜索引擎立刻删除原站点索引'
    ],
    answer: 'A',
    explanation: '真实线上经典踩坑：系统临时维护 1 小时，运维不小心在 Nginx 配了 `return 301 /maintenance.html` 而不是 `302`；结果 1 小时后维护完恢复原站，老用户浏览器强缓存着 301 死活还是跳回维护页，必须清缓存才解脱！',
    objective: '分清 301（永久转移可缓存）与 302/307（临时跳转不长缓存）的真实运维影响',
    scenario: '配置全站 `http -> https` 强制跳转（用 301 或 308）与未登录重定向（用 302）。',
    interviewQuestion: '为什么现代 REST 接口如果要把 `POST /old-create` 临时或永久重定向到新地址并要求客户端继续用 `POST`（不要在跳转时擅自被浏览器改成 `GET`），应该用 `307`/`308` 而不是老的 `302`/`301`？（规范历史上很多浏览器会把 301/302 的 POST 跳转降级成 GET，而 `307 Temporary Redirect` 和 `308 Permanent Redirect` 严格保证原方法与请求体原封不动保留！）',
    source: SOURCES.MDN_HTTP,
  },

  // === 填空题 (5) ===
  {
    id: 'HTTP-124', module: 'HTTP', topic: 'CORS', type: '填空题', difficulty: '基础应用', studyDate: '12月29日',
    title: '允许浏览器跨域前端携带 Cookie 凭证所需的响应头名称',
    prompt: '为了让前端跨域请求可以携带 Cookie 或 HTTP 认证凭证，后端除了指定精确的 `Access-Control-Allow-Origin` 外，还必须在响应中返回：`________________: true`（请填写完整标准 HTTP 响应头字段名）。',
    answer: 'Access-Control-Allow-Credentials',
    acceptableAnswers: ['Access-Control-Allow-Credentials', 'access-control-allow-credentials'],
    explanation: '必须同时满足：前端开启 `credentials: "include"`（或 `withCredentials: true`）、后端指定精确 Origin（不能用 `*`）且响应头包含 `Access-Control-Allow-Credentials: true`。',
    objective: '准确拼写 CORS 凭证允许响应头',
    scenario: 'FastAPI `CORSMiddleware` 底层生成的实际响应头排查。',
    interviewQuestion: '如果后端只配了 `Access-Control-Allow-Credentials: true`，前端忘记传 `credentials: "include"`，浏览器发跨域 `fetch` 会自动带 Cookie 吗？（不会！前后端必须双向同时开启才发送并暴露。）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-125', module: 'HTTP', topic: 'CORS', type: '填空题', difficulty: '入门', studyDate: '12月29日',
    title: 'CORS 预检请求所使用的 HTTP 请求方法',
    prompt: '当跨域请求携带 `Content-Type: application/json` 或 `Authorization` 头时，浏览器在正式请求前自动发送的预检请求使用的 HTTP 方法是：________（全大写）。',
    answer: 'OPTIONS',
    acceptableAnswers: ['OPTIONS', 'options'],
    explanation: '预检请求恒定使用 `OPTIONS` 方法，并在请求头携带 `Origin`、`Access-Control-Request-Method` 和 `Access-Control-Request-Headers` 问路。',
    objective: '熟记 CORS 预检方法 OPTIONS',
    scenario: '在 Nginx/FastAPI 访问日志中识别浏览器预检流量。',
    interviewQuestion: '`OPTIONS` 方法属于安全方法还是非安全方法？它是幂等的吗？（`OPTIONS` 既是安全方法也是幂等方法，它只询问服务器允许的通讯选项，不改动任何业务资源。）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-126', module: 'HTTP', topic: 'ETag', type: '填空题', difficulty: '基础应用', studyDate: '12月29日',
    title: '客户端提交 ETag 做协商缓存校验时携带的请求头名',
    prompt: '浏览器上次收到响应头 `ETag: "abc123"` 后，下次请求向服务器验证缓存是否失效时，需要把 `"abc123"` 放进请求头 `________________` 中发出（请填写完整标准请求头名称）。',
    answer: 'If-None-Match',
    acceptableAnswers: ['If-None-Match', 'if-none-match'],
    explanation: '语义直译非常直观：“如果（服务器上最新 ETag）和这几个全都不匹配，再给我传回新内容；否则直接给 304！”。',
    objective: '牢记与 ETag 协商缓存配对的请求头名称 If-None-Match',
    scenario: '在 Python 客户端或 Web 框架里手工实现增量缓存同步检查。',
    interviewQuestion: '用 Python `requests` 拉取 GitHub Releases 接口不想每次白耗 API 速率配额时，带上什么请求头能在数据未变更时直接白嫖 `304` 不扣配额？（正是保存上次响应的 `ETag`，下次带着 `If-None-Match` 去请求！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-127', module: 'HTTP', topic: 'HTTP/3', type: '填空题', difficulty: '入门', studyDate: '12月29日',
    title: 'HTTP/3 底层所基于的传输层协议缩写',
    prompt: '不同于 HTTP/1.1 和 HTTP/2 都运行在 TCP 之上，HTTP/3 改为运行在基于 UDP 构建的 ________ 协议之上，从而在传输层实现了多路独立流并彻底消除了 TCP 队头阻塞。',
    answer: 'QUIC',
    acceptableAnswers: ['QUIC', 'quic'],
    explanation: 'QUIC（最初源自 Quick UDP Internet Connections）现已正式成为 IETF RFC 9000 标准传输协议，也是 HTTP/3 的基石。',
    objective: '掌握 HTTP/3 与 QUIC 协议的直接对应关系',
    scenario: '梳理 HTTP 三代协议传输栈差异。',
    interviewQuestion: '在 HTTP/2 栈中，TCP 之上有一层独立 TLS，TLS 之上才是 HTTP/2；在 HTTP/3 中 TLS 1.3 是放在哪里？（TLS 1.3 直接深度融进了 QUIC 内部一起协同握手和包头加密！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-128', module: 'HTTP', topic: '缓存', type: '填空题', difficulty: '基础应用', studyDate: '12月29日',
    title: '防止响应同时被共享 CDN 缓存混发给其他用户的敏感隔离指令',
    prompt: '某查询当前用户专属折扣价的接口允许用户个人浏览器本地临时缓存 60 秒，但**绝不允许**公司网关代理或 CDN 共享缓存给别的用户。应在 `Cache-Control` 中显式设置指令 `________, max-age=60`。',
    answer: 'private',
    acceptableAnswers: ['private', 'PRIVATE'],
    explanation: '`Cache-Control: private` 明确声明该响应只归终端单一用户的私有缓存所有，任何中间共享代理/CDN 绝对禁止存储复用！',
    objective: '掌握 private vs public 缓存指令的隐私安全边界',
    scenario: '避免因错配 `Cache-Control: public` 造成跨用户串号泄露事故。',
    interviewQuestion: '如果这个接口带有 `Authorization` 请求头，且响应没有显式写 `Cache-Control: public` 或 `s-maxage`，符合 RFC 的共享缓存默认会缓存它吗？（规范规定带 `Authorization` 头的响应默认不进共享缓存，除非显式允许 `public`/`must-revalidate`/`s-maxage`，但显式加上 `private` 或 `no-store` 是最稳妥的安全防御！）',
    source: SOURCES.MDN_HTTP,
  },

  // === 代码阅读题 (8) ===
  {
    id: 'HTTP-129', module: 'HTTP', topic: 'CORS', type: '代码阅读题', difficulty: '基础应用', studyDate: '12月29日',
    title: '阅读 FastAPI CORSMiddleware 常见配置 Bug 排查',
    prompt: `阅读下面 FastAPI 跨域中间件配置代码，当浏览器前端 \`http://localhost:5173\` 带着 Cookie（\`credentials: "include"\`）发起 \`POST /api/login\` 时，为什么浏览器仍报错阻止该请求？

\`\`\`python
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
\`\`\`

以下分析完全准确的是？`,
    opts: [
      '因为 `allow_methods` 不能写成 `["*"]`',
      '因为开启了 `allow_credentials=True` 时，浏览器 CORS 协议**禁止** `Access-Control-Allow-Origin` 为通配符 `"*"`；必须改成具体的受信任前端源列表如 `allow_origins=["http://localhost:5173"]`',
      '因为 `CORSMiddleware` 必须加在路由定义之前才有效，放后面无效',
      '因为登录 POST 不支持跨域'
    ],
    answer: 'B',
    explanation: 'Starlette/FastAPI 的 `CORSMiddleware` 在遇到 `allow_origins=["*"]` 且 `allow_credentials=True` 时（老版本会直接吐 `*` 被浏览器拒绝，新版甚至可能在预检或源匹配时出现严格限制行为），生产与联调一律应当把 `allow_origins` 配成具体的前端源清单 `["http://localhost:5173", "https://app.example.com"]`！',
    objective: '能够一眼看穿 FastAPI CORSMiddleware 中 `*` 与 `allow_credentials=True` 的致命组合坑',
    scenario: '未来配置 FastAPI 后端配合 React/Vue 前端联调认证接口必踩排错题。',
    interviewQuestion: '如果本地开发前端可能开在 `http://localhost:5173` 也可能开在 `http://127.0.0.1:5173`，为什么 FastAPI 只写 `localhost:5173` 时用 `127.0.0.1` 打开页面还是会跨域失败？（因为 `localhost` 和 `127.0.0.1` 字符串主机名不同，属于不同 Origin！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-130', module: 'HTTP', topic: 'CORS', type: '代码阅读题', difficulty: '进阶应用', studyDate: '12月29日',
    title: '分析 CORS 预检请求报文并预测是否放行',
    prompt: `观察前端发往后端的一组实际抓包 HTTP 请求与响应报文：

\`\`\`http
-- 请求 --
OPTIONS /api/products/P001 HTTP/1.1
Host: api.inventory.local:8000
Origin: https://admin.inventory.local
Access-Control-Request-Method: PATCH
Access-Control-Request-Headers: authorization, content-type

-- 服务端响应 --
HTTP/1.1 204 No Content
Access-Control-Allow-Origin: https://admin.inventory.local
Access-Control-Allow-Methods: GET, POST
Access-Control-Allow-Headers: Content-Type, Authorization
Access-Control-Max-Age: 3600
\`\`\`

浏览器收到这份 \`204\` 预检响应后，紧接着还会把真正的 \`PATCH /api/products/P001\` 发出去吗？`,
    opts: [
      '会，因为预检返回了 `204` 成功状态码且 Origin 与 Headers 都匹配',
      '**不会！** 浏览器将直接拦截并报错，因为请求想用的方法是 `PATCH`，但响应头 `Access-Control-Allow-Methods` 里只允许了 `GET, POST` 遗漏了 `PATCH`',
      '会，因为 `Access-Control-Max-Age: 3600` 会自动放行所有方法',
      '会，只要 Origin 对了方法和头无所谓'
    ],
    answer: 'B',
    explanation: '预检返回 `200`/`204` 只是 HTTP 层表示“我回答了你的询问”，浏览器还要逐项严格核对 3 件事：`Allow-Origin` 匹配来源、`Allow-Methods` 包含即将发送的方法（此处缺少 `PATCH`！）、`Allow-Headers` 包含所有非简单自定义头。缺一立刻阻断！',
    objective: '学会通过抓包直接看懂 OPTIONS 预检请求与响应的逐项校验规则',
    scenario: '线上突然发现 GET/POST 好使，一改 PATCH/DELETE 就报跨域错误时的快速定位。',
    interviewQuestion: '如果把 `PATCH` 补进 `Access-Control-Allow-Methods` 后一切正常了，那么接下来 1 小时内再次对同一 URL 发起同样头部的 `PATCH` 时还会重发 `OPTIONS` 吗？（不会！因为 `Access-Control-Max-Age: 3600` 缓存在了浏览器预检缓存中。）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-131', module: 'HTTP', topic: 'ETag', type: '代码阅读题', difficulty: '基础应用', studyDate: '12月29日',
    title: '阅读基于 ETag 的客户端增量同步 Python 代码逻辑',
    prompt: `阅读下面使用模拟缓存与 \`ETag\` 拉取商品清单的 Python 函数逻辑，如果连续调用两次 \`sync_catalog()\` 且期间服务端商品数据**没有发生任何修改**，第二次调用的返回值及打印结果是？

\`\`\`python
local_cache = {"etag": None, "items": None}

def fake_server(if_none_match: str | None) -> tuple[int, str, list | None]:
    current_etag = '"sha256-99ab"'
    if if_none_match == current_etag:
        return 304, current_etag, None
    return 200, current_etag, [{"sku": "P1", "price": 100}]

def sync_catalog():
    status, etag, data = fake_server(local_cache["etag"])
    if status == 304:
        print("hit-304")
        return local_cache["items"]
    print("fetch-200")
    local_cache["etag"] = etag
    local_cache["items"] = data
    return data

r1 = sync_catalog()
r2 = sync_catalog()
print(len(r2))
\`\`\``,
    opts: [
      '打印 `fetch-200` / `fetch-200` / `1`',
      '打印 `fetch-200` / `hit-304` / `1`（第二次命中 304 直接复用本地缓存列表）',
      '打印 `fetch-200` / `hit-304` / 抛出 `TypeError: object of type NoneType has no len()`',
      '打印 `hit-304` / `hit-304` / `0`'
    ],
    answer: 'B',
    explanation: '第一次 `etag` 是 `None`，服务端返回 `200` + ETag + 1 条数据并写入 `local_cache`；第二次请求带上了 `"sha256-99ab"`，服务端直接匹配返回 `(304, ..., None)`，客户端稳稳返回本地缓存里的 `[{"sku": "P1", "price": 100}]`，长度为 `1`。',
    objective: '看懂服务端和客户端协同处理 200 vs 304 协商缓存的状态流转代码',
    scenario: '在同步上游供货商全量商品表客户端中节省 99% 重复下载带宽。',
    interviewQuestion: '如果客户端的本地缓存文件意外被用户删除了（`local_cache["items"]` 为 `None`），但忘删 `etag` 导致继续发出了 `If-None-Match` 拿回 `304`，会发生什么严重 Bug？（`return None` 空指针崩溃！所以本地缓存实体和 `ETag` 元数据必须原子绑定管理，缓存实体不在时绝不能带旧 `ETag`！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-132', module: 'HTTP', topic: '缓存', type: '代码阅读题', difficulty: '基础应用', studyDate: '12月29日',
    title: '判断多条 Cache-Control 指令组合后的实际生效优先级',
    prompt: `某 Nginx 配置不小心对同一份静态 JSON 字典接口输出了如下看似矛盾的响应头组合：

\`\`\`http
HTTP/1.1 200 OK
Expires: Wed, 21 Oct 2035 07:28:00 GMT
Cache-Control: no-cache, max-age=86400
ETag: "cat-v5"
\`\`\`

符合现代 HTTP 规范的浏览器会如何对待这份响应？`,
    opts: [
      '直接听 `Expires` 的，一直强缓存到 2035 年',
      '`Cache-Control` 优先级高于 `Expires`；且在 `Cache-Control` 内部只要存在 `no-cache`，浏览器即使存了本地副本也必须在每次复用前发请求向服务端协商验证（带上 `If-None-Match: "cat-v5"`）',
      '浏览器报错拒绝解析整份响应',
      '因为后面写了 `max-age=86400` 覆盖了前面的 `no-cache`，所以一天内完全不发请求'
    ],
    answer: 'B',
    explanation: '规范上 `no-cache` 等效于“存前必协商”（在概念效果上类似于先失效 `max-age=0, must-revalidate`），且 `Cache-Control` 始终覆盖旧时代的 `Expires`。很多工程师正是因为忘了某个上游加了 `no-cache` 而纳闷“为什么我明明配了 `max-age=86400` 它还是每次请求返 304”！',
    objective: '准确判断 Expires 与 Cache-Control 冲突组合的实际行为',
    scenario: '排查为什么上线配了 `max-age` 却依然产生大量 `304` 校验请求。',
    interviewQuestion: '怎么在 Chrome DevTools 的 Network 面板一眼分辨一个请求走的是**强缓存**还是**协商缓存**？（强缓存状态码显示灰色 `200 (from disk cache / memory cache)` 且没有真实网络耗时；协商缓存会真实向服务端发包并显示绿色/灰色 `304`！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-133', module: 'HTTP', topic: 'HTTP/1.1', type: '代码阅读题', difficulty: '基础应用', studyDate: '12月29日',
    title: '分析 HTTP/1.1 持久连接下的分块传输编码（Transfer-Encoding: chunked）报文',
    prompt: `抓包发现某动态接口返回的 HTTP/1.1 响应没有 \`Content-Length\`，而是长下面这样（其中 \`5\` 和 \`6\` 为十六进制数）：

\`\`\`http
HTTP/1.1 200 OK
Content-Type: text/plain; charset=utf-8
Transfer-Encoding: chunked

5
hello
6
 world
0

\`\`\`

客户端按 HTTP/1.1 协议完整解码组装出的正文内容是什么，为什么这种模式下不需要提前知道 \`Content-Length\`？`,
    opts: [
      '正文是 `"5hello6 world0"`；因为服务器懒得算长度',
      '正文是 `"hello world"`；服务器通过每块前的十六进制长度前缀（`5` 字节、`6` 字节）和末尾的 **`0` 长度结束块**标志流传输完毕，非常适合大模型流式输出（SSE）或边查数据库边吐数据，无需等整包全算完就能一边生成一边往外发！',
      '正文是 `"hello"`；遇到 `6` 会报错断开',
      '只有在 HTTP/2 里才有 chunked 分块传输'
    ],
    answer: 'B',
    explanation: 'Chunked 编码是 HTTP/1.1 支持流式响应的基石！每个块格式为 `<hex-size>\r\n<data>\r\n`，最后以 `0\r\n\r\n` 结束。另外请注意：**HTTP/2 和 HTTP/3 原生用二进制 `DATA` 帧的 `END_STREAM` 标志界定流结束，因此协议明确禁止在 HTTP/2 头部再出现 `Transfer-Encoding: chunked`！**',
    objective: '看懂 Transfer-Encoding: chunked 十六进制分块格式与流式输出适用场景',
    scenario: '理解大文件动态导出流、SSE/AI 流式响应为何能边吐字边到达浏览器。',
    interviewQuestion: '如果一个响应同时既写了 `Content-Length` 又写了 `Transfer-Encoding: chunked`，这不仅违反协议规范还会诱发什么严重 Web 漏洞？（经典 **HTTP Request Smuggling 请求走私漏洞**，前后端代理对长度理解不一导致边界错乱！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-134', module: 'HTTP', topic: 'ETag', type: '代码阅读题', difficulty: '进阶应用', studyDate: '12月29日',
    title: '阅读服务端乐观锁更新接口（If-Match + 412）Python 实现',
    prompt: `阅读下面处理商品修改的服务端伪代码。假如商品 \`P001\` 初始版本号 \`version = 1\`，A 和 B 两名管理员同时打开了编辑弹窗拿到了 \`ETag: "v1"\`；管理员 A 率先提交成功，紧接着 2 秒后管理员 B 也提交了自己页上改好的新价格。管理员 B 的请求会得到什么结果？

\`\`\`python
def update_product(sku: str, new_price: float, if_match: str | None, db: dict):
    item = db.get(sku)
    if not item:
        return 404, {"error": "NOT_FOUND"}
    current_etag = f'"v{item["version"]}"'
    if not if_match:
        return 428, {"error": "PRECONDITION_REQUIRED"}
    if if_match != current_etag:
        return 412, {"error": "PRECONDITION_FAILED", "latest": item}
    item["price"] = new_price
    item["version"] += 1
    return 200, {"etag": f'"v{item["version"]}"', "item": item}
\`\`\``,
    opts: [
      '返回 `200`，管理员 B 直接默默覆盖了管理员 A 的修改',
      '管理员 A 把 `version` 推进到了 `2`（当前 ETag 变成 `"v2"`）；管理员 B 带着旧的 `If-Match: "v1"` 提交时被精准拦下，返回 **`412 Precondition Failed`** 并附带最新数据让 B 决定是否合并重新保存',
      '返回 `428` 报错缺少头',
      '返回 `304 Not Modified`'
    ],
    answer: 'B',
    explanation: '这就是标准 HTTP 规范内置的**乐观并发控制（Optimistic Locking）**！无需给记录加长期死锁占用数据库，只需要求更新时带 `If-Match` 校验版本指纹（同时漏传可返 `428 Precondition Required`），一旦中途被别人抢改过立刻返回 `412` 保护数据不被盲目覆盖。',
    objective: '读懂 If-Match + 412 / 428 乐观锁防并发覆盖代码',
    scenario: '升级 `Inventory_Manager_test` API 多人同时编辑同一商品库存/定价时的并发冲突防护。',
    interviewQuestion: '如果客户端带 `If-Match: *` 提交更新，在 HTTP 协议里代表什么意思？（只要目标资源已存在不管什么版本都匹配；而带 `If-None-Match: *` 常配合 `PUT` 表示“仅当资源不存在时才创建，绝不覆盖已有资源”！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-135', module: 'HTTP', topic: 'HTTP/2', type: '代码阅读题', difficulty: '基础应用', studyDate: '12月29日',
    title: '根据多路复用时间线对比 HTTP/1.1 与 HTTP/2 请求耗时',
    prompt: `假设网络单向 RTT = 100ms（一个完整请求发过去等回来至少 100ms，忽略连接握手），前端页面在同一瞬间需要同时加载 3 个互不依赖的接口：\`/a\`（后端计算 200ms）、\`/b\`（后端计算 50ms）、\`/c\`（后端计算 50ms）。若浏览器**只使用单条 TCP 连接**，分别跑在 HTTP/1.1（串行非 Pipelining）与 HTTP/2 上，全部 3 个接口完成总共大约各耗时多少？`,
    opts: [
      'HTTP/1.1 约 300ms，HTTP/2 约 300ms',
      'HTTP/1.1 必须依次串行 `(100+200) + (100+50) + (100+50) = 600ms`；HTTP/2 在单条连接上同时并发 3 条 Stream 交错发送，总耗时主要由最慢那条决定，约为 **`100 + 200 = 300ms`**',
      'HTTP/1.1 约 600ms，HTTP/2 约 50ms',
      '两者都是 600ms，因为都只有 1 条 TCP 连接'
    ],
    answer: 'B',
    explanation: '用小学生算术就能直观秒懂 HTTP/2 多路复用的巨大威力：在唯一 1 条连接上，HTTP/1.1 只能等 `/a` 彻底来回完 300ms 后才轮到 `/b` 出发再花 150ms、最后 `/c` 150ms 共计 600ms；HTTP/2 第 0ms 就把三个请求帧一起扔出去并发计算，`/b` `/c` 第 150ms 先回，`/a` 第 300ms 全部收齐，直接省掉一半延迟！',
    objective: '定量直观理解 HTTP/2 单连接多路复用带来的延迟削减收益',
    scenario: '向产品经理解释为什么多接口聚合页启用 HTTP/2 后首屏提速明显。',
    interviewQuestion: '那如果把这单条网络模拟加上“丢了 1 个数据包触发 TCP 重传 200ms”，HTTP/2 和 HTTP/3 的表现又会出现什么分水岭？（HTTP/2 整条 TCP 上三条流全被挂起卡住等这 200ms；HTTP/3 只卡丢包的某 1 条流，另外两条流照样按时返回！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-136', module: 'HTTP', topic: 'Location', type: '代码阅读题', difficulty: '基础应用', studyDate: '12月29日',
    title: '追踪带 Location 重定向后 HTTP 请求方法变化的陷阱',
    prompt: `查看下面一段用客户端向旧接口发送 \`POST\` 请求并收到服务端重定向响应的交互日志：

\`\`\`http
POST /v1/orders HTTP/1.1
Content-Type: application/json

{"sku": "P1", "qty": 2}

<-- 服务端响应 --
HTTP/1.1 302 Found
Location: https://api.example.com/v2/orders
\`\`\`

标准 HTTP 客户端/浏览器收到 \`302\` 后默认很可能会对 \`/v2/orders\` 发出什么请求，服务端若想确保客户端一定继续用 \`POST\` 带原 JSON 体过去该改用哪个状态码？`,
    opts: [
      '默认一定继续发 `POST`；应改用 `301`',
      '历史上大多数客户端与浏览器（含 Python `requests` 处理 301/302 时）会把重定向后的请求降级改写成 **`GET`** 并丢弃 JSON 请求体！若必须原封不动保留 `POST` 方法和请求体，应返回 **`307 Temporary Redirect`**（临时）或 **`308 Permanent Redirect`**（永久）',
      '会改成 `OPTIONS` 方法',
      '客户端会直接退出报错不会跳转'
    ],
    answer: 'B',
    explanation: 'Python `requests` 源码也遵循浏览器历史惯例：收到 `301`/`302` 且原方法是 `POST` 时会把跳转请求改写成 `GET`（丢掉原来的 JSON Body）！只有服务端明确返回 **`307`** 或 **`308`**（或极少情况 302 仅对 POST 有特殊处理但非常不推荐）才严格保证保持原始 `POST` 与 Body 转发！',
    objective: '掌握 301/302 会把 POST 跳转变为 GET 的历史兼容陷阱及 307/308 的现代解法',
    scenario: '迁移旧 API 接口域名/路径时防止 POST 创建请求跳转后变成 405 Method Not Allowed。',
    interviewQuestion: '如果遇到老的第三方网关就是返回了 `303 See Other`，它本来又是设计来干嘛的？（`303` 专门明确约定“我已处理完你这次 POST 提交，请自动改为用 **`GET`** 去跳转到 `Location` 展示结果页”，比如防止表单提交后刷新重复提交的 PRG 模式！）',
    source: SOURCES.MDN_HTTP,
  },

  // === 编程题 (7) ===
  {
    id: 'HTTP-137', module: 'HTTP', topic: 'CORS', type: '编程题', difficulty: '基础应用', studyDate: '12月29日',
    title: '编写生产安全的 CORS 响应头生成器（含 Origin 白名单与 Credentials 保护）',
    prompt: '请编写函数 `build_cors_headers(request_origin: str | None, allowed_origins: set[str], allow_credentials: bool = False) -> dict[str, str]`：1）如果 `request_origin` 为空，返回空字典 `{}`（非跨域请求无需额外 CORS 头）；2）若 `allow_credentials=True` 且 `"*" in allowed_origins`，直接抛出 `ValueError("allow_credentials=True 时不允许通配符 *")`；3）若 `"*" in allowed_origins`（且不开凭证），返回 `{"Access-Control-Allow-Origin": "*"}`；4）若 `request_origin in allowed_origins`，精确返回 `Access-Control-Allow-Origin: request_origin`、`Vary: Origin`，且当 `allow_credentials=True` 时加上 `Access-Control-Allow-Credentials: true`；5）未命中白名单则返回 `{}`（绝不放行未授权源！）。',
    answer: '见参考代码与验收标准',
    explanation: '严密的白名单策略绝不会直接把客户端传来的任意 `Origin` 原封不动反射回响应头（那等于把整个受凭证保护的后台向全世界黑客页面敞开！）。',
    objective: '亲手实现无漏洞的 Origin 白名单校验与 Vary: Origin 响应头生成逻辑',
    scenario: '在手写 HTTP 代理/网关或自定义框架中间件中安全管理跨域白名单。',
    referenceCode: `def build_cors_headers(
    request_origin: str | None,
    allowed_origins: set[str],
    allow_credentials: bool = False,
) -> dict[str, str]:
    if allow_credentials and "*" in allowed_origins:
        raise ValueError("allow_credentials=True 时不允许使用通配符 '*'")

    if not request_origin:
        return {}

    if "*" in allowed_origins:
        return {"Access-Control-Allow-Origin": "*"}

    if request_origin in allowed_origins:
        headers = {
            "Access-Control-Allow-Origin": request_origin,
            "Vary": "Origin",
        }
        if allow_credentials:
            headers["Access-Control-Allow-Credentials"] = "true"
        return headers

    return {}`,
    interviewQuestion: '为什么有些有漏洞的教程写 `if origin: return {"Access-Control-Allow-Origin": origin, "Access-Control-Allow-Credentials": "true"}` 会酿成重大安全漏洞？（它对所有来访域名无条件反射 Origin 且开启 Credentials，任何恶意钓鱼网站都能直接用 JS 读出用户在这台服务器上的隐私接口响应！）',
    source: SOURCES.MDN_HTTP,
    codingSpec: {
      inputReq: 'request_origin 字符串或 None、允许源集合 allowed_origins、bool 开关 allow_credentials',
      outputReq: '规范化的 CORS 响应头字典，不安全配置抛 ValueError，非法源返 {}',
      constraints: '禁止 credentials=True 配 *；精确白名单必须加 Vary: Origin',
      example: 'build_cors_headers("http://localhost:5173", {"http://localhost:5173"}, True) ->含 Allow-Origin、Vary、Allow-Credentials',
      testCases: [
        { input: 'allowed={"*"}, allow_credentials=True', expected: '抛出 ValueError' },
        { input: 'origin="https://evil.com", allowed={"https://app.com"}', expected: '返回 {}' },
        { input: 'origin="https://app.com", allowed={"https://app.com"}, creds=True', expected: '准确包含 Allow-Origin, Vary: Origin, Allow-Credentials: true' }
      ],
      acceptanceCriteria: [
        '第一时间拦截 * + credentials 危险组合',
        '非白名单 Origin 不生成任何 Allow-Origin',
        '动态回显白名单 Origin 时必带 Vary: Origin'
      ],
      approach: '先校验全局配置冲突，再判断有无 Origin，依次匹配通配符或白名单集合并附加 Vary 与 Credentials。'
    }
  },
  {
    id: 'HTTP-138', module: 'HTTP', topic: 'ETag', type: '编程题', difficulty: '基础应用', studyDate: '12月29日',
    title: '编写带 ETag 协商缓存支持的服务端商品目录接口处理器',
    prompt: '为 `Inventory_Manager_test` 编写 `handle_get_products(products: list[dict], request_headers: dict[str, str]) -> tuple[int, dict[str, str], str | None]`：1）将 `products` 用规范化 JSON 序列化（`sort_keys=True, ensure_ascii=False`）并用 `hashlib.sha256` 取前 16 位生成带双引号包裹的标准强 ETag（例如 `"a1b2c3d4..."`）；2）大小写不敏感地读取请求头 `If-None-Match`（兼容客户端传多逗号分隔值如 `"x", "y"` 或 `*`）；3）如果命中，返回 `(304, {"ETag": etag, "Cache-Control": "no-cache"}, None)`；4）未命中则返回 `(200, {"ETag": etag, "Cache-Control": "no-cache", "Content-Type": "application/json; charset=utf-8"}, body_json)`。',
    answer: '见参考代码与验收标准',
    explanation: '`sort_keys=True` 保证只要商品列表内容完全一样哪怕字典键顺微调都不会误改哈希导致缓存失效；`If-None-Match` 规范允许携带多个以逗号分隔的 ETag 值（或弱前缀或 `*`），拆开集合判断即可稳健处理。',
    objective: '掌握强 ETag 计算规则（标准双引号包裹）、If-None-Match 大小写不敏感解析与 304 零响应体返回',
    scenario: '直接给 `Inventory_Manager_test` 的全量商品读取接口加上协商缓存省流能力。',
    referenceCode: `import hashlib
import json

def compute_etag(payload_str: str) -> str:
    digest = hashlib.sha256(payload_str.encode("utf-8")).hexdigest()[:16]
    return f'"{digest}"'

def handle_get_products(
    products: list[dict],
    request_headers: dict[str, str],
) -> tuple[int, dict[str, str], str | None]:
    body_json = json.dumps(products, ensure_ascii=False, sort_keys=True)
    etag = compute_etag(body_json)

    lower_headers = {k.lower(): v for k, v in request_headers.items()}
    inm = lower_headers.get("if-none-match", "").strip()
    candidates = {tag.strip() for tag in inm.split(",") if tag.strip()}

    base_headers = {
        "ETag": etag,
        "Cache-Control": "no-cache",
    }
    if "*" in candidates or etag in candidates:
        return 304, base_headers, None

    base_headers["Content-Type"] = "application/json; charset=utf-8"
    return 200, base_headers, body_json`,
    interviewQuestion: '为什么 HTTP 规范要求 ETag 值外面必须包一层英文双引号（如 `"abc123"`），而不能裸写 `ETag: abc123`？（RFC 9110 语法规定强/弱 ETag 本身是一个带引号的 opaque-tag 字符串，不加引号在部分严谨代理和客户端解析器里会直接失效！）',
    source: SOURCES.MDN_HTTP,
    codingSpec: {
      inputReq: 'products 列表与请求头字典 request_headers',
      outputReq: '(status_code, response_headers, json_body_or_None)',
      constraints: 'ETag 必须带双引号；请求头 key 大小写不敏感；304 时 body 必须为 None',
      example: '命中返回 (304, {"ETag": ..., "Cache-Control": "no-cache"}, None)',
      testCases: [
        { input: '首次请求 request_headers = {}', expected: '200 与完整 body_json' },
        { input: '带 {"if-none-match": etag}', expected: '304 且 body 为 None' },
        { input: '商品价格更新了 1 分钱后再带旧 etag', expected: '200 且下发新 etag 与新 body' }
      ],
      acceptanceCriteria: [
        '用 sort_keys=True 确保稳定哈希',
        '大小写无关读取 If-None-Match 并支持多值列表',
        '304 响应不携带 body'
      ],
      approach: '规范化序列化计算双引号 ETag，小写化请求头拆分匹配，命中即返回 304 + None。'
    }
  },
  {
    id: 'HTTP-139', module: 'HTTP', topic: '缓存', type: '编程题', difficulty: '基础应用', studyDate: '12月29日',
    title: '实现客户端强缓存 + 协商缓存决策引擎（理解浏览器缓存内核逻辑）',
    prompt: '请编写一个简化版 HTTP 客户端缓存决策器 `decide_cache_action(cached_entry: dict | None, now_ts: int) -> str`：缓存条目格式为 `{"cache_control": str, "stored_at": int, "etag": str | None}`。请按优先级判断：1）若 `cached_entry is None` 或 `"no-store"` 在指令中，返回 `"FETCH_FRESH"`；2）解析 `cache_control` 逗号分隔指令，若含有 `"no-cache"`，返回 `"REVALIDATE"`；3）若提取到 `max-age=<seconds>`，若 `now_ts - stored_at < max_age`（仍在强缓存保鲜期内），返回 `"USE_CACHE"`；否则返回 `"REVALIDATE"`（若连 `etag` 都没有则直接 `"FETCH_FRESH"`）；4）其余无有效强缓存时间且有 `etag` 的返回 `"REVALIDATE"`，无 `etag` 的返回 `"FETCH_FRESH"`。',
    answer: '见参考代码与验收标准',
    explanation: '手写一遍客户端缓存判别树，强缓存未过期 -> `USE_CACHE`（0 网络请求）、过期或含 `no-cache` 但有 ETag -> `REVALIDATE`（发条件请求争取 304）、完全禁用 `no-store` 或无历史缓存 -> `FETCH_FRESH`，所有浏览器缓存面试题从此再也不会迷糊！',
    objective: '通过代码建模吃透浏览器 HTTP 强缓存与协商缓存完整决策树',
    scenario: '编写高并发爬虫或 API SDK 时内置本地磁盘缓存节省接口调用次数。',
    referenceCode: `def _parse_cc(cc_str: str) -> dict[str, str | bool]:
    directives: dict[str, str | bool] = {}
    for part in cc_str.lower().split(","):
        token = part.strip()
        if not token:
            continue
        if "=" in token:
            k, v = token.split("=", 1)
            directives[k.strip()] = v.strip()
        else:
            directives[token] = True
    return directives

def decide_cache_action(cached_entry: dict | None, now_ts: int) -> str:
    if not cached_entry:
        return "FETCH_FRESH"

    cc = _parse_cc(cached_entry.get("cache_control", ""))
    if "no-store" in cc:
        return "FETCH_FRESH"

    has_etag = bool(cached_entry.get("etag"))
    if "no-cache" in cc:
        return "REVALIDATE" if has_etag else "FETCH_FRESH"

    if "max-age" in cc:
        try:
            max_age = int(str(cc["max-age"]))
        except ValueError:
            max_age = 0
        age = now_ts - int(cached_entry.get("stored_at", 0))
        if max_age > 0 and 0 <= age < max_age:
            return "USE_CACHE"

    return "REVALIDATE" if has_etag else "FETCH_FRESH"`,
    interviewQuestion: '如果客户端本地同时有 `Age` 响应头和 `stored_at`（比如上游 CDN 已经缓存了 40 秒才转发给你，响应带了 `Age: 40` 和 `max-age=60`），那本地还剩多少秒强缓存时间？（只剩 `60 - 40 = 20` 秒，而不是再算 60 秒！）',
    source: SOURCES.MDN_HTTP,
    codingSpec: {
      inputReq: 'cached_entry 缓存记录字典（或 None）与当前时间戳 now_ts',
      outputReq: '"USE_CACHE" | "REVALIDATE" | "FETCH_FRESH"',
      constraints: '严格执行 no-store > no-cache > max-age > etag 判定顺序',
      example: '{"cache_control": "max-age=60", "stored_at": 100, "etag": "\\"v1\\""}, now=120 -> "USE_CACHE"',
      testCases: [
        { input: 'no-store 且有 etag', expected: '"FETCH_FRESH"' },
        { input: 'no-cache, max-age=3600 且有 etag, now刚过1秒', expected: '"REVALIDATE"' },
        { input: 'max-age=60, stored_at=100, now=180, 有 etag', expected: '"REVALIDATE"' }
      ],
      acceptanceCriteria: [
        '正确解析多指令逗号字符串',
        'no-store 彻底不走缓存',
        'no-cache 覆盖 max-age 强制先协商'
      ],
      approach: '解析 Cache-Control 键值表，按优先级顺序判定并校验 max-age 有效期与 etag 存在性。'
    }
  },
  {
    id: 'HTTP-140', module: 'HTTP', topic: 'CORS', type: '编程题', difficulty: '进阶应用', studyDate: '12月29日',
    title: '实现完整 CORS 预检（OPTIONS）请求审查函数',
    prompt: '请编写服务端预检处理器 `handle_preflight(req_headers: dict[str, str], allowed_origins: set[str], allowed_methods: set[str], allowed_headers: set[str], max_age: int = 3600) -> tuple[int, dict[str, str]]`：1）大小写无关提取 `Origin`、`Access-Control-Request-Method`、`Access-Control-Request-Headers`（逗号分隔）；2）校验 `Origin` 命中白名单、请求方法命中 `allowed_methods`（大写比较）、每个请求头（小写比较）都命中 `allowed_headers`；3）只要任一项校验失败，返回 `(403, {"Vary": "Origin"})` 且不吐出任何 `Allow-*` 头；4）全部通过则返回 `(204, {...})` 包含 `Allow-Origin`、`Allow-Methods`、`Allow-Headers`、`Access-Control-Max-Age` 及 `Vary: Origin`。',
    answer: '见参考代码与验收标准',
    explanation: 'HTTP 头部名称大小写不敏感，因此在校验 `Access-Control-Request-Headers` 时统一 `.strip().lower()` 是生产级网关中间件避免大小写误杀的关键细节。',
    objective: '完整模拟后端中间件对 OPTIONS 预检的三个维度校验逻辑',
    scenario: '排查和理解企业 API 网关如何拒绝未声明的自定义前端请求头。',
    referenceCode: `def handle_preflight(
    req_headers: dict[str, str],
    allowed_origins: set[str],
    allowed_methods: set[str],
    allowed_headers: set[str],
    max_age: int = 3600,
) -> tuple[int, dict[str, str]]:
    h = {k.lower(): v for k, v in req_headers.items()}
    origin = h.get("origin", "").strip()
    req_method = h.get("access-control-request-method", "").strip().upper()
    raw_req_headers = h.get("access-control-request-headers", "")
    req_header_list = [x.strip().lower() for x in raw_req_headers.split(",") if x.strip()]

    allowed_m_upper = {m.upper() for m in allowed_methods}
    allowed_h_lower = {x.lower() for x in allowed_headers}

    if not origin or origin not in allowed_origins:
        return 403, {"Vary": "Origin"}
    if not req_method or req_method not in allowed_m_upper:
        return 403, {"Vary": "Origin"}
    if any(rh not in allowed_h_lower for rh in req_header_list):
        return 403, {"Vary": "Origin"}

    return 204, {
        "Access-Control-Allow-Origin": origin,
        "Access-Control-Allow-Methods": ", ".join(sorted(allowed_m_upper)),
        "Access-Control-Allow-Headers": ", ".join(sorted(allowed_h_lower)),
        "Access-Control-Max-Age": str(max_age),
        "Vary": "Origin",
    }`,
    interviewQuestion: '如果在预检时前端请求的自定义头里带着 `X-Trace-ID`，为什么即使后端响应头写了 `Access-Control-Allow-Origin: https://...`，只要 `Allow-Headers` 里漏了 `x-trace-id`，浏览器还是会彻底拦截正式请求？（CORS 预检是三个维度 AND 全票通过机制！）',
    source: SOURCES.MDN_HTTP,
    codingSpec: {
      inputReq: '预检请求头与服务端允许的源/方法/请求头集合',
      outputReq: '失败返 (403, {"Vary": "Origin"})，通过返 (204, 完整 CORS 头)',
      constraints: '方法统一大写比对，头名统一小写比对，任一未授权头即 403',
      example: 'Origin 与 PATCH 及 content-type 均在白名单 -> 204 + 完整响应头',
      testCases: [
        { input: 'Origin 不在白名单', expected: '403 且不含 Allow-Origin' },
        { input: '请求头含未放行的 x-secret', expected: '403' },
        { input: '大小写混合 Content-Type, Authorization 均合法', expected: '204 + Allow-Headers + Max-Age' }
      ],
      acceptanceCriteria: [
        '正确解析逗号分隔 Request-Headers',
        '大小写不敏感匹配头名称',
        '204 响应包含 Max-Age 与 Vary: Origin'
      ],
      approach: '小写归一化请求头字典，分别解析方法与逗号头列表并逐一校验白名单集合。'
    }
  },
  {
    id: 'HTTP-141', module: 'HTTP', topic: 'ETag', type: '编程题', difficulty: '基础应用', studyDate: '12月29日',
    title: '实现支持 If-Match 乐观锁的商品库存调价接口（返回 412 / 428）',
    prompt: '为了防止两名库存管理员同时修改同一商品导致后保存者覆盖前保存者，请实现 `patch_product_price(store: dict[str, dict], sku: str, new_price: float, if_match: str | None) -> tuple[int, dict]`：1）SKU 不存在返 `(404, {"error": "NOT_FOUND"})`；2）`new_price <= 0` 返 `(422, {"error": "INVALID_PRICE"})`；3）要求强校验并发版本，若 `if_match` 缺失或为空返 `(428, {"error": "PRECONDITION_REQUIRED"})`；4）当前商品 ETag 规定为 `f\'"v{item["version"]}"\'`；若 `if_match.strip() != current_etag`（且不是 `"*"`）返 `(412, {"error": "CONFLICT_VERSION", "current_etag": current_etag})`；5）否则更新 `price = round(new_price, 2)`、`version += 1` 并返回 `(200, {"sku": sku, "price": item["price"], "etag": new_etag})`。',
    answer: '见参考代码与验收标准',
    explanation: '把乐观锁和 HTTP 原生语义头 `If-Match` / `412` / `428` 结合起来，既保护了库存定价一致性，又完全遵循 RFC 9110 标准状态码。',
    objective: '掌握 HTTP 标准条件更新（428 缺条件头 + 412 版本前置失败）工程编码实现',
    scenario: '在 `Inventory_Manager_test` 向多人协同后台演进时防止多人同时改价写丢彼此修改。',
    referenceCode: `def patch_product_price(
    store: dict[str, dict],
    sku: str,
    new_price: float,
    if_match: str | None,
) -> tuple[int, dict]:
    if sku not in store:
        return 404, {"error": "NOT_FOUND"}
    if isinstance(new_price, bool) or not isinstance(new_price, (int, float)) or new_price <= 0:
        return 422, {"error": "INVALID_PRICE"}
    if not if_match or not if_match.strip():
        return 428, {"error": "PRECONDITION_REQUIRED"}

    item = store[sku]
    current_etag = f'"v{item["version"]}"'
    candidate = if_match.strip()
    if candidate != "*" and candidate != current_etag:
        return 412, {"error": "CONFLICT_VERSION", "current_etag": current_etag}

    item["price"] = round(float(new_price), 2)
    item["version"] += 1
    return 200, {
        "sku": sku,
        "price": item["price"],
        "etag": f'"v{item["version"]}"',
    }`,
    interviewQuestion: '除了用 HTTP 层的 `If-Match` + `ETag` 之外，在 SQL 数据库更新语句里落地乐观锁通常是怎么写 SQL 的？（`UPDATE products SET price = :p, version = version + 1 WHERE sku = :sku AND version = :expected_version`，如果受影响行数为 0 就说明被别人抢先改过了！）',
    source: SOURCES.MDN_HTTP,
    codingSpec: {
      inputReq: 'store 字典、sku、new_price 与请求头 if_match',
      outputReq: '(状态码 404/422/428/412/200, 响应体字典)',
      constraints: '校验 bool 混入数字；缺失 if_match 返 428；版本过期返 412；成功递增 version',
      example: 'version=1 时带 If-Match="v1" 成功改价并升为 "v2"',
      testCases: [
        { input: 'if_match=None', expected: '428 PRECONDITION_REQUIRED' },
        { input: '当前 version=2 传入 if_match=\'"v1"\'', expected: '412 且返回 current_etag="v2"' },
        { input: '传入合法 if_match=\'"v2"\', price=88.5', expected: '200 且 store[sku]["version"] == 3' }
      ],
      acceptanceCriteria: [
        '404/422/428/412/200 五种状态精确分流',
        'version 版本号原子自增与新 etag 回传',
        '防御 True/False 当数字传入'
      ],
      approach: '按资源存在性 -> 价格有效性 -> 前置条件存在性 -> 版本一致性的顺序逐层防守并更新版本号。'
    }
  },
  {
    id: 'HTTP-142', module: 'HTTP', topic: 'Location', type: '编程题', difficulty: '基础应用', studyDate: '12月29日',
    title: '编写规范化 URL 与相对 Location 重定向解析器（含跨站拦截选项）',
    prompt: '手动跟踪服务端返回的 `302/307` 重定向头 `Location` 时，它既可能是完整绝对路径（`https://api.example.com/v2/items`），也可能是站内相对路径（`/v2/items` 或 `../login`），甚至可能是恶意攻击者注入指向内网的危险跳转（`http://127.0.0.1:6379/`）。请用标准库 `urllib.parse` 实现 `resolve_redirect_url(current_url: str, location: str, allow_cross_origin: bool = False) -> str`：1）用 `urljoin(current_url, location)` 解析出完整目标 URL；2）只允许 `http` 与 `https` 协议（拒绝 `javascript:`、`file://`、`ftp://` 等抛出 `ValueError`）；3）当 `allow_cross_origin=False` 时，比对 `current_url` 与目标 URL 的 `(scheme, netloc)` 必须严格一致，不一致立即抛出 `ValueError("禁止跨源重定向")`！',
    answer: '见参考代码与验收标准',
    explanation: '实战中调用外部接口或写带回调跳回的后端跳转时，用 `urllib.parse.urljoin` 配合白名单协议与同源校验，是防**开放重定向（Open Redirect）**与 **SSRF（服务端请求伪造）**的经典防线！',
    objective: '掌握 urllib.parse.urljoin 与重定向 URL 安全白名单校验写法',
    scenario: '安全解析外部接口返回的 3xx `Location` 头及前端登录后 `?next=` 回调地址。',
    referenceCode: `from urllib.parse import urljoin, urlparse

def resolve_redirect_url(
    current_url: str,
    location: str,
    allow_cross_origin: bool = False,
) -> str:
    if not location or not location.strip():
        raise ValueError("Location 不能为空")

    target = urljoin(current_url, location.strip())
    cur_parsed = urlparse(current_url)
    tgt_parsed = urlparse(target)

    if tgt_parsed.scheme.lower() not in {"http", "https"} or not tgt_parsed.netloc:
        raise ValueError(f"非法的跳转目标 URL: {target!r}")

    if not allow_cross_origin:
        cur_origin = (cur_parsed.scheme.lower(), cur_parsed.netloc.lower())
        tgt_origin = (tgt_parsed.scheme.lower(), tgt_parsed.netloc.lower())
        if cur_origin != tgt_origin:
            raise ValueError(f"禁止跨源重定向: {tgt_parsed.netloc}")

    return target`,
    interviewQuestion: '如果业务确实只允许站内相对跳转，有人在 `?next=//evil.com` 传了个双斜杠开头的地址，只判断 `startswith("/")` 会中什么招？（在 `urljoin` 里 `//evil.com` 是协议相对路径，会直接跳转去 `https://evil.com`！校验 `urlparse` 后的 `netloc` 同源比单纯检查 `/` 安全一万倍！）',
    source: SOURCES.PY_DOCS,
    codingSpec: {
      inputReq: 'current_url、location 字符串、allow_cross_origin 开关',
      outputReq: '解析且校验通过后的完整目标 URL，危险输入抛出 ValueError',
      constraints: '使用 urljoin 与 urlparse；拒绝 file:// javascript://；拦截 //evil.com 协议相对跨源',
      example: 'resolve_redirect_url("https://a.com/v1/x", "/v2/y") -> "https://a.com/v2/y"',
      testCases: [
        { input: 'current="https://a.com/x", location="//evil.com/steal", allow=False', expected: '抛出 ValueError 拦截协议相对跨源' },
        { input: 'location="javascript:alert(1)"', expected: '抛出 ValueError' },
        { input: 'current="https://a.com/dir/page", location="../v2"', expected: '"https://a.com/v2"' }
      ],
      acceptanceCriteria: [
        '正确拼接相对与绝对路径',
        '协议严格限定 http/https',
        '严防 //domain.com 协议相对开放重定向漏洞'
      ],
      approach: '先用 urljoin 规范化解出绝对地址，再 urlparse 检验协议白名单及源二元组一致性。'
    }
  },
  {
    id: 'HTTP-143', module: 'HTTP', topic: 'HTTP/1.1', type: '编程题', difficulty: '进阶应用', studyDate: '12月29日',
    title: '编写 HTTP/1.1 Chunked 分块编码解析解码器',
    prompt: '请编写 `decode_chunked_body(raw_chunks: bytes) -> bytes` 解码标准 HTTP/1.1 `Transfer-Encoding: chunked` 报文体。每个块格式为 `<十六进制长度>[可选扩展]\r\n<对应字节数的数据>\r\n`，直到遇到长度 `0` 的块结束。若格式损坏、块尾缺 `\r\n` 或数据提前截断不足声明字节数，抛出 `ValueError`。',
    answer: '见参考代码与验收标准',
    explanation: '动手实现一次 Chunked 解码，就能彻底明白为什么底层字节解析要按声明长度切片而不能盲目在正文里找 `\r\n`（因为正文内容里面本身也可能自带换行符！）。',
    objective: '深入理解 HTTP/1.1 分块流边界帧解析机制（面向字节流而非简单按行 split）',
    scenario: '底层网络调试与理解 HTTP/1.1 为何容易出现分块解析歧义安全漏洞。',
    referenceCode: `def decode_chunked_body(raw_chunks: bytes) -> bytes:
    pos = 0
    out = bytearray()
    total = len(raw_chunks)

    while pos < total:
        line_end = raw_chunks.find(b"\\r\\n", pos)
        if line_end == -1:
            raise ValueError("缺少块长度行结束符 CRLF")
        size_line = raw_chunks[pos:line_end].split(b";", 1)[0].strip()
        try:
            chunk_size = int(size_line, 16)
        except ValueError as exc:
            raise ValueError(f"非法块长度: {size_line!r}") from exc
        if chunk_size < 0:
            raise ValueError("块长度不能为负")

        pos = line_end + 2
        if chunk_size == 0:
            if raw_chunks[pos:pos + 2] != b"\\r\\n":
                raise ValueError("结束块缺少末尾 CRLF")
            return bytes(out)

        if pos + chunk_size + 2 > total:
            raise ValueError("分块数据被截断")
        out.extend(raw_chunks[pos:pos + chunk_size])
        pos += chunk_size
        if raw_chunks[pos:pos + 2] != b"\\r\\n":
            raise ValueError("块数据后缺少 CRLF")
        pos += 2

    raise ValueError("未收到长度为 0 的终止块")`,
    interviewQuestion: '注意在刚才代码里为什么读出 `chunk_size` 后不能直接用 `find(b"\\r\\n")` 找块末尾，而必须严格按偏移 `pos + chunk_size` 去切数据？（因为返回的 JSON 或二进制图片内容里面完全可能自己包含 `\\r\\n` 字节序列，只能用长度前缀精确定界！）',
    source: SOURCES.MDN_HTTP,
    codingSpec: {
      inputReq: '原始 bytes 格式的分块编码数据',
      outputReq: '还原后的完整 bytes 正文或抛出 ValueError',
      constraints: '支持 16 进制大小写；支持正文内本身包含 \\r\\n；严格校验终止 0 块及每块后 \\r\\n',
      example: 'b"5\\r\\nhello\\r\\n6\\r\\n\\r\\n!123\\r\\n0\\r\\n\\r\\n" -> b"hello\\r\\n!123"',
      testCases: [
        { input: 'b"a\\r\\n0123456789\\r\\n0\\r\\n\\r\\n"', expected: 'b"0123456789"' },
        { input: '块内容内部包含 \\r\\n 的二进制流', expected: '完整无截断还原，不被内嵌 CRLF 误导' },
        { input: '截断不完整或缺少 0 结束块', expected: '抛出 ValueError' }
      ],
      acceptanceCriteria: [
        '十六进制块长正确转 int(..., 16)',
        '按字节偏移切片容忍内容中含 CRLF',
        '严格校验截断与终止块'
      ],
      approach: '循环定位长度行、解析 16 进制长度、按精确长度切片写入 bytearray 并检查后缀 CRLF，遇 0 块返回。'
    }
  },

  // === 场景分析题 (5) ===
  {
    id: 'HTTP-144', module: 'HTTP', topic: 'CORS', type: '场景分析题', difficulty: '基础应用', studyDate: '12月29日',
    title: '场景分析：生产上线用 Nginx 统一反代前后端 vs 后端代码配 CORS，哪个更优雅？',
    prompt: '很多同学本地开发时 React 跑在 `5173`、FastAPI 跑在 `8000` 到处加 CORS 配置；等部署上线买了域名 `https://inv.example.com` 后，请问是继续让前端调 `https://api.inv.example.com` 配 CORS 好，还是干脆在 Nginx 同一域名下配置 `/` 走前端静态资源、`/api/` 反向代理转发给本地后端 `127.0.0.1:8000` 好？两者各自利弊是什么？',
    answer: '如果只有一个核心 Web 前端且都归同一个主域名管理，用 **Nginx 同源反向代理（`/api/` 转给后端）** 往往体验更好：同源免 CORS 预检、Cookie 自动同域安全极高、对外隐藏真实后端端口；而当存在多个独立域名前端、CDN 静态与独立 API 域名分离或开放给第三方站点调接口时，才需要明确配置生产级 **CORS**。',
    explanation: '同源反代直接从根源上消灭了额外 `OPTIONS` 预检 RTT 消耗和第三方 Cookie 被 Safari/Chrome 跨站拦截的隐患，是中小型 Web 站点上线的黄金实践！开发期也可使用 Vite `server.proxy` 模拟线上同源路径，一套代码无缝上线。',
    objective: '建立“开发/单站能同源反代尽量同源，确需跨源才精确配 CORS”的工程架构视野',
    scenario: '规划 `Inventory_Manager_test` 未来搭配前端页面部署上云的网络拓扑。',
    interviewQuestion: '如果 Nginx 反代到 `/api/` 后同时还在后台开了一条 `https://api.inv.example.com`，为什么还要注意同时只在**一个地方**（比如只在 Nginx 层或者只在 FastAPI 层）配置 CORS 头，不能两层都配？（两层同时写 `Access-Control-Allow-Origin` 会造成响应里出现两个重复该字段，浏览器立刻判定非法直接报 CORS 失败！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-145', module: 'HTTP', topic: '缓存', type: '场景分析题', difficulty: '基础应用', studyDate: '12月29日',
    title: '场景分析：前端刚发完版修复了线上严重 Bug，用户电话投诉“怎么我打开还是老版本坏页面”？',
    prompt: '某团队将前端网站挂上 CDN 后顺手配了一句全站通杀缓存规则 `Cache-Control: public, max-age=604800`（缓存 7 天）。今天凌晨 2 点紧急修复了一个下单按钮失效 Bug 并把新打包的 `index.html`、`app.2b9f.js` 推上服务器。结果天亮后大批老用户打开网站依然点不动按钮！请诊断病因并给出彻底的静态资源缓存最佳实践。',
    answer: '病因：他们把不需要带哈希、文件名永远叫 `index.html` 的入口页面也一起强缓存了 7 天！老用户本地强缓存直接加载 7 天前的旧 `index.html`，要么继续请求缓存着的旧 JS，要么去请求已被删除的旧指纹 JS 报错 404！',
    explanation: '工业界前端静态部署唯一标准缓存分层方案：1）**入口 `index.html`**：`Cache-Control: no-cache`（或极短 `max-age=0, must-revalidate`）+ `ETag`，确保每次打开必向源站/CDN 核验是否有新发布（没发版就秒回 304 几乎零流量）；2）**带内容哈希指纹的静态资源（如 `app.2b9f8c.js`、`vendor.a1d3.css`）**：内容一改文件名哈希必变，放心设置 **`Cache-Control: public, max-age=31536000, immutable`** 一年超长强缓存！',
    objective: '掌握“HTML 走协商 no-cache + 指纹资源走 immutable 一年强缓存”的现代发版铁律',
    scenario: '部署任何前后端分离项目到 Nginx/OSS/CDN 时的核心缓存规范。',
    interviewQuestion: '为什么指纹 JS 资源加上了 `immutable` 指令后，用户在页面内按 F5 刷新时性能还能再提升一截？（即使普通刷新，`immutable` 也会告诉支持它的浏览器“这个带哈希文件永远不会变，不用再白发一次 `If-None-Match` 协商请求去问服务器了”！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-146', module: 'HTTP', topic: 'HTTP/3', type: '场景分析题', difficulty: '进阶应用', studyDate: '12月29日',
    title: '场景分析：外勤仓库扫码枪在地下室弱网+WiFi 切 5G 时频繁卡死掉线，协议层如何优化？',
    prompt: '设想 `Inventory_Manager_test` 未来配了一个仓库扫码 Web/App 客户端：库管员拿着扫码端从有 Wi-Fi 的一楼办公区走到电梯间弱网再到室外 5G 装车区扫条码上传。在使用传统 HTTP/1.1 + TCP 时，走过门口切网瞬间往往需要卡顿十几秒等待原 TCP 超时死掉重连。换成 HTTP/3（QUIC）以及在业务端如何协同优化？',
    answer: '传输层借助 QUIC 的 **Connection ID 连接迁移 + 独立流无队头阻塞 + 0-RTT**，切网换 IP 后无需重建连接和 TLS 握手；业务层结合 **短 timeout 快速失败 + 指数退避重试 + `Idempotency-Key` 幂等防重扫码 + 离线本地暂存队列**，做到丝滑流畅不漏单不重复。',
    explanation: '底层协议升级只能解决通信层痛点，无法替代应用层重试与幂等保护——将网络协议特性与应用层健壮性结合思考，正是高级后端工程师的看家思路！',
    objective: '将 HTTP/3 连接迁移原理与实际客户端弱网健壮性设计融会贯通',
    scenario: '分析移动端/弱网业务在协议演进与客户端容错两层面的综合架构设计。',
    interviewQuestion: '除了切到 HTTP/3，在传统 TCP 长连接下为什么不能指望“切换网络了操作系统自动把原连接无缝迁移到新 IP 上”？（因为传统 TCP 连接是由 `{源IP, 源端口, 目的IP, 目的端口}` 四元组唯一绑定的，只要手机从 Wi-Fi 变 5G 导致本地源 IP 改变，那条 TCP 连接在服务器眼里立刻失效废掉，必须重新三次握手+TLS 握手！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-147', module: 'HTTP', topic: 'ETag', type: '场景分析题', difficulty: '基础应用', studyDate: '12月29日',
    title: '场景分析：两台后端服务器 Nginx 负载均衡，为何同一张静态图一直反复失效不返 304？',
    prompt: '运维把同一套静态商品图片目录复制部署在了 Web-A 和 Web-B 两台机器上，前面挂负载均衡轮询。监控发现客户端明明带了上次收到的 `If-None-Match`，却经常还是直接拿到 `200 OK` 全量重传而非 `304`，查看响应头发现 Web-A 和 Web-B 对同一张一模一样图片吐出的 `ETag` 居然不一样！怎么回事？',
    answer: '许多 Web 服务器（如早年默认配置的 Apache/部分配置中的文件系统属性生成算法）会结合文件在各自操作系统磁盘上的 **inode 编号** 和修改时间戳共同生成 `ETag`。两台机器拷贝文件后磁盘 inode 号不同，导致 `ETag` 不一致使缓存命中直接腰斩！',
    explanation: '排查和解法：1）确保负载均衡后端多机生成的 `ETag` 只依赖**文件内容哈希或统一发布版本号**，剔除单机本地 `inode`；2）静态文件直接统一托管在对象存储（OSS/S3）+ CDN 节点，由源站单一文件实体生成全局一致的 `ETag`；3）对于带内容哈希指纹的静态文件直接使用长效强缓存，连协商都省掉！',
    objective: '了解分布式集群下基于 inode 生成 ETag 导致缓存失效的真实生产故障',
    scenario: '多实例后端扩容上线后监控缓存命中率异常下降的排错分析。',
    interviewQuestion: '在默认现代 Nginx 中，`etag on;` 默认是如何计算静态文件 ETag 的？（Nginx 默认是 `"{mtime十六进制}-{file_size十六进制}"` 并不直接包含 inode，只要保证部署流水线保留一致的打包时间戳或统一对象存储即可避免不一致！）',
    source: SOURCES.MDN_HTTP,
  },
  {
    id: 'HTTP-148', module: 'HTTP', topic: 'CORS', type: '场景分析题', difficulty: '基础应用', studyDate: '12月29日',
    title: '场景分析：内嵌在后端返回的错误信息里明明有 400 JSON，前端 JS 代码为什么死活拿不到且控制台只显示 CORS Error？',
    prompt: '开发联调时前端调用 `POST /api/orders` 提交了一个库存不足的请求。你在后端控制台清晰看到 FastAPI 已经捕获了异常并返回了 `HTTP 400 Bad Request` 和 `{"error": "INSUFFICIENT_STOCK"}`。但前端同事哭诉：“我 `try...catch` 里拿到的是 `Network Error`，根本取不到你返回的 `INSUFFICIENT_STOCK` 提示！” 最可能隐蔽的原因是什么？',
    answer: '服务端仅给正常 `200` 路由或未在异常响应路径上正确挂载 CORS 头，或者全局异常处理中间件直接拦截异常吐出自定义 `400/500` 响应时**绕过了 CORS 中间件**，导致异常响应头里缺少 `Access-Control-Allow-Origin`！',
    explanation: '这是一个极其经典真实的前后端联调大坑！浏览器对**每一个 HTTP 响应（哪怕是 400/401/422/500 错误响应！）**都严格检查 `Access-Control-Allow-Origin`！如果 Nginx 的 `add_header Access-Control-Allow-Origin ...` 没加上 `always` 参数（Nginx 默认 `add_header` 只对 200/201/204/301/302/304 生效，对 4xx/5xx 不加！），或者 FastAPI 全局异常在 CORS 外层抛出 500，前端看到的全是冰冷的 CORS Error！',
    objective: '掌握“错误响应（4xx/5xx）同样必须带 CORS 头（如 Nginx `add_header ... always`）”这一超高含金量实战排错经验',
    scenario: '解决后端报 400/500 时前端却一律报 CORS Network Error 导致无法展示真实报错信息的诡异问题。',
    interviewQuestion: '在 Nginx 配置里用 `add_header` 添加响应头时，必须加哪个关键字才能让它在 `400`/`404`/`500`/`502` 错误响应上也一样生效？（必须加在末尾：`add_header Access-Control-Allow-Origin ... always;`！）',
    source: SOURCES.MDN_HTTP,
  },

  // === 面试口述题 (2) ===
  {
    id: 'HTTP-149', module: 'HTTP', topic: 'CORS', type: '面试口述题', difficulty: '面试实战', studyDate: '12月29日',
    title: '面试口述：什么是跨域（CORS）？浏览器为什么拦截它？简单请求和预检请求怎么走？',
    prompt: '面试官提问：“前后端分离开发肯定经常遇到跨域，请从头讲一下浏览器为什么会有跨域问题？CORS 是怎么解决的？什么时候会触发 OPTIONS 预检？如果要带 Cookie 该注意什么坑？”',
    answer: '源于浏览器的同源策略（协议+域名+端口必须一致）防止恶意网页偷读用户在其他站点的敏感响应。CORS 是服务端通过 `Access-Control-Allow-*` 系列响应头向浏览器明确授权哪些跨域来源、方法与请求头可以放行。非简单请求（如 `application/json`、`Authorization`、PUT/DELETE）会先发 `OPTIONS` 预检征求同意；若带 Cookie 凭证则绝不能将 `Allow-Origin` 设为 `*`。',
    explanation: '结构化从“同源三要素与安全初衷 -> 简单请求 vs 预检请求（OPTIONS + Max-Age）-> 凭证与 `Allow-Origin: *` 禁令及错误响应也需 CORS 头”四个层次回答。',
    objective: '用资深工程实战视角回答全网前后端最常被问到的 CORS 面试题',
    scenario: 'Python 后端/全栈面试高频必考题。',
    interviewQuestion: '追问：既然 CORS 只是**浏览器**检查的限制，那我如果写一个服务端接口不想让别人乱调，只靠校验前端域名的 CORS 能保住后端安全吗？（绝对不行！Python `requests` 或 `curl` 完全无视 CORS；真实接口权限保护永远必须靠 Token/Session 鉴权！）',
    source: SOURCES.MDN_HTTP,
    interviewRubric: {
      structure: ['1. 同源策略（协议+主机+端口）及其安全初衷', '2. CORS 机制本质与简单/非简单请求分支（OPTIONS 预检）', '3. 高频生产踩坑点（Credentials 不能配 *、Max-Age 缓存、Expose-Headers、4xx/5xx 响应也需头）'],
      keyPoints: [
        '同源要求协议、域名、端口三者完全一致；同源策略保护用户登录态不被第三方站点借浏览器之手窃取响应数据，CORS 是服务端显式授权松绑的官方机制',
        '简单请求（如普通 GET/HEAD/表单 POST 且无自定义头）直接发出，浏览器检查响应 `Access-Control-Allow-Origin`；非简单请求（如 JSON Body `Content-Type: application/json`、带 `Authorization` 头、PUT/PATCH/DELETE）先发 **`OPTIONS`** 预检请求询问 `Allow-Origin`/`Allow-Methods`/`Allow-Headers`，可配 `Access-Control-Max-Age` 缓存预检结果，且服务端绝不能用鉴权中间件把 `OPTIONS` 拦成 401',
        '实战三大注意：带 Cookie 凭证（`credentials: include`）时禁止 `Allow-Origin: *`，必须精确匹配白名单回显具体 Origin 且加 `Vary: Origin`；想让前端读 `Content-Disposition` 等非默认响应头需配置 `Access-Control-Expose-Headers`；4xx/500 报错及 Nginx 网关反代也必须保证响应带上 CORS 头（如 `always`）否则前端收不到真实报错'
      ],
      commonMistakes: [
        '以为是前端配置就能解决跨域（其实必须由**目标服务端**返回允许头或网关代理同源）',
        '漏掉 `allow_credentials=True` 与 `*` 的冲突禁忌，或不知道为什么 `OPTIONS` 要跳过登录鉴权'
      ],
      sampleAnswer: '跨域的根源是浏览器的**同源策略**：只要协议、域名、端口三者有任何一个不一致（比如前端在 5173 端口、后端在 8000 端口），就属于跨源。浏览器这样做是为了防止用户同时开着银行后台和恶意网站时，恶意网页用 JS 偷偷发请求并把银行响应读走。**CORS（跨源资源共享）** 就是让**目标服务端**通过响应头主动告诉浏览器“我信任这个前端源，允许它拿走响应”。具体分两条路：普通 GET 或表单类简单请求直接发，浏览器看返回的 `Access-Control-Allow-Origin` 放行；而我们后端最常写的 `application/json`、`Authorization` Token 或 `PATCH/DELETE` 属于非简单请求，浏览器会先发一次 `OPTIONS` 预检请求问清 `Allow-Origin`、`Allow-Methods`、`Allow-Headers`，服务端放行 204 后才会发正式请求（实战中建议加上 `Access-Control-Max-Age` 缓存预检结果，并且千万别让鉴权中间件把 `OPTIONS` 拦成 401）。另外有三个高频坑要注意：一是前端携带 Cookie 时，后端绝对不能返回 `Allow-Origin: *`，必须核对白名单精确回显具体源并带上 `Vary: Origin`；二是自定义导出文件名等响应头要加 `Access-Control-Expose-Headers` 前端才能读到；三是 4xx/5xx 报错响应（包括 Nginx 层）也必须保留 CORS 头，不然前端全变成模糊的 Network Error 看不到真实错误码。'
    }
  },
  {
    id: 'HTTP-150', module: 'HTTP', topic: 'HTTP/3', type: '面试口述题', difficulty: '面试实战', studyDate: '12月29日',
    title: '面试口述：HTTP/1.1、HTTP/2 和 HTTP/3 的演进脉络分别解决了什么核心痛点？',
    prompt: '面试官提问：“请系统对比一下 HTTP/1.1、HTTP/2 和 HTTP/3，每一代协议升级各自解决了上一代的什么性能痛点？HTTP/3 为什么不用 TCP 了？”',
    answer: 'HTTP/1.1 引入 `Keep-Alive` 持久连接缓解了每请求新建 TCP 的开销，但因文本顺序应答存在**应用层队头阻塞**与臃肿明文头部；HTTP/2 引入**二进制分帧 + Stream ID 单连接多路复用 + HPACK 压缩**解决了 HTTP 应用层队头阻塞，但底层仍共用一条 TCP 导致**TCP 传输层丢包依然全流阻塞**；HTTP/3 基于 **UDP + QUIC（内嵌 TLS 1.3）** 实现各 Stream 在传输层独立可靠重传，彻底根治 TCP 队头阻塞，并支持 0-RTT/1-RTT 快速握手和连接迁移。',
    explanation: '抓住“每一代解决什么，又留下了什么新瓶颈推动下一代诞生”的逻辑主线，把应用层队头阻塞与传输层队头阻塞区分得清清楚楚！',
    objective: '以严密的因果链条讲透三代 HTTP 协议演进架构史',
    scenario: '后端与网络基础压轴考察高阶架构理解。',
    interviewQuestion: '追问：既然 HTTP/3 基于 UDP 这么强，为什么不能把以前“UDP 是不可靠协议”直接套在 HTTP/3 上？（因为 QUIC 在用户态 UDP 之上重新自己实现了丢包检测、确认重传、拥塞控制与有序流交付，它是在 UDP 基础上造出了一个比传统内核 TCP 更先进的可升级可靠传输层！）',
    source: SOURCES.MDN_HTTP,
    interviewRubric: {
      structure: ['1. HTTP/1.1：Keep-Alive 复用连接，但留存应用层队头阻塞与冗余纯文本头部', '2. HTTP/2：二进制分帧 + 多路复用 + HPACK 消除应用层阻塞，但留存 TCP 层丢包全连阻塞', '3. HTTP/3 (QUIC)：基于 UDP 的独立可靠流 + 内置 TLS1.3，根治 TCP 阻塞与弱网连接迁移'],
      keyPoints: [
        'HTTP/1.1 默认开启 `Connection: keep-alive` 长连接免去反复 TCP 握手，但纯文本协议在单连接上必须按序一问一答，前面慢接口会卡死后面所有请求（**HTTP 应用层队头阻塞**），且 Cookie/UA 等大文本头每回重复明文发送',
        'HTTP/2（浏览器强制配 HTTPS + ALPN 协商）保持方法/状态码语义不变，引入**二进制分帧层**与独立 **`Stream ID`**，做到单条 TCP 连接上真正并行交错收发多路请求响应；并用 **HPACK** 静态+动态索引表大幅压缩重复头部。但所有流共用一条操作系统 TCP 连接，路上只要丢 1 个 TCP 包重传，整条连接所有流都卡住（**TCP 传输层队头阻塞**）',
        'HTTP/3 放弃内核死板难改的 TCP，改用用户态 **UDP + QUIC**（内嵌 TLS 1.3）：各 Stream 在 QUIC 层独立重传互不阻塞，彻底消灭 TCP 队头阻塞；首连合二为一降至 1-RTT 甚至 0-RTT；借助 **`Connection ID`** 取代四元组实现手机 Wi-Fi 切 5G 不断线迁移'
      ],
      commonMistakes: [
        '把 HTTP/2 的“消除应用层队头阻塞”吹成“彻底消除了所有队头阻塞”',
        '误以为 HTTP/3 用 UDP 就变成了不重传不保证到达的不可靠协议'
      ],
      sampleAnswer: '三代 HTTP 协议其实就是围绕**消除连接开销与队头阻塞**一步步演进的。**HTTP/1.1** 用默认开启的 `Keep-Alive` 持久连接解决了早期 HTTP/1.0 每次请求都得重新 TCP 握手的问题，但它是纯文本按序应答协议，同一条连接里前一个慢请求没吐完，后面的请求只能干等（这就是**应用层队头阻塞**），迫使浏览器开 6 条并发连接；同时每次请求还要反复传几百字节未压缩的文本头部。为了解决这两个问题，**HTTP/2**（浏览器中配合 HTTPS 和 ALPN 启用）引入了**二进制分帧层**，给每个请求分配独立 `Stream ID`，让多条请求在**同一条 TCP 连接**上打散交错并发传输，彻底消除了应用层队头阻塞，并用 **HPACK** 算法大幅压缩了重复头部。但它依然存在致命天花板：所有 Stream 全部压在底层同一条 TCP 连接里，只要路上丢了一个 TCP 包触发重传，操作系统内核就会把整条连接上的其他流全卡住等待，这就是 **TCP 传输层队头阻塞**。于是 **HTTP/3** 干脆绕过操作系统僵化的内核 TCP 栈，改在用户态用 **UDP + QUIC**（内部直接融合 TLS 1.3）重新实现了带各自独立流控制的可靠传输：某条流丢包只重传它自己，其他流毫不受影响，从而彻底解决两层队头阻塞；还把传输+加密握手合并成 1-RTT/0-RTT，并靠 `Connection ID` 让手机 Wi-Fi 切换 5G 换了 IP 时依然不断线。'
    }
  }
]);
