import { buildBatch, SOURCES } from './schema';

export const py08 = buildBatch([
  // === 单选题 (15) ===
  {
    id: 'PY-421', module: 'Python', topic: '面向对象', type: '单选题', difficulty: '入门', studyDate: '12月23日',
    title: '__init__ 方法在对象实例化中的真实职责',
    prompt: '在 `Inventory_Manager_test` 中定义 `class Product:` 时，方法 `def __init__(self, sku: str, price: float):` 的准确作用是？',
    opts: [
      '负责向操作系统申请内存并创建新对象实例，然后返回该实例',
      '在实例已经被 __new__ 创建好之后，对实例属性进行初始化赋值与校验，且必须返回 None',
      '只在类第一次被 import 时执行一次',
      '用于销毁不再使用的商品对象并保存 JSON'
    ],
    answer: 'B',
    explanation: '`__new__` 才是分配内存创建实例的构造器，而 `__init__` 是**初始化器**：它在实例创建完成后立即被自动调用，负责绑定初始属性（如 `self.sku = sku`）。若在 `__init__` 里显式 `return 非None值` 会直接触发 `TypeError`。',
    objective: '准确理解 Python 类实例化时 __init__ 的初始化职责与返回值约束',
    scenario: '在 `managers/product_manager.py` 或模型层设计 `Product` 与 `Order` 类初始化状态。',
    interviewQuestion: '如果我在 `Product.__init__` 结尾写了 `return self`，运行 `Product("P1", 10)` 会发生什么？',
    source: SOURCES.PY_DOCS,
  },
  {
    id: 'PY-422', module: 'Python', topic: '面向对象', type: '单选题', difficulty: '入门', studyDate: '12月23日',
    title: '实例方法中的 self 参数本质',
    prompt: '执行 `pm = ProductManager("data/products.json")` 后再调用 `pm.get_by_sku("P001")`，Python 解释器底层实际是如何传递 `self` 的？',
    opts: [
      'self 是 Python 的保留关键字，必须在每个函数前写死名称为 self',
      '底层等价于调用 `ProductManager.get_by_sku(pm, "P001")`，自动把接收者实例 `pm` 作为第一个位置参数传入',
      'self 指代整个 `ProductManager` 类对象本身而不是实例',
      '如果方法不需要访问属性，写成 `def get_by_sku("P001"):` 也能直接用 `pm.get_by_sku("P001")` 调用'
    ],
    answer: 'B',
    explanation: '在 Python 中，通过实例访问普通方法会触发绑定方法（bound method）机制，将实例自身作为第一个参数传递给函数。`self` 只是社区强约定俗成的形参名（并非关键字），若省略该形参会报 `TypeError: takes 1 positional argument but 2 were given`。',
    objective: '理解绑定方法机制与 self 参数自动注入原理',
    scenario: '阅读他人或自己写的 `ProductManager` 报错 `takes 1 positional argument but 2 were given` 时快速定位漏写了 `self`。',
    interviewQuestion: '为什么类方法 `@classmethod` 的第一个参数约定叫 `cls` 而不是 `self`，静态方法 `@staticmethod` 两者都不需要？',
    source: SOURCES.PY_DOCS,
  },
  {
    id: 'PY-423', module: 'Python', topic: '类属性与实例属性', type: '单选题', difficulty: '基础应用', studyDate: '12月23日',
    title: '类属性中放入可变列表导致的多实例数据串线 Bug',
    prompt: '某开发者写了一个 `class Order: items = []`，没有在 `__init__` 里初始化 `self.items = []`，而是直接在不同订单里 `self.items.append(...)`。创建 `o1 = Order()` 和 `o2 = Order()` 后会发生什么？',
    opts: [
      '每个订单各有一个独立的 `items` 列表，互不影响',
      '在 `o1.items.append("P1")` 时会报错 AttributeError',
      '`o1` 和 `o2` 共享同一个类属性列表 `Order.items`，往 `o1` 加商品会莫名出现在 `o2` 的订单里',
      'Python 会自动把可变类属性深拷贝给每个实例'
    ],
    answer: 'C',
    explanation: '当实例本身没有同名属性时，读取 `self.items` 会沿着属性查找链找到类属性 `Order.items`；而 `.append()` 是原地修改该共享列表，并没有在实例字典 `__dict__` 上新建绑定！可变默认容器（list/dict/set）必须在 `__init__` 中通过 `self.items = []` 创建。',
    objective: '彻底规避将可变对象作为类属性导致的跨实例状态污染',
    scenario: '在 `Order` 或 `InventoryManager` 类中存放订单明细列表或商品缓存。',
    interviewQuestion: '为什么给不可变类属性重新赋值 `o1.tax_rate = 0.08` 不会影响 `o2.tax_rate`，而 `o1.items.append(x)` 却影响了 `o2`？',
    source: SOURCES.PYNATIVE,
  },
  {
    id: 'PY-424', module: 'Python', topic: 'property', type: '单选题', difficulty: '基础应用', studyDate: '12月23日',
    title: '使用 @property 实现只读计算属性与字段校验',
    prompt: '在 `Product` 类中，希望通过 `p.stock = -5` 赋值时能立即触发校验抛出 `ValueError`，同时外部读取 `p.stock` 仍像普通属性一样不需要加括号。应如何定义？',
    opts: [
      '只写一个 `def stock(self):` 普通方法',
      '用 `@property` 装饰 `def stock(self): return self._stock`，再用 `@stock.setter` 装饰赋值校验方法',
      '用 `@classmethod` 装饰 `stock` 方法',
      '用 `@staticmethod` 加上全局变量'
    ],
    answer: 'B',
    explanation: '`@property` 将读取方法包装为描述器 getter，允许通过 `p.stock` 直接读取受保护的 `_stock`；配合 `@stock.setter` 可拦截所有 `p.stock = value` 赋值操作完成边界检查（例如禁止负数库存），同时保持调用方语法完全透明。',
    objective: '掌握 @property 与 @xxx.setter 的封装与校验模式',
    scenario: '保护 `Product` 的 `price > 0` 和 `stock >= 0` 业务不变量不被外部代码直接改坏。',
    interviewQuestion: '为什么在 `@property` 和 `@stock.setter` 内部要读写 `self._stock` 而不是 `self.stock`？写成 `self.stock = value` 会怎样？',
    source: SOURCES.PY_DOCS,
  },
  {
    id: 'PY-425', module: 'Python', topic: '面向对象', type: '单选题', difficulty: '入门', studyDate: '12月23日',
    title: '__str__ 与 __repr__ 魔术方法的用途分工',
    prompt: '在调试 `Inventory_Manager_test` 的商品列表 `print(products)` 时，如果希望列表里每个 `Product` 实例都能清晰打印出 `Product(sku=\'P001\', price=99.0)` 而不是 `<Product object at 0x...>`，必须实现哪个方法？',
    opts: ['只实现 __str__', '实现 __repr__', '只实现 __format__', '实现 __hash__'],
    answer: 'B',
    explanation: '直接 `print(p)` 会优先调用 `__str__`（面向终端用户的友好字符串），若无则退回 `__repr__`；但把对象放进容器（如 `print(products)` 或调试器查看变量）时，容器内部调用的是元素的 `__repr__`！因此**至少应实现 `__repr__`**，且要求清晰无歧义。',
    objective: '区分 __repr__（开发者调试/容器展示）与 __str__（用户可读展示）',
    scenario: '在日志、pytest 断言失败信息与交互调试中快速看清商品和订单对象内部状态。',
    interviewQuestion: '如果一个类只写了 `__str__` 没写 `__repr__`，执行 `print([product])` 会输出什么？',
    source: SOURCES.PY_DOCS,
  },
  {
    id: 'PY-426', module: 'Python', topic: '继承', type: '单选题', difficulty: '基础应用', studyDate: '12月23日',
    title: '子类使用 super().__init__() 正确初始化父类状态',
    prompt: '定义 `class PerishableProduct(Product):`（生鲜商品子类，新增 `expire_date` 属性）时，在子类的 `__init__` 中如何正确复用父类的初始化与校验逻辑？',
    opts: [
      '不用调用父类，直接在子类里重新手写所有父类属性赋值',
      '调用 `super().__init__(sku, name, price, stock)`，再设置 `self.expire_date = expire_date`',
      '在子类里写 `self = Product(...)`',
      '使用 `Product.__new__()` 替代'
    ],
    answer: 'B',
    explanation: '`super().__init__(...)` 会按 MRO（方法解析顺序）委托父类完成基础属性绑定与校验，避免重复代码且在多继承（Mixin）场景下不会导致菱形继承的父类被重复初始化多次。',
    objective: '掌握 super() 委托父类初始化的规范写法',
    scenario: '为库存系统扩展需要保质期字段的生鲜商品或需要序列号的数码商品子类。',
    interviewQuestion: '直接写 `Parent.__init__(self, ...)` 与使用 `super().__init__(...)` 在多继承下有什么区别？',
    source: SOURCES.PY_DOCS,
  },
  {
    id: 'PY-427', module: 'Python', topic: '面向对象', type: '单选题', difficulty: '基础应用', studyDate: '12月23日',
    title: '@classmethod 作为替代构造器（from_dict）',
    prompt: '从 `data/products.json` 读入一条商品字典 `{"sku": "P1", "name": "鼠标", "price": 59}` 后，最地道地将其还原为 `Product` 实例的方式是定义一个 `from_dict` 方法，它应该用什么装饰器？',
    opts: ['@staticmethod', '@classmethod', '@property', '无需任何装饰器，写成实例方法即可'],
    answer: 'B',
    explanation: '工厂方法 `from_dict(cls, data: dict)` 接收类本身 `cls` 作为第一参数，内部通过 `return cls(sku=data["sku"], ...)` 创建实例。这样即使以后有子类 `PerishableProduct.from_dict(data)` 也能自动返回子类实例而不是硬编码的父类！',
    objective: '使用 @classmethod 编写可被子类继承复用的工厂构造器',
    scenario: '在 `load_json` 之后将 JSON 字典反序列化为领域模型对象，以及 `to_dict()` 序列化回 JSON。',
    interviewQuestion: '同样是工厂函数 `from_dict`，用 `@classmethod` 和 `@staticmethod` 在被子类继承时有什么本质区别？',
    source: SOURCES.EXERCISM,
  },
  {
    id: 'PY-428', module: 'Python', topic: '面向对象', type: '单选题', difficulty: '进阶应用', studyDate: '12月23日',
    title: 'isinstance() 与 type() 在继承多态判断中的选择',
    prompt: '在 `InventoryManager` 校验传入对象是否为商品（包括 `Product` 及其子类 `PerishableProduct`）时，为什么生产代码普遍推荐 `isinstance(obj, Product)` 而不是 `type(obj) is Product`？',
    opts: [
      'type() 运行速度太慢',
      'isinstance() 会把子类实例也识别为属于父类，符合面向对象多态与里氏替换原则；而 type() 只认精确类型，会拒绝子类',
      'type() 不能判断内置类型',
      'isinstance() 可以修改对象的类型'
    ],
    answer: 'B',
    explanation: '面向对象的多态核心是“子类对象可以当作父类使用”。`type(PerishableProduct(...)) is Product` 为 `False`，破坏了子类扩展性；而 `isinstance(..., Product)` 为 `True`（注意：`bool` 是 `int` 的子类，判断纯整数需小心 `isinstance(True, int) == True`）。',
    objective: '在类型校验中正确运用 isinstance() 支持子类多态',
    scenario: '商品管理方法同时兼容普通商品与折扣/生鲜商品子类入库。',
    interviewQuestion: '`isinstance(True, int)` 的返回值是什么？校验库存数量 `stock` 必须是整数而非布尔值时该怎么防坑？',
    source: SOURCES.PY_DOCS,
  },
  {
    id: 'PY-429', module: 'Python', topic: '面向对象', type: '单选题', difficulty: '基础应用', studyDate: '12月23日',
    title: '单下划线 _attr 与双下划线 __attr 封装约定',
    prompt: '在 Python 类内部定义 `self._stock` 和 `self.__secret_key`，以下说法完全正确的是？',
    opts: [
      '`_stock` 会触发语法禁止外部访问，访问即报错',
      '`_stock` 是社区约定的内部私有属性（仍可直接访问）；`__secret_key` 会触发名称改写（Name Mangling）变为 `_ClassName__secret_key`，主要是为了防止子类无意覆盖冲突',
      '`__secret_key` 在内存中完全加密，任何方法都看不到',
      '两者功能完全相同，只是下划线数量习惯不同'
    ],
    answer: 'B',
    explanation: 'Python 没有像 Java/C++ 那样强制编译期阻止访问的 `private`。“We are all consenting adults here”：单下划线 `_` 约定为内部实现细节；双下划线 `__`（不以双下划线结尾）会被改写为 `_类名__属性名`，主要用于避免继承体系中的命名冲突，并非真正安全加密。',
    objective: '理解 Python 封装文化、单下划线约定与双下划线名称改写机制',
    scenario: '在 `Product` 类中用 `_price` 配合 `@property price` 暴露安全访问入口。',
    interviewQuestion: '如果子类和父类都想定义一个仅自己内部使用的辅助属性而不相互覆盖，双下划线名称改写能起到什么作用？',
    source: SOURCES.PY_DOCS,
  },
  {
    id: 'PY-430', module: 'Python', topic: '面向对象', type: '单选题', difficulty: '进阶应用', studyDate: '12月23日',
    title: '@dataclass 简化数据模型类的样板代码',
    prompt: '在 Python 3.7+ 中使用标准库 `@dataclass` 装饰 `class Product:` 后，以下哪项能力是自动生成且最实用（但需要注意可变默认值）？',
    opts: [
      '自动把类变成多线程安全的锁对象',
      '自动生成 `__init__`、`__repr__` 和 `__eq__` 等方法；若字段默认值为 list/dict 必须使用 `field(default_factory=list)`',
      '自动将对象保存到 MySQL 数据库',
      '自动禁止在运行时修改任何属性'
    ],
    answer: 'B',
    explanation: '`@dataclass` 极大地消除了只保存字段的模型类的样板代码（`__init__`/`__repr__`/`__eq__`）。同时它贴心地拒绝可变默认值 `items: list = []` 并强制要求 `field(default_factory=list)`，从语法层面杜绝类属性共享陷阱！',
    objective: '了解 @dataclass 现代数据建模及 default_factory 安全机制',
    scenario: '用简洁现代的 Python 模型重构 `Inventory_Manager_test` 中的 `Product` 与 `OrderItem`。',
    interviewQuestion: '若想让 `@dataclass` 生成的商品快照对象变成不可变且可放入 `set` 的对象，需要传入什么参数？',
    source: SOURCES.PY_DOCS,
  },
  {
    id: 'PY-431', module: 'Python', topic: '继承', type: '单选题', difficulty: '进阶应用', studyDate: '12月23日',
    title: '组合（Composition）优于继承（Inheritance）的架构选型',
    prompt: '在设计 `Inventory_Manager_test` 时，`OrderManager` 需要使用 `ProductManager` 来查询商品库存并扣减库存。以下哪种设计关系最合理？',
    opts: [
      '让 `OrderManager` 继承 `ProductManager`（`class OrderManager(ProductManager):`）',
      '使用组合：在 `OrderManager.__init__(self, product_manager)` 中持有 `self.product_manager` 引用并调用其公共方法',
      '把所有代码全写在一个 2000 行的 God Class 里',
      '通过全局变量互相修改对方的内部文件'
    ],
    answer: 'B',
    explanation: '继承表达的是 **"is-a"**（订单管理器*不是*一种商品管理器），强行继承会暴露无关接口并形成脆弱耦合；组合表达的是 **"has-a / uses-a"**，让 `OrderManager` 依赖注入 `ProductManager` 接口，也极易在 pytest 中替换成 mock/临时目录实例进行单元测试！',
    objective: '在实际后端工程中坚持“组合优于继承”与依赖注入解耦设计',
    scenario: '组织 `managers/order_manager.py` 与 `managers/product_manager.py` 之间的协作关系。',
    interviewQuestion: '在单元测试 `OrderManager` 时，通过 `__init__` 注入 `ProductManager` 比在内部直接 `ProductManager()` 硬编码有什么测试优势？',
    source: SOURCES.EXERCISM,
  },
  {
    id: 'PY-432', module: 'Python', topic: '面向对象', type: '单选题', difficulty: '基础应用', studyDate: '12月23日',
    title: '实现 __eq__ 让两个相同内容的商品对象相等',
    prompt: '没有重写 `__eq__` 的普通自定义类 `Product("P1", 10) == Product("P1", 10)` 结果是？',
    opts: [
      'True，Python 会自动比较所有属性字典 __dict__',
      'False，因为默认继承自 object.__eq__ 比较的是两个实例的内存身份（即 is）',
      '抛出 TypeError',
      '返回 None'
    ],
    answer: 'B',
    explanation: '自定义类默认继承 `object.__eq__`，等价于 `self is other`（内存地址不同即 `False`）。只有重写 `__eq__`（注意遇到非同类对象应返回 `NotImplemented` 而不是直接返回 `False`）或使用 `@dataclass`，才能按业务主键或值相等比较。',
    objective: '理解默认对象相等性与重写 __eq__ 的规范（返回 NotImplemented）',
    scenario: '在 pytest 中直接写 `assert loaded_product == expected_product` 验证反序列化一致性。',
    interviewQuestion: '当你在类里重写了 `__eq__` 但没有重写 `__hash__` 时，这个类的实例还能放进 `set` 或当作 `dict` 的键吗？',
    source: SOURCES.PY_DOCS,
  },
  {
    id: 'PY-433', module: 'Python', topic: '面向对象', type: '单选题', difficulty: '进阶应用', studyDate: '12月23日',
    title: '__slots__ 减少海量对象内存占用的原理与代价',
    prompt: '若后台批处理需要一次性在内存中创建 100 万个轻量级 `StockRecord` 对象，定义 `__slots__ = ("sku", "qty")` 能够显著降低内存占用的原因是？',
    opts: [
      '把数据压缩成 ZIP 存放在内存里',
      '禁止为每个实例创建动态的 `__dict__` 哈希表，改为固定槽位数组存储指定属性',
      '自动把所有对象存到磁盘临时文件里',
      '让 Python 解释器跳过引用计数垃圾回收'
    ],
    answer: 'B',
    explanation: '常规实例默认都有一个独立的 `__dict__` 字典，哈希表本身有较大内存开销；定义 `__slots__` 后不再为实例生成 `__dict__`，属性存在紧凑的 C 指针槽位中，可节省大量内存并略微加速属性访问；代价是不能再动态添加未声明的新属性。',
    objective: '了解 __slots__ 对内存布局的影响及适用场景',
    scenario: '大批量导入或盘点几十万条库存流水记录时优化内存峰值。',
    interviewQuestion: '如果子类继承了定义了 `__slots__` 的父类，但子类自己没有定义 `__slots__`，会发生什么？',
    source: SOURCES.PY_DOCS,
  },
  {
    id: 'PY-434', module: 'Python', topic: '继承', type: '单选题', difficulty: '进阶应用', studyDate: '12月23日',
    title: 'MRO（方法解析顺序）与 C3 线性化查看方式',
    prompt: '在多重继承体系中，想要确认调用 `obj.save()` 时 Python 会按什么顺序在父类链中查找该方法，可以通过查看类的哪个属性或方法？',
    opts: ['obj.__dict__', 'ClassName.mro() 或 ClassName.__mro__', 'dir(obj)', 'ClassName.__bases__ 只看直接父类就够了'],
    answer: 'B',
    explanation: 'Python 3 使用 C3 线性化算法计算单一、确定、单调的方法解析顺序，`ClassName.mro()` 返回列表，`ClassName.__mro__` 返回元组。`super()` 正是沿着 MRO 列表的下一个类继续查找，而非单纯指向字面上的“第一个父类”。',
    objective: '知道如何使用 .mro() 排查多继承 / Mixin 方法调用链',
    scenario: '使用 `JsonPersistMixin` 和 `AuditLogMixin` 组合增强管理器能力时理清覆盖顺序。',
    interviewQuestion: '在多继承菱形结构中，为什么说 `super()` 并不一定指向当前类的直接父类，而是“MRO 中的下一个类”？',
    source: SOURCES.PY_DOCS,
  },
  {
    id: 'PY-435', module: 'Python', topic: '面向对象', type: '单选题', difficulty: '面试实战', studyDate: '12月23日',
    title: '上下文管理器协议（__enter__ 与 __exit__）自定义事务/锁',
    prompt: '若想为 `InventoryManager` 实现一个支持 `with manager.batch_update():` 的批量更新上下文（进入时挂起写盘、正常退出时统一 save_json、发生异常时不保存并回滚内存状态），该上下文对象必须实现哪对魔术方法？',
    opts: ['__init__ 和 __del__', '__enter__ 和 __exit__', '__iter__ 和 __next__', '__getattr__ 和 __setattr__'],
    answer: 'B',
    explanation: '`with` 语句依赖上下文管理器协议：`__enter__` 在进入代码块前执行，返回值赋给 `as` 后的变量；`__exit__(self, exc_type, exc_val, exc_tb)` 在离开块时必被调用——若 `exc_type is None` 说明无异常可提交保存，若有异常则回滚并按需返回 `False`（继续向外传播异常）。',
    objective: '掌握自定义上下文管理器封装资源获取/释放或事务提交/回滚',
    scenario: '实现批量入库原子操作：全部商品校验通过才落盘 `products.json`，任何一条报错整体回滚。',
    interviewQuestion: '如果 `__exit__` 方法显式返回 `True`，对 `with` 代码块内部抛出的异常会产生什么影响？（通常应该返回 True 还是 False/None？）',
    source: SOURCES.PY_DOCS,
  },

  // === 多选题 (6) ===
  {
    id: 'PY-436', module: 'Python', topic: '面向对象', type: '多选题', difficulty: '基础应用', studyDate: '12月23日',
    title: '实例方法、@classmethod 与 @staticmethod 的核心差异',
    prompt: '关于 Python 类中三种方法的说法，正确的有哪些？（多选）',
    opts: [
      '实例方法第一个参数约定为 self，可访问实例属性及类属性',
      '@classmethod 第一个参数约定为 cls，常用于定义 `from_dict` 等替代构造器或修改类级配置',
      '@staticmethod 不接收隐式 self 或 cls 参数，本质上是放在类命名空间下的普通工具函数',
      '@staticmethod 内部可以直接访问 `self.name` 读取实例状态'
    ],
    answer: ['A', 'B', 'C'],
    explanation: 'A/B/C 均准确描述了三种方法的参数绑定与职责定位；D 错误，静态方法既没有 `self` 也没有 `cls`，无法直接访问具体实例状态。',
    objective: '合理选用实例方法、类方法与静态方法构建清晰的类接口',
    scenario: '在 `Product` 类中分别设计实例方法 `to_dict()`、类方法 `from_dict()` 与静态校验方法 `is_valid_sku()`。',
    interviewQuestion: '既然 `@staticmethod` 和模块级函数很像，什么时候适合放进类里作为静态方法，什么时候直接写成模块顶层函数？',
    source: SOURCES.PY_DOCS,
  },
  {
    id: 'PY-437', module: 'Python', topic: 'property', type: '多选题', difficulty: '基础应用', studyDate: '12月23日',
    title: '@property 装饰器的典型工程应用场景',
    prompt: '在 `Inventory_Manager_test` 后端模型设计中，适合使用 `@property` 的场景包括？（多选）',
    opts: [
      '动态计算派生属性：如根据单价与库存计算 `total_value`（只读，不定义 setter）',
      '字段合法性拦截：在 `@price.setter` 中拒绝负数或非法价格赋值',
      '延迟加载/缓存初始化：首次访问 `p.detail` 时才计算或加载数据',
      '执行需要传入多个查询条件参数的搜索操作（如 `search(keyword, limit)`）'
    ],
    answer: ['A', 'B', 'C'],
    explanation: '`@property` 用于无参属性风格的读取/校验/只读派生值（A/B/C）；需要传入额外查询参数的操作（D）必须设计成普通方法而非属性，而且属性 getter 中也不宜隐藏耗时极大的网络/IO 阻塞以免违背调用方预期。',
    objective: '掌握 @property 的合适边界：派生值、校验与延迟计算，避免滥用',
    scenario: '在 `Order` 类用 `@property def total_amount(self)` 动态汇总订单行金额，防止冗余字段不同步。',
    interviewQuestion: '如果一个 `@property` 只定义了 getter 而没定义 setter，外部强行执行 `order.total_amount = 100` 会报什么异常？',
    source: SOURCES.PYNATIVE,
  },
  {
    id: 'PY-438', module: 'Python', topic: '面向对象', type: '多选题', difficulty: '进阶应用', studyDate: '12月23日',
    title: '属性查找顺序（实例属性 vs 类属性 vs @property 描述器）',
    prompt: '在 Python 中执行 `obj.x` 时，属性查找遵循哪些规则？（多选）',
    opts: [
      '如果类上存在同时实现了 `__get__` 和 `__set__` 的数据描述器（如 `@property` 即使只写 getter 也是数据描述器！），其优先级高于 `obj.__dict__`',
      '普通类属性（非数据描述器）与普通方法会被同名实例属性 `obj.__dict__["x"]` 覆盖',
      '若类里定义了 `__getattr__`，只有当正常查找路径找不到该属性时才会被兜底调用',
      '实例查找不到属性时永远直接去全局作用域 globals() 查找'
    ],
    answer: ['A', 'B', 'C'],
    explanation: 'Python 属性解析优先级为：数据描述器（`property` 在类上始终实现了 `__get__`/`__set__`/`__delete__`）> 实例 `__dict__` > 非数据描述器（普通方法等）与类属性 > 父类 MRO > `__getattr__`。不会退回模块 `globals()`（D 错）。',
    objective: '理解属性查找链与数据描述器对实例字典的优先拦截权',
    scenario: '解释为什么不能通过在 `__dict__` 里直接塞同名 key 来绕过 `@property` 的校验逻辑。',
    interviewQuestion: '`__getattr__` 和 `__getattribute__` 有什么巨大区别？编写 `__getattribute__` 时最容易踩什么无限递归坑？',
    source: SOURCES.PY_DOCS,
  },
  {
    id: 'PY-439', module: 'Python', topic: '继承', type: '多选题', difficulty: '基础应用', studyDate: '12月23日',
    title: '抽象基类 abc.ABC 在约束管理器接口中的作用',
    prompt: '如果希望把存储层抽象为 `class BaseRepository(ABC):` 并强制所有子类（如 `JsonRepository`、`MemoryRepository`）必须实现 `load()` 和 `save()`，使用 `abc` 模块能带来哪些收益？（多选）',
    opts: [
      '用 `@abstractmethod` 装饰的方法若子类未实现，则在实例化子类 `JsonRepository()` 时立即抛出 `TypeError` 暴露遗漏',
      '明确定义接口契约，方便类型检查工具（mypy/Pyright）与团队协作',
      '结合多态让业务层 `ProductManager` 无需关心底层到底是 JSON 文件还是内存测试替身',
      '能让未实现抽象方法的类在 `import` 定义阶段就直接禁止代码加载'
    ],
    answer: ['A', 'B', 'C'],
    explanation: '`abc.ABC` + `@abstractmethod` 在**尝试实例化**未完全实现抽象方法的子类时抛出 `TypeError`（不是在 `import`/定义类阶段，因为继承链上中间再加一层抽象基类是合法的，故 D 错）。这非常适合为测试与未来数据库迁移预留清晰存储接口！',
    objective: '学会用 abc.ABC 抽象仓库接口，为从 JSON 迁移到 SQL/FastAPI 做好解耦铺垫',
    scenario: '抽象 `BaseStorage` 接口，让 `tests/` 下轻松切换为内存存储进行极速单测。',
    interviewQuestion: 'Python 推崇鸭子类型（Duck Typing），除了运行时 `abc.ABC`，还有哪一种仅做静态类型约束、不需要继承基类的结构化子类型工具？（提示：`typing.Protocol`）',
    source: SOURCES.PY_DOCS,
  },
  {
    id: 'PY-440', module: 'Python', topic: '面向对象', type: '多选题', difficulty: '入门', studyDate: '12月23日',
    title: '面向对象设计中常见的“反模式”警告信号',
    prompt: '在重构 `Inventory_Manager_test` 代码结构时，出现哪些现象说明面向对象设计需要改进？（多选）',
    opts: [
      'God Class：一个 `Manager` 类长达上千行，既管控制台打印菜单，又管文件加密、订单折扣、库存校验',
      '贫血/冗余 getter-setter 滥用：毫无校验逻辑地给每个字段手写 Java 式的 `get_name()` / `set_name()` 而不直接用属性或 `@property`',
      '在 `__init__` 里直接执行复杂的网络请求或直接启动死循环菜单导致无法被单元测试单独导入实例化',
      '按单一职责拆分为 `Product` 模型、`FileHandler` 存储工具与 `ProductManager` 业务协调层'
    ],
    answer: ['A', 'B', 'C'],
    explanation: 'A（上帝类）、B（非 Pythonic 的样板 getter/setter）、C（构造函数副作用过重导致难以测试）都是典型反模式；D 则是清晰合理的分层职责划分。',
    objective: '识别并发出代码坏味道重构信号，写出符合 Python 风格的面向对象结构',
    scenario: '审视当前项目目录 `main.py`、`managers/`、`utils/` 之间的职责边界。',
    interviewQuestion: '为什么把 `input()` 和 `print()` 交互逻辑留在 `main.py` 里，而不是塞进 `ProductManager.add_product()` 内部？',
    source: SOURCES.EXERCISM,
  },
  {
    id: 'PY-441', module: 'Python', topic: '面向对象', type: '多选题', difficulty: '进阶应用', studyDate: '12月23日',
    title: 'Python 鸭子类型（Duck Typing）与常见协议方法',
    prompt: '让自定义的 `InventoryCatalog` 类像内置容器一样支持 `len(catalog)`、`for p in catalog:` 以及 `"P001" in catalog` 语法，分别对应实现哪些魔术方法？（多选）',
    opts: [
      '`__len__` 支持 `len(catalog)` 与隐式布尔判断',
      '`__iter__` 支持 `for p in catalog:` 迭代遍历',
      '`__contains__` 支持 `"P001" in catalog` 成员检查',
      '`__sizeof__` 决定 `len(catalog)` 的返回值'
    ],
    answer: ['A', 'B', 'C'],
    explanation: '`len()` 调 `__len__`，迭代调 `__iter__`，`in` 运算符优先调 `__contains__`（没有时才退回遍历 `__iter__`）。`__sizeof__` 返回的是对象占用内存字节数而非元素数量（D 错）。',
    objective: '通过实现 Python 数据模型魔术方法让业务容器符合标准容器协议',
    scenario: '让库存目录类自然融入 `len()`、`in` 和 `for` 迭代语法中。',
    interviewQuestion: '如果一个自定义类实现了 `__len__` 返回 0，但没实现 `__bool__`，那么 `if catalog:` 会判定为 True 还是 False？',
    source: SOURCES.PY_DOCS,
  },

  // === 判断题 (6) ===
  {
    id: 'PY-442', module: 'Python', topic: '面向对象', type: '判断题', difficulty: '入门', studyDate: '12月23日',
    title: '实例方法名 self 是否是 Python 语法关键字',
    prompt: '判断：在 Python 中，`self` 是内置语法关键字，如果把类方法的第一个参数改写成 `this`，解释器会直接报 `SyntaxError`。',
    opts: ['正确', '错误', '仅在 Python 3.12+ 报错', '仅在定义 @property 时报错'],
    answer: 'B',
    explanation: '错误。`self` 并非关键字，只是 PEP 8 强烈统一的行业约定。改写成 `this` 虽然语法能运行，但会让所有阅读你代码的人感到困惑并被 linter 警告，因此务必坚持使用 `self`。',
    objective: '区分 Python 语法约束与 PEP 8 强工程规范',
    scenario: '避免受 Java/JS 习惯影响在 Python 类里使用 `this`。',
    interviewQuestion: '既然语法允许把 `self` 换成别的名字，为什么 Python 团队和面试官都非常反感把 `self` 改成 `this`？',
    source: SOURCES.PY_DOCS,
  },
  {
    id: 'PY-443', module: 'Python', topic: '类属性与实例属性', type: '判断题', difficulty: '基础应用', studyDate: '12月23日',
    title: '通过实例赋值与通过类赋值对类属性的影响',
    prompt: '判断：若类定义了类属性 `Product.discount = 1.0`，随后对实例执行 `p1.discount = 0.8`，这只会在 `p1.__dict__` 中创建或修改实例属性，而不会修改 `Product.discount` 以及其他实例 `p2.discount` 的值。',
    opts: ['正确', '错误', '仅在 discount 是列表时正确', '会导致 AttributeError'],
    answer: 'A',
    explanation: '正确。普通赋值 `p1.attr = val` 永远作用于实例自身的命名空间（数据描述器除外），不会回写类属性；只有 `Product.discount = 0.8` 才会修改类属性本身。',
    objective: '分清实例属性遮蔽（shadowing）与直接修改类属性的边界',
    scenario: '在统计全店默认折扣与单品特价折扣时避免误改全局配置。',
    interviewQuestion: '如果我在 `p1` 上执行了 `p1.discount = 0.8` 后，又想让 `p1` 恢复使用类属性默认值，该用什么语句？（`del p1.discount`）',
    source: SOURCES.PYNATIVE,
  },
  {
    id: 'PY-444', module: 'Python', topic: 'property', type: '判断题', difficulty: '基础应用', studyDate: '12月23日',
    title: '只读 @property 的修改保护',
    prompt: '判断：如果类里只用 `@property` 定义了 `def total_value(self):` 而没有定义 `@total_value.setter`，那么外部代码尝试执行 `p.total_value = 500` 时会抛出 `AttributeError`。',
    opts: ['正确', '错误', '会静默忽略赋值', '会自动覆盖成普通实例属性'],
    answer: 'A',
    explanation: '正确。`@property` 创建的是数据描述器（即使只传了 `fget` 没传 `fset`），赋值时仍由描述器拦截并因为 `fset is None` 而抛出 `AttributeError: property ... has no setter`（Python 3.11+ 文案）。',
    objective: '利用只读 @property 保护派生金额等字段不被外部篡改',
    scenario: '防止外部直接给 `Order.total_amount` 强行赋一个与明细总和不符的假金额。',
    interviewQuestion: '为什么只定义 getter 的 `@property` 依然能拦住 `p.__dict__` 覆盖，而不是像普通方法一样被直接覆盖？',
    source: SOURCES.PY_DOCS,
  },
  {
    id: 'PY-445', module: 'Python', topic: '继承', type: '判断题', difficulty: '基础应用', studyDate: '12月23日',
    title: '重写（Override）父类方法后是否必须调用 super()',
    prompt: '判断：子类重写父类的某个方法（如 `save()`）时，并不强制必须调用 `super().save()`——只有当确实需要保留并扩展父类原有逻辑时才调用 `super()`，如果打算完全替换父类行为则可以不调用。',
    opts: ['正确', '错误', '语法强制每个重写方法第一行必须写 super()', '不写 super() 无法通过编译'],
    answer: 'A',
    explanation: '正确。根据业务语义决定：对于 `__init__` 绝大多数情况都需要调用 `super().__init__()` 以免漏掉父类属性；对于普通行为方法（如不同促销策略的 `calculate_discount()`），完全替换时无需调用 `super()`。',
    objective: '根据多态语义灵活决定扩展父类还是完全重写父类行为',
    scenario: '在 VIP 订单与普通订单子类中分别实现差异化运费或折扣计算。',
    interviewQuestion: '如果忘记在子类的 `__init__` 中调用 `super().__init__()`，最常见会报什么错？',
    source: SOURCES.PY_DOCS,
  },
  {
    id: 'PY-446', module: 'Python', topic: '面向对象', type: '判断题', difficulty: '入门', studyDate: '12月23日',
    title: 'Python 支持运行期向对象动态绑定属性，但通常不推荐随意这么做',
    prompt: '判断：普通 Python 自定义类的实例（未定义 `__slots__`）在 `__init__` 之外的业务函数里也能随时通过 `p.temp_flag = True` 新增属性，但在工程上建议把所有属性都在 `__init__` 中明确声明，以保证对象结构清晰和静态检查友好。',
    opts: ['正确', '错误', 'Python 类实例一旦创建就不能加任何新属性', '只能在 @classmethod 中加新属性'],
    answer: 'A',
    explanation: '正确。动态实例属性虽然灵活，但如果在各处条件分支零散添加属性，极易导致“有的实例有该字段、有的实例没有从而报 AttributeError”的隐蔽 bug。',
    objective: '养成在 __init__ 中完整声明所有实例属性（可用 None 占位）的工程习惯',
    scenario: '确保任意 `Product` 实例序列化时字段集合始终完整一致。',
    interviewQuestion: '有哪些内置手段可以在类层面禁止外部随意往实例上塞未定义的脏属性？（提示：`__slots__` 或定制 `__setattr__`）',
    source: SOURCES.EXERCISM,
  },
  {
    id: 'PY-447', module: 'Python', topic: '面向对象', type: '判断题', difficulty: '进阶应用', studyDate: '12月23日',
    title: '方法内部忘记写括号调用时的常见隐蔽问题',
    prompt: '判断：执行 `if product.is_in_stock:`（漏写了调用括号 `()`）时，在 Python 中不会报错，而且由于 bound method 对象的布尔值永远为 `True`，会导致即使库存为 0 也错误地走进 `if` 分支！',
    opts: ['正确', '错误', '漏写括号会直接报 SyntaxError', '方法对象的布尔值永远为 False'],
    answer: 'A',
    explanation: '正确。方法本身也是一个对象，未加 `()` 只是取得了方法对象引用而非执行它，而方法对象 `bool(...)` 恒为 `True`，是极具迷惑性的经典坑（有时用 `@property` 反而能避免这类调用漏括号错误）。',
    objective: '警惕将无参谓词方法当属性漏写括号引发的逻辑静默失效',
    scenario: '判断 `if p.is_available:` 却忘记加 `()` 导致缺货商品被放行下单。',
    interviewQuestion: '对于没有参数且纯读取状态的判断（如 `is_in_stock`），设计成 `@property` 还是无参方法更好？各自有什么惯例？',
    source: SOURCES.PYNATIVE,
  },

  // === 填空题 (6) ===
  {
    id: 'PY-448', module: 'Python', topic: 'property', type: '填空题', difficulty: '基础应用', studyDate: '12月23日',
    title: '补全 @property 的 setter 装饰器语法',
    prompt: '在 `Product` 类中已定义 `@property def price(self): return self._price`。现在要为 `price` 添加赋正数校验，横线处应填写的装饰器是 `________`：\n```\n@________\ndef price(self, value: float):\n    if value <= 0:\n        raise ValueError("价格必须大于0")\n    self._price = value\n```',
    answer: 'price.setter',
    acceptableAnswers: ['@price.setter', 'price.setter'],
    explanation: '由 `@property` 装饰的属性对象自带 `.setter`（以及 `.deleter`）方法作为装饰器，写法固定为 `@属性名.setter`。',
    objective: '准确书写 @property 的 setter 装饰器语法',
    scenario: '在模型类属性赋值入口统一拦截非法价格与库存。',
    interviewQuestion: '如果我想在 `del p.price` 时做自定义处理或禁止删除，应该用哪个装饰器？',
    source: SOURCES.PY_DOCS,
  },
  {
    id: 'PY-449', module: 'Python', topic: '继承', type: '填空题', difficulty: '入门', studyDate: '12月23日',
    title: '使用 super() 调用父类初始化方法',
    prompt: '子类 `WarehouseProduct` 继承自 `Product`，要在自身 `__init__(self, sku, name, aisle)` 中委托父类先初始化 `sku` 和 `name`，横线处应填写：`________.__init__(sku, name)`（请写出完整调用对象表达式）。',
    answer: 'super()',
    acceptableAnswers: ['super()'],
    explanation: '在 Python 3 中无需像 Python 2 那样写 `super(WarehouseProduct, self)`，直接调用无参 `super().__init__(...)` 即可，且不需要再手动传 `self`。',
    objective: '熟练使用 Python 3 简洁的 super() 语法',
    scenario: '在仓库分区商品子类初始化时复用父类构造函数。',
    interviewQuestion: '为什么 Python 3 可以直接写无参 `super()`？它编译器在背后做了什么魔术变量注入（`__class__`）？',
    source: SOURCES.PY_DOCS,
  },
  {
    id: 'PY-450', module: 'Python', topic: '面向对象', type: '填空题', difficulty: '基础应用', studyDate: '12月23日',
    title: '查看对象所有实例属性的魔术字典',
    prompt: '要以字典形式直接查看某 `Product` 实例 `p` 当前身上存储的所有实例属性及其值（比如做轻量调试或序列化辅助），可以访问内置特殊属性 `p.________`。',
    answer: '__dict__',
    acceptableAnswers: ['__dict__', 'vars(p)'],
    explanation: '除定义了 `__slots__` 的对象外，每个实例都用 `__dict__` 字典存放自身属性，内置函数 `vars(p)` 等价于 `p.__dict__`。',
    objective: '利用 __dict__ / vars() 检查对象实际绑定的实例属性以排查类属性混淆',
    scenario: '调试为什么修改类属性后某一个实例的值没跟着变——打印 `p.__dict__` 发现它有同名实例属性遮蔽了类属性。',
    interviewQuestion: '如果类里使用了 `@property` 存为 `_price`，直接序列化 `p.__dict__` 会包含 `_price` 还是 `price`？为什么生产级代码还是更推荐手写 `to_dict()`？',
    source: SOURCES.PY_DOCS,
  },
  {
    id: 'PY-451', module: 'Python', topic: '面向对象', type: '填空题', difficulty: '基础应用', studyDate: '12月23日',
    title: '支持 + 或 += 运算符或者支持 len() 的协议名',
    prompt: '在设计 `Order` 类时，为了让内置函数 `len(order)` 直接返回订单包含的商品条目数量，需要在类里实现魔术方法 `def ________(self) -> int:`。',
    answer: '__len__',
    acceptableAnswers: ['__len__'],
    explanation: '内置函数 `len(obj)` 会调用对象所属类的 `__len__(self)` 方法，并校验返回值必须是非负整数（否则抛出 `TypeError` 或 `ValueError`）。',
    objective: '记住 Python 常用协议方法名，让领域对象自然适配内置函数',
    scenario: '实现 `len(order)` 与 `len(inventory)` 返回商品种类数或订单项数。',
    interviewQuestion: '如果 `__len__` 返回了一个负数比如 `-1`，调用 `len(order)` 时 Python 会怎么处理？',
    source: SOURCES.PY_DOCS,
  },
  {
    id: 'PY-452', module: 'Python', topic: '面向对象', type: '填空题', difficulty: '进阶应用', studyDate: '12月23日',
    title: '通过 @dataclass 为可变列表字段提供安全默认值',
    prompt: '在 `@dataclass` 定义的 `Order` 类中，若想让每个新建订单的 `items` 默认都是独立空列表，应从 `dataclasses` 导入 `field` 并写成：`items: list[dict] = field(________=list)`。',
    answer: 'default_factory',
    acceptableAnswers: ['default_factory'],
    explanation: '`default_factory` 接收一个零参可调用对象（如 `list`、`dict` 或自定义工厂函数），在每次实例化新对象时重新调用生成全新容器，避免跨实例共享同一列表。',
    objective: '掌握 @dataclass 中 field(default_factory=...) 的规范写法',
    scenario: '用 dataclass 定义含 `items: list` 的 `Order` 实体。',
    interviewQuestion: '如果直接写成 `items: list = []`，`@dataclass` 装饰器在类定义时就会抛出什么错误？',
    source: SOURCES.PY_DOCS,
  },
  {
    id: 'PY-453', module: 'Python', topic: '继承', type: '填空题', difficulty: '基础应用', studyDate: '12月23日',
    title: '用 issubclass 判断类之间的继承关系',
    prompt: '要判断类 `ProductNotFoundError` 是否直接或间接继承自自定义基类异常 `InventoryError`，应调用内置函数 `________(ProductNotFoundError, InventoryError)`。',
    answer: 'issubclass',
    acceptableAnswers: ['issubclass'],
    explanation: '`isinstance(obj, Class)` 检查**实例**与类的关系，而 `issubclass(SubClass, BaseClass)` 检查**两个类**之间的继承关系（注意任何类都是自身的子类，即 `issubclass(A, A) == True`）。',
    objective: '区分 isinstance（实例-类）与 issubclass（类-类）',
    scenario: '在插件加载或动态异常处理校验中验证异常类继承层次。',
    interviewQuestion: '`issubclass(int, object)` 和 `isinstance(int, object)` 分别返回什么？为什么？',
    source: SOURCES.PY_DOCS,
  },

  // === 代码阅读题 (9) ===
  {
    id: 'PY-454', module: 'Python', topic: '类属性与实例属性', type: '代码阅读题', difficulty: '基础应用', studyDate: '12月23日',
    title: '类属性计数器与实例属性遮蔽陷阱',
    prompt: '阅读下面代码，运行后的输出结果是什么？\n```python\nclass Product:\n    count = 0\n    def __init__(self, sku):\n        self.sku = sku\n        self.count += 1\n\np1 = Product("P1")\np2 = Product("P2")\nprint(Product.count, p1.count, p2.count)\n```',
    opts: ['2 2 2', '0 1 1', '2 1 1', '报错 UnboundLocalError'],
    answer: 'B',
    explanation: '`self.count += 1` 等价于 `self.count = self.count + 1`：右侧读取时 `self` 还没有 `count` 实例属性，因此从类属性 `Product.count` 读到 `0` 加 1 得到 `1`；随后左侧赋值在 `p1` 和 `p2` 各自身上创建了实例属性 `count=1`！而 `Product.count` 自始至终都是 `0`。想统计创建总数必须写 `Product.count += 1` 或 `cls.count += 1`。',
    objective: '看穿 `self.class_attr += 1` 导致的实例遮蔽与类计数器失灵问题',
    scenario: '统计当前系统已创建的订单编号流水或实例数量时写错 `self.next_id += 1`。',
    interviewQuestion: '为什么类级计数器通常建议用 `type(self).count += 1` 或专门在 `@classmethod` 中修改？',
    source: SOURCES.PYNATIVE,
  },
  {
    id: 'PY-455', module: 'Python', topic: 'property', type: '代码阅读题', difficulty: '进阶应用', studyDate: '12月23日',
    title: '@property setter 中误用属性名引发无限递归',
    prompt: '阅读下面代码，执行 `p = Product(100)` 时会发生什么？\n```python\nclass Product:\n    def __init__(self, price):\n        self.price = price\n\n    @property\n    def price(self):\n        return self._price\n\n    @price.setter\n    def price(self, value):\n        if value < 0:\n            raise ValueError("invalid")\n        self.price = value\n```',
    opts: [
      '正常运行，p.price 等于 100',
      '抛出 AttributeError: no attribute _price',
      '在 `self.price = value` 处触发自身 setter 无限调用，最终抛出 RecursionError',
      '只执行一次就退出'
    ],
    answer: 'C',
    explanation: '在 `__init__` 里写 `self.price = price` 会触发 `@price.setter`（这是好做法，能复用校验）；但 setter 最后一行又写了 `self.price = value` 而不是操作底层私有字段 `self._price = value`，导致 setter 反复调用自己直到栈溢出报错 `RecursionError`！',
    objective: '熟练排查 @property setter 内外属性名混淆引起的 RecursionError',
    scenario: '编写模型属性校验逻辑时避免无限递归崩溃。',
    interviewQuestion: '在 `__init__` 中应该写 `self.price = price`（走 setter 校验）还是直接写 `self._price = price`（绕过校验）？为什么推荐前者？',
    source: SOURCES.PYNATIVE,
  },
  {
    id: 'PY-456', module: 'Python', topic: '继承', type: '代码阅读题', difficulty: '进阶应用', studyDate: '12月23日',
    title: '多继承菱形结构与 super() 的 MRO 执行顺序',
    prompt: '阅读下面多继承代码，实例化 `D()` 时依次打印的字符顺序是？\n```python\nclass A:\n    def __init__(self): print("A", end="")\nclass B(A):\n    def __init__(self): super().__init__(); print("B", end="")\nclass C(A):\n    def __init__(self): super().__init__(); print("C", end="")\nclass D(B, C):\n    def __init__(self): super().__init__(); print("D", end="")\n\nD()\n```',
    opts: ['ABCD', 'ACBD', 'ABACD', 'DCBA'],
    answer: 'B',
    explanation: '`D` 的 MRO 为 `[D, B, C, A, object]`。调用链入栈顺序：`D -> B -> C -> A`；打印在 `super().__init__()` 之后执行，因此出栈回溯顺序打印：先 `A`，回到 `C` 打印 `C`，回到 `B` 打印 `B`，最后回到 `D` 打印 `D`，输出 `ACBD`，且 `A` 只初始化一次！',
    objective: '追踪 MRO 线性链路与 super() 递归调用栈执行顺序',
    scenario: '理解组合多个功能 Mixin 时的初始化顺序和去重效果。',
    interviewQuestion: '如果 `C` 的 `__init__` 里没有写 `super().__init__()`，那么 `D()` 会打印出什么？',
    source: SOURCES.PY_DOCS,
  },
  {
    id: 'PY-457', module: 'Python', topic: '面向对象', type: '代码阅读题', difficulty: '基础应用', studyDate: '12月23日',
    title: '__str__、__repr__ 与 f-string/!r 格式化输出',
    prompt: '阅读下面代码，打印出的内容是什么？\n```python\nclass Item:\n    def __init__(self, sku):\n        self.sku = sku\n    def __str__(self):\n        return f"商品:{self.sku}"\n    def __repr__(self):\n        return f"Item({self.sku!r})"\n\nit = Item("P1")\nprint(f"{it} | {it!r}")\n```',
    opts: [
      '商品:P1 | Item(\'P1\')',
      'Item(\'P1\') | 商品:P1',
      '商品:P1 | Item(P1)',
      '商品:P1 | 商品:P1'
    ],
    answer: 'A',
    explanation: 'f-string 中 `{it}` 默认走 `__str__` 得到 `"商品:P1"`；`{it!r}` 强制转换标志调用 `repr(it)`（即 `__repr__`），且内部的 `{self.sku!r}` 给字符串加上了单引号，最终输出 `商品:P1 | Item(\'P1\')`。',
    objective: '掌握 __str__ / __repr__ 配合 f-string !r 调试输出技巧',
    scenario: '在后端异常消息和调试日志中输出无歧义带引号字段值（区分 `"123"` 和 `123` 或带空格字符串）。',
    interviewQuestion: '为什么写 `__repr__` 时推荐使用 `{self.sku!r}` 而不是 `{self.sku}`？',
    source: SOURCES.PY_DOCS,
  },
  {
    id: 'PY-458', module: 'Python', topic: '面向对象', type: '代码阅读题', difficulty: '基础应用', studyDate: '12月23日',
    title: '带默认值参数的可变对象叠加实例化（对比 __init__）',
    prompt: '观察下面类代码，运行输出结果是什么？\n```python\nclass Cart:\n    def __init__(self, items=[]):\n        self.items = items\n\nc1 = Cart()\nc1.items.append("键盘")\nc2 = Cart()\nprint(c2.items)\n```',
    opts: ['[]', "['键盘']", '报错 TypeError', 'None'],
    answer: 'B',
    explanation: '即使放在 `__init__` 里，只要形参使用了可变默认参数 `items=[]`，这个列表就在定义 `def __init__` 时仅创建一次并在每次未传参实例化时复用！正确写法永远是 `items=None`，方法内写 `self.items = list(items) if items is not None else []`。',
    objective: '识别并消灭构造函数中的可变默认参数隐患',
    scenario: '给 `Order` 或 `Cart` 构造函数传可选 `items` 列表参数时防止订单相互污染。',
    interviewQuestion: '为什么我写成 `self.items = list(items) if items is not None else []` 还比 `self.items = items or []` 更好？（提示：外层传空列表引用隔离与显式意图）',
    source: SOURCES.PYNATIVE,
  },
  {
    id: 'PY-459', module: 'Python', topic: '继承', type: '代码阅读题', difficulty: '基础应用', studyDate: '12月23日',
    title: '父类方法内部调用 self.method() 触发子类多态分派',
    prompt: '阅读下面代码，调用 `vip.checkout(100)` 的结果是？\n```python\nclass OrderPricer:\n    def discount_rate(self):\n        return 1.0\n    def checkout(self, amount):\n        return round(amount * self.discount_rate(), 2)\n\nclass VipOrderPricer(OrderPricer):\n    def discount_rate(self):\n        return 0.85\n\nvip = VipOrderPricer()\nprint(vip.checkout(100))\n```',
    opts: ['100.0', '85.0', '报错 AttributeError', '100'],
    answer: 'B',
    explanation: '`vip` 没有重写 `checkout`，因此沿继承链找到 `OrderPricer.checkout` 执行；但该方法体内部是通过 `self.discount_rate()` 调用的，而此时的 `self` 是 `VipOrderPricer` 实例，动态分派（多态）命中了子类的 `0.85`，输出 `85.0`。这就是经典的模板方法模式！',
    objective: '理解动态绑定多态在模板方法模式中的自然运作',
    scenario: '复用统一结账流程骨架，仅在子类覆盖折扣或税率钩子。',
    interviewQuestion: '如果 `OrderPricer` 想防止子类不小心覆盖某个内部辅助钩子名，可以用双下划线 `self.__helper()` 吗？为什么？',
    source: SOURCES.EXERCISM,
  },
  {
    id: 'PY-460', module: 'Python', topic: '面向对象', type: '代码阅读题', difficulty: '进阶应用', studyDate: '12月23日',
    title: '重写 __eq__ 忘记处理异构类型导致 AttributeError',
    prompt: '阅读下面代码，执行 `Product("P1") == "P1"` 会发生什么？\n```python\nclass Product:\n    def __init__(self, sku):\n        self.sku = sku\n    def __eq__(self, other):\n        return self.sku == other.sku\n\nprint(Product("P1") == "P1")\n```',
    opts: [
      '输出 False',
      '输出 True',
      '抛出 AttributeError: \'str\' object has no attribute \'sku\'',
      '抛出 TypeError'
    ],
    answer: 'C',
    explanation: '当 `other` 是字符串 `"P1"` 时直接访问 `other.sku` 会直接崩溃！规范的 `__eq__` 开头必须检查 `if not isinstance(other, Product): return NotImplemented`（返回 `NotImplemented` 后 Python 解释器会继续尝试 `other.__eq__` 并在均不支持时优雅返回 `False`）。',
    objective: '编写健壮且符合 Python 数据模型协议的 __eq__ 方法',
    scenario: '在列表中混有其他对象或比较 `product == None` 时不会触发 `AttributeError` 崩溃。',
    interviewQuestion: '在 `__eq__` 里遇到非同类对象时，直接 `return False` 和 `return NotImplemented` 有什么细微但重要的区别？',
    source: SOURCES.PY_DOCS,
  },
  {
    id: 'PY-461', module: 'Python', topic: '面向对象', type: '代码阅读题', difficulty: '基础应用', studyDate: '12月23日',
    title: '@classmethod 在子类继承下的多态构造行为',
    prompt: '阅读下面代码，打印输出的结果是什么？\n```python\nclass BaseItem:\n    def __init__(self, sku):\n        self.sku = sku\n    @classmethod\n    def from_sku(cls, sku):\n        return cls(sku.strip().upper())\n\nclass DigitalItem(BaseItem):\n    pass\n\nobj = DigitalItem.from_sku(" d01 ")\nprint(type(obj).__name__, obj.sku)\n```',
    opts: ['BaseItem D01', 'DigitalItem D01', 'DigitalItem  d01 ', '报错 TypeError'],
    answer: 'B',
    explanation: '通过 `DigitalItem.from_sku(...)` 调用 `@classmethod` 时，自动传入的 `cls` 是 `DigitalItem` 本身！因此 `cls(...)` 创建并返回的是 `DigitalItem` 实例，且参数经历了去空格和大写清洗，打印 `DigitalItem D01`。',
    objective: '看懂 @classmethod 工厂方法如何自动适配子类返回类型',
    scenario: '父类写好统一的 `from_dict` 反序列化入口，子类自动继承复用。',
    interviewQuestion: '如果在 `BaseItem.from_sku` 中改用 `@staticmethod` 并写死 `return BaseItem(...)`，那 `type(obj).__name__` 会变成什么？',
    source: SOURCES.PY_DOCS,
  },
  {
    id: 'PY-462', module: 'Python', topic: '面向对象', type: '代码阅读题', difficulty: '进阶应用', studyDate: '12月23日',
    title: '自定义 __bool__ 控制业务对象真假判断',
    prompt: '阅读下面代码，输出结果是什么？\n```python\nclass StockBatch:\n    def __init__(self, sku, qty):\n        self.sku = sku\n        self.qty = qty\n    def __bool__(self):\n        return self.qty > 0\n\nb1 = StockBatch("P1", 0)\nb2 = StockBatch("P2", 5)\nprint(bool(b1), bool(b2), "有货" if b1 else "无货")\n```',
    opts: [
      'True True 有货',
      'False True 无货',
      'False False 无货',
      '报错 TypeError'
    ],
    answer: 'B',
    explanation: '实现 `__bool__`（必须返回 `bool`）后，真值测试与 `if obj:` 判断会直接调用该方法；因此 `qty=0` 的批次判定为 `False`（无货），`qty=5` 判定为 `True`。',
    objective: '掌握 __bool__ 魔术方法（以及若无 __bool__ 则回退 __len__ 的规则）',
    scenario: '简洁表达库存批次或购物车是否有效可用。',
    interviewQuestion: '如果一个类同时定义了 `__bool__` 和 `__len__`，执行 `if obj:` 时会优先调用哪一个？',
    source: SOURCES.PY_DOCS,
  },

  // === 编程题 (9) ===
  {
    id: 'PY-463', module: 'Python', topic: '面向对象', type: '编程题', difficulty: '入门', studyDate: '12月23日',
    title: '编写 Product 领域模型类（含校验、to_dict 与 from_dict）',
    prompt: '请设计 `Product` 类，封装属性 `sku`（非空去除首尾空格转大写）、`name`（非空字符串）、`price`（大于 0 的浮点数）与 `stock`（非负整数）。实现 `to_dict()`、`from_dict(cls, data)` 和 `__repr__`。',
    answer: '见参考代码与验收标准',
    explanation: '使用 `@property` 保护 `price` 和 `stock` 不变量；`from_dict` 用 `@classmethod` 从 JSON 字典安全还原实例；`to_dict` 返回可被 `json.dump` 直接序列化的纯字典。',
    objective: '将 Inventory_Manager_test 零散的字典商品升级为带边界校验的领域模型类',
    scenario: '在 `Inventory_Manager_test` 中统一商品创建、序列化与校验规则。',
    referenceCode: `class Product:
    def __init__(self, sku: str, name: str, price: float, stock: int = 0) -> None:
        cleaned_sku = sku.strip().upper() if isinstance(sku, str) else ""
        if not cleaned_sku:
            raise ValueError("sku 不能为空")
        cleaned_name = name.strip() if isinstance(name, str) else ""
        if not cleaned_name:
            raise ValueError("name 不能为空")
        self.sku = cleaned_sku
        self.name = cleaned_name
        self.price = price
        self.stock = stock

    @property
    def price(self) -> float:
        return self._price

    @price.setter
    def price(self, value: float) -> None:
        if isinstance(value, bool) or not isinstance(value, (int, float)) or value <= 0:
            raise ValueError("price 必须为大于 0 的数值")
        self._price = round(float(value), 2)

    @property
    def stock(self) -> int:
        return self._stock

    @stock.setter
    def stock(self, value: int) -> None:
        if isinstance(value, bool) or not isinstance(value, int) or value < 0:
            raise ValueError("stock 必须为非负整数")
        self._stock = value

    def to_dict(self) -> dict:
        return {"sku": self.sku, "name": self.name, "price": self._price, "stock": self._stock}

    @classmethod
    def from_dict(cls, data: dict) -> "Product":
        return cls(sku=data["sku"], name=data["name"], price=data["price"], stock=data.get("stock", 0))

    def __repr__(self) -> str:
        return f"Product(sku={self.sku!r}, name={self.name!r}, price={self._price}, stock={self._stock})"`,
    interviewQuestion: '为什么在 setter 里检查了 `isinstance(value, bool)`？如果不检查会发生什么问题？',
    source: SOURCES.EXERCISM,
    codingSpec: {
      inputReq: '初始化参数 (sku, name, price, stock=0) 或 dict 字典',
      outputReq: '合法初始化实例，to_dict() 输出标准字典，非法价格/库存/空SKU 抛出 ValueError',
      constraints: 'price > 0 且非 bool；stock >= 0 的 int 且非 bool',
      example: 'p = Product(" p001 ", "鼠标", 99.9, 10); p.to_dict() -> {"sku":"P001","name":"鼠标","price":99.9,"stock":10}',
      testCases: [
        { input: 'Product(" p1 ", "键盘", 199, 5).sku', expected: '"P1"' },
        { input: 'Product("P1", "键盘", -10, 5)', expected: '抛出 ValueError' },
        { input: 'Product("P1", "键盘", 10, True)', expected: '抛出 ValueError' }
      ],
      acceptanceCriteria: [
        '通过 @property 阻止 p.stock = -1 绕过校验',
        'from_dict(p.to_dict()).to_dict() == p.to_dict()',
        '清晰实现了 __repr__'
      ],
      approach: '在 __init__ 内部通过 self.price = price 和 self.stock = stock 直接复用 setter 校验，避免初始化与后续修改逻辑重复两份。'
    }
  },
  {
    id: 'PY-464', module: 'Python', topic: 'property', type: '编程题', difficulty: '基础应用', studyDate: '12月23日',
    title: '实现 OrderItem 与 Order 类的动态计算属性 total_amount',
    prompt: '编写 `OrderItem(sku, unit_price, quantity)` 与 `Order(order_id)` 类。`Order` 内部保存 `items` 列表（不可共享类属性），提供 `add_item(item)`（同 SKU 合并数量）和只读 `@property def total_amount(self) -> float` 计算订单总金额。',
    answer: '见参考代码与验收标准',
    explanation: '将订单总金额设为只读 `@property` 实时汇总计算（或基于明细汇总四舍五入），从根源消除“修改明细后忘记同步 total_amount 字段”的数据不一致问题。',
    objective: '运用 @property 派生计算属性保持聚合根状态一致性',
    scenario: '在 `managers/order_manager.py` 中安全管理订单条目与金额汇总。',
    referenceCode: `class OrderItem:
    def __init__(self, sku: str, unit_price: float, quantity: int) -> None:
        if quantity <= 0:
            raise ValueError("数量必须大于 0")
        if unit_price < 0:
            raise ValueError("单价不能为负")
        self.sku = sku
        self.unit_price = float(unit_price)
        self.quantity = quantity

    @property
    def subtotal(self) -> float:
        return round(self.unit_price * self.quantity, 2)


class Order:
    def __init__(self, order_id: str) -> None:
        self.order_id = order_id
        self._items: list[OrderItem] = []

    def add_item(self, item: OrderItem) -> None:
        for existing in self._items:
            if existing.sku == item.sku:
                existing.quantity += item.quantity
                return
        self._items.append(item)

    @property
    def items(self) -> list[OrderItem]:
        return list(self._items)

    @property
    def total_amount(self) -> float:
        return round(sum(it.subtotal for it in self._items), 2)`,
    interviewQuestion: '为什么 `@property def items` 里返回了 `list(self._items)` 浅拷贝而不是直接返回 `self._items`？',
    source: SOURCES.PYNATIVE,
    codingSpec: {
      inputReq: '向 Order 实例连续 add_item(OrderItem)',
      outputReq: '重复 SKU 自动累加数量；total_amount 返回准确两位小数总价且不可直接赋值',
      constraints: '多个 Order 实例间 _items 严格隔离；total_amount 为只读属性',
      example: 'o.add_item(OrderItem("P1", 10.5, 2)); o.add_item(OrderItem("P1", 10.5, 1)); o.total_amount == 31.5',
      testCases: [
        { input: '同SKU叠加两次 qty=2 和 qty=1', expected: 'len(o.items) == 1 且 quantity == 3' },
        { input: 'o.total_amount = 999', expected: '抛出 AttributeError' },
        { input: 'o1 添加商品后检查新建 o2.items', expected: 'o2.items == []' }
      ],
      acceptanceCriteria: [
        '各 Order 实例列表完全独立',
        '同 SKU 合并正确',
        'total_amount 不可外部直接篡改'
      ],
      approach: '在 __init__ 初始化 self._items = []；@property 返回 list(self._items) 防止外部直接 .append() 绕过 add_item 校验。'
    }
  },
  {
    id: 'PY-465', module: 'Python', topic: '面向对象', type: '编程题', difficulty: '基础应用', studyDate: '12月23日',
    title: '重构实现 ProductManager 类（结合文件读写与自定义异常）',
    prompt: '基于面向对象和依赖解耦思想编写 `ProductManager(storage_path: Path)`：初始化时加载 JSON（不存在视为空字典/列表），提供 `add_product(product)`（SKU 已存在抛 `DuplicateSkuError`）、`adjust_stock(sku, delta)`（不存在抛 `ProductNotFoundError`，扣减后小于 0 抛 `InsufficientStockError`）并仅在状态变更成功后持久化保存。',
    answer: '见参考代码与验收标准',
    explanation: '将业务状态 `self._products` 封装在管理器实例内，使用按 SKU 索引或列表查找，先完成全部业务规则校验与内存更新，再调用持久化工具写盘。',
    objective: '完成 Inventory_Manager_test 核心管理器类的规范面向对象封装',
    scenario: '搭建 `managers/product_manager.py` 的核心骨架，随时可被 CLI 和未来 FastAPI 路由调用。',
    referenceCode: `import json
from pathlib import Path

class InventoryError(Exception):
    pass

class DuplicateSkuError(InventoryError):
    pass

class ProductNotFoundError(InventoryError):
    pass

class InsufficientStockError(InventoryError):
    pass

class ProductManager:
    def __init__(self, storage_path: str | Path) -> None:
        self.storage_path = Path(storage_path)
        self._products: dict[str, dict] = self._load()

    def _load(self) -> dict[str, dict]:
        if not self.storage_path.exists():
            return {}
        text = self.storage_path.read_text(encoding="utf-8").strip()
        if not text:
            return {}
        items = json.loads(text)
        return {item["sku"]: item for item in items}

    def _save(self) -> None:
        self.storage_path.parent.mkdir(parents=True, exist_ok=True)
        tmp = self.storage_path.with_suffix(".tmp")
        tmp.write_text(json.dumps(list(self._products.values()), ensure_ascii=False, indent=2), encoding="utf-8")
        tmp.replace(self.storage_path)

    def add_product(self, sku: str, name: str, price: float, stock: int = 0) -> dict:
        if sku in self._products:
            raise DuplicateSkuError(f"SKU 已存在: {sku}")
        if price <= 0 or stock < 0:
            raise ValueError("价格必须大于0且库存不能为负")
        item = {"sku": sku, "name": name, "price": float(price), "stock": stock}
        self._products[sku] = item
        self._save()
        return dict(item)

    def adjust_stock(self, sku: str, delta: int) -> int:
        if sku not in self._products:
            raise ProductNotFoundError(f"商品不存在: {sku}")
        new_stock = self._products[sku]["stock"] + delta
        if new_stock < 0:
            raise InsufficientStockError(f"库存不足: 当前 {self._products[sku]['stock']}, 请求变动 {delta}")
        self._products[sku]["stock"] = new_stock
        self._save()
        return new_stock`,
    interviewQuestion: '如果这个脚本有多个并发请求同时运行，把 `_products` 缓存在实例内存字典里可能会引发什么一致性问题？',
    source: SOURCES.EXERCISM,
    codingSpec: {
      inputReq: 'storage_path 以及 add_product / adjust_stock 调用',
      outputReq: '精确抛出业务异常并在正常变更后将列表形态 JSON 写入文件',
      constraints: '不允许库存变负数；失败操作不得污染内存或覆盖文件',
      example: 'pm.add_product("P1","鼠标",50,10); pm.adjust_stock("P1",-3) -> 7',
      testCases: [
        { input: '重复添加 SKU P1', expected: '抛出 DuplicateSkuError' },
        { input: 'adjust_stock("P1", -20) 当库存仅 10', expected: '抛出 InsufficientStockError 且库存仍为 10' },
        { input: '新建同名 Path 重新实例化 ProductManager', expected: '可读取到之前保存的库存 7' }
      ],
      acceptanceCriteria: [
        '全部业务错误均有独立自定义异常类',
        'JSON 写盘采用临时文件 replace 避免损坏',
        '异常退出时不保存错误状态'
      ],
      approach: '在内存中维护 dict[sku, dict] 保证 O(1) 查重与查库，持久化时转回 list 保持 products.json 数组结构兼容性。'
    }
  },
  {
    id: 'PY-466', module: 'Python', topic: '继承', type: '编程题', difficulty: '进阶应用', studyDate: '12月23日',
    title: '基于 abc.ABC 抽象仓储层并实现内存与 JSON 双存储后端',
    prompt: '定义抽象基类 `ProductRepository(ABC)`，包含抽象方法 `load_all() -> list[dict]` 和 `save_all(items: list[dict]) -> None`。再实现两个子类：`InMemoryProductRepository`（供单元测试极速运行）和 `JsonProductRepository`（真实读写磁盘）。',
    answer: '见参考代码与验收标准',
    explanation: '面向接口编程（依赖倒置）：`ProductManager` 只依赖 `ProductRepository` 抽象接口，测试时传入内存版，生产运行传入 JSON 版，未来升级 SQLite/PostgreSQL 无需改动一行业务逻辑代码。',
    objective: '掌握依赖倒置与仓储抽象层设计，打通极速可测后端架构',
    scenario: '升级 `Inventory_Manager_test` 架构以便同时支持单元测试和真实持久化。',
    referenceCode: `from abc import ABC, abstractmethod
import copy, json
from pathlib import Path

class ProductRepository(ABC):
    @abstractmethod
    def load_all(self) -> list[dict]:
        pass

    @abstractmethod
    def save_all(self, items: list[dict]) -> None:
        pass


class InMemoryProductRepository(ProductRepository):
    def __init__(self, initial: list[dict] | None = None) -> None:
        self._data: list[dict] = copy.deepcopy(initial) if initial else []

    def load_all(self) -> list[dict]:
        return copy.deepcopy(self._data)

    def save_all(self, items: list[dict]) -> None:
        self._data = copy.deepcopy(items)


class JsonProductRepository(ProductRepository):
    def __init__(self, path: str | Path) -> None:
        self.path = Path(path)

    def load_all(self) -> list[dict]:
        if not self.path.exists():
            return []
        raw = self.path.read_text(encoding="utf-8").strip()
        return json.loads(raw) if raw else []

    def save_all(self, items: list[dict]) -> None:
        self.path.parent.mkdir(parents=True, exist_ok=True)
        self.path.write_text(json.dumps(items, ensure_ascii=False, indent=2), encoding="utf-8")`,
    interviewQuestion: '为什么 `InMemoryProductRepository` 内部使用了 `copy.deepcopy`？如果直接返回 `self._data` 会发生什么问题？',
    source: SOURCES.PY_DOCS,
    codingSpec: {
      inputReq: '实现 ProductRepository 及其两个具体子类',
      outputReq: '直接实例化 ProductRepository() 必须报 TypeError；两个子类均可完整 load_all / save_all',
      constraints: 'InMemoryProductRepository 返回的数据修改不能反过来污染内部未 save 的快照',
      example: 'repo = InMemoryProductRepository(); repo.save_all([{"sku":"P1"}]); repo.load_all()',
      testCases: [
        { input: 'ProductRepository()', expected: '抛出 TypeError' },
        { input: 'items = repo.load_all(); items.append({"sku":"FAKE"}) 后再 load_all()', expected: '不含有 FAKE' }
      ],
      acceptanceCriteria: [
        '使用 abc.ABC 和 @abstractmethod',
        '内存仓储具备深拷贝隔离语义',
        '两个子类签名完全一致可无缝替换'
      ],
      approach: '使用 copy.deepcopy 模拟真实磁盘 JSON 序列化反序列化后的天然对象引用隔离效果，保证测试行为与生产磁盘行为完全一致。'
    }
  },
  {
    id: 'PY-467', module: 'Python', topic: '面向对象', type: '编程题', difficulty: '基础应用', studyDate: '12月23日',
    title: '实现可迭代可检索的 InventoryCatalog 容器类（协议方法）',
    prompt: '编写 `InventoryCatalog` 容器类，支持 `add(sku, name, stock)`，并实现魔法方法使其支持：`len(catalog)`、`"P001" in catalog`、`catalog["P001"]` 下标取商品、以及 `for p in catalog:` 按 SKU 排序迭代。',
    answer: '见参考代码与验收标准',
    explanation: '通过实现 `__len__`、`__contains__`、`__getitem__`、`__iter__`，让业务对象获得与 Python 内置容器一致的自然语法体验。',
    objective: '综合运用 Python 容器协议方法增强领域集合可用性',
    scenario: '为商品目录封装统一只读查询入口，同时保留 Python 原生循环与下标便利。',
    referenceCode: `class InventoryCatalog:
    def __init__(self) -> None:
        self._items: dict[str, dict] = {}

    def add(self, sku: str, name: str, stock: int) -> None:
        self._items[sku] = {"sku": sku, "name": name, "stock": stock}

    def __len__(self) -> int:
        return len(self._items)

    def __contains__(self, sku: object) -> bool:
        return sku in self._items

    def __getitem__(self, sku: str) -> dict:
        if sku not in self._items:
            raise KeyError(f"SKU not found: {sku}")
        return dict(self._items[sku])

    def __iter__(self):
        for sku in sorted(self._items):
            yield dict(self._items[sku])`,
    interviewQuestion: '如果我不小心同时忘了实现 `__contains__` 只实现了 `__iter__`，那么 `"P001" in catalog` 还能工作吗？（会调用 `__iter__` 遍历还是直接报错？）',
    source: SOURCES.PY_DOCS,
    codingSpec: {
      inputReq: '向目录添加多个打乱顺序 SKU 的商品',
      outputReq: '支持 len()、in、[] 和排序后的 for 迭代',
      constraints: '找不到 SKU 时 __getitem__ 抛出 KeyError',
      example: 'cat.add("P2","A",1); cat.add("P1","B",2); [x["sku"] for x in cat] == ["P1","P2"]',
      testCases: [
        { input: 'len(cat) 与 "P1" in cat', expected: '2 和 True' },
        { input: 'cat["NO_SUCH"]', expected: '抛出 KeyError' }
      ],
      acceptanceCriteria: [
        '正确实现全部 4 个协议魔术方法',
        '迭代输出按 SKU 升序排列',
        '返回 dict 副本防止外部破坏内部结构'
      ],
      approach: '底层用 dict 存储实现 O(1) 查找与成员检查，在 __iter__ 中 yield sorted keys 对应的副本。'
    }
  },
  {
    id: 'PY-468', module: 'Python', topic: '面向对象', type: '编程题', difficulty: '进阶应用', studyDate: '12月23日',
    title: '实现支持 with 事务回滚的 InventoryTransaction 上下文管理器',
    prompt: '为内存字典型库存状态 `inventory: dict[str, int]` 实现上下文管理器类 `InventoryTransaction(inventory)`：进入 `with` 前保存状态快照，在块内可自由扣减修改 `inventory`；若正常退出保留修改，若块内抛出任何异常则自动把 `inventory` 原地恢复到进入前的状态（并让异常继续向外传播）。',
    answer: '见参考代码与验收标准',
    explanation: '在 `__enter__` 保存深拷贝快照并返回目标引用；在 `__exit__` 检查 `exc_type is not None`，若发生异常则先 `clear()` 再 `update()` 原地还原（保证外部持有原字典引用也同步恢复），返回 `False` 不吞掉异常。',
    objective: '动手编写能保证业务原子性与状态回滚的上下文管理器',
    scenario: '多件商品组合出库下单时，若第 3 件库存不足抛异常，确保前 2 件已扣减的库存自动回滚！',
    referenceCode: `import copy

class InventoryTransaction:
    def __init__(self, inventory: dict[str, int]) -> None:
        self._inventory = inventory
        self._snapshot: dict[str, int] = {}

    def __enter__(self) -> dict[str, int]:
        self._snapshot = copy.deepcopy(self._inventory)
        return self._inventory

    def __exit__(self, exc_type, exc_val, exc_tb) -> bool:
        if exc_type is not None:
            self._inventory.clear()
            self._inventory.update(self._snapshot)
        return False`,
    interviewQuestion: '为什么回滚时必须写 `self._inventory.clear(); self._inventory.update(self._snapshot)`，而不是直接写 `self._inventory = self._snapshot`？',
    source: SOURCES.PY_DOCS,
    codingSpec: {
      inputReq: '传入可变字典 inventory 并在 with 块中修改或抛异常',
      outputReq: '正常退出保留修改；抛异常则原地回滚为进入前状态且不吞掉异常',
      constraints: '外部原先持有的 inventory 变量引用必须也被还原',
      example: 'stock = {"P1": 5}; with InventoryTransaction(stock) as s: s["P1"] -= 2; raise RuntimeError() -> 捕获异常后 stock["P1"] 仍是 5',
      testCases: [
        { input: '块内扣减 2 后正常结束', expected: 'stock["P1"] == 3' },
        { input: '块内扣减 2 后 raise ValueError', expected: '异常继续抛出且 stock["P1"] == 5' }
      ],
      acceptanceCriteria: [
        '原地 clear + update 保持引用一致',
        '__exit__ 返回 False 暴露原始异常',
        '异常与正常路径均有确定行为'
      ],
      approach: '在 __enter__ 备份深拷贝，在 __exit__ 依据 exc_type 判断是否恢复原地字典内容。'
    }
  },
  {
    id: 'PY-469', module: 'Python', topic: '继承', type: '编程题', difficulty: '基础应用', studyDate: '12月23日',
    title: '实现带保质期多态展示的 PerishableProduct 子类',
    prompt: '在已有基类 `Product(sku, name, price, stock)` 基础上，继承实现生鲜商品 `PerishableProduct(..., expire_date: str)`。要求：1）用 `super().__init__` 初始化基础属性；2）校验证件日期格式 `"YYYY-MM-DD"`；3）提供方法 `is_expired(today: str) -> bool`；4）重写 `to_dict()` 和 `from_dict()` 保留 `expire_date` 字段。',
    answer: '见参考代码与验收标准',
    explanation: '在子类中扩展新字段时，通过 `super().to_dict()` 获取父类字典后合并自身新字段，通过 `super().__init__` 复用父类校验逻辑，体现继承的可扩展与复用价值。',
    objective: '掌握继承场景下构造、校验、序列化方法的干净扩展方式',
    scenario: '为仓库添加带到期预警功能的生鲜食品管理模块。',
    referenceCode: `from datetime import date

class Product:
    def __init__(self, sku: str, name: str, price: float, stock: int = 0) -> None:
        self.sku = sku
        self.name = name
        self.price = float(price)
        self.stock = stock

    def to_dict(self) -> dict:
        return {"sku": self.sku, "name": self.name, "price": self.price, "stock": self.stock}


class PerishableProduct(Product):
    def __init__(self, sku: str, name: str, price: float, stock: int, expire_date: str) -> None:
        super().__init__(sku, name, price, stock)
        date.fromisoformat(expire_date)  # 校验 YYYY-MM-DD 格式，不合法自动抛 ValueError
        self.expire_date = expire_date

    def is_expired(self, today: str) -> bool:
        return date.fromisoformat(today) > date.fromisoformat(self.expire_date)

    def to_dict(self) -> dict:
        data = super().to_dict()
        data["expire_date"] = self.expire_date
        return data

    @classmethod
    def from_dict(cls, data: dict) -> "PerishableProduct":
        return cls(
            sku=data["sku"],
            name=data["name"],
            price=data["price"],
            stock=data.get("stock", 0),
            expire_date=data["expire_date"],
        )`,
    interviewQuestion: '如果仓库里同时存了普通 `Product` 和 `PerishableProduct` 到同一个 `products.json`，反序列化时如何根据字典里的字段自动识别该实例化成父类还是子类？',
    source: SOURCES.PYNATIVE,
    codingSpec: {
      inputReq: '生鲜商品字段包含 YYYY-MM-DD 格式的 expire_date',
      outputReq: '非法日期抛出 ValueError；is_expired 正确判断过期；to_dict 含父类+子类全部字段',
      constraints: '使用 super() 复用父类初始化和 to_dict',
      example: 'p = PerishableProduct("F1","牛奶",12,5,"2026-12-20"); p.is_expired("2026-12-21") -> True',
      testCases: [
        { input: 'expire_date = "2026/13/99"', expected: '抛出 ValueError' },
        { input: 'is_expired("2026-12-20") 当天到期', expected: 'False（未超过到期日）' },
        { input: 'PerishableProduct.from_dict(p.to_dict()).expire_date', expected: '"2026-12-20"' }
      ],
      acceptanceCriteria: [
        '使用 datetime.date.fromisoformat 校验日期',
        'super() 正确调用',
        'to_dict 与 from_dict 对称完整'
      ],
      approach: '利用 date.fromisoformat 兼顾格式合法性校验和大小比较；调用 super().to_dict() 避免复制父类键映射。'
    }
  },
  {
    id: 'PY-470', module: 'Python', topic: '面向对象', type: '编程题', difficulty: '进阶应用', studyDate: '12月23日',
    title: '使用策略模式重构多种促销计价器（无大量 if-elif）',
    prompt: '避免在结账函数里写一长串 `if discount_type == ... elif ...`。请定义促销策略接口（或抽象类 `DiscountStrategy`）及三个实现：`NoDiscount`（原价）、`PercentDiscount(rate)`（打折如 0.85）、`ThresholdDiscount(threshold, minus)`（满减如满 200 减 30），并在 `CheckoutCalculator(strategy)` 中动态应用计算最终价格（最低 0 元）。',
    answer: '见参考代码与验收标准',
    explanation: '策略模式将易变的计价算法封装成独立可替换小对象，满足“对扩展开放、对修改关闭”的开闭原则，新增双十一满减规则时无需修改 `CheckoutCalculator` 核心代码。',
    objective: '理解面向接口与多态在真实业务策略解耦（替代巨型 if-elif）中的威力',
    scenario: '在订单结算模块支持会员折扣、清仓折扣与满减活动自由切换组合。',
    referenceCode: `from abc import ABC, abstractmethod

class DiscountStrategy(ABC):
    @abstractmethod
    def apply(self, amount: float) -> float:
        pass

class NoDiscount(DiscountStrategy):
    def apply(self, amount: float) -> float:
        return round(amount, 2)

class PercentDiscount(DiscountStrategy):
    def __init__(self, rate: float) -> None:
        if not (0 < rate <= 1):
            raise ValueError("折扣率必须在 (0, 1] 之间")
        self.rate = rate

    def apply(self, amount: float) -> float:
        return round(amount * self.rate, 2)

class ThresholdDiscount(DiscountStrategy):
    def __init__(self, threshold: float, minus: float) -> None:
        self.threshold = threshold
        self.minus = minus

    def apply(self, amount: float) -> float:
        final = amount - self.minus if amount >= self.threshold else amount
        return round(max(0.0, final), 2)

class CheckoutCalculator:
    def __init__(self, strategy: DiscountStrategy | None = None) -> None:
        self.strategy = strategy or NoDiscount()

    def calculate(self, amount: float) -> float:
        return self.strategy.apply(amount)`,
    interviewQuestion: '在 Python 这种函数是一等公民的语言里，简单无状态的策略除了写成类之外，还可以直接用什么轻量形式代替？（提示：函数/可调用对象 `__call__`）',
    source: SOURCES.EXERCISM,
    codingSpec: {
      inputReq: '原始订单金额及不同策略实例',
      outputReq: '准确折算两位小数实付金额，不低于 0.0',
      constraints: 'PercentDiscount rate 校验 (0, 1]；CheckoutCalculator 无需知道具体策略子类名称',
      example: 'CheckoutCalculator(ThresholdDiscount(200, 30)).calculate(250) -> 220.0',
      testCases: [
        { input: 'PercentDiscount(0.8).apply(100)', expected: '80.0' },
        { input: 'ThresholdDiscount(200, 30).apply(150)', expected: '150.0' },
        { input: 'PercentDiscount(1.5)', expected: '抛出 ValueError' }
      ],
      acceptanceCriteria: [
        '彻底消除 calculate() 内的 if-elif 类型分支',
        '新增策略类无需修改 CheckoutCalculator',
        '金额保留两位小数且非负'
      ],
      approach: '使用 abc.ABC 约定 apply(amount) 统一契约，通过组合注入 strategy 对象完成多态分派。'
    }
  },
  {
    id: 'PY-471', module: 'Python', topic: '面向对象', type: '编程题', difficulty: '进阶应用', studyDate: '12月23日',
    title: '使用 @dataclass(frozen=True) 创建不可变可哈希库存快照值对象',
    prompt: '使用 `@dataclass(frozen=True)` 定义不可变值对象 `StockKey(warehouse_code: str, sku: str)`。证明同一仓库同一 SKU 的两个 `StockKey` 实例可以相等、可以作为字典的键去统计库存数量、放入集合去重，且尝试修改 `key.sku = "X"` 会直接报错保护数据不被篡改。',
    answer: '见参考代码与验收标准',
    explanation: '常规自定义或可变 dataclass 默认不可哈希（`__hash__ = None`）；设置 `frozen=True` 后 dataclasses 会同时自动生成 `__setattr__` 禁止修改与基于所有字段的 `__hash__`，天然充当字典复合主键！',
    objective: '掌握不可变值对象（Value Object）在复合主键统计与缓存场景下的用法',
    scenario: '按 `(仓库编码, 商品SKU)` 二元组统计多仓调拨汇总数量。',
    referenceCode: `from dataclasses import dataclass

@dataclass(frozen=True)
class StockKey:
    warehouse_code: str
    sku: str

def aggregate_stock(records: list[tuple[StockKey, int]]) -> dict[StockKey, int]:
    totals: dict[StockKey, int] = {}
    for key, qty in records:
        totals[key] = totals.get(key, 0) + qty
    return totals`,
    interviewQuestion: '为什么可哈希对象（能做字典键）一般也必须是不可变的？如果一个类被放入 dict 后又修改了参与 hash 计算的字段，会发生什么灾难？',
    source: SOURCES.PY_DOCS,
    codingSpec: {
      inputReq: '包含 (StockKey, qty) 的列表',
      outputReq: '按 (warehouse_code, sku) 聚合后的字典；修改 StockKey 属性报 FrozenInstanceError',
      constraints: '使用 @dataclass(frozen=True)',
      example: 'aggregate_stock([(StockKey("WH1","P1"), 3), (StockKey("WH1","P1"), 2)]) -> {StockKey("WH1","P1"): 5}',
      testCases: [
        { input: 'StockKey("W1", "P1") == StockKey("W1", "P1")', expected: 'True' },
        { input: 'k = StockKey("W1", "P1"); k.sku = "P2"', expected: '抛出 FrozenInstanceError' },
        { input: 'len({StockKey("W1", "P1"), StockKey("W1", "P1")})', expected: '1' }
      ],
      acceptanceCriteria: [
        '使用 frozen=True 自动生成不可变性与哈希能力',
        '支持作为 dict 键和 set 元素',
        '正确累加相同复合主键数量'
      ],
      approach: '利用 frozen dataclass 同时获得简洁声明、结构相等、不可变保护和原生 dict key 能力。'
    }
  },

  // === 场景分析题 (6) ===
  {
    id: 'PY-472', module: 'Python', topic: '面向对象', type: '场景分析题', difficulty: '基础应用', studyDate: '12月23日',
    title: '场景分析：为什么修改内存中的 Product 对象后还要触发保存 JSON？',
    prompt: '在 `Inventory_Manager_test` 中，用户刚学会 OOP 后常有一个疑问：“我已经把商品都放进了 `self.products` 对象列表里，也执行了 `product.stock -= 1` 成功修改了对象属性，为什么重启程序后再查库存又变回原样了？”请从内存模型与持久化边界角度系统分析并给出工程改进方案。',
    answer: '对象存在于易失的内存（RAM）堆中，进程退出后内存立即被操作系统回收；JSON 文件则是磁盘上的持久化存储载体，两者之间不会自动同步。',
    explanation: '必须明确区分“内存领域状态”与“磁盘快照”：1）每次完成一次完整的业务状态变更（例如入库、出库、改价），业务协调层（`ProductManager`）应显式调用仓储层 `save_json()` 落盘；2）切忌在 `Product.stock` setter 里每次赋值就写盘一次，否则批量导入 1000 件商品会触发 1000 次磁盘 IO（且可能半途失败写入残缺中间状态），应由外层服务方法/事务控制器统一在操作成功后保存一次。',
    objective: '理清内存对象生命周期与磁盘 JSON 持久化同步时机，避免过度写盘或忘记写盘',
    scenario: '在 `ProductManager` 和 `OrderManager` 中合理放置 `save_json()` 调用边界。',
    interviewQuestion: '如果把 `save_json()` 放在 `Product` 模型类的 `@stock.setter` 里面，在批量更新 10 个商品时第 5 个报错会带来什么坏结果？',
    source: SOURCES.EXERCISM,
  },
  {
    id: 'PY-473', module: 'Python', topic: '类属性与实例属性', type: '场景分析题', difficulty: '进阶应用', studyDate: '12月23日',
    title: '场景分析：多租户/多实例管理器串数据事故排查',
    prompt: '在 pytest 同时测试两个临时仓库：`pm_beijing = ProductManager("bj.json")` 和 `pm_shanghai = ProductManager("sh.json")` 时，测试人员发现往 `pm_beijing` 添加的商品竟诡异地出现在了 `pm_shanghai.list_all()` 的返回结果里！阅读代码发现类头写了 `class ProductManager: products = []`。请分析根因与完整修复措施。',
    answer: '根因在于将可变列表 `products = []` 定义为了类属性而非在 `__init__` 中初始化为 `self.products = []`，导致所有实例共享同一块内存列表引用。',
    explanation: '排查与修复步骤：1）检查类体顶层，绝不把 `list`、`dict`、`set` 等可变数据容器放在类级别充当实例默认存储（类级别只放只读常量如 `DEFAULT_TAX_RATE = 0.08` 或真正全类共享的静态配置）；2）全部移入 `def __init__(self, ...): self._products = {}` 中；3）补充一条同时实例化两个隔离 `ProductManager` 的回归单元测试，验证互相完全隔离。',
    objective: '快速定位跨实例数据串线 Bug 并建立类属性使用红线意识',
    scenario: '同时运行多组独立测试用例或支持多仓库管理实例。',
    interviewQuestion: '如果真有一个“全系统所有 `ProductManager` 共享的只读配置字典”，怎么防止某处业务代码不小心原地 `.update()` 把它改坏？（提示：`MappingProxyType`）',
    source: SOURCES.PYNATIVE,
  },
  {
    id: 'PY-474', module: 'Python', topic: '继承', type: '场景分析题', difficulty: '进阶应用', studyDate: '12月23日',
    title: '场景分析：Inventory_Manager_test 从字典脚本向面向对象演进边界',
    prompt: '新手重构 `Inventory_Manager_test` 时容易走两个极端：要么全部写裸 dict 毫无校验；要么过度设计十几层继承（如 `BaseEntity -> SerializableEntity -> AuditableEntity -> StockableItem -> PhysicalProduct -> ElectronicsProduct`）。请分析在当前阶段如何设计“恰到好处、不过度封装”的 OOP 分层。',
    answer: '保持浅层清晰的三层结构：领域模型（Product / Order）、存储封装（FileHandler / Repository）、业务管理器（ProductManager / OrderManager），优先使用组合与小工具函数而非深层继承树。',
    explanation: '实用主义 OOP 原则：1）模型层用少量明确字段 + `@property` 校验（或 `@dataclass`）+ `to_dict`/`from_dict`；2）继承不超过 2 层，仅在确实有强差异化多态需求（如折扣策略、不同存储后端）时才使用抽象基类/子类；3）交互展示（`input`/`print`）严格留在 `main.py` 入口，让 `managers/` 层纯正可测，未来无缝对接 FastAPI 路由。',
    objective: '树立务实的后端分层架构观，抵制过度工程与深层继承泥潭',
    scenario: '把命令行小项目 `Inventory_Manager_test` 稳步重构成接近真实 FastAPI 后端 Service/Repository 风格的项目。',
    interviewQuestion: '你现在重构好的 `ProductManager`，将来引入 FastAPI 后，FastAPI 的接口函数需要改写你的核心扣库存业务逻辑吗？',
    source: SOURCES.EXERCISM,
  },
  {
    id: 'PY-475', module: 'Python', topic: '面向对象', type: '场景分析题', difficulty: '基础应用', studyDate: '12月23日',
    title: '场景分析：直接暴露内部字典引用导致业务校验被绕过',
    prompt: '`ProductManager` 内部用 `self._products` 存储所有商品，后来开发者随手加了一个 `def get_all_raw(self): return self._products`。调用方拿到返回值后直接执行了 `raw["P001"]["stock"] = -999`，导致未经过 `adjust_stock` 校验且没有触发 `save_json()` 的脏数据潜伏在内存里！该如何堵住这个口子？',
    answer: '对外查询方法永远不要直接返回内部可变状态容器引用，应返回深拷贝（`copy.deepcopy`）或只读副本字典列表，或不可变模型快照。',
    explanation: '防御性编程要点：1）`list_products()` 返回 `[dict(p) for p in self._products.values()]` 或 `copy.deepcopy(...)`；2）若返回的是 `Product` 对象，依靠 `@property` 守住属性边界；3）明确约定所有状态修改必须走 `ProductManager` 的命令方法（如 `add_product`、`adjust_stock`），由管理器统一执行校验与落盘。',
    objective: '理解封装的本质是保护业务不变量不被外部通过可变引用绕过',
    scenario: '防止调用方拿到查询结果字典后顺手修改了管理器内部状态。',
    interviewQuestion: '如果 `get_product("P1")` 返回的是外层列表的浅拷贝 `[p for p in self._products]`，外面执行 `res[0]["stock"] = -5` 还会污染内部吗？为什么？',
    source: SOURCES.PYNATIVE,
  },
  {
    id: 'PY-476', module: 'Python', topic: '面向对象', type: '场景分析题', difficulty: '进阶应用', studyDate: '12月23日',
    title: '场景分析：在 __init__ 中执行重 IO 导致测试灾难',
    prompt: '某团队把连接远程 HTTP 价格中心、启动定时清理线程以及要求命令行 `input("确认加载数据?(y/n)")` 全都写进了 `InventoryService.__init__()` 里。请分析这种写法在单元测试、FastAPI 启动和异常处理方面会造成什么严重后果。',
    answer: '会导致类极难被单元测试实例化、导入/构造即阻塞或报错、且 `__init__` 内半初始化崩溃难以优雅清理资源。',
    explanation: '后端类设计黄金准则：`__init__` 应该保持轻快且无重副作用（仅绑定依赖与参数），把连接外部服务、加载大文件、启动定时任务或用户交互放到显式的 `.load()` / `.start()` / 异步生命周期钩子或工厂方法中；这样 pytest 测试只需注入轻量假对象就能秒级创建实例并测试单个业务方法。',
    objective: '避免在构造函数中塞入重 IO、网络请求与交互阻塞',
    scenario: '拆分 `Inventory_Manager_test` 初始化流程与交互运行循环。',
    interviewQuestion: '如果确实需要按需打开数据库连接或文件池并在结束时关闭，除了 `__init__`，推荐结合 Python 什么协议实现？（`__enter__` / `__exit__` 或独立 factory）',
    source: SOURCES.EXERCISM,
  },
  {
    id: 'PY-477', module: 'Python', topic: '面向对象', type: '场景分析题', difficulty: '面试实战', studyDate: '12月23日',
    title: '场景分析：JSON 持久化时序列化循环引用与非基本类型对象',
    prompt: '引入面向对象后，订单对象 `order` 持有了 `product` 对象，而某处又顺手给 `product.last_order = order` 建了双向引用。随后直接调用 `json.dumps(order.__dict__)` 时不仅报 `Object of type Product is not JSON serializable`，改用自定义 `default` 后还可能引发 `Circular reference detected`！该如何规范处理？',
    answer: '领域模型内部避免随意挂双向引用（通过 SKU 字符串 ID 关联即可），并且显式编写扁平稳定的 `to_dict()` DTO 映射方法而非粗暴序列化 `__dict__`。',
    explanation: '架构最佳实践：1）在领域/存储边界，订单明细只保存引用的主键 `sku: str` 和下单瞬间的快照单价 `unit_price`（注意：历史订单绝不能只引用商品实时价格，否则商品一涨价历史账单全乱！）；2）显式编写 `to_dict()` / `from_dict()` 严格控制哪些字段要持久化、类型如何转为 JSON 原生类型（如 `datetime -> isoformat`）。',
    objective: '理清订单快照与商品引用边界，显式编写 to_dict() 替代盲目 __dict__ 序列化',
    scenario: '设计 `data/orders.json` 的数据结构：保存 SKU 和下单成交价快照，避免循环引用和历史账单被商品调价篡改。',
    interviewQuestion: '为什么真实电商订单表里必须冗余存储下单当时的 `unit_price` 快照，而不能只存一个 `product_sku` 然后查询时实时读 `products.json` 里的当前价格？',
    source: SOURCES.PY_JSON,
  },

  // === 面试口述题 (3) ===
  {
    id: 'PY-478', module: 'Python', topic: '面向对象', type: '面试口述题', difficulty: '面试实战', studyDate: '12月23日',
    title: '面试口述：实例方法、@classmethod 和 @staticmethod 有什么区别？你在项目中怎么用？',
    prompt: '面试官提问：“请讲清楚 Python 中普通实例方法、`@classmethod` 和 `@staticmethod` 的底层传参与设计区别，并结合你的库存管理项目各举一个实际用法。”',
    answer: '三者在参数自动绑定与访问权限上分工明确：实例方法绑定实例 `self`，操作具体对象状态；`@classmethod` 绑定类 `cls`，常作可继承的替代构造器（如 `from_dict`）；`@staticmethod` 无隐式绑定，作内聚在类命名空间的工具函数。',
    explanation: '先讲底层传参差异，再讲各自适用场景，最后自然落到 `Inventory_Manager_test` 的真实工程代码中。',
    objective: '能在面试中条理清晰地阐述 Python 三类方法的设计分工并结合自身项目佐证',
    scenario: 'Python 后端一面基础高频必考题。',
    interviewQuestion: '追问：如果在类里面用 `@classmethod` 写 `from_dict`，和在模块外直接写一个普通函数 `parse_product(data)` 有什么区别？',
    source: SOURCES.PY_DOCS,
    interviewRubric: {
      structure: ['1. 核心差异一句话定义（隐式参数不同）', '2. 各自访问权限与典型用途对比', '3. 结合 Inventory_Manager_test 举例说明'],
      keyPoints: [
        '实例方法自动接收实例 self，能读写当前对象状态（如 `pm.adjust_stock()`、`product.to_dict()`）',
        '@classmethod 自动接收类 cls，无法直接访问单个实例属性，但能访问类属性并通过 `cls(...)` 创建实例，最典型用法是工厂/反序列化构造器如 `Product.from_dict(data)`，而且能被子类继承多态返回子类实例',
        '@staticmethod 不接收 self 也不接收 cls，等价于放在类内部的纯函数，用于表达逻辑属于该类但无需依赖实例或类状态的校验/辅助计算（如 `Product.is_valid_sku(sku)`）'
      ],
      commonMistakes: [
        '只背概念说“一个有self一个没有”，没讲清 @classmethod 的 `cls` 在子类继承构造时的多态优势',
        '举不出项目真实代码场景'
      ],
      sampleAnswer: '在 Python 中这三种方法主要区别在于是否隐式绑定参数：第一，普通实例方法第一个参数是 self，调用时绑定具体实例，适合读写对象自身状态，比如在我的库存项目里 `order.total_amount` 和 `product.to_dict()`；第二，`@classmethod` 第一个参数是 cls，绑定的是类本身，适合做替代构造器或操作类级配置，例如我在模型里写 `Product.from_dict(data)` 把 JSON 字典还原成对象，用 `cls(...)` 以后即使扩展生鲜商品子类也能直接复用；第三，`@staticmethod` 既不传 self 也不传 cls，纯粹是逻辑归属在该类下但不依赖任何状态的辅助方法，比如校验编码格式的 `is_valid_sku(sku)`。'
    }
  },
  {
    id: 'PY-479', module: 'Python', topic: '面向对象', type: '面试口述题', difficulty: '面试实战', studyDate: '12月23日',
    title: '面试口述：Python 中 __init__ 和 __new__ 的区别？什么时候会用到 __new__？',
    prompt: '面试官提问：“很多人把 `__init__` 叫构造函数，严格来说对吗？请对比 `__new__` 和 `__init__` 的职责、调用时机与典型使用场景。”',
    answer: '严格来说 `__new__` 才是真正创建并返回实例的构造函数，`__init__` 只是在实例创建完成后负责填充属性状态的初始化器。',
    explanation: '重点考察对 Python 对象创建生命周期的扎实理解，以及对单例/不可变子类等场景的工程认知。',
    objective: '精准区分 __new__ 与 __init__，展示超越初级调用者的底层对象生命周期认知',
    scenario: '后端校招与初级岗位常见底层机制考察题。',
    interviewQuestion: '追问：如果 `__new__` 返回的不是当前类的实例（比如返回了一个整数或其他类型），`__init__` 还会被执行吗？',
    source: SOURCES.PY_DOCS,
    interviewRubric: {
      structure: ['1. 纠偏定义（构造器 vs 初始化器）', '2. 参数、返回值与调用顺序对比', '3. 何时需要重写 __new__ 的真实场景'],
      keyPoints: [
        '创建实例时先调用静态方法 `__new__(cls, *args, **kwargs)` 分配内存并返回实例对象',
        '若 `__new__` 返回了当前类（或其子类）的实例，接着自动调用 `__init__(self, *args, **kwargs)` 进行属性初始化',
        '返回值约束：`__new__` 必须返回创建出的实例；`__init__` 必须返回 None（返回其他值会报错）',
        '真实使用场景：继承不可变内置类型（如继承 `str`/`int`/`tuple`，在 `__init__` 里已经来不及改值了）以及实现单例模式/对象池控制实例创建'
      ],
      commonMistakes: [
        '混淆两者执行顺序（误以为先 __init__ 再 __new__）',
        '说不出任何需要重写 __new__ 的真实场景，只背八股文'
      ],
      sampleAnswer: '严格来说 `__init__` 不是构造函数，而是初始化器，`__new__` 才是真正创建对象的构造函数。实例化一个类时，Python 会先调用类上的 `__new__(cls, ...)` 向系统申请对象实例并必须将实例 return 出来；只有当它返回了本类的实例后，解释器才会紧接着自动调用 `__init__(self, ...)` 去给实例属性赋值、做校验，且 `__init__` 只能返回 None。日常开发 99% 只需要写 `__init__`；只有两种经典场景要用到 `__new__`：一是想继承 `str`、`tuple` 这类不可变内置类型并拦截修改它们的值，因为到 `__init__` 时不可变对象已经定型了；二是做单例模式或缓存对象池，控制不要重复创建新对象。'
    }
  },
  {
    id: 'PY-480', module: 'Python', topic: '继承', type: '面试口述题', difficulty: '面试实战', studyDate: '12月23日',
    title: '面试口述：面向对象中“组合优于继承”怎么理解？你在设计库存系统时如何取舍？',
    prompt: '面试官提问：“大家都说面向对象设计里‘组合优于继承’（Composition over Inheritance），能聊聊原因吗？在你的 `Inventory_Manager_test` 里 `OrderManager` 和 `ProductManager`、`FileHandler` 之间是怎么组织的？”',
    answer: '继承是强耦合的“is-a”静态白盒复用，深层继承脆弱难改；组合是松耦合的“has-a / uses-a”黑盒协作，更灵活、易替换实现且极易在单元测试中做 Mock/替身隔离。',
    explanation: '结合实际项目结构中的 `managers/` 与 `utils/` 说明组合与依赖注入，避免空谈理论。',
    objective: '展示面向真实后端工程架构的设计思维（而非死套学校课本继承练习）',
    scenario: '项目架构设计追问环节。',
    interviewQuestion: '追问：既然组合这么好，那什么情况下你还是会毫不犹豫地选择继承？',
    source: SOURCES.EXERCISM,
    interviewRubric: {
      structure: ['1. 继承与组合的本质区别（is-a vs has-a/uses-a）', '2. 过度继承的三大痛点（强耦合、破坏封装、子类爆炸）', '3. 结合 Inventory_Manager_test 说明组合与依赖注入落地', '4. 补充继承的合理边界'],
      keyPoints: [
        '继承会把父类的内部方法和细节直接暴露并耦合给子类，父类一旦改动容易破坏所有子类，且单继承或多继承链过深时非常难维护',
        '组合通过把协作对象作为成员变量注入进来，只依赖对方的公共接口，能随时在运行时或测试时替换不同实现',
        '项目落地：在 `Inventory_Manager_test` 中，订单管理器“需要操作”商品库存，但订单管理器并不是一种商品管理器，所以我让 `OrderManager` 在 `__init__` 里接收并组合一个 `ProductManager`（以及底层的 `Storage/FileHandler`），下单扣减库存时调用其公共方法并处理不足异常，这样测试时也能轻松传入临时路径或内存仓储替身',
        '继承保留给清晰合理的少数场景：如定义统一自定义异常基类 `InventoryError` 派生业务异常，或定义存储抽象基类/策略接口'
      ],
      commonMistakes: [
        '彻底否定继承（其实异常体系、抽象接口、少量领域特化依然适合用继承）',
        '没有结合项目里的类关系举例，纯背“高内聚低耦合”空话'
      ],
      sampleAnswer: '“组合优于继承”核心讲的是复用和协作的方式。继承表达的是“is-a”的强血缘关系，子类和父类耦合极紧，一旦父类结构调整或者层级太深，很容易出现牵一发动全身的问题；而组合表达的是“has-a”或“uses-a”，把另一个对象注入成自己的成员，只通过公开方法协作，耦合度低得多。比如在我的 `Inventory_Manager_test` 项目里，`OrderManager` 需要查商品单价和扣减库存，但它显然不是一种 `ProductManager`，所以我没有让它去继承 `ProductManager`，而是在 `OrderManager.__init__` 中组合注入 `product_manager` 和文件存储工具。这样职责边界非常清楚，我写 pytest 时还能给它注入一个使用 `tmp_path` 或内存存储的替身，测试特别干净。当然我也会在合适的边界用继承，比如所有业务异常统一继承 `InventoryError`，或者用 `abc.ABC` 定义存储接口契约。'
    }
  }
]);
