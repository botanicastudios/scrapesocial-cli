# Skills workflow guide

Use this directory when the user describes the research job first and the platform second. Pair the strongest discovery skill with any narrower enrichment skill that helps validate the result.

## One-time CLI setup

Install the CLI once before following any of the platform-specific skills:

```bash
npm install -g scrapesocial
```

## Fit matrix

`Strong` means the skill has direct commands for that workflow. `Support` means it is useful once you already know the account, page, post, video, community, or brand. `Limited` means it only helps secondarily or qualitatively.

| Skill | Lead generation | Influencer discovery | Brand monitoring | Competitor analysis | Content analytics | Trend research | Audience analysis |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `scrapesocial-facebook` | Support | Support | Strong | Strong | Strong | Support | Support |
| `scrapesocial-instagram` | Support | Strong | Strong | Strong | Strong | Support | Support |
| `scrapesocial-reddit` | Support | Limited | Strong | Strong | Strong | Strong | Strong |
| `scrapesocial-tiktok` | Strong | Strong | Strong | Strong | Strong | Strong | Strong |
| `scrapesocial-x` | Limited | Limited | Support | Support | Support | Limited | Limited |
| `scrapesocial-youtube` | Support | Strong | Strong | Strong | Strong | Strong | Support |

## Goal-first routing

- **Lead generation**: Start with `scrapesocial-tiktok` for creator and shop discovery, `scrapesocial-youtube` for channel discovery, and `scrapesocial-reddit` for demand-led prospecting. Use `scrapesocial-instagram`, `scrapesocial-facebook`, and `scrapesocial-x` mostly to qualify known handles, pages, brands, or communities.
- **Influencer discovery**: Start with `scrapesocial-tiktok`, `scrapesocial-instagram`, or `scrapesocial-youtube`. Use `scrapesocial-facebook` and `scrapesocial-x` mainly to vet creators you already found elsewhere.
- **Brand monitoring**: Use the platform-native skill for the brand's main surface: `scrapesocial-facebook` for pages, groups, and ads; `scrapesocial-instagram` for feed, reels, and highlights; `scrapesocial-tiktok` for creators, videos, and shops; `scrapesocial-youtube` for channels and comments; `scrapesocial-x` for handles and communities; `scrapesocial-reddit` for mentions and subreddits.
- **Competitor analysis**: Start with each competitor's owned surface first, then move into discovery or audience surfaces. Facebook ads, TikTok shops, YouTube channels, and Reddit ad search are especially useful for competitor comparisons.
- **Competitor ad tracking**: Use `competitor-ad-tracking` when the task is paid-ad-library research across Meta, Google, LinkedIn, or Reddit first and platform-specific social research second. It focuses on repeatable extraction, change tracking, message mapping, and differentiation rather than copied creative.
- **Content analytics**: Use list commands to build a sample, then detail, transcript, and comment commands to explain why individual posts or videos matter.
- **Trend research**: Prefer discovery-first skills such as `scrapesocial-tiktok`, `scrapesocial-youtube`, and `scrapesocial-reddit`. Use Facebook groups or Meta ads as supporting signals, and Instagram reels search for trend validation.
- **Audience analysis**: Treat `scrapesocial-tiktok` as the strongest audience workflow because it includes explicit audience data. On the other platforms, audience analysis is usually qualitative and should start from comments, community posts, or subreddit discussions.

## High-value playbooks

### Influencer discovery

- `scrapesocial-tiktok`: Start with `tiktok users search`, `tiktok videos search --query`, or `tiktok videos trending` to surface creators. Use the returned handles and video URLs to build a seed list, then qualify each creator with `tiktok users audience` and `tiktok users videos --sort-by popular` for audience fit, content repeatability, and sponsor fit.
- `scrapesocial-instagram`: Use `instagram reels search` to find niche creators, then `instagram profiles get`, `instagram reels`, and `instagram highlights` to vet them. Reuse returned `user_id`, reel URLs, and highlight IDs so follow-up analysis stays on the same account instead of repeating discovery.
- `scrapesocial-youtube`: Use `youtube search`, `youtube search hashtag`, or `youtube shorts trending` to find channels, then `youtube channels get`, `youtube channels shorts`, and `youtube channels videos` to compare niche fit, format mix, and publishing consistency.
- `scrapesocial-facebook` and `scrapesocial-twitter`: Use `facebook profiles get` and `facebook profiles reels`, or `x profiles get` and `x posts`, to vet shortlisted creators from other platforms. Treat both skills as enrichment, not cold-sourcing.

### Audience analysis

- `scrapesocial-tiktok`: Start with `tiktok users audience` for the strongest audience breakdown in this repo, then add `tiktok videos comments` or `tiktok users followers` to sample audience language. Use the audience data to screen creator fit, then use comment and follower samples to map pain points, objections, and buying signals.
- `scrapesocial-reddit`: Use `reddit search` to find live demand, `reddit subreddits get` or `reddit subreddits posts` to find the right communities, then `reddit posts comments` to mine objections, jobs-to-be-done, and repeated phrasing.
- `scrapesocial-youtube`, `scrapesocial-instagram`, and `scrapesocial-facebook`: Pair `youtube comments`, `instagram comments`, or `facebook comments` with the matching detail or transcript command to compare the content angle against audience reaction.
- `scrapesocial-twitter`: Use `x communities posts` or `x posts get` only as supplemental qualitative signal. This skill is not the right choice when the task needs follower-graph or reply-depth audience analysis.

## Selection notes

- Use one discovery-heavy skill to find candidates, then switch to the matching platform skill for deeper auditing.
- Use comments, replies, and community discussion for qualitative audience analysis when demographic data is unavailable.
- Use ads, shops, playlists, or highlights when the user cares about packaging, positioning, or monetization rather than just content.
- Stay realistic about limitations: some skills are best for enrichment of known entities, not cold outbound list building.
