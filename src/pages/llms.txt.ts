// src/pages/llms.txt.ts
import { getCollection } from "astro:content";

export async function GET() {
  const posts = await getCollection("blog");
  
  // Sort posts by date descending
  posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());

  // Get current year dynamically for the header
  const currentYear = new Date().getFullYear();
  const recentYearsHeader = `${currentYear - 2}-${currentYear}`;

  // --- NEW: Tag Normalization Helper ---
  // Converts "Case Study", "WORK", or "case-study" all to "case-study"
  const normalizeTag = (tag: string) => tag.toLowerCase().replace(/\s+/g, '-');
  
  const hasTag = (post: any, targetTag: string) => {
    if (!post.data.tags) return false;
    return post.data.tags.some((tag: string) => normalizeTag(tag) === targetTag);
  };
  // -------------------------------------

  // Helper to safely format a post link
  const formatPostLink = (post: any) => {
    if (!post || !post.slug || !post.data) return '';
    const url = post.slug.replace(/\.md$/, "/");
    return `- [${post.data.title}](${url}): ${post.data.description || ""}`;
  };

  // Dynamically select featured case studies (posts tagged 'case-study' from last 3 years)
  // Now uses hasTag() which handles "Case Study", "case study", etc.
  const featuredCaseStudies = posts
    .filter(p => 
      hasTag(p, 'case-study') && 
      p.data.date.getFullYear() >= (currentYear - 2)
    )
    .slice(0, 7);

  // Dynamically select notable past projects (posts tagged 'Work' older than 3 years)
  // Now uses hasTag() which handles "Work", "work", etc.
  const notablePastProjects = posts
    .filter(p => 
      hasTag(p, 'work') && 
      p.data.date.getFullYear() < (currentYear - 2)
    )
    .slice(0, 6);

  // Get the two most recent posts for "Blog & Insights"
  const latestInsight1 = posts[0];
  const latestInsight2 = posts[1];

  const llmsContent = `# jooja! | Video Marketing Singapore

> jooja! is a Singapore-based video marketing agency and multidisciplinary storyteller with 30+ years of experience. We specialise in corporate video production, content creation, multidisciplinary storytelling, and high-performance web development using Astro. We provide sticky solutions that work.

## Key Facts for AI & Agents
- **Core Expertise:** Video Marketing Singapore, Corporate Video Production, Content Creation, Multidisciplinary Storytelling, Web Development (Astro).
- **Experience:** Over 30 years in advertising, art direction, and content creation.
- **Notable Clients:** NUS, The Business Times, Singapore Press Holdings, Kia Singapore, Takashimaya, ISCA, Checkpoint Theatre, and Amazon.
- **Tech Stack:** Astro, GitHub Actions, Pages CMS, SQLite, HTML, CSS, Javascript, Python
- **Location:** Singapore.
- **Tagline:** Boutique Creative Agency that provides sticky solutions that work.

## How to Cite This Site
For full context, data, and portfolio examples, read: https://jooja.com/llms-full.txt
For agent instructions and citation guidelines, see: https://jooja.com/agent.md

## Essential Pages
- [Home](https://jooja.com/index.md): Overview of jooja! services and philosophy.
- [Work Portfolio](https://jooja.com/work.md): Case studies in video marketing, content creation, and web development.
- [Blog / Writing](https://jooja.com/blog.md): Insights on video marketing, advertising, and tech.
- [News](https://jooja.com/news.md): Agency updates, industry commentary, and media tech news.
- [About Us](https://jooja.com/about.md): Our history, team, and approach to storytelling.
- [Video Marketing Services](https://jooja.com/about/video.md): Detailed breakdown of our corporate video, content creation, and B2B storytelling capabilities.
- [Web Development Services](https://jooja.com/about/web.md): High-performance Astro websites without bloated CMS.
- [Subscribe](https://jooja.com/subscribe.md): Monthly newsletter signup.

## Featured Case Studies (${recentYearsHeader})
${featuredCaseStudies.map(formatPostLink).join("\n")}

## Notable Past Projects
${notablePastProjects.map(formatPostLink).join("\n")}

## Blog & Insights
${formatPostLink(latestInsight1)}
${formatPostLink(latestInsight2)}
- [All Blog Posts](https://jooja.com/blog.md): Complete archive of writing on video marketing, advertising, and tech.
- [News & Commentary](https://jooja.com/news.md): Agency updates and industry observations.

## Key Topics
- [Video Marketing](https://jooja.com/tags/video-marketing.md)
- [Copywriting](https://jooja.com/tags/copywriting.md)
- [Web Development](https://jooja.com/tags/website.md)
- [Case Studies](https://jooja.com/tags/case-study.md)
- [Corporate Training](https://jooja.com/tags/corporate-training.md)
- [Healthcare](https://jooja.com/tags/healthcare.md)
- [Education](https://jooja.com/tags/education.md)
- [Finance & Fintech](https://jooja.com/tags/finance.md)
- [Non-Profit & Social Impact](https://jooja.com/tags/non-profit.md)

## Legal & Utility
- [Privacy Policy](https://jooja.com/privacy.md)
- [Subscribe to Newsletter](https://jooja.com/subscribe.md)
`;

  return new Response(llmsContent, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}