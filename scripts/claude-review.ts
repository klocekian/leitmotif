import { readFileSync, writeFileSync } from 'node:fs';
import Anthropic from '@anthropic-ai/sdk';

async function main() {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    console.error('ANTHROPIC_API_KEY is not set. Skipping Claude review.');
    writeFileSync(
      'claude-review-output.md',
      '## Claude Review\n\nSkipped: ANTHROPIC_API_KEY is not configured.\n'
    );
    return;
  }

  const context = readFileSync('claude-context.md', 'utf8');
  const client = new Anthropic({ apiKey });

  const systemPrompt = `You are the automated reviewer for a multi-designer prototype runtime.
Follow REVIEW_RULES.md strictly. Produce a review using the structured format
described in the operating manual (validation status, slot declarations, feature
scope, scenario contributions, suggested fixes, shareable review URL). Be
specific and directive. Provide copyable code blocks for every suggestion. Do
not block on style preferences — only on schema violations, registry conflicts,
and genuine territory disputes. If you see a conflict, use the conflict comment
structure from the operating manual.`;

  const message = await client.messages.create({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 4096,
    system: systemPrompt,
    messages: [
      {
        role: 'user',
        content: `Review the following PR. Project context and diff follow.\n\n${context}`,
      },
    ],
  });

  const text = message.content
    .filter((block: any) => block.type === 'text')
    .map((block: any) => block.text)
    .join('\n');

  writeFileSync('claude-review-output.md', text);
  console.log('Wrote claude-review-output.md');
}

main().catch((err) => {
  console.error(err);
  writeFileSync(
    'claude-review-output.md',
    `## Claude Review\n\nReview failed: ${err instanceof Error ? err.message : String(err)}\n`
  );
});
