# gatling-ts-test

基于 [Gatling](https://gatling.io/) 的 TypeScript 压测示例项目，使用 [@gatling.io/core](https://www.npmjs.com/package/@gatling.io/core) 与 [@gatling.io/http](https://www.npmjs.com/package/@gatling.io/http) 编写负载测试场景。

## 项目结构

```
gatling-ts-test/
├── src/
│   └── api.gatling.ts   # 压测场景（协议、场景、注入策略）
├── target/              # 运行后生成：打包产物与 HTML 报告（已忽略提交）
├── package.json
├── tsconfig.json
└── README.md
```

## 环境要求

- Node.js（建议 18+）
- npm 或 pnpm

## 安装与运行

```bash
# 安装依赖
npm install

# 运行压测（会编译 TypeScript 并执行默认 simulation）
npm run gatling
```

等价于执行 `gatling run`，CLI 会查找并运行 `src/**/*.gatling.ts` 中的默认导出 simulation。

## 当前场景说明

- **协议**：`https://jsonplaceholder.typicode.com`，Accept: `application/json`
- **场景**：每个虚拟用户依次  
  1. GET `/users`，校验状态码 200  
  2. 停顿 2 秒  
  3. GET `/users/1`，校验状态码 200  
- **注入**：10 秒内线性增加至 20 个并发用户（`rampUsers(20).during(10)`）

## 查看报告

运行结束后，报告在 `target/gatling/<仿真名>-<时间戳>/index.html`，用浏览器打开即可查看响应时间、吞吐量、错误率等。

## 扩展与修改

- 在 `src/` 下新增或修改 `*.gatling.ts`，导出 `export default simulation(...)`。
- 可调整 `rampUsers`、`during`、请求 URL、断言（如 `status().is(200)`）等。
- 更多 DSL 用法见 [Gatling 官方文档](https://gatling.io/docs/gatling/)。

## 许可证

ISC
