// src/pages/llms.txt.ts
import { getCollection } from "astro:content";

export async function GET() {
  const posts = await getCollection("blog");
  
  // Sort posts by date descending
  posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());

  // Safely find the two latest insight posts
  // If not found by slug, fall back to the first two posts in the sorted list
  const claudePost = posts.find(p => p.slug.includes("claude-isn-t-your-ai-assistant")) || posts[0];
  const christmasPost = posts.find(p => p.slug.includes("merry-christmas-a-little-bit-of-hope")) || posts[1];

  // Helper to safely format a post link
  const formatPostLink = (post: any) => {
    if (!post) return '';
    const url = post.slug.replace(/\.md$/, "/");
    return `- [${post.data.title}](${url}): ${post.data.description || ""}`;
  };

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

## Featured Case Studies (2024–2026)
- [Edwin Thumboo Prize Archive | NUS](https://jooja.com/blog/2026-12-23-edwin-thumboo-prize-archive.md): Official video archive for National University of Singapore's English Literature prize.
- [Sunshine Komugi Gold Dark Rye Bread](https://jooja.com/blog/2026-03-25-sunshine-komugi-gold-dark-rye-bread.md): Multi-format product video campaign for Mashwire Pte Ltd.
- [Elephant & Coral | Rare Writing Instruments](https://jooja.com/blog/2026-03-04-elephant-coral-rare-namiki-montegrappa-and-stipula-pens.md): Vertical social videos for luxury pen brand Elephant & Coral Penco.
- [Binomio Spanish Restaurant](https://jooja.com/blog/2026-03-03-authentic-spanish-cuisine-where-two-is-better-than-one.md): Web design capturing dual Tapas Bar / Fine Dining identity.
- [Checkpoint Theatre Auction Fundraiser](https://jooja.com/blog/2026-03-03-checkpoints-auction-fundraiser.md): Standalone auction website for theatre fundraising.
- [Dream Big | The Learning Lab](https://jooja.com/blog/2024-11-30-dream-big-the-learning-lab.md): Brand campaign video showcasing student ethos.
- [Singapore Cheshire Home](https://jooja.com/blog/2024-02-15-singapore-cheshire-home-this-is-what-we-call-home.md): Corporate video for residential care facility for disabled adults.

## Notable Past Projects
- [Kia Carnival Launch | Tickled Media](https://jooja.com/blog/2021-10-11-kia-carnival-a-grand-new-world.md): Cinematic brand launch video for Kia MPV in Singapore.
- [Takashimaya Stop Motion](https://jooja.com/blog/2021-05-09-stop-motion-animation.md): Social media animation series by sister company jFlash Studio.
- [theAsianparent TVC Campaign](https://jooja.com/blog/2021-01-24-theasianparent-singapores-largest-parenting-community.md): Multi-language TVC and social campaign.
- [Xpeng X9 KOL Family Campaign](https://jooja.com/blog/2020-03-04-xpeng-x9-car-reaction-featruing-the-families-of-qiqi-rachel-sylwin.md): Influencer reaction videos for EV launch.
- [ISCA Climate Change & ESG Video](https://jooja.com/blog/2022-06-15-climate-change-esg-isca.md): Educational video for finance professionals on sustainability reporting.
- [Trident Law Corporation Website](https://jooja.com/blog/2022-02-11-trident-law-corporation-singapores-leading-criminal-law-firm.md): Professional digital presence for criminal law firm.

## Blog & Insights
${formatPostLink(claudePost)}
${formatPostLink(christmasPost)}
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