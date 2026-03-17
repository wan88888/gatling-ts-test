import { simulation, scenario, pause, rampUsers } from "@gatling.io/core";
import { http, status } from "@gatling.io/http";

// 导出一个默认的 simulation
export default simulation((setUp) => {
  
  // 1. 协议定义 (Protocol)
  // 定义基础请求地址和公共 Headers
  const httpProtocol = http
    .baseUrl("https://jsonplaceholder.typicode.com")
    .acceptHeader("application/json");

  // 2. 场景定义 (Scenario)
  // 描述一个虚拟用户的完整操作流程
  const myScenario = scenario("查询用户数据场景")
    .exec(
      http("获取所有用户列表") // 步骤1：获取列表
        .get("/users")
        .check(status().is(200)) // 断言：状态码必须是200
    )
    .pause(2) // 模拟真实用户，停顿2秒
    .exec(
      http("获取特定用户详情") // 步骤2：获取详情
        .get("/users/1")
        .check(status().is(200))
    );

  // 3. 注入策略 (Injection)
  // 定义并发模型
  setUp(
    myScenario.injectOpen(
      // 在 10 秒内，均匀地发起 20 个虚拟用户的请求
      rampUsers(20).during(10)
    )
  ).protocols(httpProtocol);

});