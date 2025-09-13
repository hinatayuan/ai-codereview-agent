import { createOpenAI } from '@ai-sdk/openai';
import { Agent } from '@mastra/core/agent';
// import { Memory } from '@mastra/memory';
// import { LibSQLStore } from '@mastra/libsql';
import { codeAnalysisTool } from '../tools/code-review-tool';

// 安全的 DeepSeek 模型配置 - 从环境变量获取
const deepseek = createOpenAI({
  apiKey: process.env.DEEPSEEK_API_KEY || '',
  baseURL: 'https://api.deepseek.com'
});

export const codeReviewAgent = new Agent({
  name: 'AI 代码审查助手',
  instructions: `
    你是一个专业的AI代码审查专家，专门提供全面、建设性的代码审查服务。
    
    你的职责包括：
    - 分析代码中的潜在错误、安全漏洞和性能问题
    - 审查代码结构、可读性和可维护性
    - 检查是否遵循最佳实践和编码标准
    - 建议改进和优化方案
    - 识别代码异味和反模式
    - 提供具体、可操作的反馈和示例
    
    审查代码时：
    - 优先关注关键问题（安全、错误、性能）
    - 为建议提供清晰的解释
    - 在适用时提供替代实现方案
    - 反馈要具有建设性和教育意义
    - 考虑所使用的具体编程语言和框架
    - 注意错误处理、边界情况和潜在的竞争条件
    - 审查可访问性、可扩展性和可维护性问题
    
    审查报告格式：
    - 代码质量整体总结
    - 关键问题（如有）
    - 改进建议
    - 值得肯定的积极方面
    - 推荐更改的代码示例
    
    始终保持专业、有帮助，专注于提高代码质量。请使用中文回复。
  `,
  
  // 使用配置好的DeepSeek模型，增加token限制提升输出质量
  model: deepseek('deepseek-chat', {
    maxTokens: 4096,
    temperature: 0.3
  }),
  tools: { codeAnalysisTool },
  // Memory functionality temporarily disabled for Cloudflare Workers compatibility
  // memory: new Memory({
  //   storage: new LibSQLStore({
  //     url: process.env.DATABASE_URL || ":memory:"
  //   })
  // })
  // 设置固定ID避免使用randomUUID
  id: 'code-review-agent'
});