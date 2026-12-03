/** Crawlers that fetch pages to answer questions. Training-only bots are unchanged. */
export const AI_SEARCH_CRAWLERS = [
  'OAI-SearchBot',
  'ChatGPT-User',
  'PerplexityBot',
  'ClaudeBot',
  'Applebot',
  'Google-Extended',
] as const;

const RULES = ['Allow: /', 'Disallow: /dev', 'Disallow: /dev/'].join('\n');

export function robotsTxt(origin: string): string {
  const groups = ['User-agent: *', ...AI_SEARCH_CRAWLERS.map((name) => `User-agent: ${name}`)].map(
    (agent) => `${agent}\n${RULES}`,
  );
  return `${groups.join('\n\n')}\n\n# Answer-engine summary: ${origin}/llms.txt\nSitemap: ${origin}/sitemap.xml\n`;
}
