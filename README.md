# vben-admin-simple

基于 Vue Vben Admin 的精简版后台管理项目，用于二次开发与业务快速落地。

## 项目说明

- 基于 `Vue 3`、`Vite`、`TypeScript`
- 保留 `web-ele` 作为主要前端应用
- 支持本地 mock 接口
- 适合作为后台管理系统基础模板继续开发

## 目录说明

```bash
apps/
  web-ele        # Element Plus 前端应用
  backend-mock   # 本地 mock 服务
packages/        # 公共包
playground/      # 原始示例工程
```

## 开发启动

安装依赖：

```bash
pnpm install
```

启动 `web-ele`：

```bash
pnpm dev:ele
```

## 构建

```bash
pnpm build:ele
```

## 备注

- 当前仓库用于精简版项目维护
- 远程仓库会关联到你自己的 GitHub 仓库
- 暂不自动 push，待你确认后再处理
