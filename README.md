# Countdown Timer — 命令行倒计时工具

一个简单的 Node.js 命令行倒计时工具，由 [Ralph](https://github.com/snarktank/ralph) + Claude Code 全自动完成开发。

## 功能

- 支持命令行参数和交互式两种输入方式
- `MM:SS` 格式实时刷新显示
- 倒计时结束时打印提示并发出终端响铃
- 完整输入校验（非数字、负数、零、超过 24 小时）

## 使用方法

```bash
# 直接指定秒数
node bin/countdown.js 30

# 交互式输入
node bin/countdown.js

# 查看帮助
node bin/countdown.js --help
```

## 示例

```
$ node bin/countdown.js 5
⏳ 00:05
⏳ 00:04
⏳ 00:03
⏳ 00:02
⏳ 00:01
⏳ 00:00
🔔 时间到！
```

## 输入校验

| 输入 | 结果 |
|------|------|
| `30` | 开始 30 秒倒计时 |
| `3.7` | 自动取整为 3 秒 |
| `abc` | 错误：请输入有效的数字 |
| `-5` | 错误：秒数必须大于 0 |
| `0` | 错误：秒数必须大于 0 |
| `100000` | 错误：最大支持 86400 秒（24小时） |

## 技术实现

- 纯 Node.js，零第三方依赖
- `process.stdout.write` + `\r` 实现同一行刷新
- `setInterval` 控制每秒更新
- `readline` 模块处理交互式输入
- `\x07`（BEL 字符）触发终端响铃

## 关于 Ralph

本项目使用 [Ralph](https://github.com/snarktank/ralph) 自动化开发流程：

1. 用 `/prd` 技能生成产品需求文档
2. 用 `/ralph` 技能将 PRD 转为 `prd.json`
3. Ralph 循环启动 Claude Code，逐个完成 User Story
4. 4 轮迭代，5 次 commit，全自动完成

详见 [`tasks/prd-countdown-timer.md`](tasks/prd-countdown-timer.md) 和 [`progress.txt`](progress.txt)。
