import { buildBatch, SOURCES } from './schema';

export const py09 = buildBatch([
  // === 单选题 (15) ===
  {
    id: 'PY-481', module: 'Python', topic: 'pytest', type: '单选题', difficulty: '入门', studyDate: '12月24日',
    title: 'pytest 测试文件与测试函数的自动发现命名规则',
    prompt: '在 `Inventory_Manager_test/tests/` 目录下编写自动化测试并直接运行 `pytest` 时，以下哪个文件或函数名会被 pytest **默认跳过（不会被收集执行）**？',
    opts: [
      '文件 `test_product_manager.py` 中的函数 `def test_add_product():`',
      '文件 `product_manager_test.py` 中的函数 `def test_duplicate_sku():`',
      '文件 `check_products.py` 中的函数 `def check_add_product():`',
      '文件 `test_orders.py` 中类 `class TestOrderFlow:` 下的 `def test_checkout(self):`'
    ],
    answer: 'C',
    explanation: 'pytest 默认收集规则：文件名匹配 `test_*.py` 或 `*_test.py`；测试函数名以 `test_` 开头；测试类名以 `Test` 开头（且不能有 `__init__` 方法）。`check_products.py` 与 `check_*` 不符合默认命名约定，不会自动执行。',
    objective: '掌握 pytest 默认测试发现（Test Discovery）命名约定',
    scenario: '在 `Inventory_Manager_test/tests/` 下规范组织商品与订单测试套件。',
    interviewQuestion: '如果一个测试类 `class TestProduct:` 里不小心写了 `def __init__(self):`，运行 pytest 时会出现什么警告或现象？',
    source: SOURCES.PYTEST,
  },
  {
    id: 'PY-482', module: 'Python', topic: 'pytest', type: '单选题', difficulty: '入门', studyDate: '12月24日',
    title: 'pytest.raises 验证预期业务异常的正确用法',
    prompt: '在测试 `Inventory_Manager_test` 扣减库存超过当前余量时必须抛出 `InsufficientStockError`，以下哪种 pytest 写法最规范且能同时校验异常提示消息？',
    opts: [
      'try: pm.adjust_stock("P1", -99) except InsufficientStockError: pass',
      'with pytest.raises(InsufficientStockError, match="库存不足"): pm.adjust_stock("P1", -99)',
      'assert pm.adjust_stock("P1", -99) == InsufficientStockError',
      '@pytest.raises(InsufficientStockError) 装饰在测试函数顶部'
    ],
    answer: 'B',
    explanation: '用 `try/except` 很容易犯下“代码根本没抛异常却直接通过测试”的假阳性错误！`with pytest.raises(ExcType, match=...)` 是上下文管理器：若块内没有抛出指定异常，pytest 立即判测试失败；同时还能用 `match` 正则断言错误信息或通过 `as exc_info` 检查异常字段。',
    objective: '使用 pytest.raises 严谨断言业务异常与错误消息',
    scenario: '测试 `DuplicateSkuError`、`ProductNotFoundError` 与 `InsufficientStockError`。',
    interviewQuestion: '为什么使用 `with pytest.raises(ValueError) as exc_info:` 时，断言 `exc_info.value` 必须写在 `with` 代码块**外面**而不是里面？',
    source: SOURCES.PYTEST,
  },
  {
    id: 'PY-483', module: 'Python', topic: 'pytest', type: '单选题', difficulty: '基础应用', studyDate: '12月24日',
    title: '使用内置 tmp_path fixture 彻底隔离文件持久化测试',
    prompt: '测试 `ProductManager` 的 JSON 读写保存逻辑时，如果直接指向真实的 `data/products.json`，每次跑测试都会把开发数据改乱！使用 pytest 哪个内置 fixture 最现代且能自动为每个用例创建隔离临时目录？',
    opts: ['tempfile_dir（返回字符串）', 'tmp_path（自动注入一个 pathlib.Path 临时目录对象）', 'mock_open', 'local_data_dir'],
    answer: 'B',
    explanation: '`tmp_path` 是 pytest 内置的函数级 fixture，每个测试函数都会分到互不干扰的全新 `pathlib.Path` 临时目录，测试完后无需手动删除（pytest 自动轮转清理），配合 `pm = ProductManager(tmp_path / "products.json")` 完美实现真文件 IO 隔离测试！',
    objective: '掌握 tmp_path fixture 隔离测试文件读写与真实项目数据',
    scenario: '在 `tests/test_product_manager.py` 中安全测试 `load_json` / `save_json` 完整往返。',
    interviewQuestion: '`tmp_path` 和旧版 pytest 的 `tmpdir` 有什么区别？（提示：`pathlib.Path` vs `py.path.local`）',
    source: SOURCES.PYTEST,
  },
  {
    id: 'PY-484', module: 'Python', topic: 'pytest', type: '单选题', difficulty: '基础应用', studyDate: '12月24日',
    title: '@pytest.mark.parametrize 参数化批量覆盖边界条件',
    prompt: '要测试商品价格校验函数对 `-1`、`0`、`0.0`、`None`、`True`、`"abc"` 六种非法输入都会抛 `ValueError`，最简洁优雅、失败时还能精确指出是哪一组数据挂掉的写法是？',
    opts: [
      '在一个 test 函数里写 for 循环遍历这 6 个值，遇到第一个失败就直接中断后续 5 个',
      '复制粘贴出 6 个几乎一模一样的 `def test_price_1(): ... test_price_6():`',
      '使用 `@pytest.mark.parametrize("bad_price", [-1, 0, 0.0, None, True, "abc"])` 装饰单个测试函数',
      '只在测试里测一个 `-1` 代表全部情况'
    ],
    answer: 'C',
    explanation: '`@pytest.mark.parametrize` 会把每组参数展开成独立运行的测试子项：哪怕第 1 组失败，其余 5 组依然会全部执行并清晰报告每一组的输入和结果，消灭样板代码且不漏测边界！',
    objective: '利用 parametrize 彻底覆盖边界值测试并消除重复测试代码',
    scenario: '批量验证 SKU 格式、非负库存、合法订单状态流转等规则。',
    interviewQuestion: '如果一个参数化测试有 2 个参数 `(qty, expected_ok)`，怎么用 `ids=[...]` 参数让 pytest 测试报告更一目了然？',
    source: SOURCES.PYTEST,
  },
  {
    id: 'PY-485', module: 'Python', topic: 'pytest', type: '单选题', difficulty: '基础应用', studyDate: '12月24日',
    title: 'conftest.py 共享 fixture 的机制',
    prompt: '在 `tests/` 目录下有 `test_products.py` 和 `test_orders.py` 两个文件，它们都需要一个预装了 3 个测试商品的 `seeded_pm` fixture。应该把这个 fixture 放在哪里才能让所有同级及子目录测试文件直接按形参名注入而**无需手动 import**？',
    opts: ['tests/__init__.py', 'tests/conftest.py', 'tests/helpers.py', 'main.py'],
    answer: 'B',
    explanation: '`conftest.py` 是 pytest 约定的配置文件，放在 `tests/` 下后，所有该目录及子目录下的测试文件只需把 fixture 名写成测试函数形参即可自动注入，切忌在测试文件中显式 `from conftest import ...`！',
    objective: '理解 conftest.py 的自动发现作用域与工程规范',
    scenario: '在 `Inventory_Manager_test/tests/conftest.py` 中抽离公用商品仓与订单管理器 fixture。',
    interviewQuestion: 'pytest 怎么知道某函数参数是一个 fixture？如果测试函数形参拼写错了，会报什么错？',
    source: SOURCES.PYTEST,
  },
  {
    id: 'PY-486', module: 'Python', topic: 'pytest', type: '单选题', difficulty: '基础应用', studyDate: '12月24日',
    title: 'fixture 的 yield 前置准备与后置清理（Teardown）',
    prompt: '编写一个 `@pytest.fixture` 需要先创建临时环境或打开资源、把对象交给测试函数运行、无论测试成功或失败都要保证执行清理代码。应该使用哪个关键字把 setup 和 teardown 隔开？',
    opts: ['return', 'yield', 'finally_return', 'await'],
    answer: 'B',
    explanation: '在 fixture 中使用 `yield resource`：`yield` 之前是 setup 阶段，将 `resource` 注入测试函数；测试函数执行完毕后（即便断言失败抛出异常）都会恢复执行 `yield` 之后的代码完成清理；强烈建议把清理包在 `try ... finally` 中以防测试异常影响清理。',
    objective: '掌握 yield fixture 的生命周期与安全清理写法',
    scenario: '测试完成后自动关闭模拟客户端会话或还原临时环境变量。',
    interviewQuestion: '如果我在 `@pytest.fixture` 里面写了 `yield obj` 后，测试函数本身断言失败了，`yield` 后面的清理代码还会执行吗？',
    source: SOURCES.PYTEST,
  },
  {
    id: 'PY-487', module: 'Python', topic: 'pytest', type: '单选题', difficulty: '进阶应用', studyDate: '12月24日',
    title: 'fixture scope（作用域）选择与测试隔离风险',
    prompt: '假设把一个包含内存可变状态或临时商品表的 `pm` fixture 设成了 `@pytest.fixture(scope="session")`（整个测试会话只创建一次），最可能引发什么隐患？',
    opts: [
      '测试运行速度会变慢',
      '前一个测试修改或删除了商品后，残留脏数据会污染后续所有测试，导致单独跑通过、全量跑失败（顺序耦合）',
      'pytest 会直接报错禁止使用 session scope',
      '每个测试函数仍会自动拿到全新的深拷贝'
    ],
    answer: 'B',
    explanation: '默认 `scope="function"` 保证每个测试函数独占全新隔离夹具，测试之间零相互污染！只有创建成本极高且**真正只读**或每次用例都会干净回滚事务的资源（如只读配置、测试容器启动）才考虑 `module`/`session` 作用域。',
    objective: '理解 fixture 作用域（function/class/module/session）与测试独立性原则',
    scenario: '排查“单跑某个用例过，全量 `pytest` 却随机失败”的共享状态污染故障。',
    interviewQuestion: '为什么优秀的单元测试遵循 FIRST 原则中的 **I (Independent/Isolated)**？发现顺序依赖测试怎么用插件或手测复现？',
    source: SOURCES.PYTEST,
  },
  {
    id: 'PY-488', module: 'Python', topic: 'pytest', type: '单选题', difficulty: '进阶应用', studyDate: '12月24日',
    title: '使用 monkeypatch 替换环境变量、时间或外部依赖',
    prompt: '某函数内部读取环境变量 `os.getenv("INVENTORY_ENV")` 或调用第三方 HTTP 汇率接口，在单元测试中不想真的修改系统环境变量也不想连外网，pytest 内置了哪个 fixture 可以安全打补丁并在测试结束自动复原？',
    opts: ['tmp_path', 'monkeypatch', 'capsys', 'request'],
    answer: 'B',
    explanation: '`monkeypatch` 提供 `.setenv()`、`.delenv()`、`.setattr()`、`.setitem()` 等方法，在当前测试函数期间临时替换目标属性/环境变量，测试结束立即自动撤销恢复，绝不污染其他用例。',
    objective: '学会用 monkeypatch 隔离环境变量与外部请求依赖',
    scenario: '测试在不同 `INVENTORY_DATA_DIR` 环境变量下加载配置，或伪造 `requests.get` 响应。',
    interviewQuestion: '使用 `monkeypatch.setattr("managers.rate.fetch_usd_rate", ...)` 时，为什么补丁路径要写“**被调用模块里导入的名字**”而不是定义原函数的地方？',
    source: SOURCES.PYTEST,
  },
  {
    id: 'PY-489', module: 'Python', topic: 'pytest', type: '单选题', difficulty: '入门', studyDate: '12月24日',
    title: 'pytest -v -s -k 常用命令行参数组合',
    prompt: '在 Windows 终端排查测试时，想要：1）只运行名字中包含 `"stock"` 的测试用例；2）展示详细用例名；3）遇到第一个失败就立刻停下方便看现场。对应的 pytest 命令参数是？',
    opts: ['pytest -k stock -v -x', 'pytest -m stock -q -f', 'pytest --only=stock --stop', 'pytest -s stock --break'],
    answer: 'A',
    explanation: '`-k "表达式"` 按测试函数名子串筛选（支持 `and`/`or`/`not`）；`-v`（verbose）打印完整用例名与结果；`-x`（exitfirst）在首个失败时立刻停止；另外 `-s` 可关闭输出捕获查看测试内部临时 `print`。',
    objective: '熟练运用 pytest 高频 CLI 筛选与调试参数提升开发效率',
    scenario: '日常开发扣减库存功能时快速只跑相关测试验证。',
    interviewQuestion: '`pytest -k stock` 和 `pytest -m slow` 分别按什么维度筛选测试用例？',
    source: SOURCES.PYTEST,
  },
  {
    id: 'PY-490', module: 'Python', topic: '项目调试与代码组织', type: '单选题', difficulty: '入门', studyDate: '12月24日',
    title: 'if __name__ == "__main__": 保护程序入口的作用',
    prompt: '在 `Inventory_Manager_test/main.py` 末尾把启动命令行交互循环写进 `if __name__ == "__main__": main()` 中，而不要直接顶格写 `main()`，核心原因是？',
    opts: [
      '不写这句 Python 语法报错无法运行',
      '防止测试或其它模块 `import main` 时意外立即触发阻塞式 `input()` 菜单死循环',
      '只有写在这句里面的函数才能被其他文件调用',
      '能让脚本执行速度翻倍'
    ],
    answer: 'B',
    explanation: '直接运行 `python main.py` 时，该模块的 `__name__` 等于 `"__main__"`；而当 pytest 或其他文件 `import main` 时，`__name__` 是模块名 `"main"`。用入口守卫包裹启动代码能防止模块在被导入时产生阻塞或写盘副作用！',
    objective: '养成所有可执行模块均使用 if __name__ == "__main__": 隔离入口副作用的习惯',
    scenario: '让 `pytest` 可以安全导入测试文件中的辅助函数而不卡死在 `input()` 菜单上。',
    interviewQuestion: '除了放在入口处，`main.py` 中的纯业务逻辑本身应该放到哪里更合理？',
    source: SOURCES.PY_DOCS,
  },
  {
    id: 'PY-491', module: 'Python', topic: '项目调试与代码组织', type: '单选题', difficulty: '基础应用', studyDate: '12月24日',
    title: '解决 Python 包导入找不到模块 ModuleNotFoundError',
    prompt: '在 `Inventory_Manager_test` 目录下运行 `pytest` 时，测试文件写了 `from managers.product_manager import ProductManager`，若遇到 `ModuleNotFoundError: No module named "managers"`，最规范的根治方式之一是？',
    opts: [
      '把 `managers/product_manager.py` 的代码全复制粘贴到 `tests/` 里',
      '使用 `python -m pytest` 启动（会把当前项目根目录加入 `sys.path`），或在 `pyproject.toml` 配置 `pythonpath = ["."]` / 可编辑安装 `pip install -e .`',
      '往系统 `C:\\Windows\\System32` 里复制代码',
      '在每个文件顶部硬编码 `sys.path.append("C:/Users/zhangsan/...")`'
    ],
    answer: 'B',
    explanation: '直接敲 `pytest` 可执行脚本与 `python -m pytest` 在 `sys.path` 首项行为上有细微差异；在项目根目录执行 `python -m pytest`，或在 `pyproject.toml` 配置 `[tool.pytest.ini_options] pythonpath = ["."]` 或以可编辑模式安装项目包，才能跨机器（Windows/Linux/CI）稳定解析包导入！切忌写死个人电脑绝对路径！',
    objective: '彻底理解并规范解决项目中 Python 包导入路径与 pytest 模块解析问题',
    scenario: '解决本地能跑或 IDE 能跑但命令行直接运行 `pytest` 报 `No module named managers` 的典型困扰。',
    interviewQuestion: '`python script.py` 和 `python -m package.script` 在 `sys.path[0]` 上有什么本质差异？',
    source: SOURCES.PYTEST,
  },
  {
    id: 'PY-492', module: 'Python', topic: '项目调试与代码组织', type: '单选题', difficulty: '基础应用', studyDate: '12月24日',
    title: '识别并解除模块间的循环导入（Circular Import）',
    prompt: '`product_manager.py` 顶部写了 `from managers.order_manager import OrderManager`，而 `order_manager.py` 顶部又写了 `from managers.product_manager import ProductManager`，运行即报 `ImportError: cannot import name ... from partially initialized module`。最根本的架构治理方案是？',
    opts: [
      '把两个文件内容全合并成一个 3000 行大文件',
      '提取共享基础模型/异常到独立底层模块（如 `models.py` / `exceptions.py`），形成单向无环依赖图（DAG）',
      '在文件最底部再重复写一次 import 碰运气',
      '改用 `from xxx import *`'
    ],
    answer: 'B',
    explanation: '循环导入几乎永远是模块职责划分不清、分层混杂的信号！通过将公共的数据结构、异常类或抽象接口下沉到底层模块（如 `exceptions.py` / `models.py`），让高层模块单向依赖底层模块，即可永久根除循环依赖（若仅类型注解需要，可用 `from __future__ import annotations` + `if TYPE_CHECKING:`）。',
    objective: '从分层依赖治理角度彻底解决循环导入，而非临时打补丁',
    scenario: '整理 `managers/product_manager.py`、`managers/order_manager.py` 与异常定义之间的依赖拓扑。',
    interviewQuestion: 'Python 里为了避免仅用于 Type Hint（类型注解）造成的循环导入，标准库 `typing` 提供了哪个专门的布尔常量？（提示：`TYPE_CHECKING`）',
    source: SOURCES.PY_DOCS,
  },
  {
    id: 'PY-493', module: 'Python', topic: '项目调试与代码组织', type: '单选题', difficulty: '基础应用', studyDate: '12月24日',
    title: '使用标准库 logging 替代生产代码中的 print 调试',
    prompt: '在 `Inventory_Manager_test` 升级为后台服务时，推荐用标准库 `logging` 替代到处散落的 `print()` 记录关键操作和错误，原因不包括以下哪项？',
    opts: [
      'logging 支持按级别（DEBUG / INFO / WARNING / ERROR）一键控制输出粒度，无需上生产前手动删 print',
      'logging 能自动附加时间戳、模块名、行号，并同时输出到控制台和轮转日志文件',
      'logging 可以将异常完整堆栈通过 `logger.exception(...)` 记录下来',
      'logging 会自动把所有代码里的语法错误修复好'
    ],
    answer: 'D',
    explanation: 'A、B、C 都是生产级后端采用 `logging` 的核心收益；D 明显荒谬，日志系统负责可观测性记录而不是自动修复 Bug。',
    objective: '掌握 logging 分级日志、上下文记录与 logger.exception() 工程实践',
    scenario: '记录“文件读取失败已回退默认空列表”或“商品扣减库存明细”以便事后审计排查。',
    interviewQuestion: '为什么推荐在每个模块顶部写 `logger = logging.getLogger(__name__)` 而不是直接调用根 logger 函数 `logging.info(...)`？',
    source: SOURCES.PY_DOCS,
  },
  {
    id: 'PY-494', module: 'Python', topic: '项目调试与代码组织', type: '单选题', difficulty: '入门', studyDate: '12月24日',
    title: 'Python 3.7+ 内置 breakpoint() 断点调试命令',
    prompt: '在可疑的代码行前插入内置函数 `breakpoint()` 后在终端运行程序或 `pytest -s`，程序会暂停并进入 `pdb` 交互调试器。在 `(Pdb)` 提示符下，**单步跳过当前行（不钻进被调用函数内部）** 和 **直接放行继续运行到下一断点** 的单字母命令分别是？',
    opts: ['s 和 q', 'n (next) 和 c (continue)', 'r 和 b', 'l 和 p'],
    answer: 'B',
    explanation: 'pdb 核心高频命令：`n` (next) 执行下一行（步过）；`s` (step) 步入函数内部；`c` (continue) 继续运行；`l` (list) 看附近源码；`p expr` 打印变量值；`q` 退出调试（提交代码前务必删掉残留的 `breakpoint()`！）。',
    objective: '掌握命令行 pdb / breakpoint() 调试高频指令（即使在无图形界面 Linux 服务器也能排查问题）',
    scenario: '在终端运行 pytest 失败时，快速停在异常发生前一行查看字典实际键值。',
    interviewQuestion: '在默认运行 `pytest` 时如果在代码里写了 `breakpoint()`，需要注意不要遗忘提交到仓库，而且还可以设置什么环境变量全局禁用 `breakpoint()`？（`PYTHONBREAKPOINT=0`）',
    source: SOURCES.PY_DOCS,
  },
  {
    id: 'PY-495', module: 'Python', topic: 'pytest', type: '单选题', difficulty: '进阶应用', studyDate: '12月24日',
    title: '使用 capsys / caplog 断言标准输出与日志输出',
    prompt: '要测试控制台菜单打印函数或验证某个降级分支确实打印了警告信息/记录了 `WARNING` 日志，pytest 分别提供了哪两个内置 fixture 来捕获输出并做断言？',
    opts: ['tmp_path 和 monkeypatch', 'capsys（捕获 stdout/stderr）和 caplog（捕获 logging 日志）', 'stdout_mock 和 logger_spy', 'io_capture 和 print_trap'],
    answer: 'B',
    explanation: '`capsys.readouterr().out` 可以轻松验证命令行打印文本内容；`caplog.records` / `caplog.text` 则专门用于验证后台代码是否触发了预期的 `INFO`/`WARNING`/`ERROR` 日志，无需真的写入日志文件。',
    objective: '会用 capsys / caplog 为 CLI 打印与日志告警编写自动化测试',
    scenario: '验证 `products.json` 损坏备份恢复流程记录了 `ERROR` 级别告警日志。',
    interviewQuestion: '为什么很多老代码因为直接依赖 `print()` 输出结果、用 `input()` 读输入，导致很难单元测试？用 `capsys` 和 `monkeypatch` 能测吗？',
    source: SOURCES.PYTEST,
  },

  // === 多选题 (6) ===
  {
    id: 'PY-496', module: 'Python', topic: 'pytest', type: '多选题', difficulty: '基础应用', studyDate: '12月24日',
    title: '高质量单元测试应当具备的典型特征',
    prompt: '在为 `Inventory_Manager_test` 编写 `tests/` 测试套件时，哪些做法符合优质单元测试规范？（多选）',
    opts: [
      '遵循 AAA 结构（Arrange 准备数据与夹具 -> Act 执行被测操作 -> Assert 验证结果与异常）',
      '使用 `tmp_path` 或内存仓储，保证所有测试互相独立、可按任意顺序运行且不污染 `data/products.json`',
      '不仅测试正常路径（Happy Path），还要重点测试边界值（库存归零、空列表）与异常路径（负价格、重复 SKU）',
      '为了追求 100% 覆盖率，在测试里从不写任何 `assert` 断言，只要代码跑完没报错就算通过'
    ],
    answer: ['A', 'B', 'C'],
    explanation: 'A/B/C 是工程级单测核心规范；D 属于典型“虚假覆盖率/无断言烟雾跑通”，没有任何错误拦截价值！',
    objective: '建立以断言有效性和状态隔离为核心的测试质量标准，拒绝虚假测试',
    scenario: '完善 `Inventory_Manager_test/tests/` 阶段验收测试套件。',
    interviewQuestion: '什么是“测试金字塔”？单元测试、集成测试和端到端测试各自比例为什么呈金字塔型？',
    source: SOURCES.PYTEST,
  },
  {
    id: 'PY-497', module: 'Python', topic: 'pytest', type: '多选题', difficulty: '基础应用', studyDate: '12月24日',
    title: 'pytest.raises 的高级校验手段',
    prompt: '使用 `with pytest.raises(InsufficientStockError, match=r"库存不足") as exc_info:` 时，下列说法正确的有？（多选）',
    opts: [
      '如果被测代码块完全没有抛出异常，pytest 会立刻判定该测试 FAIL',
      '如果抛出了其他类型的异常（如 `KeyError`），测试同样会 FAIL 并暴露出真实错误堆栈',
      '`match` 参数支持正则表达式，用于匹配 `str(exception)` 消息内容',
      '可以在 `with` 块内部最后一行紧接着写 `assert exc_info.value.sku == "P1"`'
    ],
    answer: ['A', 'B', 'C'],
    explanation: 'A/B/C 均正确；D 是经典踩坑点：一旦块内某行抛出了异常，控制流立刻跳出 `with` 块交给 `__exit__`，写在 `with` 块异常行后面的断言**永远不会执行**！检查 `exc_info.value` 必须写在 `with` 块退出之后的缩进层级！',
    objective: '避开 pytest.raises 代码块内异常后置断言永不执行的陷阱',
    scenario: '验证自定义异常 `InsufficientStockError` 携带的 `.sku` 和 `.available` 业务属性。',
    interviewQuestion: '怎样检验 `with pytest.raises` 后面的自定义异常属性是否真的被测试执行到了？',
    source: SOURCES.PYTEST,
  },
  {
    id: 'PY-498', module: 'Python', topic: '项目调试与代码组织', type: '多选题', difficulty: '基础应用', studyDate: '12月24日',
    title: '排查后端复杂 Bug 的系统化调试策略',
    prompt: '当 `Inventory_Manager_test` 出现“下单后偶发库存对不上”的 Bug 时，高效的工程排查步骤包括？（多选）',
    opts: [
      '先写一个能够稳定复现该 Bug 的最小失败单元测试（Red），再动手改业务代码',
      '完整阅读 Traceback 堆栈信息（从最底部最后调用的自己项目代码行看起），不要一报错就盲目加 try/except 吞掉',
      '利用二分注释/断点或结构化日志打印关键输入、状态变更前后值，定位究竟是内存计算错还是未保存/脏覆盖',
      '发现报错直接用 `except Exception: pass` 盖住让控制台看起来不报错'
    ],
    answer: ['A', 'B', 'C'],
    explanation: '“先用失败测试锁定 Bug -> 定位根因（状态/IO/边界）-> 修复并让测试变绿保留为永久回归用例”是资深工程师的黄金习惯；D 会把问题掩盖得更深、酿成资损。',
    objective: '掌握科学的故障定位与回归防护工作流',
    scenario: '处理并修复订单并发/扣减异常问题并防止日后复发。',
    interviewQuestion: '看 Python 报错堆栈 Traceback 时，应该从上往下看第一行，还是先看最底部的异常类型及离自己代码最近的那几帧？',
    source: SOURCES.PY_DOCS,
  },
  {
    id: 'PY-499', module: 'Python', topic: '项目调试与代码组织', type: '多选题', difficulty: '进阶应用', studyDate: '12月24日',
    title: 'Python 项目的清晰分层与包结构组织规范',
    prompt: '评估 `Inventory_Manager_test` 的模块拆分（`main.py`、`managers/`、`utils/`、`data/`、`tests/`），哪些重构优化会让项目更易扩展为 FastAPI 服务？（多选）',
    opts: [
      '把 `input()` 和 `print()` 纯交互代码隔离在 `main.py`（表现层），`managers/` 只接收结构化参数并返回数据或抛明确异常',
      '把自定义业务异常抽离到独立模块（如 `exceptions.py`），避免商品和订单管理器交叉导入冲突',
      '使用 `Path(__file__).resolve()` 或配置注入定位 `data/` 路径，不要假定用户一定从项目根目录执行 `python main.py`',
      '把所有单元测试代码直接写进 `managers/product_manager.py` 的底部，省得建 `tests/` 目录'
    ],
    answer: ['A', 'B', 'C'],
    explanation: 'A（表现与业务分离）、B（异常独立防循环依赖）、C（路径稳健可迁移）正是从脚手架小脚本通向 FastAPI 分层工程的核心前提；测试文件应严格放在 `tests/` 中与生产代码物理隔离（D 错）。',
    objective: '为后续平滑接入 FastAPI 与关系型数据库做好模块解耦准备',
    scenario: '12月24日项目阶段整理与架构自检。',
    interviewQuestion: '如果未来把 CLI 换成 FastAPI，表现层（路由函数）接到 `ProductNotFoundError` 后应该把它映射成什么 HTTP 状态码返回给前端？',
    source: SOURCES.EXERCISM,
  },
  {
    id: 'PY-500', module: 'Python', topic: 'pytest', type: '多选题', difficulty: '进阶应用', studyDate: '12月24日',
    title: 'pytest fixture 的常见实用组合（builtin fixtures）',
    prompt: '以下 pytest 内置 fixture 与其对应能力的配对，完全正确的有？（多选）',
    opts: [
      '`tmp_path`：为当前用例提供独立隔离的 `pathlib.Path` 临时目录',
      '`monkeypatch`：安全临时替换环境变量、字典键值、对象属性或函数',
      '`capsys`：捕获测试期间写往 `sys.stdout` 和 `sys.stderr` 的输出',
      '`caplog`：捕获标准库 `logging` 输出的日志记录与级别'
    ],
    answer: ['A', 'B', 'C', 'D'],
    explanation: '这四个均为 pytest 最核心高价值的内置 fixture，无需安装任何第三方插件或 `unittest.mock` 就能干净完成绝大多数后端测试隔离与捕获工作。',
    objective: '熟悉 pytest 核心内置 fixture 工具箱并按场景精确选用',
    scenario: '在无额外 mock 依赖下独立完成文件、配置、CLI 与日志全链路单测。',
    interviewQuestion: '使用 `monkeypatch.setattr` 与使用标准库 `unittest.mock.patch` 在清理恢复时机上有什么便利之处？',
    source: SOURCES.PYTEST,
  },
  {
    id: 'PY-501', module: 'Python', topic: '项目调试与代码组织', type: '多选题', difficulty: '基础应用', studyDate: '12月24日',
    title: 'logging 模块配置中的常见坑点',
    prompt: '在后端项目中使用标准库 `logging` 时，哪些注意点是正确的？（多选）',
    opts: [
      '日志消息格式化尽量写 `logger.info("加载商品 %d 条", len(items))` 而非提前拼接字符串，以便关闭该级别时跳过无谓格式化开销',
      '在 `except` 块记录未知错误时使用 `logger.exception("处理失败")` 可自动附带完整堆栈（Traceback）',
      '不要在每个工具模块被 import 时各自调用 `logging.basicConfig()` 或反复给 logger `addHandler()`，否则会导致每条日志重复打印 3~5 遍',
      '密码、Token、API Secret 等敏感凭证应该用 `INFO` 级别打印进日志方便排查'
    ],
    answer: ['A', 'B', 'C'],
    explanation: 'A（惰性格式化）、B（保留堆栈）、C（统一在应用入口初始化 logging 配置防止 handler 重复挂载）都是生产经验要点；D 严重违反安全红线（敏感密钥严禁明文打进日志）。',
    objective: '养成安全、不重复、信息完备的后端日志记录习惯',
    scenario: '排查生产环境为什么同一条操作日志被输出了三次，以及防止 Token 泄露到日志文件。',
    interviewQuestion: '如果发现日志文件里同一条 `INFO` 日志连着出现了两遍，通常是什么原因造成的？（提示：多次 `addHandler` 或子 logger `propagate=True`）',
    source: SOURCES.PY_DOCS,
  },

  // === 判断题 (6) ===
  {
    id: 'PY-502', module: 'Python', topic: 'pytest', type: '判断题', difficulty: '入门', studyDate: '12月24日',
    title: 'pytest 直接使用原生 assert 语句',
    prompt: '判断：与标准库 `unittest` 需要记忆 `assertEqual`、`assertIn` 等几十个方法不同，pytest 直接使用 Python 原生 `assert` 关键字，并且能在断言失败时自动重写 AST 展示左右两边的详细对比差异。',
    opts: ['正确', '错误', 'pytest 也必须继承 TestCase 调用 assertEqual', 'pytest 无法展示字典或列表的差异'],
    answer: 'A',
    explanation: '正确。pytest 通过 Assertion Rewriting（断言重写）机制，在断言 `assert a == b` 失败时清晰标出两个列表/字典具体哪一个键或元素不匹配，写法极其简洁且报错极其直观。',
    objective: '利用 pytest 原生 assert 的强大重写对比报告提升排查体验',
    scenario: '在测试中直接 `assert actual_dict == expected_dict` 查看差异字段。',
    interviewQuestion: '你在用原生 `assert` 判断浮点数计算（如 `0.1 + 0.2 == 0.3`）失败时，pytest 专门提供了什么辅助工具？（`pytest.approx`）',
    source: SOURCES.PYTEST,
  },
  {
    id: 'PY-503', module: 'Python', topic: 'pytest', type: '判断题', difficulty: '入门', studyDate: '12月24日',
    title: 'pytest 能否兼容运行传统 unittest.TestCase 测试用例',
    prompt: '判断：如果老项目里之前已经用 Python 标准库 `unittest.TestCase` 写了一批测试，迁移到 `pytest` 后无需全部重写，pytest 可以直接发现并兼容运行这些 `unittest` 测试类。',
    opts: ['正确', '错误', '必须手动改成函数才能运行', '会跳过所有 TestCase 子类'],
    answer: 'A',
    explanation: '正确。pytest 原生开箱兼容 `unittest.TestCase` 风格的测试套件，允许项目渐进式把测试迁移至更轻量的函数 + fixture 风格。',
    objective: '了解 pytest 对标准库 unittest 的平滑兼容性',
    scenario: '接手存量老项目并逐步引入 pytest 参数化与 tmp_path。',
    interviewQuestion: '继承了 `unittest.TestCase` 的测试方法，能直接在参数列表里注入 `@pytest.fixture` 吗？',
    source: SOURCES.PYTEST,
  },
  {
    id: 'PY-504', module: 'Python', topic: 'pytest', type: '判断题', difficulty: '基础应用', studyDate: '12月24日',
    title: '测试代码里禁止写“真假永真断言”或静默放过未发生异常',
    prompt: '判断：为了确保测试有效，对于期望抛出异常的场景，绝不能写 `try: func() except MyError: pass` 而不加 `pytest.fail()`；必须使用 `pytest.raises(MyError)`，否则一旦 `func()` 修复或退化为不再抛异常，该测试依然会绿灯通过。',
    opts: ['正确', '错误', 'try/except/pass 与 pytest.raises 完全等价', '不抛异常时 except 会自动报错'],
    answer: 'A',
    explanation: '正确。静默 `try/except: pass` 会在函数忘记抛异常时直接跳过 `except` 块并正常结束函数，产生极其危险的假通过（False Positive）！',
    objective: '杜绝虚假测试，确保异常断言的严谨性',
    scenario: '审查团队或自己写的异常测试用例。',
    interviewQuestion: '怎么验证一条单元测试“真的有效”？（提示：故意把业务代码里的校验条件改错看测试是否能变红挂掉——即变异测试/TDD Red-Green 思想）',
    source: SOURCES.PYTEST,
  },
  {
    id: 'PY-505', module: 'Python', topic: '项目调试与代码组织', type: '判断题', difficulty: '基础应用', studyDate: '12月24日',
    title: 'python -m pytest 与直接运行 pytest 的 sys.path 差异',
    prompt: '判断：在没有把项目安装为包（且未在配置文件配置 `pythonpath`）时，直接执行 `pytest` 有时会报 `ModuleNotFoundError` 找不到项目顶层目录模块，而运行 `python -m pytest` 会把当前工作目录（`.`）自动加入 `sys.path`，从而顺利导入项目模块。',
    opts: ['正确', '错误', '两者 sys.path 行为完全一模一样', 'python -m pytest 会清空 sys.path'],
    answer: 'A',
    explanation: '正确。`python -m ...` 启动方式保证当前目录位于 `sys.path[0]`；同时推荐在 `pyproject.toml` 或 `pytest.ini` 中显式配置 `pythonpath = ["."]`，让直接敲 `pytest` 与 IDE 点击运行按钮同样稳定。',
    objective: '掌握解决本地/CI pytest 找不到本地源码包的常用工程配置',
    scenario: 'Windows PowerShell 或 VS Code 终端运行 `pytest` 遇到找不到 `managers` 模块时快速排障。',
    interviewQuestion: '在 `Inventory_Manager_test` 根目录下放一个空的 `conftest.py`（或配置 `pyproject.toml`）也能帮助 pytest 把根目录加入导包路径吗？为什么？',
    source: SOURCES.PYTEST,
  },
  {
    id: 'PY-506', module: 'Python', topic: 'pytest', type: '判断题', difficulty: '基础应用', studyDate: '12月24日',
    title: '测试文件中直接修改测试数据文件导致不可重复运行',
    prompt: '判断：如果某条单元测试直接在源码仓库的 `data/products.json` 上新增一条 `"测试商品"` 而不清理，第一遍运行测试通过后，第二遍再跑同一个测试就可能因为 `DuplicateSkuError` 失败，且污染了 Git 工作区。',
    opts: ['正确', '错误', 'pytest 会自动在每次运行完执行 git checkout 还原 data/ 目录', '同一测试可以无限次添加同一 SKU'],
    answer: 'A',
    explanation: '正确。可重复性（Repeatable）是自动化测试基本底线：任何时候、任何机器连续跑 100 遍 `pytest` 结果必须完全一致，绝不能依赖或修改仓库内真实业务数据文件。',
    objective: '坚守测试可重复性与工作区洁净原则',
    scenario: '全面排查是否还有测试硬编码读取/修改 `"data/products.json"`。',
    interviewQuestion: '如果一个测试既需要读一份预先准备好的样例 JSON，又要在测试里改写它，如何把样例与写入路径彻底隔离？',
    source: SOURCES.PYTEST,
  },
  {
    id: 'PY-507', module: 'Python', topic: '项目调试与代码组织', type: '判断题', difficulty: '入门', studyDate: '12月24日',
    title: '使用 logging 时不要直接在代码里留下未删的 breakpoint()',
    prompt: '判断：虽然 `breakpoint()` 调试非常高效，但提交代码到 Git 仓库或交给 CI 流水线自动跑 `pytest` 前，务必清理所有 `breakpoint()`，否则 CI 无交互终端会在断点处报错 `BdbQuit` 或卡住。',
    opts: ['正确', '错误', 'pytest 会自动忽略所有 breakpoint()', 'breakpoint() 只在 Windows 上生效'],
    answer: 'A',
    explanation: '正确。CI 环境中没有人工输入，遗留断点会导致测试失败或构建中止；提交前使用 `git diff` 逐行自查可以轻松拦截遗留调试语句！',
    objective: '养成提交代码前 via git diff 清理调试残留的职业习惯',
    scenario: '完成调试后准备 `git add` / `git commit` 前的自检流程。',
    interviewQuestion: '如果项目里使用了 Ruff 或 Flake8 代码检查工具，它能帮你自动检测出遗留的 `breakpoint()` 或 `T100` 调试代码吗？',
    source: SOURCES.PY_DOCS,
  },

  // === 填空题 (6) ===
  {
    id: 'PY-508', module: 'Python', topic: 'pytest', type: '填空题', difficulty: '入门', studyDate: '12月24日',
    title: '使用 pytest.approx 安全断言浮点数金额计算',
    prompt: '在单元测试订单含税总价 `0.1 + 0.2` 应等于 `0.3` 时，为避免二进制浮点精度误差导致 `==` 失败，应使用 pytest 提供的辅助函数写成：`assert calc_total() == pytest.________(0.3)`。',
    answer: 'approx',
    acceptableAnswers: ['approx'],
    explanation: '`pytest.approx(expected, rel=..., abs=...)` 默认提供 `1e-6` 相对容差，能安全比较浮点数、浮点列表甚至字典里的浮点字段，且失败时给出清晰误差提示。',
    objective: '掌握 pytest.approx 避免测试中浮点精确相等误报失败',
    scenario: '测试 `Order.total_amount` 折扣与税费浮点汇总断言。',
    interviewQuestion: '如果业务要求金额“一分钱都不能差”（精确金融计算），只靠测试用 `pytest.approx` 够吗？生产代码应该换用什么类型？',
    source: SOURCES.PYTEST,
  },
  {
    id: 'PY-509', module: 'Python', topic: 'pytest', type: '填空题', difficulty: '基础应用', studyDate: '12月24日',
    title: '在参数化测试中测试多组输入与预期输出',
    prompt: '使用参数化装饰器批量检验商品分类标准化函数时，补全横线上的装饰器路径：\n```\n@pytest.mark.________("raw,expected", [\n    (" electronics ", "Electronics"),\n    ("OFFICE", "Office"),\n])\ndef test_normalize_category(raw, expected):\n    assert normalize_category(raw) == expected\n```',
    answer: 'parametrize',
    acceptableAnswers: ['parametrize'],
    explanation: '注意英文拼写是 **`parametrize`**（只有一个 e，没有 parameterize 里的第二个 e！这是新手最高频拼写错误）。',
    objective: '准确拼写并使用 @pytest.mark.parametrize',
    scenario: '编写紧凑干净的输入清洗与校验参数化用例。',
    interviewQuestion: '如何在 `@pytest.mark.parametrize` 中给某一组特定测试参数单独加上 `@pytest.mark.xfail` 或可读 `id`？（提示：`pytest.param(..., id=...)`）',
    source: SOURCES.PYTEST,
  },
  {
    id: 'PY-510', module: 'Python', topic: 'pytest', type: '填空题', difficulty: '基础应用', studyDate: '12月24日',
    title: '声明跨测试文件共享的 fixture 文件名',
    prompt: '为了把 `product_manager` 和 `sample_products` 等公用 fixture 共享给 `tests/` 目录下所有测试文件（无需显式导入），应当在 `tests/` 目录新建一个约定名为 `________` 的文件。',
    answer: 'conftest.py',
    acceptableAnswers: ['conftest.py'],
    explanation: '`conftest.py`（configuration + test）会被 pytest 自动发现并加载其中的 fixture 和钩子函数，作用域覆盖同级及所有子测试目录。',
    objective: '记住并使用 conftest.py 共享测试夹具',
    scenario: '整理 `tests/` 目录公共测试基础设施。',
    interviewQuestion: '如果项目既有 `tests/unit/conftest.py` 又有 `tests/conftest.py`，里层子目录测试会同时看得到两边的 fixture 吗？同名时会发生什么？',
    source: SOURCES.PYTEST,
  },
  {
    id: 'PY-511', module: 'Python', topic: 'pytest', type: '填空题', difficulty: '进阶应用', studyDate: '12月24日',
    title: '用 monkeypatch 临时设置测试环境变量',
    prompt: '在单元测试里想要在当前用例执行期间把环境变量 `APP_MODE` 临时设为 `"test"`，测试结束自动复原，应调用：`monkeypatch.________("APP_MODE", "test")`。',
    answer: 'setenv',
    acceptableAnswers: ['setenv'],
    explanation: '`monkeypatch.setenv(name, value)` 专门用于安全修改 `os.environ`，退出测试自动还原为原值（或删除原不存在的变量）；对应删除环境变量用 `monkeypatch.delenv(name, raising=False)`。',
    objective: '安全隔离环境变量依赖测试',
    scenario: '测试根据环境变量切换 JSON 数据目录或日志级别的配置加载器。',
    interviewQuestion: '为什么在 pytest 里不建议直接写 `os.environ["APP_MODE"] = "test"` 而用 `monkeypatch.setenv`？',
    source: SOURCES.PYTEST,
  },
  {
    id: 'PY-512', module: 'Python', topic: '项目调试与代码组织', type: '填空题', difficulty: '基础应用', studyDate: '12月24日',
    title: '在异常捕获块中自动附带完整堆栈记录日志',
    prompt: '在 `except Exception:` 块中，希望 `logger` 在记录一条 ERROR 级提示信息的同时，自动把完整的异常堆栈（Traceback）一并打印进日志，最简洁的方法调用是 `logger.________("保存商品数据意外失败")`。',
    answer: 'exception',
    acceptableAnswers: ['exception'],
    explanation: '`logger.exception(msg)` 本质上等价于 `logger.error(msg, exc_info=True)`，专门用于在 `except` 块内部一键保留案发现场完整调用栈，极大方便线上排障。',
    objective: '用 logger.exception() 替代只打印错误文字却丢失堆栈的劣质日志',
    scenario: '在文件写入或 API 调用兜底异常日志中完整保存现场堆栈。',
    interviewQuestion: '在 `except` 代码块**外面**调用 `logger.exception(...)` 会怎么样？如果不止想用 ERROR 级别（比如想用 WARNING 记录堆栈）怎么写？',
    source: SOURCES.PY_DOCS,
  },
  {
    id: 'PY-513', module: 'Python', topic: 'pytest', type: '填空题', difficulty: '入门', studyDate: '12月24日',
    title: '使用内置断言上下文验证抛出了指定异常',
    prompt: '要断言调用 `pm.get_product("MISSING")` 必然抛出 `ProductNotFoundError`，补全语句：\n```\nwith pytest.________(ProductNotFoundError):\n    pm.get_product("MISSING")\n```',
    answer: 'raises',
    acceptableAnswers: ['raises'],
    explanation: '`pytest.raises` 是检验函数按预期拒绝非法输入并抛出对应异常的标准工具。',
    objective: '熟练手写 pytest.raises 异常断言上下文',
    scenario: '覆盖商品不存在、重复 SKU、负库存等全部异常分支测试。',
    interviewQuestion: '如果被测函数抛出的是 `ProductNotFoundError` 的父类 `InventoryError`，`with pytest.raises(ProductNotFoundError):` 能通过吗？（不会，父类不匹配子类断言；反之断言父类可以捕获子类）',
    source: SOURCES.PYTEST,
  },

  // === 代码阅读题 (9) ===
  {
    id: 'PY-514', module: 'Python', topic: 'pytest', type: '代码阅读题', difficulty: '基础应用', studyDate: '12月24日',
    title: '诊断 pytest.raises 代码块内断言被跳过导致假阳性的 Bug',
    prompt: '阅读下面测试代码，如果 `pm.adjust_stock("P1", -99)` 确实抛出了 `InsufficientStockError`，但异常里的 `sku` 属性其实错误地被设成了 `None`（而不是 `"P1"`），运行这个测试的结果是什么？\n```python\ndef test_insufficient_stock(pm):\n    with pytest.raises(InsufficientStockError) as exc_info:\n        pm.adjust_stock("P1", -99)\n        assert exc_info.value.sku == "P1"\n```',
    opts: [
      '测试 FAIL，准确抓出 sku 为 None 的 bug',
      '测试 PASS！因为 `adjust_stock` 抛异常后直接跳出 `with` 块，第二行的 `assert` 根本没有被执行！',
      '测试报错 SyntaxError',
      '测试报错 NameError: exc_info not defined'
    ],
    answer: 'B',
    explanation: '这是 pytest 初学者最隐蔽的坑之一！`adjust_stock` 抛出异常后，Python 立即中止 `with` 块内后续代码并交由 `pytest.raises.__exit__` 捕获通过，于是缩进在块内的 `assert exc_info.value.sku == "P1"` 变成了死代码（Dead Code）！正确写法是把 `assert` 退格写到 `with` 块外部。',
    objective: '火眼金睛识别死代码断言，确保每一句测试断言都真正执行',
    scenario: '评审 `tests/test_product_manager.py` 中的异常属性断言写法。',
    interviewQuestion: '如果 `with pytest.raises(...)` 后面有多行代码（比如先准备数据再调用会抛异常的方法），应该把准备工作放在 `with` 里面还是外面？（放外面，with 里最好只有会抛异常的那一行调用）',
    source: SOURCES.PYTEST,
  },
  {
    id: 'PY-515', module: 'Python', topic: 'pytest', type: '代码阅读题', difficulty: '基础应用', studyDate: '12月24日',
    title: 'fixture 返回可变全局/模块级状态引发的测试顺序污染',
    prompt: '阅读下面两段 pytest 代码，运行 `pytest` 时第二个测试 `test_two` 会怎样？\n```python\n@pytest.fixture(scope="module")\ndef cart():\n    return []\n\ndef test_one(cart):\n    cart.append("P1")\n    assert len(cart) == 1\n\ndef test_two(cart):\n    assert len(cart) == 0\n```',
    opts: [
      '两个测试都通过，因为每个测试都会自动重置 fixture',
      '`test_one` 通过，但 `test_two` 失败（AssertionError: assert 1 == 0），因为 `scope="module"` 让两个测试复用了同一个列表！',
      '`test_one` 和 `test_two` 都失败',
      'pytest 拒绝运行返回 list 的 module fixture'
    ],
    answer: 'B',
    explanation: '由于设定了 `scope="module"`，`cart` 在整个测试文件内只生成一次，导致 `test_one` 往列表里塞进的 `"P1"` 残留到了 `test_two` 中。将 `scope` 保持默认的 `"function"` 即可彻底隔离。',
    objective: '理解 scope="module" 对可变夹具的污染后果',
    scenario: '排查共享 `ProductManager` fixture 引起的测试相互干扰。',
    interviewQuestion: '如果确实因为创建夹具很耗时必须用 `scope="module"`，又要保证每个用例干净，常见的两种做法是什么？（例如用数据库事务回滚，或每个测试单独创建子目录/拷贝快照）',
    source: SOURCES.PYTEST,
  },
  {
    id: 'PY-516', module: 'Python', topic: 'pytest', type: '代码阅读题', difficulty: '进阶应用', studyDate: '12月24日',
    title: 'monkeypatch.setattr 目标路径写错导致未打中补丁',
    prompt: '已知 `utils/clock.py` 定义了 `def get_today(): return "2026-12-24"`，而 `managers/order_manager.py` 顶部写了 `from utils.clock import get_today` 并调用 `get_today()`。下面测试执行时会通过吗？\n```python\nfrom managers import order_manager\n\ndef test_order_date(monkeypatch):\n    monkeypatch.setattr("utils.clock.get_today", lambda: "2099-01-01")\n    assert order_manager.create_order_date() == "2099-01-01"\n```',
    opts: [
      '通过，返回 "2099-01-01"',
      '失败！`order_manager` 依然返回 "2026-12-24"，因为 `from utils.clock import get_today` 已经在 `order_manager` 命名空间里绑定了自己的局部引用',
      '抛出 AttributeError',
      '抛出 TypeError'
    ],
    answer: 'B',
    explanation: '这是 Python 打补丁（mock/monkeypatch）第一黄金铁律：**“Patch where it is looked up, not where it is defined”**！`order_manager.py` 执行 `from utils.clock import get_today` 后，模块里多了一个本地变量 `order_manager.get_today` 指向原函数；修改 `utils.clock.get_today` 的绑定并不会改变 `order_manager.get_today`。必须 patch `"managers.order_manager.get_today"`（或改写为依赖注入时钟函数）！',
    objective: '彻底攻克 monkeypatch / mock.patch 打不中目标函数的“引用绑定时机”原理',
    scenario: '在测试订单超时、过期判断或外部 HTTP 请求函数时正确指定 patch 路径。',
    interviewQuestion: '比起记住复杂的 `monkeypatch.setattr` 路径规则，设计 `create_order(today=None)` 这种显式依赖注入参数是不是更简单可靠？为什么？',
    source: SOURCES.PYTEST,
  },
  {
    id: 'PY-517', module: 'Python', topic: 'pytest', type: '代码阅读题', difficulty: '基础应用', studyDate: '12月24日',
    title: 'yield fixture 清理代码未包裹 try-finally 的隐患分析',
    prompt: '阅读下面 fixture 代码，如果在 `yield conn` 之前或当 `yield` 之后清理第一步发生异常时，下面代码有何行为？正常情况如果**被测函数**断言失败，后面的 `print("cleanup")` 会执行吗？\n```python\n@pytest.fixture\ndef resource():\n    conn = open_conn()\n    yield conn\n    conn.close()\n    print("cleanup")\n```',
    opts: [
      '被测函数断言失败时，`conn.close()` 和 `print("cleanup")` 依然会自动执行（只要 fixture 自己正常到达了 yield）',
      '被测函数失败时，`yield` 后面的代码完全不执行',
      '如果 `open_conn()` 在 `yield` 之前就报错，后面的 `conn.close()` 也会执行',
      'yield fixture 不支持返回值给测试函数'
    ],
    answer: 'A',
    explanation: '当被测函数运行时发生异常/失败，pytest 仍会恢复执行该 fixture 的 teardown（即 `yield` 之后的部分）。但如果 fixture 内有多个清理步骤或 setup 半途出错风险，建议把多步清理各自保护或使用 `request.addfinalizer` / `try ... finally` 确保关键句柄一定关闭。',
    objective: '准确掌握 yield fixture 在测试失败路径下的执行机制',
    scenario: '管理测试用临时数据库连接或后台服务生命周期。',
    interviewQuestion: '如果 `yield` 后面有两步清理操作，第一步抛了异常，第二步还会执行吗？怎么写才能保证两步都尽力执行？',
    source: SOURCES.PYTEST,
  },
  {
    id: 'PY-518', module: 'Python', topic: '项目调试与代码组织', type: '代码阅读题', difficulty: '基础应用', studyDate: '12月24日',
    title: '顶层模块导入循环引发 Partially Initialized Module 错误',
    prompt: '观察以下两个文件，运行 `python a.py` 时会发生什么？\n```python\n# a.py\nfrom b import func_b\ndef func_a(): return "A"\n\n# b.py\nfrom a import func_a\ndef func_b(): return func_a() + "B"\n```',
    opts: [
      '正常运行并打印 AB',
      '抛出 ImportError: cannot import name \'func_a\' from partially initialized module \'a\' (most likely due to a circular import)',
      '静默返回 None',
      'Python 自动延迟执行导入直到函数调用'
    ],
    answer: 'B',
    explanation: '执行 `a.py` 时，第一行遇到 `from b import func_b`，解释器立即去加载 `b.py`；`b.py` 第一行又要求 `from a import func_a`，此时 `a` 才刚刚执行完第 1 行，`def func_a` 还没执行到！于是直接报错崩溃。把共享依赖提取到第三个模块或调整单向依赖即可解决。',
    objective: '理解 Python 模块逐行执行加载机制与循环导入报错根因',
    scenario: '整理 `product_manager.py` 与 `order_manager.py` 互相 import 导致的启动报错。',
    interviewQuestion: '为什么很多老手看到文件里把 `import` 藏在函数体里面时，会先怀疑项目之前发生过循环导入问题？',
    source: SOURCES.PY_DOCS,
  },
  {
    id: 'PY-519', module: 'Python', topic: 'pytest', type: '代码阅读题', difficulty: '入门', studyDate: '12月24日',
    title: '用 for 循环代替 parametrize 导致的局部掩盖问题',
    prompt: '对比下面两种测试写法，如果 `"a"`、`"b"`、`"c"` 中 `"a"` 和 `"c"` 都有 bug 会失败，执行下面函数会看到几条失败报告？\n```python\ndef test_all_bad():\n    for sku in ["a", "b", "c"]:\n        assert validate_sku(sku) is True\n```',
    opts: [
      '报告 2 条失败（a 和 c）',
      '只报告第 1 条（"a"）失败就立即抛 AssertionError 退出循环，导致 "c" 的 bug 被完全掩盖没测到',
      '全部跳过',
      '自动拆分成 3 个独立用例'
    ],
    answer: 'B',
    explanation: 'for 循环中第一个 `assert` 抛出 `AssertionError` 后整个测试函数立刻中断，根本跑不到 `"c"`！改用 `@pytest.mark.parametrize("sku", ["a", "b", "c"])` 后 pytest 会独立运行全部 3 组用例并同时报出 `"a"` 和 `"c"` 失败。',
    objective: '理解 parametrize 相比测试内手写 for 循环的核心诊断优势',
    scenario: '在批测商品校验边界值时一次性暴露所有失败输入。',
    interviewQuestion: '如果一个测试函数有两层 `@pytest.mark.parametrize` 装饰器堆叠（分别传 A=[1,2] 和 B=[3,4]），pytest 会一共跑几个测试用例？（笛卡尔积 4 个）',
    source: SOURCES.PYTEST,
  },
  {
    id: 'PY-520', module: 'Python', topic: 'pytest', type: '代码阅读题', difficulty: '基础应用', studyDate: '12月24日',
    title: 'tmp_path 与 Path 运算符组合测试文件存在与内容',
    prompt: '阅读下面测试代码，执行后各断言能否顺利通过？\n```python\ndef test_save_and_reload(tmp_path):\n    db_file = tmp_path / "sub" / "products.json"\n    pm = ProductManager(db_file)\n    pm.add_product("P1", "笔记本", 4999.0, 3)\n    assert db_file.exists()\n    pm2 = ProductManager(db_file)\n    assert pm2.get_product("P1")["stock"] == 3\n```',
    opts: [
      '必然通过（只要 save_json 正确处理了父目录创建并用 utf-8 落盘）',
      '必然失败，因为 `tmp_path / "sub"` 还没创建，Path 拼接会直接报 FileNotFoundError',
      '必然失败，因为 pm2 和 pm 不能读同一个文件',
      '必然失败，因为 `tmp_path` 是字符串不能用 `/` 拼接'
    ],
    answer: 'A',
    explanation: '`tmp_path` 本身是已存在的 `pathlib.Path` 临时目录，用 `/` 拼出尚未创建的 `"sub/products.json"` 路径对象本身不会报错；而在首次 `pm.add_product()` 落盘时恰好能顺便测试 `save_json` 是否正确自动 `mkdir(parents=True, exist_ok=True)`，最后新建第二个 `pm2` 重新加载磁盘文件更是真正验证了持久化有效！',
    objective: '编写能同时检验目录自动创建与跨实例持久化读回的完整集成式单测',
    scenario: '验收 `Inventory_Manager_test` 的磁盘保存与重启恢复闭环。',
    interviewQuestion: '为什么不能只检查内存里的 `pm.get_product("P1")`，而要特意再 `pm2 = ProductManager(db_file)` 重新实例化一次来验证？',
    source: SOURCES.PYTEST,
  },
  {
    id: 'PY-521', module: 'Python', topic: '项目调试与代码组织', type: '代码阅读题', difficulty: '进阶应用', studyDate: '12月24日',
    title: '同一 logger 多次添加 StreamHandler 导致的重复日志 Bug',
    prompt: '某工具模块里有一个函数 `def process_order():`，开发者每次调用该函数时在里面写了一段如下日志初始化代码。当连续调用 3 次 `process_order()` 后，第 3 次调用里的 `logger.info("done")` 会在控制台打印几遍？\n```python\ndef process_order():\n    logger = logging.getLogger("inventory")\n    logger.setLevel(logging.INFO)\n    logger.addHandler(logging.StreamHandler())\n    logger.info("done")\n```',
    opts: ['1 遍', '3 遍', '0 遍', '报错 ValueError'],
    answer: 'B',
    explanation: '`logging.getLogger("inventory")` 全局按名字返回同一个单例子对象！每次调用 `process_order()` 都往上面追加挂载一个新的 `StreamHandler`，第 3 次调用时它身上挂着 3 个 handler，一条日志就会被刷出 3 遍！Handler 配置只在应用启动入口做一次，业务函数里只管 `getLogger` 后打日志。',
    objective: '避免在重复执行的函数内部反复 addHandler() 造成日志倍数刷屏和文件句柄泄漏',
    scenario: '排查生产环境日志文件体积莫名暴增且每条消息重复出现多次的问题。',
    interviewQuestion: '如何在编写可复用工具模块或测试代码前，稳妥检查一个 logger 是否已经配置过 handler？',
    source: SOURCES.PY_DOCS,
  },
  {
    id: 'PY-522', module: 'Python', topic: 'pytest', type: '代码阅读题', difficulty: '进阶应用', studyDate: '12月24日',
    title: 'fixture 参数命名冲突遮蔽外部作用域与依赖链注入',
    prompt: '观察下面 `conftest.py` 与测试代码，运行 `test_order_deduct` 时 `order_mgr` 和 `product_mgr` 注入的是否为关联的同一个临时商品管理器实例？\n```python\n# conftest.py\n@pytest.fixture\ndef product_mgr(tmp_path):\n    pm = ProductManager(tmp_path / "p.json")\n    pm.add_product("P1", "键盘", 200, 10)\n    return pm\n\n@pytest.fixture\ndef order_mgr(tmp_path, product_mgr):\n    return OrderManager(tmp_path / "o.json", product_mgr)\n\n# test_orders.py\ndef test_order_deduct(order_mgr, product_mgr):\n    order_mgr.create_order("P1", 2)\n    assert product_mgr.get_product("P1")["stock"] == 8\n```',
    opts: [
      '不是，pytest 会为 `order_mgr` 和 `test_order_deduct` 各创建一次独立的 `product_mgr`',
      '是同一个实例！在同一次测试调用中，pytest 会缓存请求过的 `product_mgr` 和 `tmp_path` fixture 结果并共享给同一用例依赖树上的所有消费者',
      '报错 CircularFixtureError',
      '测试失败，stock 仍为 10'
    ],
    answer: 'B',
    explanation: '在单次测试函数调用周期内，fixture 结果会被缓存（即使默认 `scope="function"`）：`tmp_path` 和 `product_mgr` 都会先创建一次，先传入 `order_mgr`，同时直接传入 `test_order_deduct`；因此测试函数里可以通过 `product_mgr` 精准验证下单后联动扣库存的结果！',
    objective: '熟练运用依赖树式的嵌套 fixture 组装多管理器联调测试',
    scenario: '在 `tests/test_order_manager.py` 测试“下单 -> 自动扣减商品库存并各自持久化”。',
    interviewQuestion: '如果一个测试确实需要两个**互不相同**的 `ProductManager` 实例（比如模拟 A 仓调拨到 B 仓），这种情况下应该把 fixture 写成返回实例，还是返回一个“工厂函数 fixture”？',
    source: SOURCES.PYTEST,
  },

  // === 编程题 (9) ===
  {
    id: 'PY-523', module: 'Python', topic: 'pytest', type: '编程题', difficulty: '入门', studyDate: '12月24日',
    title: '为 ProductManager 编写完整的 pytest 单元测试套件（含 tmp_path）',
    prompt: '假设已有 `ProductManager(path)` 提供 `add_product(sku, name, price, stock)` 和 `get_product(sku)`。请使用 `pytest` 编写包含以下至少 4 个独立测试函数的测试模块：1）成功添加并重新实例化读回（持久化验证）；2）重复 SKU 抛出 `DuplicateSkuError`；3）查询不存在 SKU 抛出 `ProductNotFoundError`；4）使用 `tmp_path` fixture 保证不污染磁盘真实目录。',
    answer: '见参考代码与验收标准',
    explanation: '使用 `@pytest.fixture def pm(tmp_path):` 提供干净隔离的实例，每个测试职责单一且显式使用 `pytest.raises` 检验异常路径。',
    objective: '独立写出结构规范、隔离彻底的管理器模块 pytest 测试文件',
    scenario: '补齐 `Inventory_Manager_test/tests/test_product_manager.py` 核心回归测试。',
    referenceCode: `import pytest
from managers.product_manager import (
    ProductManager,
    DuplicateSkuError,
    ProductNotFoundError,
)

@pytest.fixture
def db_path(tmp_path):
    return tmp_path / "data" / "products.json"

@pytest.fixture
def pm(db_path):
    return ProductManager(db_path)

def test_add_and_persist_reload(pm, db_path):
    pm.add_product("P001", "机械键盘", 299.0, 15)
    assert db_file_exists := db_path.exists()
    reloaded = ProductManager(db_path)
    product = reloaded.get_product("P001")
    assert product["name"] == "机械键盘"
    assert product["stock"] == 15

def test_duplicate_sku_raises(pm):
    pm.add_product("P001", "机械键盘", 299.0, 15)
    with pytest.raises(DuplicateSkuError):
        pm.add_product("P001", "重复商品", 199.0, 5)

def test_get_missing_product_raises(pm):
    with pytest.raises(ProductNotFoundError):
        pm.get_product("NOT_EXIST")`,
    interviewQuestion: '为什么在这个测试里除了 `assert pm.get_product("P001")`，还要特意 `reloaded = ProductManager(db_path)` 再读一遍？',
    source: SOURCES.PYTEST,
    codingSpec: {
      inputReq: '提供 fixture 与至少 3 个核心测试用例覆盖增、查、重复、缺失场景',
      outputReq: 'pytest 全部 PASS，所有测试基于 tmp_path 运行',
      constraints: '严禁读写项目根目录 data/products.json；异常测试必须用 pytest.raises',
      example: 'pytest -v tests/test_product_manager.py -> 3 passed',
      testCases: [
        { input: 'add_product 后新建 ProductManager(db_path)', expected: '能读取到完整属性' },
        { input: '连续两次 add 同 SKU', expected: '第二次抛出 DuplicateSkuError' },
        { input: '查询未添加 SKU', expected: '抛出 ProductNotFoundError' }
      ],
      acceptanceCriteria: [
        '使用 tmp_path 隔离存储文件',
        '正常路径与异常路径均覆盖',
        '重新实例化验证 JSON 落盘有效性'
      ],
      approach: '将 db_path 与 pm 抽为 function 级 fixture；每条测试关注一个明确的行为契约。'
    }
  },
  {
    id: 'PY-524', module: 'Python', topic: 'pytest', type: '编程题', difficulty: '基础应用', studyDate: '12月24日',
    title: '编写 @pytest.mark.parametrize 覆盖库存扣减与合法性边界',
    prompt: '针对初始库存为 `10` 的商品 `"P001"`，使用 `@pytest.mark.parametrize` 编写两个参数化测试：1）测试合法库存变动 `delta`（如 `+5`、`-10`、`-1`、`0`）对应的最终余量；2）测试所有非法变动/输入（如 `-11` 导致负库存、`True` 布尔混淆、`"5"` 字符串）必然抛出对应异常（`InsufficientStockError` 或 `ValueError`/`TypeError`）且原库存 `10` 保持不变！',
    answer: '见参考代码与验收标准',
    explanation: '参数化同时传入期望异常类，既检验了非法操作被拦截，又在异常后追加断言验证“失败操作不破坏原有库存”。',
    objective: '熟练运用参数化测试用例验证状态机边界与失败回滚不变性',
    scenario: '严密守护“库存永远不能变成负数”这条核心业务红线。',
    referenceCode: `import pytest

@pytest.mark.parametrize(
    "delta,expected_stock",
    [
        (5, 15),
        (-10, 0),
        (-1, 9),
        (0, 10),
    ],
    ids=["restock_5", "drain_to_zero", "sell_1", "zero_noop"],
)
def test_adjust_stock_valid_boundaries(seeded_pm, delta, expected_stock):
    result = seeded_pm.adjust_stock("P001", delta)
    assert result == expected_stock
    assert seeded_pm.get_product("P001")["stock"] == expected_stock

@pytest.mark.parametrize(
    "bad_delta,exc_type",
    [
        (-11, InsufficientStockError),
        (-100, InsufficientStockError),
        (True, ValueError),
        ("5", ValueError),
    ],
)
def test_adjust_stock_invalid_keeps_original(seeded_pm, bad_delta, exc_type):
    with pytest.raises(exc_type):
        seeded_pm.adjust_stock("P001", bad_delta)
    assert seeded_pm.get_product("P001")["stock"] == 10`,
    interviewQuestion: '测试把库存扣成恰好 `0`（`-10`）这个边界值为什么极其重要？（防止业务代码把 `< 0` 误写成 `<= 0`）',
    source: SOURCES.PYTEST,
    codingSpec: {
      inputReq: '测试合法 delta (含归零边界 -10 与 0) 与非法 delta (含超扣 -11 与 bool/str)',
      outputReq: '合法用例全部校验余量；非法用例全部抛对应异常且库存保持 10 不变',
      constraints: '必须使用 @pytest.mark.parametrize，禁止在单个函数里写死循环 assert',
      example: '运行后 pytest -v 输出 8 条独立参数化测试子项',
      testCases: [
        { input: 'delta = -10 (初始 10)', expected: 'stock == 0（允许刚好卖光）' },
        { input: 'delta = -11 (初始 10)', expected: '抛 InsufficientStockError 且 stock 仍为 10' }
      ],
      acceptanceCriteria: [
        '覆盖刚好扣光 0 的临界值',
        '异常后验证库存未变脏',
        '使用 ids 提升失败可读性'
      ],
      approach: '分别构建合法参数化表与非法参数化表（将期望异常类型也作为参数传入），配合 fixture seeded_pm 隔离每次运行。'
    }
  },
  {
    id: 'PY-525', module: 'Python', topic: 'pytest', type: '编程题', difficulty: '基础应用', studyDate: '12月24日',
    title: '编写测试验证 load_json 应对空文件、不存在文件与损坏 JSON 的韧性',
    prompt: '针对 `utils/file_handler.py` 中的 `load_json(path, default=None)`，利用 `tmp_path` 编写 pytest 测试覆盖 4 种磁盘文件异常状态：1）文件不存在返回 `default`（或空列表）不报错；2）0 字节空白文件不报错返回默认空值；3）内容为 `"{bad json"` 损坏格式时抛出明确自定义异常（或记录错误并返回安全结果，按你的契约断言）；4）含中文和特殊符号的合法 UTF-8 JSON 完整读回。',
    answer: '见参考代码与验收标准',
    explanation: '用 `tmp_path` 直接人工制造 0 字节文件、乱码损坏文件与正常 UTF-8 文件，确保磁盘异常处理分支 100% 经过实战检验。',
    objective: '全面验证文件读写工具在真实磁盘异常下的健壮性',
    scenario: '保障 `Inventory_Manager_test` 遇到空初始化文件或手改坏 JSON 时行为确定可控。',
    referenceCode: `import json
import pytest
from utils.file_handler import load_json, save_json, CorruptedDataError

def test_load_missing_file_returns_default(tmp_path):
    target = tmp_path / "missing.json"
    assert load_json(target, default=[]) == []

def test_load_empty_file_returns_default(tmp_path):
    target = tmp_path / "empty.json"
    target.write_text("   \n", encoding="utf-8")
    assert load_json(target, default=[]) == []

def test_load_corrupted_json_raises(tmp_path):
    target = tmp_path / "broken.json"
    target.write_text("{broken json", encoding="utf-8")
    with pytest.raises(CorruptedDataError):
        load_json(target, default=[])

def test_save_and_load_utf8_roundtrip(tmp_path):
    target = tmp_path / "nested" / "products.json"
    payload = [{"sku": "P1", "name": "机械键盘·青轴"}]
    save_json(target, payload)
    assert load_json(target) == payload
    raw = target.read_text(encoding="utf-8")
    assert "机械键盘" in raw`,
    interviewQuestion: '注意到最后一行测试了 `assert "机械键盘" in raw`（读原始文本），这检验了 `save_json` 中的哪一项细节？（`ensure_ascii=False`）',
    source: SOURCES.PYTEST,
    codingSpec: {
      inputReq: '覆盖缺失、空白、语法损坏、UTF-8 中文往返 4 类用例',
      outputReq: '全部通过且校验了磁盘实际内容可读性',
      constraints: '用 tmp_path 构造所有测试文件',
      example: 'broken.json 写入 "{broken json" 验证抛出预期异常',
      testCases: [
        { input: '不存在的路径', expected: '返回 default []' },
        { input: '仅含空格换行文件', expected: '返回 default []' },
        { input: '语法错误 JSON', expected: '抛出 CorruptedDataError / JSONDecodeError' }
      ],
      acceptanceCriteria: [
        '测试空文件/空白文件不会触发 JSONDecodeError 崩溃',
        '验证了嵌套目录自动创建与中文明文保存'
      ],
      approach: '使用 Path.write_text 精确构造边界测试文件状态，用 Path.read_text 验证落盘文件格式细节。'
    }
  },
  {
    id: 'PY-526', module: 'Python', topic: 'pytest', type: '编程题', difficulty: '进阶应用', studyDate: '12月24日',
    title: '使用 monkeypatch 与 caplog 测试外部依赖与异常日志',
    prompt: '假设函数 `sync_exchange_rate(fetcher, logger)` 接收一个汇率获取函数（或直接调用 `fetch_rate()`），若获取成功返回汇率并记录 `INFO` 日志；若外部请求抛出 `TimeoutError`，则记录 `ERROR` 日志（包含 `"超时"`）并降级返回默认汇率 `7.2`。请用 `monkeypatch` 模拟 `TimeoutError` 并用 `caplog` 验证日志级别与降级返回值！',
    answer: '见参考代码与验收标准',
    explanation: '结合 `monkeypatch` 制造网络超时故障，用 `caplog.at_level(logging.INFO)` 捕获日志并断言级别和关键词，零网络消耗完成容错降级路径测试。',
    objective: '掌握外部故障模拟（monkeypatch）与可观测性断言（caplog）',
    scenario: '测试后续 HTTP `requests` 调用超时降级逻辑。',
    referenceCode: `import logging

logger = logging.getLogger("rate_sync")

def fetch_rate() -> float:
    raise NotImplementedError("real network call")

def get_rate_with_fallback() -> float:
    try:
        rate = fetch_rate()
        logger.info("同步最新汇率成功: %.2f", rate)
        return rate
    except TimeoutError:
        logger.error("获取外部汇率超时，已降级使用默认汇率 7.2")
        return 7.2

def test_rate_fallback_on_timeout(monkeypatch, caplog):
    def fake_timeout():
        raise TimeoutError("connect timeout")

    monkeypatch.setattr(__name__ + ".fetch_rate", fake_timeout)
    with caplog.at_level(logging.INFO):
        rate = get_rate_with_fallback()

    assert rate == 7.2
    assert any(r.levelname == "ERROR" and "超时" in r.message for r in caplog.records)`,
    interviewQuestion: '如果函数参数里直接把 `fetcher` 当作可传入依赖 `get_rate_with_fallback(fetcher=fetch_rate)`，写测试时连 `monkeypatch` 都不需要了，对比一下这两种风格？',
    source: SOURCES.PYTEST,
    codingSpec: {
      inputReq: '模拟 fetch_rate 抛出 TimeoutError',
      outputReq: '返回降级汇率 7.2，且 caplog 捕获到 ERROR 级含“超时”字样日志',
      constraints: '测试不发起任何真实网络请求',
      example: 'monkeypatch.setattr(..., fake_timeout) -> rate == 7.2',
      testCases: [
        { input: 'fetch_rate 正常返回 7.15', expected: '返回 7.15 且记录 INFO 日志' },
        { input: 'fetch_rate 抛 TimeoutError', expected: '返回 7.2 且记录 ERROR 日志' }
      ],
      acceptanceCriteria: [
        '使用 monkeypatch 隔离外部调用',
        '使用 caplog 验证日志级别和关键字',
        '同时覆盖正常和降级路径'
      ],
      approach: '在测试中用 monkeypatch 替换模块内函数引用，并用 with caplog.at_level 精确捕获记录列表校验。'
    }
  },
  {
    id: 'PY-527', module: 'Python', topic: 'pytest', type: '编程题', difficulty: '进阶应用', studyDate: '12月24日',
    title: '编写 yield fixture 与测试级资源/环境变量隔离工具',
    prompt: '编写一个 `conftest.py` 风格的函数级 `@pytest.fixture` `isolated_env(tmp_path, monkeypatch)`：设置环境变量 `INVENTORY_HOME = str(tmp_path)`，创建一个带时间戳日志标记，用 `yield tmp_path` 交给测试使用；并在 `finally` 清理阶段删除该目录下临时生成的 `*.lock` 锁文件并统计清理个数。',
    answer: '见参考代码与验收标准',
    explanation: '展示如何组合内建 fixture (`tmp_path`, `monkeypatch`) 构成业务专属环境夹具，并在 `try ... finally` 中实现确定性清理。',
    objective: '组合内置 fixture 与 yield teardown 构建项目级可复用测试基础设施',
    scenario: '当需要测试带锁文件或环境变量配置路径的 CLI 启动脚本时。',
    referenceCode: `from pathlib import Path
import pytest

@pytest.fixture
def isolated_env(tmp_path: Path, monkeypatch: pytest.MonkeyPatch):
    monkeypatch.setenv("INVENTORY_HOME", str(tmp_path))
    data_dir = tmp_path / "data"
    data_dir.mkdir(parents=True, exist_ok=True)
    try:
        yield tmp_path
    finally:
        for lock_file in tmp_path.rglob("*.lock"):
            lock_file.unlink(missing_ok=True)`,
    interviewQuestion: '如果测试用例执行过程中因为磁盘模拟满而断言失败抛出 `AssertionError`，上面的 `finally` 清理代码还能正常把 `.lock` 文件删掉吗？',
    source: SOURCES.PYTEST,
    codingSpec: {
      inputReq: '定义 isolated_env fixture 注入测试函数，并在测试中创建一个 test.lock 文件',
      outputReq: '测试内读取 os.environ["INVENTORY_HOME"] 等于 tmp_path；测试结束后 .lock 文件被清理',
      constraints: '使用 try ... finally 保护 yield 后的清理逻辑',
      example: 'os.environ["INVENTORY_HOME"] == str(isolated_env)',
      testCases: [
        { input: '测试内部读取 INVENTORY_HOME', expected: '等于 tmp_path 字符串且 data/ 已存在' },
        { input: '测试创建 demo.lock 后退出', expected: 'teardown 自动删除 demo.lock' }
      ],
      acceptanceCriteria: [
        '正确组合 tmp_path 与 monkeypatch',
        'try...finally 保证 teardown 执行',
        '使用 missing_ok=True 安全删除'
      ],
      approach: '让自定义 fixture 直接声明依赖 tmp_path 和 monkeypatch，利用 yield 和 try/finally 实现生命周期托管。'
    }
  },
  {
    id: 'PY-528', module: 'Python', topic: '项目调试与代码组织', type: '编程题', difficulty: '基础应用', studyDate: '12月24日',
    title: '重构带 input/print 耦合的 CLI 逻辑为纯业务函数 + 薄交互层',
    prompt: '下面是一段耦合了 `input()` 和 `print()` 导致极难写 pytest 的旧代码：\n```python\ndef cli_add_stock(pm):\n    sku = input("SKU: ").strip()\n    qty = int(input("数量: "))\n    pm.adjust_stock(sku, qty)\n    print("成功")\n```\n请将其拆分为可单独测试的业务处理函数 `handle_add_stock(pm, sku: str, raw_qty: str) -> str`（校验数字格式并调用管理器返回提示消息）以及薄 CLI 外壳，并写出验证纯函数与 `capsys`/`monkeypatch` CLI 壳的两条测试！',
    answer: '见参考代码与验收标准',
    explanation: '把“获取输入 / 打印输出”与“解析校验 / 调用业务”剥离后，95% 的核心逻辑无需任何 mock 就能直接作为纯输入输出函数快速单测，交互外壳只需少量集成测试验证接线。',
    objective: '通过“功能核心 + 交互外壳（Functional Core, Imperative Shell）”彻底解决 CLI 难测试问题',
    scenario: '重构 `Inventory_Manager_test/main.py` 中的菜单处理函数。',
    referenceCode: `def handle_add_stock(pm, sku: str, raw_qty: str) -> str:
    cleaned_sku = sku.strip().upper()
    if not cleaned_sku:
        raise ValueError("SKU 不能为空")
    try:
        qty = int(raw_qty.strip())
    except ValueError as exc:
        raise ValueError(f"数量必须是整数: {raw_qty!r}") from exc
    if qty <= 0:
        raise ValueError("入库数量必须大于 0")
    new_stock = pm.adjust_stock(cleaned_sku, qty)
    return f"商品 {cleaned_sku} 入库 {qty} 成功，当前库存: {new_stock}"

def cli_add_stock(pm) -> None:
    sku = input("SKU: ")
    raw_qty = input("数量: ")
    try:
        msg = handle_add_stock(pm, sku, raw_qty)
        print(msg)
    except Exception as exc:
        print(f"操作失败: {exc}")`,
    interviewQuestion: '如果以后要把这个项目接上 FastAPI Web 接口，拆分后的 `handle_add_stock` 和 `pm.adjust_stock` 几乎可以怎么直接复用？',
    source: SOURCES.EXERCISM,
    codingSpec: {
      inputReq: '拆分 handle_add_stock(pm, sku, raw_qty) 与 cli_add_stock(pm)',
      outputReq: '纯函数不依赖 input/print 可直接断言返回值或 ValueError；CLI 壳可用 monkeypatch 模拟输入 + capsys 断言打印',
      constraints: '使用 raise ... from exc 保留异常链；拒绝非正整数入库',
      example: 'handle_add_stock(pm, " p1 ", " 5 ") -> "商品 P1 入库 5 成功，当前库存: ..."',
      testCases: [
        { input: 'handle_add_stock(pm, "p1", "abc")', expected: '抛出 ValueError' },
        { input: 'handle_add_stock(pm, "p1", "-3")', expected: '抛出 ValueError（入库不能为负）' },
        { input: 'monkeypatch input + capsys 测试 cli_add_stock', expected: 'stdout 包含 成功 或 操作失败' }
      ],
      acceptanceCriteria: [
        '业务逻辑完全剥离 I/O 阻塞',
        '保留异常链 raise ... from exc',
        '同时覆盖纯函数和交互壳测试'
      ],
      approach: '将所有解析与业务判断收拢到参数化的纯函数返回结果字符串，外层只做 input 读取、调用与异常打印格式化。'
    }
  },
  {
    id: 'PY-529', module: 'Python', topic: '项目调试与代码组织', type: '编程题', difficulty: '基础应用', studyDate: '12月24日',
    title: '配置可测试、不重复输出的后端标准日志初始化函数',
    prompt: '编写 `setup_logging(level: int = logging.INFO, log_file: Path | None = None) -> logging.Logger` 为项目初始化名为 `"inventory"` 的 logger：1）支持格式化输出 `[时间] [级别] [模块] 消息`；2）可选写入日志文件（自动创建父目录，UTF-8 编码）；3）先清空旧 handler（或判重）保证多次调用 `setup_logging` 也不会出现重复打印。',
    answer: '见参考代码与验收标准',
    explanation: '设置 `logger.propagate = False` 防止向上冒给根 logger 造成二遍打印；先关闭并清理已有 handlers 确保幂等初始化。',
    objective: '封装干净、幂等、可输出到控制台和文件的项目日志基础设施',
    scenario: '为 `Inventory_Manager_test` 加入 `utils/logger.py` 运行日志审计能力。',
    referenceCode: `import logging
from pathlib import Path

def setup_logging(level: int = logging.INFO, log_file: str | Path | None = None) -> logging.Logger:
    logger = logging.getLogger("inventory")
    logger.setLevel(level)
    logger.propagate = False

    for h in list(logger.handlers):
        logger.removeHandler(h)
        h.close()

    formatter = logging.Formatter(
        fmt="%(asctime)s [%(levelname)s] %(name)s: %(message)s",
        datefmt="%Y-%m-%d %H:%M:%S",
    )

    console = logging.StreamHandler()
    console.setFormatter(formatter)
    logger.addHandler(console)

    if log_file is not None:
        path = Path(log_file)
        path.parent.mkdir(parents=True, exist_ok=True)
        file_handler = logging.FileHandler(path, encoding="utf-8")
        file_handler.setFormatter(formatter)
        logger.addHandler(file_handler)

    return logger`,
    interviewQuestion: '如果设置 `logger.propagate = False`，那么 pytest 的 `caplog`（默认挂在 root logger 上）还能捕获到这个 logger 的日志吗？在测试环境下怎么协调？',
    source: SOURCES.PY_DOCS,
    codingSpec: {
      inputReq: '调用 setup_logging(level, log_file) 并记录若干日志',
      outputReq: '多次重复调用 setup_logging 后，logger.handlers 数量不累加重复；日志文件为 UTF-8 中文可读',
      constraints: '自动创建 log_file 父目录；关闭旧 handler 防止 Windows 文件锁定',
      example: 'log = setup_logging(log_file=tmp_path/"logs/app.log"); log.info("启动")',
      testCases: [
        { input: '连续调用两次 setup_logging(log_file=p)', expected: 'len(log.handlers) == 2 且日志文件中该条消息只出现 1 次' },
        { input: '记录中文信息 "补货完成"', expected: '读取 app.log 包含完整中文无乱码' }
      ],
      acceptanceCriteria: [
        '幂等清理旧 handler 并调用 h.close()',
        '日志文件显式指定 encoding="utf-8"',
        '不向上传播造成双份输出'
      ],
      approach: '迭代 list(logger.handlers) 移除并关闭句柄后再重新挂载 StreamHandler 与 FileHandler。'
    }
  },
  {
    id: 'PY-530', module: 'Python', topic: 'pytest', type: '编程题', difficulty: '进阶应用', studyDate: '12月24日',
    title: '编写订单创建与库存扣减联动集成测试（端到端业务验证）',
    prompt: '请使用 pytest 编写一个完整的阶段验收集成测试函数 `test_order_checkout_and_rollback(tmp_path)`：1）初始化 `ProductManager` 添加 P1(库存5，单价100) 和 P2(库存2，单价50)；2）初始化组合注入了 `pm` 的 `OrderManager`；3）成功下单 P1 买 2 个 + P2 买 1 个，验证生成订单号与总金额 250.0，且重启新建 `ProductManager` 与 `OrderManager` 从磁盘读回库存确为 P1=3, P2=1；4）再下单 P2 买 5 个（库存不足），验证抛 `InsufficientStockError`，且 P1/P2 库存及订单文件均未被破坏！',
    answer: '见参考代码与验收标准',
    explanation: '该验收测试贯穿了产品管理、订单管理、跨对象事务扣减、异常不脏写以及 JSON 持久化重启恢复全部核心需求。',
    objective: '建立端到端集成验收测试，守护多模块协作事务完整性',
    scenario: '12月24日 Python 阶段项目验收测试核心用例。',
    referenceCode: `import pytest

def test_order_checkout_and_rollback(tmp_path):
    p_file = tmp_path / "products.json"
    o_file = tmp_path / "orders.json"

    pm = ProductManager(p_file)
    pm.add_product("P1", "键盘", 100.0, 5)
    pm.add_product("P2", "鼠标", 50.0, 2)
    om = OrderManager(o_file, pm)

    order = om.create_order([{"sku": "P1", "qty": 2}, {"sku": "P2", "qty": 1}])
    assert order["total_amount"] == pytest.approx(250.0)

    # 模拟重启进程从磁盘重新加载验证落盘真实性
    pm_reloaded = ProductManager(p_file)
    om_reloaded = OrderManager(o_file, pm_reloaded)
    assert pm_reloaded.get_product("P1")["stock"] == 3
    assert pm_reloaded.get_product("P2")["stock"] == 1
    assert len(om_reloaded.list_orders()) == 1

    # 下单超卖失败：必须整体拒绝，不能扣掉其中部分商品库存
    with pytest.raises(InsufficientStockError):
        om.create_order([{"sku": "P1", "qty": 1}, {"sku": "P2", "qty": 5}])

    assert pm.get_product("P1")["stock"] == 3
    assert pm.get_product("P2")["stock"] == 1
    assert len(om.list_orders()) == 1`,
    interviewQuestion: '注意最后一条测试：`create_order` 里第一个商品 P1 库存够（买 1 剩 2），第二个商品 P2 库存不够（要 5 只剩 1）。如果代码一边循环一边直接扣 P1 再查 P2 抛异常，会发生什么资损事故？应该怎么写？',
    source: SOURCES.PYTEST,
    codingSpec: {
      inputReq: '使用 tmp_path 构造双文件测试成功下单 + 重启读盘 + 超卖整单回滚',
      outputReq: '正常单总价与持久库存精准；超卖失败后 P1 也没有被提前偷扣，订单数仍为 1',
      constraints: '使用两个独立的文件路径 p_file 和 o_file 并通过重新实例化检验持久化',
      example: 'create_order([P1*1, P2*5]) 失败后 P1 库存依然保持 3 而不是被扣成 2',
      testCases: [
        { input: '成功购买 P1*2 + P2*1', expected: 'total==250.0，重开读取 P1=3, P2=1' },
        { input: '复合订单第二项 P2*5 超卖', expected: '抛 InsufficientStockError 且 P1 未被部分扣减' }
      ],
      acceptanceCriteria: [
        '检验了多行订单原子性（先全量校验再统一扣减）',
        '检验了跨进程重启持久化恢复',
        '异常后订单列表与库存文件零脏写'
      ],
      approach: '在测试构造复合订单场景（前一项够扣、后一项超卖），强迫业务代码实现两阶段预检或事务回滚。'
    }
  },
  {
    id: 'PY-531', module: 'Python', topic: '项目调试与代码组织', type: '编程题', difficulty: '基础应用', studyDate: '12月24日',
    title: '编写搜索过滤函数的全面边界测试与调试修复',
    prompt: '下面是一个有潜在 Bug 的商品搜索函数：\n```python\ndef search_products(products, keyword):\n    return [p for p in products if keyword in p["name"]]\n```\n已知存在 3 个问题：1）未忽略大小写；2）`keyword` 首尾有误敲空格或为空时未处理（空关键词或纯空格应直接返回全部或明确定义）；3）遇到某条旧数据缺失 `"name"` 键或 `"name"` 为 `None` 时直接崩溃。请修复该函数并编写 pytest 验证所有边界情况。',
    answer: '见参考代码与验收标准',
    explanation: '对外部输入 `keyword.strip().lower()` 清洗；用 `(p.get("name") or "").lower()` 抵御缺失字段与 `None` 值，再配套参数化测试覆盖。',
    objective: '结合防御性编程与单元测试修复常见搜索逻辑缺陷',
    scenario: '优化 `Inventory_Manager_test` 商品模糊查询体验与抗脏数据能力。',
    referenceCode: `def search_products(products: list[dict], keyword: str) -> list[dict]:
    kw = (keyword or "").strip().lower()
    if not kw:
        return [dict(p) for p in products]
    results = []
    for p in products:
        name = str(p.get("name") or "").lower()
        if kw in name:
            results.append(dict(p))
    return results

def test_search_products_boundaries():
    items = [
        {"sku": "P1", "name": "Apple MacBook"},
        {"sku": "P2", "name": None},
        {"sku": "P3"},
    ]
    assert [x["sku"] for x in search_products(items, "  macbook ")] == ["P1"]
    assert len(search_products(items, "   ")) == 3
    assert search_products(items, "不存在") == []`,
    interviewQuestion: '如果不仅想搜索 `"name"`，还想同时支持按 `"sku"` 精确或模糊命中，怎么用 `any(...)` 写得简洁清晰？',
    source: SOURCES.PYNATIVE,
    codingSpec: {
      inputReq: '传入含大小写、空格、缺失字段、None 值的商品列表与查询词',
      outputReq: '大小写不敏感匹配，空/纯空格返回全部副本，缺字段或 None 不崩溃',
      constraints: '不得修改原 products 列表内部元素',
      example: 'search_products([{"name": "USB Hub"}], " usb ") -> [{"name": "USB Hub"}]',
      testCases: [
        { input: 'keyword=" MAC "', expected: '匹配 "Apple MacBook"' },
        { input: '列表中有 {"sku":"P2","name":None}', expected: '不抛 AttributeError 正常跳过' },
        { input: 'keyword="   "', expected: '返回全部商品列表副本' }
      ],
      acceptanceCriteria: [
        '大小写不敏感且自动 strip',
        '安全处理 None 与缺失键',
        '测试覆盖上述全部边缘输入'
      ],
      approach: '先规范化关键词，对每条记录使用 p.get("name") or "" 兜底防报错，返回 dict(p) 副本。'
    }
  },

  // === 场景分析题 (6) ===
  {
    id: 'PY-532', module: 'Python', topic: 'pytest', type: '场景分析题', difficulty: '基础应用', studyDate: '12月24日',
    title: '场景分析：为什么绝对不能让 pytest 直接读写生产/开发用的 data/products.json？',
    prompt: '某新手写好了 20 个 `pytest` 用例，全都直接实例化 `ProductManager("data/products.json")`。前两天感觉还行，直到第三天他刚手工录入了 50 个商品演示数据，随手敲了一句 `pytest` 验收，结果测试结束后发现演示数据被清空改得面目全非，Git 里 `data/products.json` 也被改脏了！请分析工程根因与四重隔离措施。',
    answer: '根因是测试与开发运行时共享了同一份可变持久化文件，缺乏环境路径注入和 `tmp_path` 隔离。',
    explanation: '四重规范措施：1）`ProductManager` 和 `OrderManager` 的 `__init__` 必须允许传入 `storage_path`（依赖注入），绝不在类内把 `"data/products.json"` 写死成唯一不可改常量；2）单元测试全面使用 pytest 的 `tmp_path` 或内存仓储；3）若需要预置测试基线数据，放在 `tests/fixtures/` 只读目录，测试启动时复制一份到 `tmp_path` 再操作；4）在 `.gitignore` 中忽略本地运行产生的临时测试或开发数据副本。',
    objective: '从代码可测性与测试隔离两方面消除测试破坏真实数据的隐患',
    scenario: '整理 `Inventory_Manager_test` 测试运行安全规范。',
    interviewQuestion: '如果将来引入了数据库（如 PostgreSQL），怎么实现类似 `tmp_path` 的测试隔离效果？（提示：独立测试库 + 每个用例事务回滚）',
    source: SOURCES.PYTEST,
  },
  {
    id: 'PY-533', module: 'Python', topic: '项目调试与代码组织', type: '场景分析题', difficulty: '进阶应用', studyDate: '12月24日',
    title: '场景分析：重构混乱的单文件大泥球脚本到标准包目录',
    prompt: '很多同学第一周把库存系统全写在一个 600 行的 `inventory.py` 里：顶部全局变量 `products = []`，中间夹杂着 `load_json`、`menu()` 循环、`input()` 交互、下单校验和异常捕获。请写出一条**安全、小步、不破坏功能**的渐进式重构路径，把它演进到 `Inventory_Manager_test` 的分层目录。',
    answer: '遵循“先补保护网测试 -> 剥离纯数据与工具 -> 抽离管理器类 -> 剥离异常与入口”的四步小步重构法。',
    explanation: '工程重构步法：1）先写 3~5 条针对当前核心行为的 pytest 烟雾测试作为安全保护网；2）抽出 `utils/file_handler.py` 纯 JSON 原子读写函数和 `exceptions.py`；3）消除模块顶层全局状态，封装为 `ProductManager` 和 `OrderManager` 类（通过构造函数接收路径和依赖）；4）最后把 `input`/`print` 留在 `main.py` 的 `if __name__ == "__main__":` 下，每完成一步就跑一遍 `pytest` 并做一个小 Git commit，保证随时可回退！',
    objective: '掌握“测试护航 + 小步重构 + 原子提交”的真实工程重构方法论',
    scenario: '12月24日对第一周代码进行全面体检、解耦与阶段验收。',
    interviewQuestion: '为什么重构时最忌讳“先把所有文件全删掉重新写，等全部写完再跑测试”？',
    source: SOURCES.EXERCISM,
  },
  {
    id: 'PY-534', module: 'Python', topic: 'pytest', type: '场景分析题', difficulty: '基础应用', studyDate: '12月24日',
    title: '场景分析：测试覆盖率 95% 但线上还是出了低级 Bug！',
    prompt: '某团队测试覆盖率工具（`pytest-cov`）报告行覆盖率高达 95%，但上线第一天就因为“多件商品订单第二件库存不足时，第一件库存已被扣除未回滚”而出错！为什么高覆盖率没拦住这个 Bug？怎么补救？',
    answer: '行覆盖率只说明“那几行代码被执行过”，并不说明“校验了所有状态分支组合和异常后不变式（Invariants）”。',
    explanation: '根因剖析：1）之前的测试只测了“单件商品订单成功”和“单件商品订单库存不足”，这两条路径都各自把 `create_order` 的所有代码行跑了一遍（覆盖率达标），却漏掉了“多行商品中前成功、后失败”的**组合交互状态边界**；2）甚至部分测试只断言抛了异常，却没断言“抛异常之后前一件商品的库存未被修改”。改进：按业务不变量设计复合异常场景测试用例，用断言守卫状态一致性。',
    objective: '看透行覆盖率指标的局限性，转向面向业务不变量和组合边界的深度测试',
    scenario: '验收多件商品原子下单回滚逻辑。',
    interviewQuestion: '行覆盖率（Line Coverage）和分支覆盖率（Branch Coverage）有什么区别？什么叫“无断言的假覆盖率”？',
    source: SOURCES.PYTEST,
  },
  {
    id: 'PY-535', module: 'Python', topic: '项目调试与代码组织', type: '场景分析题', difficulty: '进阶应用', studyDate: '12月24日',
    title: '场景分析：为什么“在 VS Code 点运行能跑，在终端直接敲 python tests/test_a.py 却报 ModuleNotFoundError”？',
    prompt: '在 Windows 学习阶段非常高频的一个困惑：在项目根目录点 IDE 绿色三角或跑 `python -m pytest` 都正常，但直接打开终端执行 `python tests/test_a.py` 就报错 `ModuleNotFoundError: No module named "managers"`！请解释 `sys.path` 机制差异并给出规范用法。',
    answer: '直接运行 `python tests/test_a.py` 时，Python 会把脚本所在的目录（即 `tests/`）设为 `sys.path[0]`，而不是项目根目录 `Inventory_Manager_test/`，自然找不到平级的 `managers/` 包。',
    explanation: '原理与规范：1）执行 `python path/to/file.py` 时 `sys.path[0]` 是该文件的父目录；2）测试模块应该统一通过测试运行器从项目根目录调用：`python -m pytest`（会将当前工作目录 `.` 加入 `sys.path`）或在 `pyproject.toml` 配置 `pythonpath = ["."]`；3）同样地，启动主程序也应在根目录执行 `python main.py` 或 `python -m pkg.main`。',
    objective: '透彻理解 Python sys.path[0] 规则，告别盲目复制粘贴 sys.path.append 黑魔法',
    scenario: 'Windows 终端日常调试运行脚本和 pytest 时解决导包路径报错。',
    interviewQuestion: '为什么有些教程教人在每个测试文件开头写 `sys.path.append("..")`？这种硬编码路径在团队协作或切换目录执行时会有什么坑？',
    source: SOURCES.PY_DOCS,
  },
  {
    id: 'PY-536', module: 'Python', topic: 'pytest', type: '场景分析题', difficulty: '基础应用', studyDate: '12月24日',
    title: '场景分析：偶发失败（Flaky Test）——“单跑通过、全量跑随机失败”如何排查',
    prompt: '某天突然发现 `pytest tests/test_orders.py` 单独跑全绿，但一跑整个 `pytest` 全量测试，随机报一个 `KeyError` 或断言数量不对！最可能的原因有哪些，该怎么高效定位？',
    answer: '90% 的偶发/顺序依赖测试都是因为多个用例之间共享了可变状态（类属性默认列表、模块级全局变量、真实磁盘文件、未清理的环境变量或 `scope="session"` fixture）。',
    explanation: '排查步骤：1）安装 `pytest-randomly` 打乱运行顺序，或手工交换测试顺序复现最小失败组合（例如只跑 `pytest tests/test_a.py tests/test_orders.py`）；2）检查代码中是否存在类级可变容器、模块级缓存字典、未复原的 `os.environ` 修改或全局 `logging` 状态；3）坚持所有状态挂在实例上且测试使用 `tmp_path` + `monkeypatch` + 默认 `function` 作用域 fixture。',
    objective: '掌握顺序依赖（Flaky Test）的经典根因与二分定位手段',
    scenario: '保证项目测试套件在任意排序、并行执行下 100% 稳定确定。',
    interviewQuestion: '为什么很多 CI 流水线会特意加上测试随机乱序执行（如 `pytest-randomly`）？',
    source: SOURCES.PYTEST,
  },
  {
    id: 'PY-537', module: 'Python', topic: '项目调试与代码组织', type: '场景分析题', difficulty: '面试实战', studyDate: '12月24日',
    title: '场景分析：用 Python 运行一段报错堆栈后，快速定位真正根因的方法',
    prompt: '当 FastAPI 或 `Inventory_Manager_test` 抛出长达 30 行的多层 Traceback 时，初级开发者常只把最后一行错误文字复制去搜索，却忽略了上下文导致半天修不好。请总结高效阅读 Traceback 与调试定位的标准流程。',
    answer: '先看最后一行异常类型和详细消息明确“发生了什么”，再从下往上找第一帧属于自己项目代码的 file/line 明确“在哪里触发”，检查该行实际入参变量值而非猜测。',
    explanation: '实战排障四步曲：1）**底行定性**：如 `KeyError: "unit_price"` 说明缺键，`JSONDecodeError` 说明文件内容异常；2）**栈帧定位**：忽略中间第三方库深层栈帧，直奔离错误最近的一行自己项目代码（`managers/order_manager.py:48`）；3）**确认现场值**：不要靠猜！用 `breakpoint()` 或日志打印出那一行涉及的字典 `data` 究竟长什么样（往往发现是 `None` 或结构与预期不同）；4）**写最小失败单测锁死再修**。',
    objective: '训练冷静、科学阅读异常栈帧并用实际数据验证假设的工程排障力',
    scenario: '独立调试真实项目中文件读取、类型解析与多模块调用异常。',
    interviewQuestion: '什么是“异常链（`raise NewError(...) from original_exc`）”？在看 Traceback 时它显示什么提示文字帮助我们既看到业务语义异常又不丢失底层原始报错？',
    source: SOURCES.PY_DOCS,
  },

  // === 面试口述题 (3) ===
  {
    id: 'PY-538', module: 'Python', topic: 'pytest', type: '面试口述题', difficulty: '面试实战', studyDate: '12月24日',
    title: '面试口述：你在项目里是怎么用 pytest 做单元测试的？fixture、parametrize、tmp_path 怎么配合？',
    prompt: '面试官提问：“我看你简历/项目里写到了用 pytest 做测试，能介绍一下你一般在后端项目里是怎么写自动化测试的吗？用过哪些核心特性，怎么隔离文件或外部依赖的？”',
    answer: '围绕“夹具准备与隔离（fixture / tmp_path）+ 参数化边界覆盖（parametrize）+ 异常断言（pytest.raises）+ 依赖替身（monkeypatch）”结合库存项目说明。',
    explanation: '切忌背诵框架说明书，一定要突出在 `Inventory_Manager_test` 里如何保护真实 JSON 不被测试污染、如何测异常和如何测重启持久化。',
    objective: '用工程落地视角回答后端测试实践，体现测试意识与可测性设计能力',
    scenario: '简历中出现 `tests/` 和 `pytest` 时必被问到的工程实践追问。',
    interviewQuestion: '追问：为了方便写单元测试，你在写业务代码（`ProductManager`/`OrderManager`）的架构设计上做了哪些配合？',
    source: SOURCES.PYTEST,
    interviewRubric: {
      structure: ['1. 测试组织结构与运行方式（tests/ + conftest.py）', '2. 四大核心特性落地（tmp_path 隔离、parametrize 边界、raises 异常、monkeypatch 替身）', '3. 为了可测性对业务代码做的解耦改造'],
      keyPoints: [
        '使用 `tmp_path` 注入临时路径（或内存仓储）替代写死 `"data/products.json"`，确保测试互不污染且可重复执行',
        '用 `conftest.py` 抽取共用的预置商品仓和订单管理器 fixture，保持默认 `function` 作用域隔离状态',
        '用 `@pytest.mark.parametrize` 批量覆盖零库存、超扣、负价格、空字符、bool 类型误入等边界',
        '用 `with pytest.raises(CustomError, match=...)` 严格验证重复 SKU、库存不足等自定义业务异常，并在 `with` 块外验证失败不产生脏写',
        '为提升可测性，把 `input/print` 交互剥离到入口层，管理器采用构造函数依赖注入路径/仓储'
      ],
      commonMistakes: [
        '只说“我就写了几个 assert”，讲不出隔离（tmp_path/monkeypatch）和异常测试（raises）',
        '把测试代码和业务代码耦合在一起，甚至测试时直接改真实数据文件'
      ],
      sampleAnswer: '在我的 `Inventory_Manager_test` 项目里，测试全部放在独立 `tests/` 目录下按模块划分。核心用到了 pytest 的四块能力：第一是隔离，`conftest.py` 里用内置的 `tmp_path` fixture 动态生成临时目录传给 `ProductManager` 和 `OrderManager`，绝不碰真实 `data/` 目录，还会重新实例化一次管理器来验证 JSON 落盘往返有效性；第二是参数化，用 `@pytest.mark.parametrize` 把正常边界（比如刚好扣到 0 库存）和各种非法输入（负数、字符串、bool 混入）批量跑完；第三是异常验证，统一用 `with pytest.raises(InsufficientStockError)`，而且在 `with` 块外面再断言一次原库存和订单数没被写脏；第四是遇到环境变量或外部函数依赖时用 `monkeypatch` 和 `caplog` 做隔离与日志校验。为了好测，我也把交互输入全抽离到了 `main.py`，让业务层纯靠参数和异常通信。'
    }
  },
  {
    id: 'PY-539', module: 'Python', topic: '项目调试与代码组织', type: '面试口述题', difficulty: '面试实战', studyDate: '12月24日',
    title: '面试口述：Python 项目出现循环导入（Circular Import）是怎么发生的，怎么彻底解决？',
    prompt: '面试官提问：“后端项目文件变多之后经常遇到循环导入报错，你能解释一下 Python 中循环导入的底层成因，以及工程上有哪些解耦根治方案吗？”',
    answer: '模块在首次 `import` 时会自上而下立即执行顶层代码；当 A 顶部导入 B 所需的符号、B 顶部又导入尚未执行定义到的 A 的符号时即触发 `ImportError`。工程上应通过分层下沉公共模型/异常形成单向依赖图（DAG）来根治。',
    explanation: '先讲清楚导入执行机制，再按“架构重构根治（最优先）-> 类型注解隔离（TYPE_CHECKING）-> 局部延迟导入（兜底）”三层给出解决方案。',
    objective: '展示处理多文件 Python 工程依赖拓扑的能力',
    scenario: '中大型 FastAPI / Django / Python 后端项目架构考察题。',
    interviewQuestion: '追问：为什么单纯做类型注解（Type Hints）也会触发循环导入？`from __future__ import annotations` 配合 `TYPE_CHECKING` 是怎么化解的？',
    source: SOURCES.PY_DOCS,
    interviewRubric: {
      structure: ['1. 底层发生机制（模块加载缓存 sys.modules 与逐行执行时机）', '2. 根治方案：抽离共享底层模块建立单向 DAG 依赖', '3. 辅助手段：TYPE_CHECKING 仅静态检查导入 与 局部延迟导入权衡'],
      keyPoints: [
        'Python 首次 import 模块时会先在 `sys.modules` 注册占位半成品对象，然后从上往下执行模块语句',
        '若 A 第一行 `from b import Y`，去执行 B；B 第一行又 `from a import X`，此时 A 还没执行到定义 X 的那一行，就会报错 `cannot import name X from partially initialized module`',
        '最佳治本方案是重构架构：提取双方共用的数据模型、异常或接口到更底层的 `models.py`/`exceptions.py`，让依赖变为单向有向无环图（DAG）',
        '如果只是为了写类型提示导致的交叉引用，使用 `if typing.TYPE_CHECKING:` 包裹导入语句（运行时为 False 不执行），配合字符串注解或 `from __future__ import annotations`',
        '局部函数内 import 可作临时应急手段，但不宜掩盖糟糕的模块职责混杂'
      ],
      commonMistakes: [
        '只会回答“把 import 放到函数里面”，却不提从架构分层抽离公共模块来根治',
        '说不出 `partially initialized module` 背后的半初始化执行顺序原理'
      ],
      sampleAnswer: '循环导入是因为 Python 导入模块时会先在 `sys.modules` 里注册一个空模块对象，再自上而下逐行执行代码。如果 `a.py` 顶部写了 `from b import B`，解释器就暂停 `a.py` 转去执行 `b.py`；而 `b.py` 顶部又写了 `from a import A`，此时 `a.py` 还没执行到定义 `A` 的那行，就会报 `cannot import name from partially initialized module`。解决上我分三个层次看：首先最治本的是梳理分层，把双方都需要的公共模型、异常或常量抽离到独立的底层文件（比如 `exceptions.py` 或 `models.py`），形成清晰的从上到下单向依赖；其次如果只是因为写类型提示引发的互相引用，可以用 `from typing import TYPE_CHECKING`，把仅用于标注的 import 放进 `if TYPE_CHECKING:` 块里，运行时根本不导入；最后实在无法拆分的历史遗留逻辑才考虑把 import 放到具体函数内部做延迟导入，但通常出现循环导入都在提醒我们模块边界该拆分了。'
    }
  },
  {
    id: 'PY-540', module: 'Python', topic: '项目调试与代码组织', type: '面试口述题', difficulty: '面试实战', studyDate: '12月24日',
    title: '面试口述：遇到一个诡异的线上/本地 Bug 怎么系统性排查？你平时用什么调试手段？',
    prompt: '面试官提问：“如果一段 Python 后端代码结果和预期不一致（或者间歇性报错），但一时看不出来哪里错了，你通常按什么步骤一步步定位问题？”',
    answer: '按“稳定复现（最小测试用例）-> 读懂堆栈与可观测日志 -> 二分/断点检验真实运行时数据 -> 根因修复并固化回归测试”四步闭环推进。',
    explanation: '考察工程师面对未知问题时的系统化思维与工具运用（pytest 最小复现、Traceback、logging、pdb/IDE 断点、git bisect）。',
    objective: '展示严谨高效的故障排查方法论而非盲目试错改代码',
    scenario: '行为面与工程实践面高频通用考察题。',
    interviewQuestion: '追问：如果发现代码以前好好的，最近改了一堆提交后突然坏了，Git 提供了哪个工具可以二分查找是哪一次 commit 引入的 Bug？（提示：`git bisect`）',
    source: SOURCES.PY_DOCS,
    interviewRubric: {
      structure: ['1. 第一步：先锁定并最小化复现（用失败单测固定现场）', '2. 第二步：读 Traceback 与核对真实入参/状态（不靠猜）', '3. 第三步：善用断点 pdb/IDE 与日志二分缩小范围（或 git bisect）', '4. 第四步：修复并保留回归测试防复发'],
      keyPoints: [
        '先收集完整现场输入与报错堆栈，把问题收敛成一个稳定能复现的最小测试案例（写进 pytest）',
        '阅读 Traceback 从最底端异常类型开始向上找离自己代码最近的那一帧，核对“数据从哪来、类型和值是不是和预期一致”',
        '本地用 IDE 断点或内置 `breakpoint()` (pdb) 检查中间变量（特别是浅拷贝引用串线、空值、编码、类属性共享等隐蔽状态）；服务器无 UI 环境看结构化 `logging` 日志与 `logger.exception` 堆栈',
        '如果是回归 Bug 且提交较多，利用 `git diff` 对比或 `git bisect` 二分定位引入问题的提交',
        '找到根因修复后，保留刚才的最小复现用例作为永久回归测试'
      ],
      commonMistakes: [
        '回答“我就多加几个 print 一直试到能跑为止”',
        '忽略写自动化回归用例防止下周再坏'
      ],
      sampleAnswer: '我排查问题通常分四步走，核心原则是不靠猜、尽快固定现场。第一步是**最小化复现**：拿到异常输入后先写一条能稳定跑失败的 pytest 用例把 Bug 锁死。第二步是**精读现场信息**：看 Traceback 从最底部异常信息往回找自己项目的第一帧代码，或者在线上看 `logging` 记录的关键参数与 `logger.exception` 完整堆栈。第三步是**验证假设缩小范围**：本地调试我会用 IDE 断点或内置 `breakpoint()` 停在可疑行前，直接核对变量的实际类型、值、内存对象引用和文件路径，很多问题一看真实输入（比如 `None`、`str` 混成 `int`、UTF-8 BOM 头或路径不对）就真相大白；如果是之前正常近期突然坏掉的问题，还会用 `git diff` 或 `git bisect` 快速排查最近改动。第四步是**修完固化**：修复根因之后，把第一步写的那条复现用例直接留在 `tests/` 里，确保以后无论怎么重构都不会再犯同样的错。'
    }
  }
]);
