
import { Mastra } from '@mastra/core/mastra';
import { CloudflareDeployer } from '@mastra/deployer-cloudflare'
import { PinoLogger } from '@mastra/loggers';
// import { LibSQLStore } from '@mastra/libsql';
import { codeReviewAgent } from './agents/code-review-agent';

export const mastra = new Mastra({
  agents: { codeReviewAgent },
  // storage: new LibSQLStore({
  //   // stores telemetry, evals, ... into memory storage, if it needs to persist, change to file:../mastra.db
  //   url: ":memory:",
  // }),
  logger: new PinoLogger({
    name: 'Mastra',
    level: 'info',
  }),
  deployer: new CloudflareDeployer({
    projectName: process.env.PROJECT_NAME || 'ai-codereview-agent',
    scope: process.env.CLOUDFLARE_ACCOUNT_ID || '',
    auth: {
      apiToken: process.env.CLOUDFLARE_API_TOKEN || '',
      apiEmail: process.env.CLOUDFLARE_EMAIL || ''
    },
    env: {
      DEEPSEEK_API_KEY: process.env.DEEPSEEK_API_KEY || '',
      NODE_ENV: 'production',
    },
  })
});
