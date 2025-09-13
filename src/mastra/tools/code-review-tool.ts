import { Tool } from '@mastra/core/tools';
import { z } from 'zod';

export const codeAnalysisTool = new Tool({
  id: 'code-analysis-tool',
  description: 'Analyze code for security issues, performance problems, and best practices',
  inputSchema: z.object({
    code: z.string().describe('The code to analyze'),
    language: z.string().optional().describe('Programming language (e.g., typescript, javascript, python)'),
    focus: z.enum(['security', 'performance', 'best-practices', 'all']).default('all').describe('What to focus on during review'),
  }),
  outputSchema: z.object({
    issues: z.array(z.object({
      type: z.enum(['critical', 'warning', 'suggestion']),
      category: z.enum(['security', 'performance', 'maintainability', 'readability', 'best-practices']),
      line: z.number().optional().describe('Line number where issue occurs'),
      message: z.string().describe('Description of the issue'),
      suggestion: z.string().optional().describe('Suggested fix or improvement'),
      example: z.string().optional().describe('Example of better code'),
    })),
    overall_score: z.number().min(0).max(10).describe('Overall code quality score'),
    summary: z.string().describe('Summary of the code review'),
  }),
  
  async execute({ code, language = 'typescript', focus = 'all' }) {
    const issues = [];
    let score = 10;
    
    // Security checks
    if (focus === 'security' || focus === 'all') {
      if (code.includes('eval(') || code.includes('new Function(')) {
        issues.push({
          type: 'critical' as const,
          category: 'security' as const,
          message: 'Potential code injection vulnerability detected',
          suggestion: 'Avoid using eval() or new Function() with user input',
          example: 'Use JSON.parse() for parsing JSON or specific parsing libraries',
        });
        score -= 3;
      }
      
      if (code.includes('innerHTML') && !code.includes('sanitize')) {
        issues.push({
          type: 'warning' as const,
          category: 'security' as const,
          message: 'Potential XSS vulnerability with innerHTML',
          suggestion: 'Use textContent or sanitize HTML content',
          example: 'element.textContent = userInput; // or use DOMPurify.sanitize()',
        });
        score -= 2;
      }
      
      if (code.includes('document.cookie') && !code.includes('secure') && !code.includes('httpOnly')) {
        issues.push({
          type: 'warning' as const,
          category: 'security' as const,
          message: 'Cookie security attributes missing',
          suggestion: 'Add Secure and HttpOnly flags to cookies',
          example: 'document.cookie = "name=value; Secure; HttpOnly; SameSite=Strict";',
        });
        score -= 1;
      }
    }
    
    // Performance checks
    if (focus === 'performance' || focus === 'all') {
      if (code.includes('for (') && code.includes('.length')) {
        const forLoopRegex = /for\s*\([^)]*\.length[^)]*\)/g;
        const matches = code.match(forLoopRegex);
        if (matches) {
          issues.push({
            type: 'suggestion' as const,
            category: 'performance' as const,
            message: 'Consider caching array length in loops',
            suggestion: 'Cache array length to avoid repeated property access',
            example: 'for (let i = 0, len = array.length; i < len; i++) { ... }',
          });
          score -= 0.5;
        }
      }
      
      if (code.includes('document.getElementById') && code.match(/document\.getElementById/g)?.length > 3) {
        issues.push({
          type: 'suggestion' as const,
          category: 'performance' as const,
          message: 'Multiple DOM queries detected',
          suggestion: 'Cache DOM elements to improve performance',
          example: 'const element = document.getElementById("myId"); // reuse this variable',
        });
        score -= 1;
      }
    }
    
    // Best practices checks
    if (focus === 'best-practices' || focus === 'all') {
      if (code.includes('var ') && language === 'javascript') {
        issues.push({
          type: 'suggestion' as const,
          category: 'best-practices' as const,
          message: 'Use let or const instead of var',
          suggestion: 'Replace var with let or const for better scoping',
          example: 'const myVariable = "value"; // or let if reassignment needed',
        });
        score -= 0.5;
      }
      
      if (code.includes('console.log') || code.includes('console.error')) {
        issues.push({
          type: 'suggestion' as const,
          category: 'best-practices' as const,
          message: 'Console statements found in code',
          suggestion: 'Remove console statements or replace with proper logging',
          example: 'Use a logging library like winston or remove for production',
        });
        score -= 0.5;
      }
      
      if (code.includes('// TODO') || code.includes('// FIXME')) {
        issues.push({
          type: 'warning' as const,
          category: 'maintainability' as const,
          message: 'TODO or FIXME comments found',
          suggestion: 'Address TODO/FIXME items before production deployment',
        });
        score -= 1;
      }
    }
    
    // TypeScript specific checks
    if (language === 'typescript' && (focus === 'best-practices' || focus === 'all')) {
      if (code.includes(': any')) {
        issues.push({
          type: 'warning' as const,
          category: 'best-practices' as const,
          message: 'Using "any" type reduces type safety',
          suggestion: 'Use specific types instead of any',
          example: 'Use string, number, or create custom interfaces',
        });
        score -= 1;
      }
      
      if (code.includes('!.') || code.includes('!;')) {
        issues.push({
          type: 'warning' as const,
          category: 'best-practices' as const,
          message: 'Non-null assertion operator used',
          suggestion: 'Consider proper null checking instead of forcing non-null',
          example: 'Use optional chaining: obj?.property or null checks',
        });
        score -= 1;
      }
    }
    
    const summary = issues.length === 0 
      ? 'Code looks good! No major issues found.'
      : `Found ${issues.length} issue(s). ${issues.filter(i => i.type === 'critical').length} critical, ${issues.filter(i => i.type === 'warning').length} warnings, ${issues.filter(i => i.type === 'suggestion').length} suggestions.`;
    
    return {
      issues,
      overall_score: Math.max(0, score),
      summary,
    };
  },
});