# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目概述

这是 **bria-skills** 包 — 一个用于 AI 图像生成、编辑和处理的 Claude Code 技能集合，通过 Bria.ai 提供服务。该包通过 npm 分发，并将技能安装到 `~/.claude/skills/bria-skills/`。

## 架构

### 技能结构

仓库在 `skills/` 目录中包含三个独立的技能：

- **bria-ai** — 核心技能，包含 20+ 个 API 端点，用于图像生成 (FIBO)、编辑 (FIBO-Edit) 和背景移除 (RMBG-2.0)。通过设备流程处理身份验证，凭证存储在 `~/.bria/credentials`。
- **vgl** — Visual Generation Language 技能，用于基于结构化 JSON 的图像生成，可显式控制对象、光照、相机和构图。
- **image-utils** — 基于 Python 的图像处理，使用 Pillow 库（调整大小、裁剪、合成、水印）。

每个技能都是一个独立的目录，包含：
- `SKILL.md` — 技能定义，包含前置元数据（名称、描述、许可证、元数据）
- `references/` — API 文档、代码示例、模式定义
- `LICENSE.txt` — 技能专属许可证

### 安装流程

`bin/cli.js` 脚本执行以下操作：
1. 复制 `skills/` → `~/.claude/skills/bria-skills/skills/`
2. 复制 `.claude-plugin/` → `~/.claude/skills/bria-skills/.claude-plugin/`
3. 指示用户运行 `claude /install ~/.claude/skills/bria-skills` 或添加到 settings.json

### 身份验证（bria-ai 技能）

使用 OAuth 设备授权流程：
1. POST `/v2/auth/device/authorize` → 获取 device_code 和 user_code
2. 用户访问 `https://platform.bria.ai/device/verify?user_code={code}`
3. 轮询 POST `/v2/auth/token` 使用 device_code 直到收到 access_token
4. 将凭证存储在 `~/.bria/credentials`，格式如下：
   ```
   access_token=...
   api_token=...
   refresh_token=...
   ```

## 命令

### 安装
```bash
npx bria-skills                    # 安装技能
npx bria-skills install            # 同上
npx bria-skills uninstall          # 移除技能
```

### 本地测试技能
```bash
# 修改 skills/ 后，通过重新安装进行测试
npx bria-skills
claude /install ~/.claude/skills/bria-skills
```

### 发布流程
1. 更新 `package.json` 中的版本号
2. 将 `skills/` 的更改提交到 main 分支
3. GitHub Actions 自动执行：
   - 从 package.json 创建带有 `v{version}` 标签的发布版本
   - 压缩 `skills/` 中的每个技能（排除 .DS_Store、__pycache__）
   - 发布完成后发布到 npm

## 开发注意事项

- **无构建步骤** — 技能是纯 markdown 和参考文件，直接复制
- **Husky pre-commit 钩子** — 通过 `npm run prepare` 配置
- **Node 版本要求** — >= 16.0.0（在 package.json engines 中指定）
- **市场元数据** — `.claude-plugin/marketplace.json` 定义了 Claude Code 市场的包信息

## 关键文件

- `bin/cli.js` — 安装脚本（package.json bin 字段的入口点）
- `.claude-plugin/marketplace.json` — 包含所有三个技能的市场列表
- `skills/bria-ai/SKILL.md` — 主技能定义（第 1-100 行包含前置元数据和设置）
- `skills/bria-ai/references/api-endpoints.md` — 完整的 API 文档
- `skills/bria-ai/references/code-examples/bria_client.sh` — 所有端点的 Shell 客户端

## 技能前置元数据格式

每个 SKILL.md 必须包含 YAML 前置元数据：
```yaml
---
name: skill-name
description: Trigger description for when Claude should use this skill
license: MIT
metadata:
  author: Bria AI
  version: "1.3.0"
---
```

description 字段至关重要 — 它决定了 Claude Code 何时将技能加载到上下文中。
