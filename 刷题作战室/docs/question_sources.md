# 题库设计依据与真实参考来源说明

本网站（「Python 后端求职刷题作战室」）的 **1,000 道独立题目** 均基于公开官方文档、经典权威教程大纲、后端招聘 JD 高频能力需求以及学习者正在开发的实际项目 `Inventory_Manager_test` 原创梳理编排。

**诚实声明**：本说明如实列明每类题目的知识依据与参考来源，不虚构任何未查证的来源或“全网真题统计”。

---

## 一、三大模块参考来源清单

### 1. Python（600 题）
- **Python 3 官方文档（标准库与语言参考）**：<https://docs.python.org/3/>
  - `json` 模块：<https://docs.python.org/3/library/json.html>
  - `pathlib` 模块：<https://docs.python.org/3/library/pathlib.html>
  - `datetime` 与时区：<https://docs.python.org/3/library/datetime.html>
  - `decimal` 精确十进制计算：<https://docs.python.org/3/library/decimal.html>
  - `csv` 表格读写：<https://docs.python.org/3/library/csv.html>
- **pytest 官方文档**：<https://docs.pytest.org/>
  - 重点参考：`tmp_path`、`fixture`、`pytest.raises`、`@pytest.mark.parametrize`、`monkeypatch` 隔离外部依赖。
- **公开编程练习与编码能力训练体系（题型风格与训练维度参考）**：
  - PYnative Python 练习体系：<https://pynative.com/python-exercises-with-solutions/>
  - Exercism Python Track 教学大纲：<https://exercism.org/tracks/python>
  - HackerRank Python 子域练习体系：<https://www.hackerrank.com/domains/python>

### 2. Git（150 题）
- **Git 官方参考手册**：<https://git-scm.com/docs>
  - 重点覆盖：`init`、`status`、`add`、`commit`、`log`、`diff`、`restore`、`reset`、`revert`、`branch`、`switch`、`merge`、`rebase`、`remote`、`fetch`、`pull`、`push`、`.gitignore`、`.gitattributes`。
- **GitHub Skills 官方交互教程**：<https://skills.github.com/>
  - 重点参考：分支协作、Pull Request Review 流程与 `.env`/敏感密钥防泄露规范。
- **Learn Git Branching 交互式图解**：<https://learngitbranching.js.org/>
  - 重点参考：HEAD 指针移动、Fast-Forward 与三路合并（Merge）、Rebase 线性重放与冲突解决模型。

### 3. HTTP / REST / API（250 题）
- **MDN Web Docs — HTTP 协议权威指南**：<https://developer.mozilla.org/en-US/docs/Web/HTTP>
  - 重点参考：URL 结构、HTTP 请求与响应报文、请求方法（安全性与幂等性）、状态码规范、Cookie（`HttpOnly`/`Secure`/`SameSite`）与 Session、Token/JWT 安全性（Base64URL 编码 vs 签名防篡改）、CORS（简单请求与 `OPTIONS` 预检）、缓存控制（`Cache-Control`、`ETag` / `If-None-Match`、`304`、`If-Match` 乐观锁）、`Location` 重定向、HTTP/1.1 vs HTTP/2 vs HTTP/3（QUIC）。
- **Python Requests 官方文档**：<https://requests.readthedocs.io/>
  - 重点参考：`params` vs `data` vs `json`、双元 `timeout=(connect, read)` 语义、`raise_for_status()`、异常继承树、`Session` 连接池与 `trust_env`、`HTTPAdapter` + `urllib3.util.retry.Retry`、`files` 上传与 `stream=True` 分块流式下载。

---

## 二、招聘岗位样本（42 条 JD）与本项目映射

根据用户提供的 42 条目标 Python 后端招聘信息样本（仅反映该批样本分布，不代表全市场统计）：
- **Python（93%）**：对应本库核心 **600 题**，夯实语法陷阱、容器选型、异常体系、OOP、文件原子读写与 `pytest` 工程能力，为后续 FastAPI（55%）、SQL（64%）、AI/Agent（RAG/Tool Calling）铺平道路。
- **HTTP / REST / API（71%）**：对应本库 **250 题**，贯通底层协议报文、REST 设计、鉴权认证、跨域缓存以及生产级 Python `requests` 客户端实战。
- **测试与工程协同（测试 50% + Git 必备基础）**：对应 Git **150 题** 及分散在 Python/HTTP 中的大量 `pytest` 实战与调试题，确保代码质量可控、协作规范、密钥零泄露。

---

## 三、与 `Inventory_Manager_test` 项目场景的深度结合

每道题尽量围绕学习者正在维护的真实仓库结构设计场景，避免空洞脱离实际的孤立题目：

```text
Inventory_Manager_test/
├── main.py                      # 交互入口、全局异常拦截与日志初始化
├── data/
│   ├── products.json            # 商品持久化（编码、原子写入 os.replace、防 "a" 追加）
│   └── orders.json              # 订单持久化（Decimal 精度、防负库存、幂等与并发思考）
├── managers/
│   ├── product_manager.py       # 校验清洗、@property、自定义异常、O(1) SKU 索引
│   └── order_manager.py         # 库存扣减原子性、业务异常体系
├── utils/
│   └── file_handler.py          # pathlib 跨平台、load_json/safe_save_json、扩展 HTTP 同步
└── tests/                       # tmp_path 隔离、parametrize、monkeypatch 离线测试 requests
```
