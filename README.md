# AI Code Review Agent

AI-powered code review agent built with Mastra framework, using DeepSeek API, and deployable on Cloudflare Workers.

## Features

- **Comprehensive Code Analysis**: Reviews code for security vulnerabilities, performance issues, and best practices
- **Multi-language Support**: Supports JavaScript, TypeScript, and other popular languages
- **DeepSeek Integration**: Uses DeepSeek's powerful AI models for intelligent code review
- **Cloudflare Deployment**: Optimized for Cloudflare Workers with edge computing benefits

## Setup

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Environment Configuration**:
   The `.env` file already contains the necessary configuration:
   - `DEEPSEEK_API_KEY`: DeepSeek API key for AI model access
   - `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN`: For Cloudflare deployment

## Development

1. **Run Development Server**:
   ```bash
   npm run dev
   ```

2. **Build Project**:
   ```bash
   npm run build
   ```

## Code Review Agent Usage

The AI Code Review Agent provides comprehensive code analysis with the following capabilities:

### Security Analysis
- Detects potential code injection vulnerabilities
- Identifies XSS risks with innerHTML usage
- Checks for secure cookie configurations

### Performance Review
- Identifies inefficient loop patterns
- Detects excessive DOM queries
- Suggests caching optimizations

### Best Practices
- Recommends modern JavaScript/TypeScript patterns
- Identifies console statements and TODO items
- Suggests proper type usage in TypeScript

### Usage Example

The agent can analyze code and provide structured feedback including:
- Issue categorization (critical, warning, suggestion)
- Specific line references
- Improvement suggestions with examples
- Overall code quality score

## Cloudflare Deployment

1. **Configure Wrangler**:
   ```bash
   npx wrangler login
   ```

2. **Create D1 Database** (if needed):
   ```bash
   npx wrangler d1 create ai-codereview-db
   ```
   Update the `database_id` in `wrangler.toml` with the returned ID.

3. **Deploy to Cloudflare**:
   ```bash
   npm run deploy
   ```

4. **Development on Cloudflare**:
   ```bash
   npm run cf:dev
   ```

## API Integration

The agent is accessible through Mastra's API endpoints once deployed. You can interact with the code review agent by sending code snippets for analysis.

## Architecture

- **Agent**: `src/mastra/agents/code-review-agent.ts` - Main AI agent using DeepSeek
- **Tool**: `src/mastra/tools/code-review-tool.ts` - Code analysis tool with specific checks
- **Configuration**: `src/mastra/index.ts` - Mastra framework setup
- **Deployment**: `wrangler.toml` - Cloudflare Workers configuration