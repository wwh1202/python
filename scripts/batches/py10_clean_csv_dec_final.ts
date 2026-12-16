import { buildBatch, SOURCES } from './schema';

export const py10 = buildBatch([
  // === 单选题 (15) ===
  {
    id: 'PY-541', module: 'Python', topic: '数据校验', type: '单选题', difficulty: '入门', studyDate: '12月25日',
    title: 'Decimal 使用字符串初始化而非浮点数初始化的原因',
    prompt: '在计算商品金额和折扣时引入 `from decimal import Decimal`，下面哪种构造方式能真正保证精确表示十进制 `0.1` 而不会带入二进制浮点误差？',
    opts: ['Decimal(0.1)', 'Decimal("0.1")', 'Decimal(float("0.1"))', 'Decimal(round(0.1, 1))'],
    answer: 'B',
    explanation: '先写 `0.1` 字面量本身就已经是存在近似误差的二进制 float（`0.10000000000000000555...`），再传给 `Decimal(0.1)` 会把这串误差原封不动吸进去！必须传入**字符串** `Decimal("0.1")` 或整数 `Decimal(1) / Decimal(10)`。',
    objective: '掌握 Decimal 精确财务初始化红线：必须传字符串或整数',
    scenario: '升级 `Inventory_Manager_test` 订单小计与总额计算以消除分厘偏差。',
    interviewQuestion: '如果从 JSON 读回来的价格是 float，或者前端传了数字，转 Decimal 前应先怎么转换最稳妥？（例如 `Decimal(str(val))`，或者直接在 JSON 中以字符串/整数分存储金额）',
    source: SOURCES.PY_DECIMAL,
  },
  {
    id: 'PY-542', module: 'Python', topic: '数据校验', type: '单选题', difficulty: '基础应用', studyDate: '12月25日',
    title: '使用 Decimal.quantize 与 ROUND_HALF_UP 实现银行/商业四舍五入',
    prompt: 'Python 内置 `round(2.675, 2)` 默认采用四舍六入五成双（银行家舍入法），有时与电商日常“逢 5 必进”财务规则不符。使用 `Decimal("2.675")` 严格按传统四舍五入保留两位小数的正确调用是？',
    opts: [
      'Decimal("2.675").round(2)',
      'Decimal("2.675").quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)',
      'round(Decimal("2.675"), 2)',
      'Decimal("2.675").to_fixed(2)'
    ],
    answer: 'B',
    explanation: '`quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)`（需从 `decimal` 导入 `ROUND_HALF_UP`）能精确按两位小数和“四舍五入”规则输出 `Decimal("2.68")`；直接用内置 `round()` 仍走默认 `ROUND_HALF_EVEN`。',
    objective: '掌握 Decimal.quantize 显式控制舍入精度与舍入模式',
    scenario: '生成对账单和订单发票金额。',
    interviewQuestion: '为什么电商系统除了用 `Decimal`，还经常在数据库和 JSON 接口中干脆用“整数分（`price_cents: int`）”来存储金额？',
    source: SOURCES.PY_DECIMAL,
  },
  {
    id: 'PY-543', module: 'Python', topic: '文件读写', type: '单选题', difficulty: '基础应用', studyDate: '12月25日',
    title: 'Windows 上写 CSV 文件必须传入 newline="" 的原因',
    prompt: '在 Windows 电脑上使用标准库 `csv.writer(f)` 写商品导出表时，如果打开文件只写了 `open("export.csv", "w", encoding="utf-8")` 而没传 `newline=""`，用 Excel 或记事本打开经常出现什么怪现象？',
    opts: [
      '文件完全变成乱码',
      '每两行数据之间都会莫名多出一行空行（因为 csv 写出的 \\r\\n 又被 Windows 文本模式转义成 \\r\\r\\n）',
      '表头会被自动删掉',
      '只能写入第一行数据'
    ],
    answer: 'B',
    explanation: '`csv.writer` 默认行结束符是 `\\r\\n`，如果 `open` 不指定 `newline=""`，Windows 下 Python 文本模式会把其中的 `\\n` 再次翻译成 `\\r\\n`，结果变成 `\\r\\r\\n`，产生隔行空行！官方文档明确要求读写 CSV 时一律 `open(..., newline="", encoding="utf-8-sig")`。',
    objective: '彻底记住 Windows 下 Python csv 模块必传 newline="" 的官方铁律',
    scenario: '为 `Inventory_Manager_test` 编写“导出库存报表到 CSV 用 Excel 打开”功能。',
    interviewQuestion: '导出 CSV 给 Windows 用户用 Excel 直接双击打开时，为什么编码经常选 `utf-8-sig` 而不是纯 `utf-8`？',
    source: SOURCES.PY_CSV,
  },
  {
    id: 'PY-544', module: 'Python', topic: '文件读写', type: '单选题', difficulty: '入门', studyDate: '12月25日',
    title: 'csv.DictReader 与 csv.reader 的工程可读性对比',
    prompt: '批量从客户提供的 `import_products.csv`（首行是表头 `sku,name,price,stock`）导入商品时，为什么强烈建议优先使用 `csv.DictReader` 而不是按列下标取值的 `csv.reader`？',
    opts: [
      'DictReader 读取速度比 reader 快 10 倍',
      'DictReader 按列名 `row["sku"]` 取值，即使对方表格调整了列顺序或中间插入了新注释列，解析逻辑也不会悄无声息错列',
      'DictReader 会自动把 price 和 stock 转成 float 和 int',
      'csv.reader 不能读取中文内容'
    ],
    answer: 'B',
    explanation: '`csv.DictReader` 将首行作为字段名映射每行成字典，对列顺序调整鲁棒且代码语义一目了然；但要记住：**CSV 读出来的字典里所有值依然全都是字符串 `str`（缺失单元格可能为 `None`）**，仍需清洗转类型！',
    objective: '优先选用 csv.DictReader 并明确其字段值仍为 str 需显式转换',
    scenario: '实现从运营提供的 CSV 商品表批量清洗导入 `products.json`。',
    interviewQuestion: '如果某一行 CSV 末尾少了一个逗号导致字段数比表头少，`csv.DictReader` 会把缺的那个字段值设成什么？（默认 `None`，可通过 `restval` 指定）',
    source: SOURCES.PY_CSV,
  },
  {
    id: 'PY-545', module: 'Python', topic: '数据校验', type: '单选题', difficulty: '基础应用', studyDate: '12月25日',
    title: '数据清洗中区分缺失值（None/空串）与有效零值 0',
    prompt: '清洗一批导入商品的 `stock` 字段时，希望“字段缺失 / None / 空字符串 `""` 时给默认值 `0`，但若原值是 `0` 则保留 `0`，若原值是 `"false"` 或负数则报错”。以下哪行代码存在把数字 `0` 或合法校验吞掉的隐患，应坚决避免？',
    opts: [
      'if raw_stock is None or str(raw_stock).strip() == "": stock = 0',
      'stock = raw_stock or 0',
      'raw_str = "" if raw_stock is None else str(raw_stock).strip()',
      '使用明确的白名单空值判断 `if raw_stock in (None, "")`'
    ],
    answer: 'B',
    explanation: '`raw_stock or 0` 是典型“贪婪假值兜底坑”：如果用户传了 `False`、`[]` 或 `{}` 等非法假值，它也会被悄悄吞掉替换成 `0` 而绕过类型检查！清晰显式地只对 `None` 和纯空白字符串给默认值，其他异常类型一律拒绝才是严谨的数据清洗。',
    objective: '区分真实空值（None/空白串）与布尔/空容器假值，杜绝 `or` 吞掉脏输入',
    scenario: '清洗来自 Excel/CSV 或 API 请求的商品库存与价格字段。',
    interviewQuestion: '为什么很多后端把 `if not price:` 写成校验条件时，会把 `price = 0`（特价免费赠品）和 `price = None`（漏填字段）混为一谈？',
    source: SOURCES.PYNATIVE,
  },
  {
    id: 'PY-546', module: 'Python', topic: '数据校验', type: '单选题', difficulty: '基础应用', studyDate: '12月25日',
    title: '防止脏数据“布尔值冒充整数”通过 isinstance(..., int) 检查',
    prompt: '在 Python 中，若外部 JSON 传入 `{"sku": "P1", "stock": true}`，解析后 `data["stock"]` 是 `True`。此时 `isinstance(data["stock"], int)` 的求值结果是？',
    opts: ['False', 'True（因为 Python 中 bool 是 int 的子类！）', '抛出 TypeError', '仅在 Python 3.10 以前为 True'],
    answer: 'B',
    explanation: '`issubclass(bool, int)` 在 Python 中为 `True`（`True == 1`、`False == 0`），因此只写 `isinstance(x, int)` 会让 JSON 里的 `true` 混进库存变成 `1`！严谨整数校验必须写：`isinstance(x, int) and not isinstance(x, bool)`。',
    objective: '牢记 bool 是 int 子类这一 Python 冷坑并做好防卫校验',
    scenario: '校验外部 JSON 或 API 传来的 `stock` 整型数量不被布尔值蒙混过关。',
    interviewQuestion: '同理，判断一个值是不是数值类型（int 或 float）但排除 bool，应该怎么写判断条件？',
    source: SOURCES.PY_DOCS,
  },
  {
    id: 'PY-547', module: 'Python', topic: '数据校验', type: '单选题', difficulty: '基础应用', studyDate: '12月25日',
    title: '批量数据清洗时保留“逐条错误报告”而不是遇到第一条脏数据就整批崩掉',
    prompt: '导入一个有 500 行商品的 CSV 文件时，如果第 17 行价格写成了 `"待定"`、第 88 行 SKU 为空，最符合真实企业后台系统要求的清洗处理策略是？',
    opts: [
      '遇到第 17 行报错就立刻程序崩溃退出，让运营一条一条手工猜错在哪',
      '静默 `except Exception: pass` 把第 17、88 行直接跳过不给任何提示',
      '逐行校验并收集 `(row_num, raw_row, error_reason)` 到错误列表 `errors`，有效行整理入 `valid_rows`，最终返回完整清洗汇总报告给用户决定是否部分导入或修正重传',
      '把 `"待定"` 强行默认替换成 `0.0` 照常上架销售'
    ],
    answer: 'C',
    explanation: '企业级批量导入最忌“静默丢数”或“猜一个假价格上架”！收集行号与错误原因形成结构化报告（同时不中断后面第 88 行的检查，让用户一次改完所有错误行），既安全又高效。',
    objective: '设计“逐行校验 + 分离 valid/errors + 明细行号回显”的工业级清洗流水线',
    scenario: '为 `Inventory_Manager_test` 增加批量 CSV/JSON 商品导入清洗器。',
    interviewQuestion: '收集完 `valid_rows` 和 `errors` 后，有些业务要求“全有或全无（只要有一条错整批拒绝导入）”，有些要求“合法部分先入库、错的导出错误表格”，你的清洗函数返回值应该怎么设计来同时支持这两种模式？',
    source: SOURCES.EXERCISM,
  },
  {
    id: 'PY-548', module: 'Python', topic: '数据校验', type: '单选题', difficulty: '基础应用', studyDate: '12月25日',
    title: '多条件重复数据去重同时保留原始出现顺序',
    prompt: '导入商品列表中可能出现相同 SKU 重复行（忽略大小写和前后空格，如 `" p001 "` 与 `"P001"`）。需要在去重时**保留首次（或最后一次）出现的数据及相对顺序**，下列哪种 Python 结构最优雅高效？',
    opts: [
      '直接转成 `set(items)`（不仅字典不可哈希直接报 TypeError，set 还打乱顺序）',
      '用字典 `seen: dict[str, dict] = {}` 以规范化后的 `sku.strip().upper()` 为键（保留首次则判断 `if key not in seen:`，覆盖最新则直接 `seen[key] = row`）',
      '嵌套两层 for 循环每次拿新元素扫一遍结果列表',
      '先 `sort()` 再手写双指针'
    ],
    answer: 'B',
    explanation: 'Python 3.7+ 字典天然保证插入顺序！以归一化主键 `norm_sku` 作 dict key，时间复杂度降为 **O(n)**，并且能自由决定“保留首次（`setdefault` / `not in`）”还是“后者覆盖前者（直接赋值）”，同时还能记录重复冲突明细。',
    objective: '掌握 O(n) 保序主键去重与重复策略选择（保留首条 vs 最新覆盖 vs 冲突报错）',
    scenario: '清洗含重复/大小写不一 SKU 的导入清单。',
    interviewQuestion: '如果数据去重规则是“遇到重复 SKU 不覆盖也不丢弃，而是把它们记录进冲突错误名单里”，用 `seen` 字典怎么顺便实现？',
    source: SOURCES.PYNATIVE,
  },
  {
    id: 'PY-549', module: 'Python', topic: '数据校验', type: '单选题', difficulty: '进阶应用', studyDate: '12月25日',
    title: '统一货币与百分比字符串清洗（如 "￥1,299.50 "、" 85% "）',
    prompt: '从第三方平台导出的价格常带有千分位逗号、人民币符号或空格（例如 `" ￥1,299.50 "`）。在转成 `Decimal` 前直接 `Decimal(raw)` 会抛出 `InvalidOperation`。最稳妥的预清洗方式是？',
    opts: [
      '直接用 `int(raw)`',
      '先去除空白和常见货币符号与千分位分隔符（如 `re.sub(r"[¥￥$,\\s]", "", raw)`），再严格正则/Decimal 校验其必须为合法数字格式（不允许 NaN/Infinity）',
      '用 `eval(raw)` 计算',
      '只做 `raw.strip("$")`'
    ],
    answer: 'B',
    explanation: '清洗外部金额字符串要先去掉空格、货币符号和千分位逗号，同时用 `Decimal.is_finite()` 拒绝对 `"NaN"`、`"Infinity"` 这类合法 `Decimal` 特殊值的误放行！绝对禁止对不可信字符串使用 `eval()`（代码注入高危漏洞）。',
    objective: '安全清洗带格式字符的金融数值字符串并拦截 NaN/Infinity 逃逸',
    scenario: '处理电商后台导出的含 `￥` 与 `,` 的商品报价单 CSV。',
    interviewQuestion: '为什么 `Decimal("nan")` 和 `float("inf")` 在 Python 里构造时居然不会报错？如果不拦截 `is_finite()` 存进数据库或 JSON 会有什么问题？（提示：标准 JSON 严格禁止 `NaN` 和 `Infinity`！）',
    source: SOURCES.PY_DECIMAL,
  },
  {
    id: 'PY-550', module: 'Python', topic: '数据校验', type: '单选题', difficulty: '入门', studyDate: '12月30日',
    title: '综合验收：拒绝浮点数 NaN / Infinity 混入 JSON 数据',
    prompt: '在标准 RFC 8259 JSON 规范中，`NaN` 和 `Infinity` 并不合法，但 Python `json.dumps()` 默认 `allow_nan=True` 会把它们输出成非标准的 `NaN` 导致前端或其他语言解析器直接崩溃！如何让 `json.dumps()` 在序列化前自动报错拦截这类非法浮点？',
    opts: ['ensure_ascii=False', 'allow_nan=False', 'strict=True', 'sort_keys=True'],
    answer: 'B',
    explanation: '向 `json.dump(..., allow_nan=False)` 传参后，一旦数据里混入了 `float("nan")` 或 `float("inf")`，序列化立刻抛出 `ValueError: Out of range float values are not JSON compliant`，第一时间把脏数值挡在持久化大门外。',
    objective: '了解 Python json 模块 allow_nan 默认宽松坑点及严谨拦截配置',
    scenario: '确保后端输出的所有 JSON 文件和 HTTP 响应严格符合标准 JSON 规范。',
    interviewQuestion: '你知道 `json.loads` 中的 `strict=False` 参数又是什么作用吗？',
    source: SOURCES.PY_JSON,
  },
  {
    id: 'PY-551', module: 'Python', topic: '项目调试与代码组织', type: '单选题', difficulty: '基础应用', studyDate: '12月30日',
    title: '综合：外部请求入库前执行“清洗 -> 校验 -> 原子写盘”管线顺序',
    prompt: '当用 Python `requests` 从外部供应商 API 拉取商品报价 JSON 并准备更新本地 `data/products.json` 时，最安全的数据处理管线顺序应该是？',
    opts: [
      '直接覆盖原文件 -> 边写边清洗 -> 发现报错再手动还原',
      '请求并 `raise_for_status()` -> 解析 JSON 校验顶层结构 -> 逐条清洗并校验（用临时结果校验通过）-> 原子写入临时文件并 `os.replace` 替换原文件',
      '先清空本地 `products.json` -> 再发 HTTP 请求拉取数据',
      '把原响应文本直接用 `"a"` 模式追加到 `products.json`'
    ],
    answer: 'B',
    explanation: '“先校验后替换”保证即使远端返回 500 错误页、超时断开或脏字段，本地已有的有效 `data/products.json` 丝毫不受损。',
    objective: '将 HTTP 拉取、数据清洗校验与安全文件写入串成完整后端数据管线',
    scenario: '12月30日 Python + HTTP + 数据清洗综合联调实战。',
    interviewQuestion: '如果供应商返回的 JSON 里多了你系统不认识的额外字段（比如 `"internal_debug_note": "..."`），清洗层通常怎么处理？',
    source: SOURCES.PY_DOCS,
  },
  {
    id: 'PY-552', module: 'Python', topic: '面向对象', type: '单选题', difficulty: '基础应用', studyDate: '12月30日',
    title: '综合：从 dict 字典列表快速构建按 SKU 索引的查找表',
    prompt: '已有 10,000 条商品字典列表 `products`，接下来要在 5,000 次订单明细循环里根据 `sku` 查询商品信息。直接每次循环遍历列表复杂度是 O(N*M) 约 5000 万次比较。用哪行 Python 代码先建内存索引可将单次查询降到 O(1)？',
    opts: [
      'index = set(products)',
      'index = {p["sku"]: p for p in products}',
      'index = sorted(products, key=lambda p: p["sku"])',
      'index = tuple(products)'
    ],
    answer: 'B',
    explanation: '字典推导式一次性以 O(N) 建好哈希表 `{sku: product_dict}`，后续 5,000 次查询全部是 O(1) 哈希直达，性能提升几个数量级！',
    objective: '有意识地利用 dict 哈希索引消除热点代码中的嵌套 O(N*M) 查找',
    scenario: '批量校验大订单或对账百万条流水时消除性能瓶颈。',
    interviewQuestion: '如果 `products` 列表里可能存在重复 SKU，用 `{p["sku"]: p for p in products}` 建索引会发生什么？（后者静默覆盖前者，重要场景要先做重复校验）',
    source: SOURCES.PYNATIVE,
  },
  {
    id: 'PY-553', module: 'Python', topic: '函数', type: '单选题', difficulty: '进阶应用', studyDate: '12月31日',
    title: '综合闭卷：闭包与默认参数延迟绑定（Late Binding）再辨析',
    prompt: '为 3 个仓库分别创建折扣校验函数列表：`funcs = [lambda x: x * r for r in [0.9, 0.8, 0.7]]`。执行 `[f(100) for f in funcs]` 实际输出结果是？',
    opts: ['[90.0, 80.0, 70.0]', '[70.0, 70.0, 70.0]', '[90.0, 90.0, 90.0]', '报错 NameError'],
    answer: 'B',
    explanation: '列表推导式里的三个 `lambda` 捕获的是同一个循环变量 `r` 的引用而非当时瞬间的值；循环结束后 `r` 停留在 `0.7`，调用时才动态查找 `r` 故全部算成 `70.0`！修复方法是 `lambda x, rate=r: x * rate` 或 `functools.partial`。',
    objective: '综合闭卷巩固闭包延迟绑定经典面试坑与默认参数早绑定解法',
    scenario: '动态生成一组校验回调或按钮处理器时防止全部触发最后一个状态。',
    interviewQuestion: '除了用默认参数 `rate=r`，使用 `functools.partial` 或写一个工厂函数 `make_multiplier(r)` 为什么都能解决这个问题？',
    source: SOURCES.PY_DOCS,
  },
  {
    id: 'PY-554', module: 'Python', topic: '异常处理', type: '单选题', difficulty: '进阶应用', studyDate: '12月31日',
    title: '综合闭卷：try / except / else / finally 全路径执行顺序',
    prompt: '在一个包含完整四段的结构 `try -> except -> else -> finally` 中，当 `try` 块里**没有发生任何异常**但执行了一句 `return "OK"` 时，执行顺序是？',
    opts: [
      'try 执行 return 直接退出，else 和 finally 都不执行',
      'try -> else -> finally',
      'try -> finally 必定执行（即使 try 里已经 return），而 else 因为提前 return 不会执行',
      'try -> except -> finally'
    ],
    answer: 'C',
    explanation: '`else` 仅在 `try` 块**正常执行到末尾（未提前 return/break 也未抛异常）**时才会执行；而 `finally` 无论 `try` 里是抛异常还是提前 `return`，退出前都**一定会被执行**！（顺带一提：千万别在 `finally` 里再写 `return`，否则会覆盖 `try` 的返回值或吃掉未捕获异常！）',
    objective: '彻底掌握异常控制流中提前 return 与 else / finally 的交互细节',
    scenario: '分析带资源清理和状态提交函数在提前返回路径上的行为。',
    interviewQuestion: '如果在 `try` 块里写了 `return 1`，而在 `finally` 块里又写了一句 `return 2`，最终函数返回几？如果 `try` 里 `raise ValueError()` 而 `finally` 里 `return 2` 呢？',
    source: SOURCES.PY_DOCS,
  },
  {
    id: 'PY-555', module: 'Python', topic: '浅拷贝与深拷贝', type: '单选题', difficulty: '进阶应用', studyDate: '12月31日',
    title: '综合闭卷：浅拷贝嵌套数据结构引发的原数据连带篡改',
    prompt: '在备份今日订单快照 `backup = orders.copy()`（其中 `orders = [{"id": 1, "items": [{"sku": "P1", "qty": 2}]}]`）后，执行 `backup[0]["items"][0]["qty"] = 99`。请问原列表 `orders[0]["items"][0]["qty"]` 的值是？',
    opts: ['仍然是 2', '变成了 99，因为 list.copy() 只拷贝了最外层列表，内层字典和列表引用仍与原数据共享', '报错 TypeError', '变成了 None'],
    answer: 'B',
    explanation: '`list.copy()`、`[:]` 和 `copy.copy()` 都是浅拷贝，仅复制最外层容器的引用指针；对包含嵌套字典/列表的业务对象做隔离快照或回滚备份时，必须使用 `copy.deepcopy(orders)`。',
    objective: '在多层嵌套业务对象快照与测试隔离中坚决区分浅拷贝与深拷贝',
    scenario: '实现事务快照备份或缓存读取副本防外部误改。',
    interviewQuestion: '如果 `orders` 里有 5 层嵌套，每次读都要 `copy.deepcopy` 开销比较大，工程上还有什么思路避免调用方不小心改坏内部状态？（如返回不可变 dataclass / 只暴露 DTO）',
    source: SOURCES.PY_DOCS,
  },

  // === 多选题 (6) ===
  {
    id: 'PY-556', module: 'Python', topic: '数据校验', type: '多选题', difficulty: '基础应用', studyDate: '12月25日',
    title: 'CSV 数据导入清洗中常见的“暗礁”检查清单',
    prompt: '编写 Python 脚本清洗业务部门导出的 CSV 商品表时，必须提前防备哪些常见脏数据情况？（多选）',
    opts: [
      'Windows Excel 导出的 UTF-8 文件带 BOM 头 `\\ufeff`，用 `encoding="utf-8"` 会导致第一列表头多出隐形字符匹配不到键（需用 `utf-8-sig`）',
      '单元格内容或表头前后含有看不见的空格、制表符或全角空格（需 `.strip()`）',
      '数字列出现空串 `""`、`"-"`、`None`、带逗号 `"1,200"` 或货币符号 `"￥99"` 导致 `float()`/`int()` 报错',
      'CSV 文件里的所有数字字段都会被 `csv.DictReader` 自动转成 `int` 或 `float`'
    ],
    answer: ['A', 'B', 'C'],
    explanation: 'A/B/C 是真实导入 Excel/CSV 表格 100% 会踩的坑；D 错误，CSV 是纯文本协议，`csv.DictReader` 读出的所有字段值全都是字符串 `str`（缺失字段为 `None`），必须自己显式清洗转换类型。',
    objective: '掌握真实业务表格导入清洗的常见脏数据特征清单',
    scenario: '为 `Inventory_Manager_test` 编写抗脏数据的 CSV 批量导入器。',
    interviewQuestion: '遇到某些历史老系统用 GBK/GB18030 编码导出的 CSV 文件时，怎么优雅处理编码识别或提示？',
    source: SOURCES.PY_CSV,
  },
  {
    id: 'PY-557', module: 'Python', topic: '数据校验', type: '多选题', difficulty: '基础应用', studyDate: '12月25日',
    title: '使用 Decimal 处理货币金额的正确实践',
    prompt: '在后端财务与订单模块使用 `decimal.Decimal` 时，哪些写法是安全可靠的？（多选）',
    opts: [
      '用字符串初始化单价：`Decimal("19.90")`',
      '用整数数量乘以单价：`Decimal("19.90") * 3`',
      '输出 JSON 时避免直接丢给默认 `json.dumps` 报错，可按规范转为两位小数字符串 `"19.90"` 或整数“分” `1990`',
      '把从接口收到的 float 直接喂给 `Decimal(0.1 + 0.2)` 就能消除二进制误差'
    ],
    answer: ['A', 'B', 'C'],
    explanation: 'A/B/C 正确；D 错误，`0.1 + 0.2` 在求值阶段就已经产生浮点误差 `0.30000000000000004`，再放进 `Decimal(...)` 已经晚了，只能忠实还原出带着长长尾数的误差值！',
    objective: '全面遵守 Decimal 初始化、运算与 JSON 序列化的工程规范',
    scenario: '构建零精度误差的订单对账与金额汇总模块。',
    interviewQuestion: '如果把 `Decimal("19.90")` 用 `str(...)` 转成 JSON 字符串，和转换成 `float(...)` 相比在前端和下游对账系统里各自有什么利弊？',
    source: SOURCES.PY_DECIMAL,
  },
  {
    id: 'PY-558', module: 'Python', topic: '数据校验', type: '多选题', difficulty: '进阶应用', studyDate: '12月25日',
    title: '判断一条外部输入商品数据是否“结构与语义同时合法”',
    prompt: '校验前端或第三方发来的新增商品 JSON 字典时，哪些校验维度不可或缺？（多选）',
    opts: [
      '顶层类型校验：确认反序列化结果确实是 `dict`（而不是 list/str/None）',
      '必填字段存在性与非空校验：如 `sku`、`name` 必须存在且去空格后长度达标',
      '类型与取值边界校验：`price` 必须为有限正数，`stock` 必须为非 bool 的非负整数',
      '只检验 `if "sku" in item:` 就可以直接存入 `products.json`'
    ],
    answer: ['A', 'B', 'C'],
    explanation: '仅检查键存在（D）远远不够：`{"sku": "", "price": -50, "stock": True}` 也能过键检查但会彻底毁掉库存账本！必须做到结构、存在性、精确类型与业务范围全维度校验。',
    objective: '建立多层防御的数据入口校验意识（结构 -> 必填 -> 类型 -> 范围）',
    scenario: '编写通用 `validate_product_payload(data)` 工具函数（未来可直接用 FastAPI Pydantic 进一步自动化）。',
    interviewQuestion: '当学了 FastAPI 后，你会用什么库来声明式完成以上大部分结构与范围校验？（提示：Pydantic `BaseModel`）',
    source: SOURCES.EXERCISM,
  },
  {
    id: 'PY-559', module: 'Python', topic: '文件读写', type: '多选题', difficulty: '基础应用', studyDate: '12月25日',
    title: 'CSV 注入（Formula Injection）与特殊字符转义防范',
    prompt: '使用标准库 `csv.DictWriter` 导出包含逗号、双引号、换行符的商品名（如 `Pro 16", 黑色`）到 CSV 文件时，以下说法正确的有？（多选）',
    opts: [
      '`csv.writer` / `csv.DictWriter` 会自动用双引号把含逗号或换行的字段包裹起来，并将内部双引号转义为两个双引号 `""`，无需自己用 `",".join()` 手拼',
      '绝对不能用 `",".join([sku, name, price])` 替代 `csv` 模块，否则商品名里一出现逗号就会发生列错位',
      '打开文件时需加上 `newline=""`，避免 Windows 产生空行',
      '如果导出表以后要给 Excel 打开，字段以 `=`、`+`、`-`、`@` 开头时还应警惕 CSV 公式注入风险'
    ],
    answer: ['A', 'B', 'C', 'D'],
    explanation: '全部正确！永远不要自己手拼逗号写 CSV（B）；标准库 `csv` 自动搞定 RFC 4180 转义（A）与搭配 `newline=""`（C）；此外对于不可信用户输入导出给财务 Excel 打开时，需注意防范 `=CMD|...` 等表格公式注入（D）。',
    objective: '理解为什么必须用标准库 csv 而非手拼逗号，并了解 Windows 换行与公式注入安全意识',
    scenario: '实现 `Inventory_Manager_test` 的安全库存报表导出功能。',
    interviewQuestion: '如果遇到某个商品名字是 `"USB-C 线, 1.5米"`，手写 `",".join(...)` 写进 CSV 后再用 `split(",")` 读出来会变成几列？',
    source: SOURCES.PY_CSV,
  },
  {
    id: 'PY-560', module: 'Python', topic: '项目调试与代码组织', type: '多选题', difficulty: '进阶应用', studyDate: '12月30日',
    title: '综合：从脚本项目过渡到可面试展示的工程作品集标准',
    prompt: '经过两周对 `Inventory_Manager_test` 的打磨重构，要把它作为求职简历上的后端练手项目展示给面试官，哪些工程细节会显著加分？（多选）',
    opts: [
      '清晰的包结构（入口、模型/管理器、文件工具、异常、tests 分离）与规范的类型注解',
      '完备且全部通过的 `pytest` 测试套件（含 `tmp_path` 持久化往返验证、边界参数化与异常测试）',
      '完善的 `README.md`（说明项目架构、运行方式、测试命令）与干净的 `.gitignore`（不上传 `__pycache__`、`.venv`、`tmp` 或密钥）',
      '在 Git 仓库里提交一个 50MB 的虚拟环境 `.venv/` 文件夹方便别人直接用'
    ],
    answer: ['A', 'B', 'C'],
    explanation: 'A/B/C 能一眼让技术面试官感受到“有规范意识和工程素养”；把 `.venv/` 或 `__pycache__/` 提交进 Git（D）则是典型的初级雷区，应通过 `requirements.txt`（或 `pyproject.toml`）+ `.gitignore` 管理依赖。',
    objective: '对照招聘标准完成项目交付级收尾与 Git 仓库洁净自检',
    scenario: '12月30日–31日完成作品集自检准备投递与后续 FastAPI 升级。',
    interviewQuestion: '你如何在新电脑上把自己在 `Inventory_Manager_test` 用到的第三方库精确复现出来？（`pip freeze > requirements.txt` 或使用 `pyproject.toml` + 锁文件）',
    source: SOURCES.EXERCISM,
  },
  {
    id: 'PY-561', module: 'Python', topic: 'Python基础综合', type: '多选题', difficulty: '面试实战', studyDate: '12月31日',
    title: '综合闭卷：Python 后端高频易错点大扫除',
    prompt: '回顾整个 Python 阶段，以下关于常见“坑点”的判断完全正确的有？（多选）',
    opts: [
      '函数默认参数 `def f(items=[]):` 会在定义时求值一次并跨调用共享，必须改用 `None` 哨兵',
      '循环遍历一个列表时不要直接用 `.remove()` 原地删元素，否则索引左移会导致跳过相邻元素，应改用列表推导式建新列表',
      '两个不同的整数或短字符串有时 `a is b` 为 True 是因为解释器驻留/小整数池优化，比较值相等永远只能用 `==`（只有 `None`/`True`/`False` 单例才用 `is`）',
      '字典键只能是不可变（可哈希）类型，例如 `list` 和 `dict` 不能作为字典键，但由全不可变元素组成的 `tuple` 可以'
    ],
    answer: ['A', 'B', 'C', 'D'],
    explanation: '四条全部是 Python 面试与生产编程中最高频的四枚“试金石”，全部精准命中！',
    objective: '巩固 Python 核心语义陷阱，做到闭卷条件下 100% 零失误识别',
    scenario: '12月31日闭卷全真模拟自测复盘。',
    interviewQuestion: '如果一个元组 `t = (1, [2, 3])` 里面套了一个列表，这个元组还能作为字典的键或放进 `set` 吗？为什么？',
    source: SOURCES.PY_DOCS,
  },

  // === 判断题 (6) ===
  {
    id: 'PY-562', module: 'Python', topic: '数据校验', type: '判断题', difficulty: '入门', studyDate: '12月25日',
    title: 'Decimal(0.1) 能否消除浮点数 0.1 的误差',
    prompt: '判断：只要写了 `Decimal(0.1)`，Python 就会聪明地自动把 `0.1` 精确理解成数学上的 1/10，因此 `Decimal(0.1) + Decimal(0.2) == Decimal("0.3")` 的结果为 `True`。',
    opts: ['正确', '错误', '只在 64 位 Windows 上为 True', '取决于是否导入了 math 模块'],
    answer: 'B',
    explanation: '错误！`0.1` 作为 float 字面量在传给 `Decimal(...)` 之前就已经是二进制近似数 `0.100000000000000005551115...` 了，所以 `Decimal(0.1) + Decimal(0.2)` 根本不等于 `Decimal("0.3")`。必须传字符串 `Decimal("0.1")`！',
    objective: '杜绝 Decimal(float) 误用',
    scenario: '金额换算和单价乘法初始化检查。',
    interviewQuestion: '如何一眼从日志或调试器里看出别人是不是传了个 float 进 `Decimal()`？（`repr(Decimal(0.1))` 会露出超长尾巴）',
    source: SOURCES.PY_DECIMAL,
  },
  {
    id: 'PY-563', module: 'Python', topic: '文件读写', type: '判断题', difficulty: '基础应用', studyDate: '12月25日',
    title: 'csv.DictReader 读出的数值列类型判定',
    prompt: '判断：即使 CSV 文件中某列全部写的都是纯数字（例如 `price` 列全是 `99.5`、`stock` 列全是 `10`），使用标准库 `csv.DictReader` 读出的每一行字典中，这些字段的值类型依然是字符串 `str`。',
    opts: ['正确', '错误', 'DictReader 会自动识别整数和浮点数', '只有第一行是字符串'],
    answer: 'A',
    explanation: '正确。Python 标准库 `csv` 模块不做隐式类型推断，一律交由调用方自行安全转换（比如你才知道工号 `"00123"` 该保留前导零字符串，而 `stock` 该转成 `int`）。',
    objective: '明确 csv 模块输出全为 str（或缺失为 None），避免直接拿来加减或比较大小',
    scenario: 'CSV 导入时避免发生 `"10" > "2"` 变成 `False`（字符串字典序比较）的隐藏 bug！',
    interviewQuestion: '如果忘记把 CSV 读出来的 `stock` 字符串转 `int` 就拿来和 `"5"` 比较大小，`"10" < "5"` 结果竟然是 `True`，这是为什么？',
    source: SOURCES.PY_CSV,
  },
  {
    id: 'PY-564', module: 'Python', topic: '数据校验', type: '判断题', difficulty: '基础应用', studyDate: '12月25日',
    title: '字符串 .isdigit() 误将上标或全角数字判定为合法整数',
    prompt: '判断：在校验用户输入价格或库存字符串时，`"²".isdigit()`（上标 2）和 `"١".isdigit()`（阿拉伯文数字）在 Python 3 中都返回 `True`，但传给 `int("²")` 会立刻抛 `ValueError`；因此要校验纯 ASCII 整数字符串应优先用 `try: int(s)` 配合 `s.isascii()` 或正则，而不是盲目信任 `.isdigit()`。',
    opts: ['正确', '错误', 'isdigit() 只对 ASCII 0-9 返回 True', 'int("²") 可以正常返回 2'],
    answer: 'A',
    explanation: '正确。Unicode 字符集里很多数字修饰符也被 `.isdigit()` 视为数字，但 `int()` 不一定全认（或如全角数字 `int("１２")` 虽然能转但往往不是期望格式）。做严格输入校验应结合 `re.fullmatch(r"[+-]?\d+", s)` 或 EAFP `try: int(...)` + 边界检查。',
    objective: '识别 str.isdigit() 的 Unicode 边界坑点，选用更严谨的数值解析方式',
    scenario: '校验来自网页表单或混乱表格文本的整数编码与数量输入。',
    interviewQuestion: '`"-5".isdigit()` 返回什么？（`False`！因为负号 `-` 不是数字字符，这会让很多人不小心把负数校验漏掉或错误使用 `.isdigit()`）',
    source: SOURCES.PY_DOCS,
  },
  {
    id: 'PY-565', module: 'Python', topic: '数据校验', type: '判断题', difficulty: '进阶应用', studyDate: '12月25日',
    title: '数据清洗管道应当保持幂等性（Idempotent）',
    prompt: '判断：一个设计良好的标准化清洗函数（比如统一大小写、去空格、标准化品类名称），对其输出再重复执行一遍同样的清洗函数，结果应该与执行一遍完全相同（即满足幂等性 `clean(clean(x)) == clean(x)`）。',
    opts: ['正确', '错误', '清洗两遍会把数据多转一次导致变化', '只有网络请求才需要考虑幂等性'],
    answer: 'A',
    explanation: '正确。幂等清洗非常安全：无论某份文件不小心走了一遍还是两遍清洗流水线，都不会产生二次截断、重复加前缀（如 `"SKU-SKU-P1"`）等破坏数据的副作用！',
    objective: '设计具有幂等性的清洗与标准化变换规则',
    scenario: '给没有统一格式的 SKU 补标准化处理时不重复加前缀。',
    interviewQuestion: '如果一个清洗函数把输入的 SKU `"P001"` 改成了 `"SKU-P001"`，怎么写才能保证已经是 `"SKU-P001"` 时再清洗一遍不会变成 `"SKU-SKU-P001"`？',
    source: SOURCES.EXERCISM,
  },
  {
    id: 'PY-566', module: 'Python', topic: 'JSON', type: '判断题', difficulty: '基础应用', studyDate: '12月30日',
    title: 'json.loads 解析数字和 JSON 键类型的统一行为',
    prompt: '判断：Python 字典 `{1: "apple"}` 经过 `json.dumps` 序列化后再经过 `json.loads` 反序列化回来，原本的整数键 `1` 会永久变成字符串键 `"1"`，而不再等于整数 `1`。',
    opts: ['正确', '错误', 'json.loads 会自动把数字字符串键还原成 int', 'json.dumps 遇到整数键会直接报 TypeError'],
    answer: 'A',
    explanation: '正确。JSON 规范强制对象的所有键（Object Keys）必须是字符串！`json.dumps` 会默默把 `int`/`float`/`bool`/`None` 等基本键转成字符串，读回来后不会还原回原类型。所以后端数据结构设计最好一开始就只用字符串作 JSON 对象键（或者用对象数组 `[{"id": 1, ...}]`）。',
    objective: '规避 JSON 往返导致整数字典键变成字符串的隐蔽坑（导致后续 d[1] 报 KeyError）',
    scenario: '持久化按数字 ID 索引的字典时避免重启后 `d[order_id]` 找不到数据。',
    interviewQuestion: '如果 `orders.json` 非要用字典存储而不是数组，订单编号用字符串 `"ORD-001"` 和整数 `1` 哪个在 JSON 往返时更不容易出错？',
    source: SOURCES.PY_JSON,
  },
  {
    id: 'PY-567', module: 'Python', topic: 'Python基础综合', type: '判断题', difficulty: '基础应用', studyDate: '12月31日',
    title: '字符串与列表高频操作时间复杂度认知',
    prompt: '判断：对一个包含 10 万个元素的 Python `list`，在列表头部频繁执行 `lst.insert(0, x)` 或 `lst.pop(0)` 的时间复杂度为 O(N)，远慢于在尾部 `append`/`pop()` 的 O(1)；如果确实需要高频双端队列操作，应使用标准库 `collections.deque`。',
    opts: ['正确', '错误', 'Python list 底层是双向链表，头部插入也是 O(1)', 'pop(0) 和 pop() 一样快'],
    answer: 'A',
    explanation: '正确。CPython 的 `list` 底层是连续动态指针数组，头部增删需要把后面全部 N 个元素整体平移一位（O(N)）；`collections.deque` 才是双向分块链表，支持两端 O(1) 增删（常用于内存队列、滑动窗口与限流器）。',
    objective: '掌握内置容器底层结构与常见操作时间复杂度以写出高性能代码',
    scenario: '实现先进先出库存批次（FIFO 先进先出出库队列）或日志缓冲队列。',
    interviewQuestion: '判断元素 `x in container` 在 `list` 和 `set`/`dict` 中分别是什么时间复杂度？',
    source: SOURCES.PY_DOCS,
  },

  // === 填空题 (6) ===
  {
    id: 'PY-568', module: 'Python', topic: '文件读写', type: '填空题', difficulty: '入门', studyDate: '12月25日',
    title: 'Windows 下打开文件用于 csv.writer 写入的标准写法',
    prompt: '为了防止在 Windows 下导出 CSV 时出现隔行空行以及 Excel 打开中文乱码，打开文件应补全参数：\n`with open("report.csv", "w", encoding="utf-8-sig", ________="") as f:`',
    answer: 'newline',
    acceptableAnswers: ['newline'],
    explanation: '`newline=""` 禁用 Python 通用换行符自动二次转换，把换行控制完全交给 `csv` 模块处理。',
    objective: '熟练写出跨平台特别是 Windows 无空行无乱码的 CSV 导出 open 参数',
    scenario: '导出月度商品盘点报表 `report.csv`。',
    interviewQuestion: '用 `csv.DictReader` **读** CSV 文件时，官方文档同样建议传 `newline=""` 吗？（是的！尤其是某些单元格内容内部本身带换行符时）',
    source: SOURCES.PY_CSV,
  },
  {
    id: 'PY-569', module: 'Python', topic: '数据校验', type: '填空题', difficulty: '基础应用', studyDate: '12月25日',
    title: 'Decimal 指定精度四舍五入方法名',
    prompt: '从 `decimal` 导入 `Decimal, ROUND_HALF_UP` 后，要将计算出的含税价 `total = Decimal("10.005")` 严格四舍五入保留 2 位小数，横线处应调用：`total.________(Decimal("0.01"), rounding=ROUND_HALF_UP)`。',
    answer: 'quantize',
    acceptableAnswers: ['quantize'],
    explanation: '`Decimal.quantize(exp, rounding=...)` 用于将高精度十进制数按给定模板小数位数（如 `Decimal("0.01")`）精确舍入。',
    objective: '记住 Decimal 精确舍入 API `quantize`',
    scenario: '计算商品税后实付单价与订单汇总保留两位小数。',
    interviewQuestion: '如果 `Decimal("0.01")` 改成 `Decimal("1")` 执行 `quantize`，结果会保留几位小数？（整数位）',
    source: SOURCES.PY_DECIMAL,
  },
  {
    id: 'PY-570', module: 'Python', topic: 'JSON', type: '填空题', difficulty: '基础应用', studyDate: '12月30日',
    title: '禁止 json.dumps 输出非标准 NaN / Infinity',
    prompt: '为了防止内存里意外出现的 `float("nan")` 或 `float("inf")` 被悄悄序列化成不合法 JSON，调用 `json.dumps(data, ________=False)` 即可在序列化阶段立即抛出 `ValueError` 拦截。',
    answer: 'allow_nan',
    acceptableAnswers: ['allow_nan'],
    explanation: '`allow_nan=False` 严格遵循 RFC 8259 JSON 标准，拒绝非有限浮点数落盘或传给前端。',
    objective: '学会用 allow_nan=False 筑牢 JSON 数值合规范边界',
    scenario: '数据清洗导出到 JSON 前最后一道数值防线。',
    interviewQuestion: '如果前端 JavaScript 的 `JSON.parse()` 收到了后端默认吐出的 `{"avg": NaN}`，JS 会成功解析还是直接抛 `SyntaxError`？（直接抛 SyntaxError 崩溃！）',
    source: SOURCES.PY_JSON,
  },
  {
    id: 'PY-571', module: 'Python', topic: '数据校验', type: '填空题', difficulty: '基础应用', studyDate: '12月25日',
    title: '使用 math.isfinite 检查普通浮点数值有效性',
    prompt: '对外部传来的浮点数 `price` 做清洗校验时，除了检查 `price > 0`，还应当调用标准库函数 `math.________(price)`，防止用户传入字符串 `"inf"` 或 `"nan"` 转 float 后绕过正数校验（因为 `float("inf") > 0` 竟然是 True！）。',
    answer: 'isfinite',
    acceptableAnswers: ['isfinite'],
    explanation: '`float("inf") > 0` 为 `True` 且 `float("nan")` 与任何数比较都为 `False`！调用 `math.isfinite(price)` 能一举排除 `nan`、`+inf` 和 `-inf` 三大幽灵值。',
    objective: '防备 float("inf") > 0 绕过正数校验的高级边界漏洞',
    scenario: '校验 API 或表单提交的 `float(raw_price)` 合法性。',
    interviewQuestion: '你知道 `float("nan") == float("nan")` 的结果居然是 `False` 吗？怎么在 Python 里正确判断一个浮点数是不是 NaN？（`math.isnan(x)`）',
    source: SOURCES.PY_DOCS,
  },
  {
    id: 'PY-572', module: 'Python', topic: '数据校验', type: '填空题', difficulty: '入门', studyDate: '12月25日',
    title: '使用正则去除字符串内部连续多余空白',
    prompt: '商品名称经常出现中间多敲了多个空格或制表符（如 `"苹果   MacBook\tPro "`），若想把首尾去空并把内部连续空白统一压缩成单个空格 `" "`，常用写法是：`" ".join(raw.________())`。',
    answer: 'split',
    acceptableAnswers: ['split'],
    explanation: '无参 `str.split()` 会自动按任意长度的连续空白符（空格、`\\t`、`\\n`、全角某些空白等）切分并丢弃首尾空段，再用 `" ".join(...)` 重新拼合，简短高效且零正则开销！',
    objective: '掌握 `" ".join(s.split())` 这一 Python 经典空白标准化惯用法',
    scenario: '规范化导入的商品名称、品牌名与分类名。',
    interviewQuestion: '无参 `s.split()` 和传了空格的 `s.split(" ")` 处理 `"  a   b "` 的结果有什么巨大差异？',
    source: SOURCES.PY_DOCS,
  },
  {
    id: 'PY-573', module: 'Python', topic: 'Python基础综合', type: '填空题', difficulty: '基础应用', studyDate: '12月31日',
    title: '使用 collections.Counter 一行统计分类商品数量',
    prompt: '已知商品列表 `products`，要快速统计每个 `"category"` 下有多少种商品（返回 `{分类: 数量}`），导入 `from collections import ________` 后即可直接写 `Counter(p["category"] for p in products)`。',
    answer: 'Counter',
    acceptableAnswers: ['Counter'],
    explanation: '`collections.Counter` 是专为频次计数设计的 `dict` 子类，自带 `.most_common(k)` 方法方便做热销排行 Top K 统计。',
    objective: '熟练运用标准库 collections.Counter 与 most_common 简化统计代码',
    scenario: '统计库存各品类商品分布与订单销量 Top 5 商品。',
    interviewQuestion: '访问 `Counter` 中一个**不存在**的键（例如 `counts["未知分类"]`）会像普通字典那样报 `KeyError` 吗？（不会，返回 `0`！）',
    source: SOURCES.PY_DOCS,
  },

  // === 代码阅读题 (9) ===
  {
    id: 'PY-574', module: 'Python', topic: '数据校验', type: '代码阅读题', difficulty: '基础应用', studyDate: '12月25日',
    title: '识别 Decimal 混入 float 运算引起的 TypeError',
    prompt: '阅读下面金额计算代码，运行后会输出什么？\n```python\nfrom decimal import Decimal\nprice = Decimal("19.90")\ndiscount = 0.8\nprint(price * discount)\n```',
    opts: [
      '15.92',
      'Decimal("15.92")',
      '抛出 TypeError: unsupported operand type(s) for *: \'decimal.Decimal\' and \'float\'',
      '15.920000000000002'
    ],
    answer: 'C',
    explanation: 'Python 的 `Decimal` 有意禁止直接与 `float` 混算（因为 float 本身不精确，混算会让精度保护破功），直接抛出 `TypeError`！但 `Decimal` 可以直接与 `int`（如数量 `3`）或另一个 `Decimal`（如 `Decimal("0.8")`）安全相乘。',
    objective: '理解 Decimal 拒绝与 float 直接混合运算的设计意图',
    scenario: '避免打折率传成 float 导致结账接口抛 500 TypeError。',
    interviewQuestion: '为什么 `Decimal("19.90") * 3`（乘整数 int）是允许的，而乘以 `0.8`（float）却被禁止？',
    source: SOURCES.PY_DECIMAL,
  },
  {
    id: 'PY-575', module: 'Python', topic: '数据校验', type: '代码阅读题', difficulty: '进阶应用', studyDate: '12月25日',
    title: '识别 float("inf") 与 float("nan") 穿透简单价格校验的漏洞',
    prompt: '某清洗函数写着：`def check_price(v): p = float(v); assert p > 0; return p`。依次传入 `"10.5"`、`"inf"`、`"nan"` 时结果分别是？\n```python\nfor raw in ["10.5", "inf", "nan"]:\n    try:\n        print(raw, "->", check_price(raw))\n    except Exception as e:\n        print(raw, "-> ERR", type(e).__name__)\n```',
    opts: [
      '全部 ERR ValueError',
      '10.5 -> 10.5；inf -> inf（竟然穿透通过了！）；nan -> ERR AssertionError',
      '10.5 -> 10.5；inf -> ERR；nan -> nan',
      '只有 10.5 通过，其余全部 ERR ValueError'
    ],
    answer: 'B',
    explanation: '`"inf"` 能成功 `float("inf")` 且 `inf > 0` 为 `True`，直接绕过正数检查把无穷大写入商品价格！`"nan"` 因为 `nan > 0` 为 `False` 被拦下；而且用 `assert` 做外部输入校验在 `python -O` 优化模式下还会被整行抹掉！必须改用 `if not math.isfinite(p) or p <= 0: raise ValueError(...)`。',
    objective: '识破 float("inf") 绕过大于零校验及 assert 被 -O 禁用的双重安全隐患',
    scenario: '加固面向外部输入/API 的价格清洗函数。',
    interviewQuestion: '为什么生产业务代码绝对不能用 `assert` 关键字来做用户入参合法性检查？（因为启动时加 `-O` 参数会忽略全部 `assert` 语句！）',
    source: SOURCES.PY_DOCS,
  },
  {
    id: 'PY-576', module: 'Python', topic: '文件读写', type: '代码阅读题', difficulty: '基础应用', studyDate: '12月25日',
    title: '追踪 csv.DictReader 遇到多余列和缺失列时的默认行为',
    prompt: '阅读下面 CSV 解析代码，打印的结果是什么？\n```python\nimport csv, io\ntext = "sku,name,stock\\nP1,键盘\\nP2,鼠标,5,extra_note\\n"\nfor row in csv.DictReader(io.StringIO(text)):\n    print(dict(row))\n```',
    opts: [
      '两行都直接抛出 ValueError 列数不匹配',
      '第1行 `stock` 为 `None`；第2行多余的 `"extra_note"` 被放进键 `None: ["extra_note"]` 列表中！',
      '第1行 `stock` 自动填成 `""`；第2行自动丢弃 `"extra_note"`',
      '只输出第2行，第1行被跳过'
    ],
    answer: 'B',
    explanation: '`csv.DictReader` 默认参数 `restval=None`（缺少的列补 `None`）、`restkey=None`（多出来的未命名列打包进 `row[None]` 列表）。清洗时如果没检查 `None in row` 且没处理 `row["stock"] is None`，后面写 `row["stock"].strip()` 或 `json.dumps(row)` 就会踩雷！',
    objective: '看懂 csv.DictReader 遇缺列/多列时的默认键 None 机制并做好清洗防范',
    scenario: '处理用户少填列或多敲逗号导致列错位的异常 CSV 表格。',
    interviewQuestion: '在清洗 `csv.DictReader` 的每行时，怎样一眼检测出“这一行比表头多敲了逗号（存在多余列）”并明确报错提醒用户？',
    source: SOURCES.PY_CSV,
  },
  {
    id: 'PY-577', module: 'Python', topic: '数据校验', type: '代码阅读题', difficulty: '基础应用', studyDate: '12月25日',
    title: 'bool 值混入 int 校验导致库存逻辑错乱',
    prompt: '运行下面数据校验代码，输出结果是什么？\n```python\ndef validate_stock(val):\n    if isinstance(val, int) and val >= 0:\n        return val\n    raise ValueError("bad stock")\n\nprint(validate_stock(True), validate_stock(False))\n```',
    opts: [
      '抛出 ValueError("bad stock")',
      '打印 True False（在算术里等同于库存 1 和 0，竟然绕过了校验！）',
      '打印 1 0',
      '抛出 TypeError'
    ],
    answer: 'B',
    explanation: '由于 `bool` 继承自 `int`，`isinstance(True, int)` 为 `True` 且 `True >= 0` 也为 `True`！若 JSON 里误传 `"stock": true`，该函数会原样返回 `True` 放行！加上 `not isinstance(val, bool)` 即可拦截。',
    objective: '眼见为实地记住 bool 穿透 isinstance(..., int) 的真实表现',
    scenario: '严格校验 JSON 请求中的整型库存与整型数量。',
    interviewQuestion: '如果我想校验变量严格等于整数 `1` 或 `0` 而不是 `True`/`False`，为什么写成 `val in (0, 1)` 也会把布尔值误判进来？',
    source: SOURCES.PY_DOCS,
  },
  {
    id: 'PY-578', module: 'Python', topic: 'Python基础综合', type: '代码阅读题', difficulty: '进阶应用', studyDate: '12月30日',
    title: '推导式与生成器表达式在内存和多次遍历上的核心差异',
    prompt: '阅读下面代码，两次打印的结果分别是什么？\n```python\nitems = [{"sku": "P1", "stock": 5}, {"sku": "P2", "stock": 0}]\navailable = (x["sku"] for x in items if x["stock"] > 0)\nprint(list(available))\nprint(list(available))\n```',
    opts: [
      "['P1'] 然后 ['P1']",
      "['P1'] 然后 []（生成器是一次性迭代器，耗尽后第二次遍历为空！）",
      "报错 StopIteration",
      "[] 然后 []"
    ],
    answer: 'B',
    explanation: '圆括号 `(x for ...)` 创建的是**生成器表达式（Generator）**，惰性产生且只能单向消费一次；第一次 `list(available)` 耗尽了所有元素，第二次再 `list(available)` 就只剩空列表 `[]`！需要多次遍历必须用方括号列表 `[...]`，只需单次汇总（如 `sum(...)`/`any(...)`）用生成器最省内存。',
    objective: '精准区分一次性生成器表达式与可重复遍历列表推导式，避免二次遍历为空 Bug',
    scenario: '过滤有效商品后既要打印数量又要遍历展示，却误用生成器导致展示列表变空。',
    interviewQuestion: '如果把代码改成 `if available:` 判断“有没有可用商品”，生成器对象在里面还没有元素时布尔值是 True 还是 False？（恒为 True！不要对生成器做真值判空）',
    source: SOURCES.PY_DOCS,
  },
  {
    id: 'PY-579', module: 'Python', topic: 'Python基础综合', type: '代码阅读题', difficulty: '基础应用', studyDate: '12月30日',
    title: 'dict.setdefault 与直接赋值在分组聚合时的巧妙区别',
    prompt: '阅读下面按品类分组商品的代码，输出结果中 `"数码"` 对应的 SKU 列表是？\n```python\nproducts = [\n    {"sku": "P1", "cat": "数码"},\n    {"sku": "P2", "cat": "办公"},\n    {"sku": "P3", "cat": "数码"},\n]\ngroups = {}\nfor p in products:\n    groups.setdefault(p["cat"], []).append(p["sku"])\nprint(groups["数码"])\n```',
    opts: ["['P3']", "['P1', 'P3']", "报错 KeyError", "['P1', 'P2', 'P3']"],
    answer: 'B',
    explanation: '`groups.setdefault(key, default)` 在键不存在时插入 `default` 并返回该新列表引用；键已存在时直接返回原列表引用；链式 `.append(...)` 刚好把每个元素追加进对应分组。注意如果默认对象构造代价高（如大对象），优先改用 `collections.defaultdict(list)` 免去每次循环都创建临时空列表。',
    objective: '掌握 setdefault 与 defaultdict(list) 实现清晰的单趟分组聚合',
    scenario: '按商品分类、按日期或按状态批量汇总商品和订单列表。',
    interviewQuestion: '使用 `collections.defaultdict(list)` 聚合完成后，如果后续代码只读查询不小心查了一个不存在的 key，它会发生什么副作用？怎么把 `defaultdict` 转回普通 `dict`？',
    source: SOURCES.PY_DOCS,
  },
  {
    id: 'PY-580', module: 'Python', topic: 'Python基础综合', type: '代码阅读题', difficulty: '进阶应用', studyDate: '12月31日',
    title: '综合闭卷：装饰器保留原函数元信息（functools.wraps）',
    prompt: '阅读下面日志计时装饰器代码，如果忘记写 `@functools.wraps(func)`，最后打印 `add_product.__name__` 会输出什么？\n```python\ndef log_call(func):\n    def wrapper(*args, **kwargs):\n        return func(*args, **kwargs)\n    return wrapper\n\n@log_call\ndef add_product(sku):\n    """添加商品"""\n    return sku\n\nprint(add_product.__name__, add_product.__doc__)\n```',
    opts: [
      'add_product 添加商品',
      'wrapper None',
      'log_call None',
      '报错 AttributeError'
    ],
    answer: 'B',
    explanation: '没有 `@functools.wraps(func)` 时，被装饰后的 `add_product` 指向内层函数 `wrapper`，其 `__name__`、文档字符串 `__doc__` 以及参数签名信息全部丢失（在 FastAPI 路由注册或 pytest 反射检查函数签名时会引发严重故障！）。装饰器内部务必加上 `@functools.wraps(func)`。',
    objective: '养成编写自定义装饰器必加 @functools.wraps 的规范',
    scenario: '编写耗时统计、重试或权限校验装饰器时避免破坏 FastAPI 接口文档和函数名。',
    interviewQuestion: '在 FastAPI 里如果给路径处理函数套了一个不加 `@functools.wraps` 的装饰器，接口的 Swagger 文档参数提取会发生什么灾难？',
    source: SOURCES.PY_DOCS,
  },
  {
    id: 'PY-581', module: 'Python', topic: 'Python基础综合', type: '代码阅读题', difficulty: '进阶应用', studyDate: '12月31日',
    title: '综合闭卷：Python 传参本质（按对象引用传递 Call by Object Reference）',
    prompt: '仔细跟踪下面两行对入参列表的不同修改，最终打印结果是什么？\n```python\ndef mutate(a, b):\n    a.append(4)\n    b = [99]\n\nx = [1, 2, 3]\ny = [1, 2, 3]\nmutate(x, y)\nprint(x, y)\n```',
    opts: [
      '[1, 2, 3] [1, 2, 3]',
      '[1, 2, 3, 4] [99]',
      '[1, 2, 3, 4] [1, 2, 3]',
      '[99] [99]'
    ],
    answer: 'C',
    explanation: '函数形参 `a` 和 `b` 分别收到指向外层对象 `x` 和 `y` 的引用。`a.append(4)` 通过引用**原地修改（mutate）**了共享列表内容，故外部 `x` 变为 `[1, 2, 3, 4]`；而 `b = [99]` 只是把局部变量名 `b` **重新绑定（rebind）**到一个全新列表上，丝毫未动外部 `y` 所指的原对象！',
    objective: '彻底透彻理解 Python 变量绑定（rebind vs mutate）与参数传递机制',
    scenario: '分析函数是否意外修改了传入的列表/字典参数导致调用方脏数据。',
    interviewQuestion: '如果把函数第一行改成 `a = a + [4]`，和原来的 `a.append(4)`（或 `a += [4]`）相比，外部的 `x` 还会变吗？（`a = a + [4]` 创建新列表重绑定不变，`a += [4]` 调用 `__iadd__` 原地扩展会变！）',
    source: SOURCES.PY_DOCS,
  },
  {
    id: 'PY-582', module: 'Python', topic: 'Python基础综合', type: '代码阅读题', difficulty: '进阶应用', studyDate: '12月31日',
    title: '综合闭卷：多字段排序与稳定排序（sorted key）',
    prompt: '要对商品列表先按 `"category"` 字母升序排，同一品类下再按 `"stock"` **降序**排（库存多的排前面），若库存也相同则按 `"sku"` 升序排。下面哪句单行 `sorted` 代码能达到预期（利用元组的负数技巧或两次稳定排序）？\n```python\nitems = [\n    {"sku": "B", "cat": "办公", "stock": 5},\n    {"sku": "A", "cat": "办公", "stock": 5},\n    {"sku": "C", "cat": "办公", "stock": 10},\n]\nres = sorted(items, key=lambda p: (p["cat"], -p["stock"], p["sku"]))\nprint([x["sku"] for x in res])\n```',
    opts: [
      "['C', 'A', 'B']",
      "['A', 'B', 'C']",
      "['C', 'B', 'A']",
      "报错 TypeError"
    ],
    answer: 'A',
    explanation: '同为 `"办公"` 类时，`-stock` 使库存 `10`（`-10`）排在库存 `5`（`-5`）前面，即 `"C"` 排第一；同为库存 `5` 时按 `sku` 升序，`"A"` 排在 `"B"` 前面，结果 `["C", "A", "B"]`！当遇到字符串需要“某列升序、另一列降序”不能加负号时，可利用 Python `sorted`（Timsort）**稳定性**分两趟从次要键到主要键排！',
    objective: '掌握多维度复合排序键写法及 Timsort 稳定排序分步技巧',
    scenario: '按品类、库存优先级、SKU 展示库存预警与导出榜单。',
    interviewQuestion: '如果需要“按 `category` 升序，同品类下按 `name` 字符串降序”，字符串不能写 `-p["name"]`，怎么利用稳定排序两行搞定？',
    source: SOURCES.PY_DOCS,
  },

  // === 编程题 (9) ===
  {
    id: 'PY-583', module: 'Python', topic: '数据校验', type: '编程题', difficulty: '基础应用', studyDate: '12月25日',
    title: '编写高精度 Decimal 订单结算与税费分摊函数',
    prompt: '使用 `decimal.Decimal` 与 `ROUND_HALF_UP` 编写函数 `calculate_order_summary(lines: list[dict], tax_rate: str = "0.06") -> dict`：每条明细含 `"unit_price"`（字符串或整数）和 `"qty"`（正整数）。计算并返回 `{"subtotal": "两位小数字符串", "tax": "两位小数字符串", "total": "两位小数字符串"}`，要求严格杜绝浮点中间误差。',
    answer: '见参考代码与验收标准',
    explanation: '全程将 `unit_price` 与 `tax_rate` 用 `Decimal(str(...))` 构造，汇总后再统一用 `quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)` 格式化返回字符串，既保证精确又直接兼容 JSON 输出。',
    objective: '落地真实可用的高精度财务订单金额计算函数',
    scenario: '替代浮点运算升级 `OrderManager` 订单汇总核心算账逻辑。',
    referenceCode: `from decimal import Decimal, ROUND_HALF_UP

TWO_DP = Decimal("0.01")

def calculate_order_summary(lines: list[dict], tax_rate: str = "0.06") -> dict[str, str]:
    rate = Decimal(str(tax_rate))
    subtotal = Decimal("0")
    for line in lines:
        price = Decimal(str(line["unit_price"]))
        qty = line["qty"]
        if isinstance(qty, bool) or not isinstance(qty, int) or qty <= 0:
            raise ValueError("qty 必须为正整数")
        if not price.is_finite() or price < 0:
            raise ValueError("单价非法")
        subtotal += price * qty

    subtotal_q = subtotal.quantize(TWO_DP, rounding=ROUND_HALF_UP)
    tax_q = (subtotal_q * rate).quantize(TWO_DP, rounding=ROUND_HALF_UP)
    total_q = (subtotal_q + tax_q).quantize(TWO_DP, rounding=ROUND_HALF_UP)
    return {
        "subtotal": str(subtotal_q),
        "tax": str(tax_q),
        "total": str(total_q),
    }`,
    interviewQuestion: '对 `"0.10" * 3` 加上 `"0.20" * 1` 的结果再加 6% 税率时，为什么把金额最终以 `"0.53"` 字符串返回而不是 `float(total_q)`？',
    source: SOURCES.PY_DECIMAL,
    codingSpec: {
      inputReq: 'lines=[{"unit_price": "19.99", "qty": 3}, ...] 与税率字符串 tax_rate',
      outputReq: '返回含 subtotal、tax、total 两位小数精确字符串的字典',
      constraints: '严禁中间过程转 float；ROUND_HALF_UP 舍入；拦截 bool qty 与非有限单价',
      example: '[{"unit_price":"0.1","qty":1},{"unit_price":"0.2","qty":1}], tax_rate="0" -> {"subtotal":"0.30","tax":"0.00","total":"0.30"}',
      testCases: [
        { input: '[{"unit_price": "2.675", "qty": 1}], tax_rate="0"', expected: 'subtotal == "2.68"' },
        { input: '[{"unit_price": "10.00", "qty": True}]', expected: '抛出 ValueError' }
      ],
      acceptanceCriteria: [
        '使用 Decimal 和 ROUND_HALF_UP',
        '0.1 + 0.2 精确等于 "0.30"',
        '校验了 qty 为正整数且非 bool'
      ],
      approach: '用 Decimal(str(...)) 安全转换输入并累加，再分步 quantize 到 0.01 并转字符串输出。'
    }
  },
  {
    id: 'PY-584', module: 'Python', topic: '数据校验', type: '编程题', difficulty: '进阶应用', studyDate: '12月25日',
    title: '编写批量商品脏数据清洗管线（含行号错误收集与去重）',
    prompt: '编写函数 `clean_raw_products(raw_rows: list[dict]) -> dict` 对外部导入的一批原始商品字典做清洗，返回 `{"valid": [...], "errors": [...]}`。规则：1）`sku` 必须非空字符串，去首尾空格转大写；同批出现重复 `sku`（忽略原大小写/空格）保留第一条，后续重复记入 `errors`；2）`name` 需去首尾空并把内部连续空白压成单空格，不能为空；3）`price` 清洗掉 `"¥￥$, "` 后转正数 float（须 `math.isfinite` 且 `> 0`）；4）`stock` 若为 `None` 或空白串视作 `0`，否则必须可解析为非负整数（拒绝 `"12.5"` 或布尔值）。每条错误记录 `{"row_index": idx, "sku": raw_sku, "reason": "..."}`。',
    answer: '见参考代码与验收标准',
    explanation: '清洗一条失败绝不中断整个循环，精确给出出错行下标、SKU 和可读原因，同时维护 `seen_skus` 集合 O(1) 判重。',
    objective: '构建健壮、可追踪错误行、抗多种脏格式的企业级数据清洗函数',
    scenario: '对接运营上传的杂乱 Excel/CSV 商品清单，干净入库前的把关器。',
    referenceCode: `import math
import re

def clean_raw_products(raw_rows: list[dict]) -> dict[str, list[dict]]:
    valid: list[dict] = []
    errors: list[dict] = []
    seen_skus: set[str] = set()

    for idx, row in enumerate(raw_rows, start=1):
        raw_sku = row.get("sku")
        try:
            if not isinstance(raw_sku, str) or not raw_sku.strip():
                raise ValueError("SKU 不能为空")
            sku = raw_sku.strip().upper()
            if sku in seen_skus:
                raise ValueError(f"SKU 重复: {sku}")

            raw_name = row.get("name")
            if not isinstance(raw_name, str) or not raw_name.strip():
                raise ValueError("商品名称不能为空")
            name = " ".join(raw_name.split())

            raw_price = row.get("price")
            if isinstance(raw_price, bool) or raw_price is None:
                raise ValueError("价格缺失或类型错误")
            price_str = re.sub(r"[¥￥$,\\s]", "", str(raw_price))
            price = float(price_str)
            if not math.isfinite(price) or price <= 0:
                raise ValueError("价格必须为大于 0 的有限数值")

            raw_stock = row.get("stock")
            if raw_stock is None or (isinstance(raw_stock, str) and not raw_stock.strip()):
                stock = 0
            elif isinstance(raw_stock, bool):
                raise ValueError("库存不能为布尔值")
            elif isinstance(raw_stock, int):
                stock = raw_stock
            elif isinstance(raw_stock, str) and re.fullmatch(r"[+-]?\\d+", raw_stock.strip()):
                stock = int(raw_stock.strip())
            else:
                raise ValueError("库存必须为整数")
            if stock < 0:
                raise ValueError("库存不能为负数")

            seen_skus.add(sku)
            valid.append({"sku": sku, "name": name, "price": round(price, 2), "stock": stock})
        except ValueError as exc:
            errors.append({"row_index": idx, "sku": raw_sku, "reason": str(exc)})

    return {"valid": valid, "errors": errors}`,
    interviewQuestion: '如果某条数据 `sku` 和 `price` **同时都错了**，当前代码只会在 `sku` 那一行抛出后就跳去 `except`，怎么改进才能一次性把这行所有字段的错误都报告出来？',
    source: SOURCES.PYNATIVE,
    codingSpec: {
      inputReq: 'raw_rows 包含正常记录、大小写/空格混乱记录、带人民币符号价格、重复 SKU、负库存/小数库存等',
      outputReq: '{"valid": [...], "errors": [{"row_index": ..., "sku": ..., "reason": ...}]}',
      constraints: '不中断整批清洗；SKU 规范化去重；空/空白 stock 默认 0，拒绝小数/bool/inf',
      example: '[{"sku":" p1 ","name":"机械   键盘","price":"￥299.00","stock":""}] -> valid 1条 P1/机械 键盘/299.0/0',
      testCases: [
        { input: '[" p1 " 与 "P1" 两行]', expected: '第1条进 valid，第2条以重复进 errors(row_index=2)' },
        { input: 'price="inf" 或 stock="3.5"', expected: '均落入 errors 并保留原 row_index' }
      ],
      acceptanceCriteria: [
        '正确剥离货币符号与千分位并拒绝 inf/nan',
        '保留 1-based row_index 方便对照原表格',
        '空字符串库存默认 0 而负数与小数库存报错'
      ],
      approach: '逐行 try/except 捕获当前行 ValueError 记入 errors；使用 seen_skus 在校验全部通过后再加入，避免脏记录占坑导致后续同名正常记录也被误判重复！'
    }
  },
  {
    id: 'PY-585', module: 'Python', topic: '文件读写', type: '编程题', difficulty: '基础应用', studyDate: '12月25日',
    title: '实现 Windows 兼容的 CSV 导入解析与导出报表一对工具函数',
    prompt: '编写两个函数：1）`export_products_csv(csv_path: Path, products: list[dict]) -> int`：以 `utf-8-sig` 和 `newline=""` 导出含表头 `["sku", "name", "price", "stock"]` 的 CSV（自动建父目录，缺失可选字段不崩溃，返回写入数据行数）；2）`import_products_csv(csv_path: Path) -> list[dict]`：用 `utf-8-sig` 和 `newline=""` + `csv.DictReader` 读取并检查是否缺少必需表头（缺则抛 `ValueError`），且若某行有多余未命名列（`None in row`）也显式抛出含行号的 `ValueError`。',
    answer: '见参考代码与验收标准',
    explanation: '导出时设置 `extrasaction="ignore"` 防止商品字典里多出来的扩展字段报错；导入时主动检验 `reader.fieldnames` 与 `None in row` 把好文件格式关。',
    objective: '熟练使用 csv.DictWriter 与 csv.DictReader 实现双向稳健表格交互',
    scenario: '为 `Inventory_Manager_test` 提供“导出 Excel 可打开报表”和“从表格导入商品”能力。',
    referenceCode: `import csv
from pathlib import Path

REQUIRED_HEADERS = ("sku", "name", "price", "stock")

def export_products_csv(csv_path: str | Path, products: list[dict]) -> int:
    path = Path(csv_path)
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("w", encoding="utf-8-sig", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=list(REQUIRED_HEADERS), extrasaction="ignore")
        writer.writeheader()
        for item in products:
            writer.writerow({k: item.get(k, "") for k in REQUIRED_HEADERS})
    return len(products)

def import_products_csv(csv_path: str | Path) -> list[dict]:
    path = Path(csv_path)
    with path.open("r", encoding="utf-8-sig", newline="") as f:
        reader = csv.DictReader(f)
        headers = set(reader.fieldnames or [])
        missing = [h for h in REQUIRED_HEADERS if h not in headers]
        if missing:
            raise ValueError(f"CSV 缺少必需表头: {missing}")
        rows: list[dict] = []
        for row_num, row in enumerate(reader, start=2):
            if None in row:
                raise ValueError(f"第 {row_num} 行存在多余列: {row[None]}")
            rows.append(dict(row))
        return rows`,
    interviewQuestion: '在 `enumerate(reader, start=2)` 里为什么故意写 `start=2` 而不是 `start=1`？（因为第 1 行是 CSV 表头，数据行从第 2 行开始，方便用户直接去 Excel 里找第几行！）',
    source: SOURCES.PY_CSV,
    codingSpec: {
      inputReq: '商品字典列表及 CSV 文件路径',
      outputReq: '导出无空行带 BOM UTF-8 文件；导入自动校验必需表头及多余逗号错列',
      constraints: '使用 utf-8-sig 与 newline=""；处理含逗号双引号商品名无错列',
      example: '商品含 {"sku":"P1","name":"显示器, 27\\"","price":1299,"stock":4} 导出再导入保持 name 原样不变',
      testCases: [
        { input: '商品名含英文逗号和双引号', expected: 'export 后再 import 还原出完全一致的 name 字符串' },
        { input: 'CSV 缺少 "price" 列', expected: '抛出 ValueError' },
        { input: '某数据行多出一个逗号列', expected: '抛出含行号提示的 ValueError' }
      ],
      acceptanceCriteria: [
        '使用 utf-8-sig 与 newline=""',
        '校验 fieldnames 缺失和 None 多余列',
        '完美转义含逗号引号商品名'
      ],
      approach: '使用 csv.DictWriter(extrasaction="ignore") 与 csv.DictReader，利用 reader.fieldnames 和 None key 检出列异常。'
    }
  },
  {
    id: 'PY-586', module: 'Python', topic: '数据校验', type: '编程题', difficulty: '基础应用', studyDate: '12月25日',
    title: '实现多格式日期清洗与标准化为 ISO-8601 (YYYY-MM-DD)',
    prompt: '运营提供的表格中商品上架日期写法五花八门，例如 `"2026-12-25"`、`"2026/12/25"`、`"2026.12.25"`、`"20261225"` 或带前后空格。请编写 `normalize_date_str(raw: str) -> str`，尝试按上述可信格式解析，全部统一输出标准 `"YYYY-MM-DD"`；遇到如 `"2026-02-30"` 不存在的日期或无法解析文本时抛出 `ValueError`。',
    answer: '见参考代码与验收标准',
    explanation: '逐个尝试 `datetime.strptime(cleaned, fmt)`，它不仅校验格式，还会严格校验润年 2 月 29 日、每月天数等真实日历合法性，成功即调用 `.strftime("%Y-%m-%d")`。',
    objective: '用 datetime.strptime 替代易漏死角的日期正则手写校验',
    scenario: '统一清洗历史订单与商品保质期字段并格式化存储为标准 ISO 日期字符串。',
    referenceCode: `from datetime import datetime

ACCEPTED_DATE_FORMATS = ("%Y-%m-%d", "%Y/%m/%d", "%Y.%m.%d", "%Y%m%d")

def normalize_date_str(raw: str) -> str:
    if not isinstance(raw, str) or not raw.strip():
        raise ValueError("日期不能为空")
    cleaned = raw.strip()
    for fmt in ACCEPTED_DATE_FORMATS:
        try:
            dt = datetime.strptime(cleaned, fmt)
            return dt.strftime("%Y-%m-%d")
        except ValueError:
            continue
    raise ValueError(f"无法识别的日期格式或非法日期: {raw!r}")`,
    interviewQuestion: '如果业务表格同时混入了欧美斜杠日期 `"01/02/2026"`（可能是 1 月 2 日也可能是 2 月 1 日），为什么不应盲猜而应明确规范？',
    source: SOURCES.PY_DATETIME,
    codingSpec: {
      inputReq: '多种年月日在前的常见日期字符串',
      outputReq: '统一返回 "YYYY-MM-DD" 字符串，非法日期抛 ValueError',
      constraints: '必须拒收 "2026-02-30"、"2025-02-29" 等不存在日期',
      example: 'normalize_date_str(" 2026/12/5 ") -> "2026-12-05"',
      testCases: [
        { input: '"20261225" 和 "2026.1.5"', expected: '"2026-12-25" 和 "2026-01-05"' },
        { input: '"2025-02-29"', expected: '抛出 ValueError（2025 非闰年）' }
      ],
      acceptanceCriteria: [
        '使用 datetime.strptime 校验真实日历存在性',
        '输出严格补零两位数月日 YYYY-MM-DD',
        '拒绝空值与非字符串'
      ],
      approach: '维护可接受格式元组依次尝试 strptime，全部失败再抛出携带原始值的 ValueError。'
    }
  },
  {
    id: 'PY-587', module: 'Python', topic: 'JSON', type: '编程题', difficulty: '进阶应用', studyDate: '12月30日',
    title: '编写安全的原子文件写入与 JSON 规范校验保存器 safe_save_json',
    prompt: '编写工业级工具函数 `safe_save_json(path: str | Path, data: Any, indent: int = 2) -> None`：1）先在内存中调用 `json.dumps(data, ensure_ascii=False, indent=indent, allow_nan=False)` 预序列化（若包含 `set`/`datetime`/`NaN` 直接报错且不碰原文件！）；2）确保父目录存在；3）写入同目录下唯一临时文件并 flush + fsync（可选），关闭后调用 `os.replace()` 原子替换目标文件；4）若途中发生任何异常，清理残余临时文件。',
    answer: '见参考代码与验收标准',
    explanation: '先内存 `json.dumps` 再写入同目录 `tempfile.NamedTemporaryFile(dir=target.parent, delete=False)` 并 `os.replace`，将损坏原文件的风险降为零。',
    objective: '亲手写出可放心用于生产小系统的抗崩溃、抗 NaN、抗断电 JSON 保存函数',
    scenario: '升级 `Inventory_Manager_test/utils/file_handler.py` 核心持久化函数。',
    referenceCode: `import json
import os
import tempfile
from pathlib import Path
from typing import Any

def safe_save_json(path: str | Path, data: Any, indent: int = 2) -> None:
    target = Path(path)
    payload = json.dumps(data, ensure_ascii=False, indent=indent, allow_nan=False)
    target.parent.mkdir(parents=True, exist_ok=True)

    fd, tmp_name = tempfile.mkstemp(prefix=f".{target.name}.", suffix=".tmp", dir=str(target.parent))
    tmp_path = Path(tmp_name)
    try:
        with os.fdopen(fd, "w", encoding="utf-8") as f:
            f.write(payload)
            f.flush()
        os.replace(tmp_path, target)
    except Exception:
        tmp_path.unlink(missing_ok=True)
        raise`,
    interviewQuestion: '如果我在 `json.dumps` 之前不先预序列化，直接打开临时文件调用 `json.dump`，虽然不会毁掉原文件，但如果忘记加 `except` 清理还会留下什么垃圾？另外注意 `os.fdopen(fd, ...)` 关闭后原 `fd` 需要单独关吗？（不需要，`os.fdopen` 接管并负责关闭 fd）',
    source: SOURCES.PY_JSON,
    codingSpec: {
      inputReq: '任意路径与 Python 对象，包括合法中文数据与含 NaN/set 的非法数据',
      outputReq: '合法数据原子替换写入且中文明文可读；非法数据抛 TypeError/ValueError 且原文件一字节都不变',
      constraints: '使用同目录 mkstemp + os.replace；allow_nan=False；失败清理临时文件不留残留',
      example: '原文件含 [{"ok":1}]，传 {"bad": {1,2}} 保存报错后，原文件仍为 [{"ok":1}] 且无残留 .tmp',
      testCases: [
        { input: '先保存合法中文数据，再传 float("nan") 保存失败', expected: '第二次抛出 ValueError，原文件完好且目录无多余 .tmp 文件' },
        { input: '保存含中文数据', expected: '读原始文本直接出现中文字符而非 \\u 转义' }
      ],
      acceptanceCriteria: [
        '内存预序列化拦截不可序列化类型与 NaN',
        '临时文件建在 target.parent 下再用 os.replace',
        '异常路径自动 unlink 临时文件'
      ],
      approach: '三道防线：1) 内存 json.dumps(allow_nan=False)；2) 同目录 mkstemp 写入并 close；3) os.replace 原子切换并在 except 中 unlink 兜底。'
    }
  },
  {
    id: 'PY-588', module: 'Python', topic: 'Python基础综合', type: '编程题', difficulty: '进阶应用', studyDate: '12月30日',
    title: '编写订单与商品对账报表生成器（综合运用聚合、排序与 Decimal）',
    prompt: '给定商品字典列表 `products`（含 `sku, name, stock`）与已成交订单列表 `orders`（每个订单含 `items: [{"sku", "unit_price", "qty"}]`），编写 `generate_sales_report(products: list[dict], orders: list[dict]) -> list[dict]`：汇总每个商品的历史累计销量 `sold_qty`、累计销售额 `revenue`（用 `Decimal` 精确算到两位小数字符串）及当前余量 `remaining_stock`；按销售额降序、SKU 升序返回报告列表（即使某商品销量为 0 也要出现在报告里显示 `"0.00"`）。',
    answer: '见参考代码与验收标准',
    explanation: '先以 SKU 初始化统计字典覆盖所有商品（含零销量商品），再遍历全部订单明细累加数量和 Decimal 销售额，最后按 `(-Decimal(r["revenue"]), r["sku"])` 复合排序输出。',
    objective: '综合实战嵌套遍历、哈希映射初始化、Decimal 财务累加与复合排序',
    scenario: '为 `Inventory_Manager_test` 增加“热销商品与滞销预警对账报表”功能。',
    referenceCode: `from decimal import Decimal, ROUND_HALF_UP

TWO_DP = Decimal("0.01")

def generate_sales_report(products: list[dict], orders: list[dict]) -> list[dict]:
    stats: dict[str, dict] = {}
    for p in products:
        sku = p["sku"]
        stats[sku] = {
            "sku": sku,
            "name": p["name"],
            "remaining_stock": p["stock"],
            "sold_qty": 0,
            "revenue_dec": Decimal("0"),
        }

    for order in orders:
        for item in order.get("items", []):
            sku = item["sku"]
            if sku not in stats:
                stats[sku] = {
                    "sku": sku,
                    "name": "(已下架商品)",
                    "remaining_stock": 0,
                    "sold_qty": 0,
                    "revenue_dec": Decimal("0"),
                }
            qty = item["qty"]
            line_total = Decimal(str(item["unit_price"])) * qty
            stats[sku]["sold_qty"] += qty
            stats[sku]["revenue_dec"] += line_total

    sorted_rows = sorted(
        stats.values(),
        key=lambda r: (-r["revenue_dec"], r["sku"]),
    )
    return [
        {
            "sku": r["sku"],
            "name": r["name"],
            "remaining_stock": r["remaining_stock"],
            "sold_qty": r["sold_qty"],
            "revenue": str(r["revenue_dec"].quantize(TWO_DP, rounding=ROUND_HALF_UP)),
        }
        for r in sorted_rows
    ]`,
    interviewQuestion: '注意到代码里处理了 `if sku not in stats:`（历史订单里的商品后来被删了/下架了）——在真实后端对账报表里，如果直接写 `stats[sku]` 会发生什么？',
    source: SOURCES.EXERCISM,
    codingSpec: {
      inputReq: 'products 列表与 orders 列表',
      outputReq: '按销售额降序、同金额按 SKU 升序的商品销售报表列表',
      constraints: '包含零销量商品；兼容订单里包含已不在 products 中的历史 SKU；Decimal 精确算钱',
      example: 'P1 卖 2*10.50，P2 未卖出 -> P1(revenue="21.00") 排前，P2(revenue="0.00") 排后',
      testCases: [
        { input: '商品 P3 零订单', expected: '仍在结果中，sold_qty=0, revenue="0.00"' },
        { input: 'P1 和 P2 销售额相等', expected: 'P1 排在 P2 前面' },
        { input: '订单引用已删除老 SKU "OLD1"', expected: '不抛 KeyError 正常汇总' }
      ],
      acceptanceCriteria: [
        '使用 Decimal 完成金额汇总和负号排序',
        '覆盖零销量商品和已下架历史商品边界',
        '复合排序先销售额降序再 SKU 升序'
      ],
      approach: '先遍历 products 建初始统计表，再单趟扫订单明细累加，最后排好序格式化输出两位小数字符串。'
    }
  },
  {
    id: 'PY-589', module: 'Python', topic: 'Python基础综合', type: '编程题', difficulty: '进阶应用', studyDate: '12月30日',
    title: '编写通用指数退避重试装饰器（为后续调用外部 HTTP API 铺路）',
    prompt: '编写带参数的装饰器工厂 `retry_on(exceptions: tuple, max_attempts: int = 3, delay: float = 0.0)`：当被装饰函数抛出 `exceptions` 中的异常时最多重试到 `max_attempts` 次（每次间隔 `delay` 秒，实际测试可传 0 秒或注入 `sleep_fn` 方便极速单测）；若仍失败则重新抛出最后一次异常；若抛出非 `exceptions` 里的异常（如 `ValueError`）则立刻失败不重试；务必使用 `@functools.wraps`。',
    answer: '见参考代码与验收标准',
    explanation: '只重试指定的瞬时异常（如网络超时 `TimeoutError`/`ConnectionError`），绝不盲目重试所有 `Exception`（比如参数错误 `ValueError` 重试 100 遍也是错！），同时注入 `sleep_fn` 避免单元测试干等。',
    objective: '综合掌握带参装饰器、wraps 元信息保留、可控异常过滤与可测性时间注入',
    scenario: '用于包装调用外部仓库/物流 HTTP 接口的函数应对偶发网络抖动。',
    referenceCode: `import functools
import time
from typing import Callable

def retry_on(
    exceptions: tuple[type[BaseException], ...],
    max_attempts: int = 3,
    delay: float = 0.0,
    sleep_fn: Callable[[float], None] = time.sleep,
):
    if max_attempts < 1:
        raise ValueError("max_attempts 必须 >= 1")

    def decorator(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            for attempt in range(1, max_attempts + 1):
                try:
                    return func(*args, **kwargs)
                except exceptions:
                    if attempt == max_attempts:
                        raise
                    if delay > 0:
                        sleep_fn(delay * (2 ** (attempt - 1)))
        return wrapper

    return decorator`,
    interviewQuestion: '为什么重试装饰器里的循环里遇到 `except exceptions:` 在达到最后一次 `attempt == max_attempts` 时要写裸 `raise` 而不是 `raise e`？（保留原始异常完整栈帧和上下文！）',
    source: SOURCES.PY_DOCS,
    codingSpec: {
      inputReq: '配置重试异常元组、最大次数、可选延时及 sleep_fn',
      outputReq: '目标异常在限度内重试成功返回；耗尽次数重抛原异常；非指定异常 1 次即直接抛出',
      constraints: '必须使用 @functools.wraps 保留原函数名与 docstring',
      example: '@retry_on((TimeoutError,), max_attempts=3) 前两次超时、第三次返回 "OK" -> 返回 "OK"',
      testCases: [
        { input: '连续 3 次都抛 TimeoutError (max_attempts=3)', expected: '调用满 3 次后抛出 TimeoutError' },
        { input: '第 1 次就抛 ValueError（不在 exceptions 里）', expected: '仅调用 1 次立即抛出 ValueError，不重试' },
        { input: '检查被装饰函数 __name__', expected: '仍为原函数名' }
      ],
      acceptanceCriteria: [
        '正确实现三层带参装饰器并加 wraps',
        '区分可重试瞬时异常与不可重试逻辑异常',
        '指数退避并支持注入 fake sleep 极速测试'
      ],
      approach: '三层函数闭包：外层收配置 -> 中层收 func -> 内层 wrapper 循环 try/except 并在非最后一次调用退避休眠。'
    }
  },
  {
    id: 'PY-590', module: 'Python', topic: 'Python基础综合', type: '编程题', difficulty: '入门', studyDate: '12月31日',
    title: '闭卷手写：从杂乱日志字符串中统计各级别错误数及 Top N 报错商品 SKU',
    prompt: '给定多行应用日志文本 `log_text`（每行形如 `"2026-12-31 10:00:01 [ERROR] sku=P001 库存不足"` 或 `"[INFO] sku=P002 正常"`，部分空行或无 sku 行），编写 `analyze_error_logs(log_text: str, top_n: int = 3) -> dict` 返回：`{"levels": {"INFO": ..., "ERROR": ...}, "top_error_skus": [("P001", 3), ...]}`（仅统计 `[ERROR]` 行中提取出的 `sku=XXX`，按出现次数降序、相同次数按 SKU 升序取前 `top_n`）。',
    answer: '见参考代码与验收标准',
    explanation: '用正则 `r"\\[(INFO|WARNING|ERROR)\\]"` 提取日志级别，用 `r"sku=([A-Za-z0-9_-]+)"` 提取 SKU，借助 `Counter` 完成频次统计和确定性多键排序。',
    objective: '综合考察字符串解析、正则提取、Counter 计数与稳定排序实战力',
    scenario: '笔试机试高频真题类型：解析业务日志汇总故障指标。',
    referenceCode: `import re
from collections import Counter

LEVEL_RE = re.compile(r"\\[(DEBUG|INFO|WARNING|ERROR|CRITICAL)\\]")
SKU_RE = re.compile(r"\\bsku=([A-Za-z0-9_-]+)")

def analyze_error_logs(log_text: str, top_n: int = 3) -> dict:
    levels: Counter[str] = Counter()
    error_skus: Counter[str] = Counter()

    for line in log_text.splitlines():
        line = line.strip()
        if not line:
            continue
        lvl_match = LEVEL_RE.search(line)
        if not lvl_match:
            continue
        lvl = lvl_match.group(1)
        levels[lvl] += 1
        if lvl == "ERROR":
            sku_match = SKU_RE.search(line)
            if sku_match:
                error_skus[sku_match.group(1)] += 1

    sorted_skus = sorted(error_skus.items(), key=lambda kv: (-kv[1], kv[0]))[:top_n]
    return {
        "levels": dict(levels),
        "top_error_skus": sorted_skus,
    }`,
    interviewQuestion: '如果日志文本不是存在字符串里而是一个 5GB 的真实磁盘 `.log` 文件，把上面 `for line in log_text.splitlines():` 改成直接传文件流 `for line in f:` 即可，内存占用瞬间降到多少？',
    source: SOURCES.HACKERRANK,
    codingSpec: {
      inputReq: '多行日志字符串 log_text 与 top_n',
      outputReq: '返回 levels 计数 dict 和 top_error_skus 排序元组列表',
      constraints: '仅统计 ERROR 行的 sku；相同频次按 SKU 字典序升序确定输出顺序；忽略空行',
      example: '2条 ERROR sku=P2，1条 ERROR sku=P1，1条 INFO sku=P9 -> top_error_skus=[("P2",2),("P1",1)]',
      testCases: [
        { input: '包含 INFO 里的 sku=P9 和 ERROR 里的 sku=P1', expected: 'P9 不进入 top_error_skus' },
        { input: 'P2 和 P1 ERROR 次数同为 2，top_n=1', expected: '[("P1", 2)]' }
      ],
      acceptanceCriteria: [
        '正确解析级别与 sku 参数',
        '同频次时按 SKU 升序确保输出确定',
        '容忍空行和无 sku 的日志行'
      ],
      approach: '逐行按正则匹配级别和 sku，用 Counter 统计后用 (-count, sku) 排序截取切片 [:top_n]。'
    }
  },
  {
    id: 'PY-591', module: 'Python', topic: 'Python基础综合', type: '编程题', difficulty: '进阶应用', studyDate: '12月31日',
    title: '闭卷手写：基于分页参数对有序结果集切片并返回标准分页信封',
    prompt: '在后端 REST API 中非常常见对商品列表分页。请编写 `paginate_items(items: list, page: int = 1, page_size: int = 10) -> dict`：校验 `page >= 1` 且 `1 <= page_size <= 100`（非整数、bool 或超范围抛 `ValueError`），返回标准分页响应结构：`{"items": [...], "total": 总数, "page": page, "page_size": page_size, "total_pages": 总页数, "has_next": bool}`。当 `total == 0` 时 `total_pages` 为 `0`（或明确规则：当 `page` 超过 `total_pages` 返回空列表 `[]`）。',
    answer: '见参考代码与验收标准',
    explanation: '向上取整总页数无需导入 `math.ceil` 浮点运算：经典整除技巧 `(total + page_size - 1) // page_size` 在 `total == 0` 时天然精确给出 `0`！',
    objective: '掌握后端 API 通用分页计算公式、边界检查与信封结构',
    scenario: '为 `Inventory_Manager_test`（及即将学习的 FastAPI 列表接口）准备标准分页函数。',
    referenceCode: `def paginate_items(items: list, page: int = 1, page_size: int = 10) -> dict:
    if isinstance(page, bool) or not isinstance(page, int) or page < 1:
        raise ValueError("page 必须是 >= 1 的整数")
    if isinstance(page_size, bool) or not isinstance(page_size, int) or not (1 <= page_size <= 100):
        raise ValueError("page_size 必须在 1..100 之间")

    total = len(items)
    total_pages = (total + page_size - 1) // page_size if total > 0 else 0
    start = (page - 1) * page_size
    end = start + page_size
    page_items = list(items[start:end])

    return {
        "items": page_items,
        "total": total,
        "page": page,
        "page_size": page_size,
        "total_pages": total_pages,
        "has_next": page < total_pages,
    }`,
    interviewQuestion: '在以后学 SQL（PostgreSQL/MySQL）时，当表里有几百万行数据时，为什么深分页（比如 `OFFSET 1000000 LIMIT 20`）会很慢，游标分页（Cursor/Keyset Pagination）是怎么解决的？',
    source: SOURCES.HACKERRANK,
    codingSpec: {
      inputReq: '列表 items、页码 page、每页条数 page_size',
      outputReq: '完整分页字典（含 items/total/page/page_size/total_pages/has_next）',
      constraints: 'page>=1, 1<=page_size<=100, 拒绝 bool；空列表 total_pages=0, has_next=False',
      example: 'paginate_items([1,2,3,4,5], page=2, page_size=2) -> items=[3,4], total=5, total_pages=3, has_next=True',
      testCases: [
        { input: 'items=[], page=1, page_size=10', expected: 'items=[], total=0, total_pages=0, has_next=False' },
        { input: 'items=[1,2,3], page=5, page_size=2', expected: 'items=[], total_pages=2, has_next=False' },
        { input: 'page=0 或 page_size=101', expected: '抛出 ValueError' }
      ],
      acceptanceCriteria: [
        '整数整除 (total + page_size - 1) // page_size 准确无浮点偏差',
        '越界页码优雅返回空切片不报错',
        '严格拦截非法 page 和 page_size'
      ],
      approach: '先校验分页参数边界，再用切片算出当前页内容及总页数与 has_next 标记。'
    }
  },

  // === 场景分析题 (6) ===
  {
    id: 'PY-592', module: 'Python', topic: '数据校验', type: '场景分析题', difficulty: '基础应用', studyDate: '12月25日',
    title: '场景分析：财务对账发现库存总货值差了几分钱！',
    prompt: '老板用 Excel 核对本月出库订单总金额，发现你用 Python 算出的 `orders.json` 总金额比 Excel 少或多了 `0.02` 元！排查代码发现：`subtotal = price * qty; total += round(subtotal * 1.06, 2)` 全程使用 `float`。请分析根因并给出从数据结构到计算规则的全套整改方案。',
    answer: '根因是二进制浮点数无法精确表示多数十进制小数（如 `0.1`、`0.06`、`19.9`），叠加百次后舍入误差累计放大；同时不同端舍入方式（ROUND_HALF_EVEN vs ROUND_HALF_UP）不一致。',
    explanation: '整改方案：1）业务金额存储与传输优先采用“整数分（`int`）”或“精确小数字符串（`"19.90"`）”，避免 JSON/API 层过早变成 float；2）所有金额计算全部改用 `decimal.Decimal(str(...))`；3）与财务对齐统一舍入规范（通常每行汇总还是整单汇总四舍五入，统一 `ROUND_HALF_UP`）并补写专门的小数精度回归用例（含 `0.1+0.2` 和 `.005` 临界值）。',
    objective: '从系统设计根源消除金额对账偏差问题',
    scenario: '解决后端电商/库存系统最常见的“分厘账平不了”生产缺陷。',
    interviewQuestion: '如果公司规定“按订单总价一次四舍五入”与“按每件商品行小计先四舍五入再相加”，算出来经常差 1 分钱，这属于精度 bug 还是业务规则必须先口头文档对齐的问题？',
    source: SOURCES.PY_DECIMAL,
  },
  {
    id: 'PY-593', module: 'Python', topic: '数据校验', type: '场景分析题', difficulty: '基础应用', studyDate: '12月25日',
    title: '场景分析：客户发来的 5000 行商品导入表一半乱码一半格式错乱怎么落地？',
    prompt: '仓库新来一批 5000 条货品数据以 `.csv` 形式交给你导入 `Inventory_Manager_test`。里面混杂着：Windows Excel 导出的 BOM 或 GBK 编码、前导零编码（`"00421"` 被 Excel 打开再保存弄丢成 `"421"`）、价格写着 `"￥1,200"`、某几行缺失库存或重复 SKU。请设计一个专业可靠的数据清洗导入工作流。',
    answer: '采用“编码探测/UTF-8-SIG 安全解码 -> DictReader 校验表头与列对齐 -> 字段规范化清洗与隔离报错收集 -> 人工确认/预览后原子入库”的幂等流水线。',
    explanation: '关键防坑措施：1）尝试 `utf-8-sig` 读取失败再回退 `gb18030` 解码，不直接无脑忽略错误字符；2）明确告知业务方编码/SKU 列务必设成文本格式以防 Excel 吃掉前导零；3）跑干运行（Dry Run）清洗引擎输出“成功数、重复覆盖/冲突数、错因清单表格（带原行号）”，确认无误后通过 `safe_save_json` 原子写入并自动生成一份改动前备份文件 `products.json.bak`！',
    objective: '形成面对真实世界脏数据导入的完整工程落地方案（安全解码、Dry-Run、原子落盘与备份）',
    scenario: '真实工作中最常碰到的“运营手工表格导库”需求。',
    interviewQuestion: '为什么在大批量导入更新前，建议给原 `products.json` 自动打一个带时间戳的本地备份？',
    source: SOURCES.PY_CSV,
  },
  {
    id: 'PY-594', module: 'Python', topic: '项目调试与代码组织', type: '场景分析题', difficulty: '进阶应用', studyDate: '12月30日',
    title: '场景分析：为什么不能在项目里“边改业务边直接提交未经测试的半成品代码”？',
    prompt: '回顾两周学习与真实招聘要求（50% 岗位要求测试/评测，93% Python，71% HTTP）。假设某同学开发新功能“按订单编号批量退货”时，在同一个本地仓库里同时改了 5 个文件，既没有开新 Git 分支，也没有跑原有 `pytest`，直接 `git commit -am "update"` 推送，结果第二天发现原来的下单功能全挂了！请给出规范工程工作流修正方案。',
    answer: '使用“特性分支隔离开发 -> 小步原子提交 -> 提交前运行完整 pytest + git diff 审查 -> 合并回 main”的工作流。',
    explanation: '规范流程：1）`git switch -c feat/order-refund` 保持 `main` 分支永远可运行；2）写完退货逻辑后，先写针对退货的边界/回滚 `pytest` 用例；3）运行全量 `python -m pytest` 确认老功能（下单/扣库存）与新功能全部 PASS；4）用 `git status` 与 `git diff` 自检无多余调试打印、无临时测试文件、无敏感密钥后，分意义明确的原子提交合入主干。',
    objective: '将 Python 编码、pytest 验证与 Git 分支协作拧成一条职业化开发闭环',
    scenario: '12月30日把三大模块（Python + Git + HTTP）规范融会贯通到日常工程习惯中。',
    interviewQuestion: '如果在合并前突然发现退货功能写了一半但临时要修复 `main` 上的紧急 Bug，Git 怎么优雅保存当前未提交修改去切换分支？（`git stash` 或在当前特性分支先做 WIP 提交）',
    source: SOURCES.GITHUB_SKILLS,
  },
  {
    id: 'PY-595', module: 'Python', topic: 'Python基础综合', type: '场景分析题', difficulty: '进阶应用', studyDate: '12月30日',
    title: '场景分析：从本地 JSON 文件架构平滑演进到 FastAPI + 数据库的预判',
    prompt: '完成 `Inventory_Manager_test` 当前阶段后，你下一步就要学习 FastAPI 和关系型数据库（SQL/PostgreSQL，招聘 JD 出现率 64%/55%）。回头看现在写的 JSON 版本代码，如果当初不注意封装，迁移时会遇到哪些痛苦？现在做好哪些解耦会让下个月学 FastAPI 时事半功倍？',
    answer: '只要做好“输入输出层与业务层分离”、“仓储接口抽象”以及“数据校验与自定义异常语义明确”，迁移到 FastAPI + SQL 时业务规则代码几乎不用重写！',
    explanation: '演进对应关系：1）现在 `ProductManager` 的核心规则（校验、不可为负库存、异常定义）可直接原封不动保留成 FastAPI 的 Service 层；2）`Product` 字典校验逻辑正好对应后续 FastAPI + Pydantic `BaseModel` 校验；3）`utils/file_handler.py` 对应的 Json 持久化将被替换为 SQLAlchemy / SQL 语句 Repository，而且 JSON 版暴露出的“多进程并发写同一个文件会覆盖丢数据”的痛点，正是为什么生产后端一定要上关系型数据库事务与行锁的最好理解契机！',
    objective: '明确当前阶段学习与下一阶段 FastAPI / SQL 之间的技术衔接桥梁',
    scenario: '12月30日阶段复盘：明白“为什么现在这么写，以及下一步往哪走”。',
    interviewQuestion: '为什么用本地 `products.json` 文件在两个人同时通过 Web API 下单扣同一个商品库存时会发生“覆盖写丢数据（Lost Update）”并发问题，而数据库事务能解决？',
    source: SOURCES.EXERCISM,
  },
  {
    id: 'PY-596', module: 'Python', topic: 'Python基础综合', type: '场景分析题', difficulty: '基础应用', studyDate: '12月31日',
    title: '场景分析：代码在自己电脑上跑得好好的，发给同事或交面试官就跑不起来！',
    prompt: '很多同学把自己辛辛苦苦做的项目发出去后遇到一连串尴尬：“我在自己 Windows 上双击点开或跑代码正常，别人一运行就报 `FileNotFoundError: C:\\Users\\Admin\\Desktop\\...`、`ModuleNotFoundError: requests` 或中文全乱码！”请排查导致“在我机器上能跑（Works on my machine）”的四大常见病因与根治法。',
    answer: '四大元凶分别是：1）硬编码个人绝对路径；2）缺 `requirements.txt` 依赖清单；3）依赖操作系统默认编码（GBK vs UTF-8）而不显式传 `encoding="utf-8"`；4）依赖未提交的本地隐藏状态或测试污染。',
    explanation: '可移植性交付清单：1）使用 `Path(__file__).resolve().parent` 相对项目根路径定位数据；2）用干净虚拟环境测试 `pip install -r requirements.txt`；3）所有文本/JSON/CSV 读写显式声明 `encoding="utf-8"` / `"utf-8-sig"`；4）写清楚 `README.md` 启动与测试步骤并用新克隆目录从零走一遍验证！',
    objective: '消除“仅在个人本机可运行”通病，确保项目具备真正可迁移复现性',
    scenario: '12月31日项目终检与跨环境验证清单。',
    interviewQuestion: '为什么在 Windows 中文系统上不写 `encoding="utf-8"` 时，很多程序读写中文在自己电脑勉强能跑（或者反而报错 `UnicodeDecodeError: gbk codec`）？',
    source: SOURCES.PY_DOCS,
  },
  {
    id: 'PY-597', module: 'Python', topic: 'Python基础综合', type: '场景分析题', difficulty: '面试实战', studyDate: '12月31日',
    title: '场景分析：面对 12 月 31 日后的学习路线与面试薄弱点复盘策略',
    prompt: '根据用户收集的 42 条招聘 JD（Python 93%、HTTP/REST 71%、SQL 64%、FastAPI 55%、测试 50%、Redis 45%...），12 月 31 日完成 Python + Git + HTTP 三大基石后，如果还有某些知识点反复在错题本里出现（比如深浅拷贝、REST 幂等性、requests 超时重试、Git rebase 冲突），该如何收口并衔接下一阶段？',
    answer: '先用错题本集中二次重做把正确率拉过及格线，用自己的项目代码讲顺“设计-校验-异常-测试-协作”闭环，再按“SQL -> FastAPI -> Redis/Docker -> Agent/RAG”节奏推进，避免地基未稳急于堆砌高阶框架名词。',
    explanation: '扎实路线复盘：93% 岗位要求 Python 基础、71% 要求 HTTP/REST、50% 要求测试。没有过硬的 Python 模型/异常/测试基本功和 HTTP 状态码/接口规范理解，直接去学 FastAPI 和 Agent Tool Calling 只会停留在复制粘贴代码表面；把当前的 1000 题高频错题清空、用独立项目把 HTTP + FastAPI + SQL 接上去，求职竞争力就会形成真正闭环。',
    objective: '建立科学稳健的求职备考节奏认知，不盲目贪多求快',
    scenario: '12月31日综合收官复盘与下一阶段规划衔接。',
    interviewQuestion: '在后续学习 Agent 和 Tool Calling（如让大模型调用“查库存”、“创建订单”工具函数）时，你现在练熟的 Python 类型注解、数据校验、JSON 和 HTTP API 分别会在哪里直接派上大用场？',
    source: SOURCES.EXERCISM,
  },

  // === 面试口述题 (3) ===
  {
    id: 'PY-598', module: 'Python', topic: '数据校验', type: '面试口述题', difficulty: '面试实战', studyDate: '12月25日',
    title: '面试口述：后端为什么不能用 float 存钱？你在项目里怎么保证金额计算不丢精度？',
    prompt: '面试官提问：“我看很多初学者算订单价格直接用 float 相乘相加，这会有什么坑？在实际后端项目里处理价格和金额你用什么方案？”',
    answer: '二进制浮点数无法精确表示 `0.1`、`0.2` 等绝大多数十进制小数，会产生如 `0.1 + 0.2 == 0.30000000000000004` 的尾数误差并在累加时放大。工程上通常采用 `Decimal(str(...))` + 显式 `quantize(ROUND_HALF_UP)`，或者数据库/协议层统一按整数“分”存储。',
    explanation: '讲清楚二进制 IEEE 754 底层原因，明确说出两个最容易踩的 Python 坑（`Decimal(0.1)` 误传 float、以及 `Decimal` 不能和 `float` 混算），展示工业严谨度。',
    objective: '能精准回答后端金融/电商必考的浮点数精度陷阱题',
    scenario: '后端开发岗位基础与工程严谨性高频面试题。',
    interviewQuestion: '追问：既然数据库和 Python 用整数“分”（比如 `1990` 代表 `19.90` 元）这么省事，在计算打 85 折或分摊税费时还会遇到什么问题？怎么处理余数？',
    source: SOURCES.PY_DECIMAL,
    interviewRubric: {
      structure: ['1. 底层原因（IEEE 754 二进制表示无法精确映射十进制小数）', '2. 工程两大主流方案（Decimal 精确十进制 vs 整数分）', '3. 使用 Decimal 必须避开的 3 个实操红线'],
      keyPoints: [
        '十进制 `0.1` 在二进制里是无限循环小数，因此 float 从存储第一刻起就有近似截断误差',
        '方案一：Python 中使用 `decimal.Decimal` 配合 `quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)` 控制商业四舍五入（注意 Python 默认 `round()` 是银行家舍入法）',
        '方案二：存储和接口传输统一用最小货币单位整数“分”（int）避免浮点转换和 JSON 精度丢失',
        '避坑细节：绝不能写 `Decimal(0.1)`，必须传字符串 `Decimal("0.1")`；绝不把 `Decimal` 和 `float` 混合乘除；拒绝 `NaN`/`Infinity`'
      ],
      commonMistakes: [
        '误以为用 `round(x, 2)` 就能彻底解决 float 精度问题',
        '回答 `Decimal(price)` 却没提如果 `price` 本身已经是 float 照样把误差传进去'
      ],
      sampleAnswer: '因为计算机底层用 IEEE 754 二进制表示 `float`，而十进制里的 `0.1`、`0.2` 在二进制里其实是无限循环小数，从一开始就会带来微小截断误差，在订单多件累加或算税率时越滚越大甚至导致对账差几分钱。在后端项目里我主要用两种方式规避：第一，计算阶段统一使用 `decimal.Decimal`，并且有个死规矩——必须从字符串或整数构造（`Decimal(str(val))`），绝不直接传 `float` 进去，否则误差已经带进去了，而且要用 `.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)` 显式指定四舍五入而不是靠默认 `round`；第二，在数据库或接口边界，如果是标准化人民币金额，很多时候干脆直接以整数“分”存储和传输，彻底绕开小数表示问题，只有在做折扣/税费计算时转精确十进制并统一舍入规范。'
    }
  },
  {
    id: 'PY-599', module: 'Python', topic: 'Python基础综合', type: '面试口述题', difficulty: '面试实战', studyDate: '12月31日',
    title: '面试口述：介绍一下你的 Inventory_Manager_test 项目以及你在开发中学到的核心工程能力',
    prompt: '面试官提问：“请用 2 分钟介绍一下你简历上的库存管理系统项目（`Inventory_Manager_test`）：它有哪些模块、你解决了哪些实际技术问题、又是怎么保证代码质量的？”',
    answer: '按“项目背景与分层结构 -> 核心技术难点与解决方案（校验、异常、原子写盘、OOP 解耦）-> 质量保障（pytest + Git）与后续演进（FastAPI/SQL）”四段式结构自信阐述。',
    explanation: '不要平铺直叙报功能菜单（“我做了增删改查四个按钮”），要突出后端工程师关心的**数据一致性、防御性校验、异常处理、持久化安全、自动化测试和可演进架构**。',
    objective: '将个人练手项目讲出工业级工程思考，让面试官看到扎实的后端潜力',
    scenario: '一面自我介绍后针对项目的必问开场题。',
    interviewQuestion: '追问：如果同时有多个请求来扣减同一个商品库存，你现在基于本地 JSON 文件的实现会出什么问题？下一步学到数据库和锁怎么解决？',
    source: SOURCES.EXERCISM,
    interviewRubric: {
      structure: ['1. 项目定位与目录分层（entry / managers / utils / tests）', '2. 三大核心工程难题与解决手段（入口校验+自定义异常、原子写JSON、OOP依赖注入解耦）', '3. 质量与协作保障（pytest tmp_path 隔离测试 + Git 分支管理）', '4. 清楚当前局限性与下一步演进（FastAPI + 事务型数据库）'],
      keyPoints: [
        '明确分层：`main.py` 仅做薄 CLI 交互，业务收拢在 `ProductManager`/`OrderManager`，持久化封装在 `utils/file_handler.py`',
        '数据安全与一致性：入口严格校验数据类型（防负库存、防 bool 混入 int、防 NaN），用 `InsufficientStockError` 等分层自定义异常表达业务错误；修改内存后采用临时文件 + `os.replace` 原子写回 JSON（解释清楚为何不能用 `"a"` 模式追加）',
        '可测性保障：借助构造函数路径注入 + `pytest` `tmp_path` 与 `@pytest.mark.parametrize` 覆盖增删改查、多件超卖整单不脏写等边界，完全不污染真实 `data/`',
        '理性看待局限：清楚本地 JSON 文件缺乏并发事务锁，已预留分层接口方便下一步平滑接入 FastAPI 与关系型数据库'
      ],
      commonMistakes: [
        '只报菜名：“实现了添加商品、删除商品、查询商品、保存文件”毫无技术含金量',
        '夸大其词把单机 JSON 项目吹成“高并发分布式系统”，一追问并发写文件就露馅'
      ],
      sampleAnswer: '`Inventory_Manager_test` 是我用来系统打牢 Python 后端工程基础的库存与订单管理项目。在结构上我刻意做了分层解耦：交互输入留在 `main.py`，核心业务收在 `managers/` 下的 `ProductManager` 和 `OrderManager`，磁盘读写抽离在 `utils/file_handler.py`。重点攻克了几个典型后端问题：第一是数据一致性与防线校验，把控商品价格、非负整数库存（还特意防了 Python 里 bool 混进 int 的坑），并设计了 `InventoryError` 体系下的 `DuplicateSkuError`、`InsufficientStockError` 等自定义异常，尤其在多商品下单时确保先全量预检库存再统一扣减，防止前一半扣了后一半失败留下脏数据；第二是持久化安全，因为直接用 `"a"` 模式追加会破坏 JSON 根节点，用 `"w"` 直接写又怕写一半异常把文件截断清空，所以我改成了先内存 `allow_nan=False` 预序列化、再写同目录临时文件最后 `os.replace` 原子替换；第三是自动化测试，用 `pytest` 的 `tmp_path` 隔离真实数据，并用 `@pytest.mark.parametrize` 批量测试临界值和重启读盘恢复。我也清楚单机 JSON 文件解决不了多进程并发竞争，不过当前按接口职责分层后，接下来接入 FastAPI 和 SQL 数据库时业务逻辑基本可以直接平滑迁移。'
    }
  },
  {
    id: 'PY-600', module: 'Python', topic: 'Python基础综合', type: '面试口述题', difficulty: '面试实战', studyDate: '12月31日',
    title: '面试口述：如何处理后端开发中的异常？EAFP 与 LBYL 怎么权衡？',
    prompt: '面试官提问：“在 Python 后端开发里，什么时候用 `if` 提前判断（LBYL），什么时候用 `try / except`（EAFP）？捕获异常又有哪些绝对不能碰的禁忌？”',
    answer: 'Python 社区偏好 EAFP（请求原谅比许可更容易）处理原子存在性、转换和文件竞态操作；LBYL 适用于高昂副作用操作前或明确业务规则前置校验。核心禁忌包括绝不裸抓 `except:` / 静默吞异常、绝不用异常替代普通正常控制流、并区分业务预期异常与系统未知 Bug。',
    explanation: 'EAFP 与 LBYL 的取舍取决于是否存在 TOCTOU 竞态窗口与异常频率：文件读写、字典单次查找和类型转换优先用 `try/except`（EAFP），避免“先检查后执行”带来的竞态漏洞与重复查询；而价格非正、库存不足等明确业务规则边界则适合用 `if` 前置拦截并主动抛出自定义业务异常（LBYL 早失败）。同时严禁裸 `except:` 或无日志吞异常，并坚持缩小 `try` 块粒度及使用 `raise ... from exc` 保留异常链。',
    objective: '用工程实例对比 EAFP vs LBYL，并列出清晰的后端异常处理红线',
    scenario: 'Python 综合闭卷收官面试题。',
    interviewQuestion: '追问：捕获底层第三方库或文件系统异常（比如 `FileNotFoundError`）后，准备转换成自己的业务异常抛出时，为什么建议写成 `raise ConfigLoadError(...) from exc`？',
    source: SOURCES.PY_DOCS,
    interviewRubric: {
      structure: ['1. LBYL 与 EAFP 概念及核心区别（竞态条件与性能视角）', '2. 各自在项目中的合理分工场景', '3. 后端异常处理的四大红线'],
      keyPoints: [
        'LBYL（Look Before You Leap）：先检查再动手（如先 `if os.path.exists(p):` 再 `open`），但在文件/并发场景下检查与使用之间存在竞态窗口（TOCTOU）',
        'EAFP（Easier to Ask for Forgiveness than Permission）：直接尝试并用 `try/except FileNotFoundError` 或 `try: int(s)` 兜底，常见场景如只查一次字典优先用 `try: val = d[k]` 或 `d.get(k)` 而不是查两次',
        '业务校验边界（如价格 <= 0、库存不足）适合显式 `if ...: raise CustomError` 早失败，避免带着脏状态继续往下执行',
        '四大禁忌：禁止裸写 `except:` 或 `except Exception: pass` 静默吞异常；`try` 块粒度要尽可能小只包可能出错那句；用 `raise ... from exc` 保留异常链；对外接口区分预期业务异常（4xx）和系统未捕获崩溃（500 打 `logger.exception` 堆栈）'
      ],
      commonMistakes: [
        '一刀切地说“Python 永远只准用 try/except，绝对不准写 if 判断”',
        '忽略并发竞态问题（TOCTOU）和静默吞异常的危害'
      ],
      sampleAnswer: 'LBYL 是“三思而后行”（先 if 检查再执行），EAFP 是“先尝试再捕获异常”，Python 整体更推崇 EAFP。比如读取文件或解析整型字符串，与其先 `if path.exists()` 再 `open()`（中间如果正好被别的程序删了依然会报错，存在竞态条件，而且多做一次查询开销），不如直接 `try: ... except FileNotFoundError` 一次搞定。而在像“扣减库存不能为负”、“价格必须大于 0”这种明确业务规则校验上，我会在入口直接用清晰的 `if` 早失败并主动 `raise InsufficientStockError` 或 `ValueError`。在异常处理上我给自己定了几条红线：绝对不写裸 `except:` 也不写无日志的 `except Exception: pass` 把错误吞掉；`try` 块尽量只包住真正可能抛错的那一行，防止把无关代码的 Bug 误抓进去；封装底层异常成业务异常时一定用 `raise ... from exc` 保留原始异常链，并在最外层统一用 `logger.exception` 留存完整堆栈。'
    }
  }
]);
