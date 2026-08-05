# Codex Web Engineering Suite

版本：1.0.0

这套控制层把 AI 编程分成三个可独立检查的系统。

## 1. Harness Engineering

Harness 由以下部分组成：

- `.codex-engineering/project.json`：项目类型、技术栈策略、质量命令、自动门禁和人工证据门禁。
- `doctor`：检查运行时、包管理器、项目文件、测试脚本和浏览器测试能力。
- `gate`：运行 lint、类型检查、单元测试、构建、端到端测试等门禁。
- `evidence`：记录浏览器、无障碍、触控、游戏试玩和性能证据。
- `AGENTS.md`：限制 Codex 的启动顺序、架构边界和完成声明。

Harness 的原则是“没有配置”和“没有运行”都不能算通过。

## 2. Loop Engineering

每个图节点都有自己的工作项和迭代日志：

- `start` 创建工作项并进入 active 状态。
- `iterate` 记录本轮目标、证据和下一步。
- `finish` 检查依赖、必需产物和证据后才能完成。
- `.codex-engineering/LOOP.md` 定义完整的调查、基线、实现、验证、反思循环。

循环要求每轮产生新证据；重复失败时必须改变假设或方法。

## 3. Graph Engineering

`.codex-engineering/graph.json` 是项目执行图：

- 节点描述可交付结果，而不是模糊动作。
- `dependsOn` 表示硬依赖。
- `requiredOutputs` 是节点完成前必须存在的文件。
- `acceptance` 是人工与自动验收条件。
- `ready` 只显示依赖已经完成的 pending 节点。
- `validate` 检查重复 ID、未知依赖、自依赖和循环依赖。

图允许多个互不冲突的节点处于 active 状态，但具体并行数受 `maxParallel` 限制。

## 推荐技术路线

| 项目类型 | 默认路线 | 关键架构边界 |
|---|---|---|
| `web-app` | React + TypeScript + Vite | 领域状态、UI、数据访问和副作用分离 |
| `web-game-2d` | Phaser + TypeScript + Vite | simulation 与 renderer 分离，DOM HUD |
| `web-game-3d` | Three.js + TypeScript + Vite | simulation 与 scene 分离，GLB/glTF 资产规范 |

如果项目已有框架，以既有技术栈为准；初始化器不会替换业务框架。

## 控制台命令

| 命令 | 用途 |
|---|---|
| `help` | 显示命令帮助 |
| `self-test` | 在临时目录验证三种项目配置和状态机 |
| `init` | 初始化一个项目控制层 |
| `doctor` | 环境与能力体检 |
| `validate` | 校验配置和任务图 |
| `status` | 显示图节点统计和当前活动节点 |
| `ready` | 显示可开始节点 |
| `start` | 开始一个 ready 节点 |
| `iterate` | 追加一轮 Loop 记录 |
| `finish` | 用证据完成节点 |
| `evidence` | 写入人工验证证据 |
| `gate` | 执行 quick 或 full 质量门禁 |

## 目录契约

初始化后的项目包含：

```text
AGENTS.md
docs/
  PRODUCT_BRIEF.md
  ARCHITECTURE.md
  TEST_PLAN.md
  DECISIONS.md
.codex-engineering/
  project.json
  graph.json
  LOOP.md
  work-items/
  iterations/
  evidence/
```

模板位于 `templates/`，配置档位于 `profiles/`，JSON 契约位于 `schemas/`。
