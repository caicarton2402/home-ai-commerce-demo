# Harness Engineering + Loop Engineering + Graph Engineering

本项目使用 `.codex-web-engineering/` 提供的三层 AI 编程工程控制系统。

## 三层职责

- **Harness Engineering**：工具、命令、质量门禁、证据和可复现性。
- **Loop Engineering**：按 Inspect → Baseline → Objective → Implement → Verify → Reflect → Record 循环推进单个任务节点。
- **Graph Engineering**：维护任务依赖图、可开始节点、并行上限和完成状态。

## 常用入口

```powershell
.\codex-web.cmd doctor --target .
.\codex-web.cmd validate --target .
.\codex-web.cmd status --target .
.\codex-web.cmd ready --target .
```

项目级配置位于 `.codex-engineering/`，详细工具说明位于 `.codex-web-engineering/README.md`。
