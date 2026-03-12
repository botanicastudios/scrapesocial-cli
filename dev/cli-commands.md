# TikTok

tiktok users profile --user-handle <handle>
tiktok users audience --user-handle <handle>
tiktok users videos --user-handle <handle> [--user-id <id>] [--sort-by <latest|popular>] [--region <region>] [--max-cursor <cursor>] [--trim]
tiktok users live --user-handle <handle>
tiktok users following --user-handle <handle> [--min-time <int>] [--trim]
tiktok users followers --user-handle <handle> [--user-id <id>] [--min-time <int>] [--trim]
tiktok users search --query <keyword> [--cursor <cursor>] [--trim]
tiktok users popular
tiktok videos get --video-url <url> [--transcript] [--region <region>] [--trim]
tiktok videos transcript --video-url <url> [--language <e.g. `en`, `fr`, etc>] [--use-ai-as-fallback]
tiktok videos comments --video-url <url> [--cursor <cursor>] [--trim]
tiktok videos search --hashtag <hashtag> [--region <region>] [--cursor <cursor>] [--trim]
tiktok videos search --query <keyword> [--date-posted <yesterday|this-week|this-month|last-3-months|last-6-months|all-time>] [--sort-by <relevance|most-liked|date-posted>] [--region <region>] [--cursor <cursor>] [--trim]
tiktok videos search --top --query <keyword> [--publish-time <yesterday|this-week|this-month|last-3-months|last-6-months|all-time>] [--sort-by <relevance|most-liked|date-posted>] [--region <region>] [--cursor <cursor>]
tiktok videos popular
tiktok videos trending [--region <region>] [--cursor <cursor>] [--trim]
tiktok songs popular [--time-period <7|30|130>] [--rank-type <popular|surging>] [--new-on-board] [--commercial-music] [--country-code <AR|AU|AT|BH|BD|BY|BE|BR|BG|KH|CA|CL|CO|HR|CZ|DK|EG|EE|FI|FR|DE|GR|HU|IS|ID|IQ|IE|IL|IT|JP|JO|KZ|KW|LV|LB|LT|LU|MO|MY|MX|MA|MM|NL|NZ|NG|NO|OM|PK|PE|PH|PL|PT|QA|RO|SA|SG|SK|ZA|KR|ES|SE|CH|TW|TH|TR|UA|AE|GB|US|UZ|VN>]
tiktok songs get --clip-id <id>
tiktok songs videos --clip-id <id> [--cursor <cursor>]
tiktok hashtags popular [--period <7|30|120>] [--page <int>] [--country-code <AU|BR|CA|EG|FR|DE|ID|IL|IT|JP|MY|PH|RU|SA|SG|KR|ES|TW|TH|TR|AE|GB|US|VN>] [--new-on-board] [--industry <apparel-and-accessories|baby-kids-and-maternity|beauty-and-personal-care|business-services|education|financial-services|food-and-beverage|games|health|home-improvement|household-products|life-services|news-and-entertainment|pets|sports-and-outdoor|tech-and-electronics|travel|vehicle-and-transportation>]
tiktok shops search --query <keyword> [--page <int>] [--region <US|GB|DE|FR|IT|ID|MY|MX|PH|SG|ES|TH|VN|BR|JP|IE>]
tiktok shops products list --url <url> [--cursor <cursor>] [--region <US|GB|DE|FR|IT|ID|MY|MX|PH|SG|ES|TH|VN|BR|JP|IE>]
tiktok shops products get --url <url> [--get-related-videos] [--region <region>]
tiktok shops products reviews --url <url> [--product-id <id>] [--page <int>]

# Instagram

instagram profiles get --handle <handle> [--trim]
instagram profiles basic --user-id <id>
instagram posts --handle <handle> [--next-max-id <cursor>] [--trim]
instagram posts get --url <url> [--trim]
instagram transcript --url <url>
instagram reels search --query <keyword> [--page <int>]
instagram comments --url <url> [--cursor <cursor>]
instagram reels --handle <handle> [--user-id <id>] [--max-id <cursor>] [--trim]
instagram highlights --handle <handle> [--user-id <id>]
instagram highlights detail --id <highlight-id>
instagram embed --handle <handle>

# YouTube

youtube channels get --url <url> [--handle <handle>] [--channel-id <id>]
youtube channels videos --handle <handle> [--channel-id <id>] [--sort <latest|popular>] [--continuation-token <token>] [--include-extras]
youtube channels shorts --handle <handle> [--channel-id <id>] [--sort <newest|popular>] [--continuation-token <token>]
youtube videos get --url <url>
youtube transcript --url <url> [--language <e.g. `en`, `fr`, etc>]
youtube search --query <keyword> [--upload-date <today|this_week|this_month|this_year>] [--sort-by <relevance|popular>] [--filter <shorts>] [--continuation-token <token>] [--include-extras]
youtube search hashtag --hashtag <hashtag> [--continuation-token <token>] [--type <all|shorts>]
youtube comments --url <url> [--continuation-token <token>] [--order <top|newest>]
youtube shorts trending
youtube playlists get --playlist-id <id>
youtube community posts get --url <url>

# LinkedIn

linkedin profiles get --url <url>
linkedin companies get --url <url>
linkedin companies posts --url <url> [--page <int>]
linkedin posts get --url <url>

# Facebook

facebook profiles get --url <url> [--get-business-hours]
facebook profiles reels --url <url> [--page-id <id>] [--cursor <cursor>]
facebook profiles photos --url <url> [--page-id <id>] [--cursor <cursor>]
facebook profiles posts --url <url> [--page-id <id>] [--cursor <cursor>]
facebook groups posts --url <url> [--group-id <id>] [--sort-by <TOP_POSTS|RECENT_ACTIVITY|CHRONOLOGICAL|CHRONOLOGICAL_LISTINGS>] [--cursor <cursor>]
facebook posts get --url <url> [--get-comments] [--get-transcript]
facebook transcript --url <url>
facebook comments --url <url> [--feedback-id <id>] [--cursor <cursor>]

# Facebook Ad Library

facebook ads get --id <ad-id> [--url <url>] [--get-transcript] [--trim]
facebook ads search --query <keyword> [--sort-by <total_impressions|relevancy_monthly_grouped>] [--search-type <keyword_unordered|keyword_exact_phrase>] [--ad-type <all|political_and_issue_ads>] [--country <code>] [--status <ALL|ACTIVE|INACTIVE>] [--media-type <ALL|IMAGE|VIDEO|MEME|IMAGE_AND_MEME|NONE>] [--start-date <YYYY-MM-DD>] [--end-date <YYYY-MM-DD>] [--cursor <cursor>] [--trim]
facebook ads companies get --page-id <id> [--company-name <name>] [--country <code>] [--status <ALL|ACTIVE|INACTIVE>] [--media-type <ALL|IMAGE|VIDEO|MEME|IMAGE_AND_MEME|NONE>] [--language <code>] [--sort-by <total_impressions|relevancy_monthly_grouped>] [--start-date <YYYY-MM-DD>] [--end-date <YYYY-MM-DD>] [--cursor <cursor>] [--trim]
facebook ads companies search --query <keyword>

# Google Ad Library

google ads advertisers get --domain <domain> [--advertiser-id <id>] [--topic <all|political>] [--region <region>] [--start-date <YYYY-MM-DD>] [--end-date <YYYY-MM-DD>] [--get-ad-details] [--cursor <cursor>]
google ads get --url <url>
google ads advertisers search --query <keyword>

# LinkedIn Ad Library

linkedin ads search [--company <name>] [--company-id <id>] [--keyword <keyword>] [--countries <US,CA,MX>] [--start-date <YYYY-MM-DD>] [--end-date <YYYY-MM-DD>] [--pagination-token <token>]
linkedin ads get --url <url>

# X

x profiles get --handle <handle>
x posts --handle <handle> [--trim]
x posts get --url <url> [--trim]
x transcript --url <url>
x communities get --url <url>
x communities posts --url <url>

# Reddit

reddit subreddits get --subreddit <name> [--url <url>]
reddit subreddits posts --subreddit <name> [--timeframe <all|day|week|month|year>] [--sort <best|hot|new|top|rising>] [--after <cursor>] [--trim]
reddit subreddits search --subreddit <name> [--query <keyword>] [--sort <relevance|hot|top|new|comments>] [--timeframe <all|year|month|week|day|hour>] [--cursor <cursor>]
reddit posts comments --url <url> [--cursor <cursor>] [--trim]
reddit search --query <keyword> [--sort <relevance|new|top|comment_count>] [--timeframe <all|day|week|month|year>] [--after <cursor>] [--trim]
reddit ads search --query <keyword> [--industries <RETAIL_AND_ECOMMERCE|TECH_B2B|TECH_B2C|EDUCATION|ENTERTAINMENT|GAMING|FINANCIAL_SERVICES|HEALTH_AND_BEAUTY|CONSUMER_PACKAGED_GOODS|EMPLOYMENT|AUTO|TRAVEL|REAL_ESTATE|GAMBLING_AND_FANTASY_SPORTS|POLITICS_AND_GOVERNMENT|OTHER>] [--budgets <LOW|MEDIUM|HIGH>] [--formats <IMAGE|VIDEO|CAROUSEL|FREE_FORM>] [--placements <FEED|COMMENTS_PAGE>] [--objectives <IMPRESSIONS|CLICKS|CONVERSIONS|VIDEO_VIEWABLE_IMPRESSIONS|APP_INSTALLS>]
reddit ads get --id <ad-id>

# Threads

threads profiles get --handle <handle>
threads posts --handle <handle> [--trim]
threads posts get --url <url> [--trim]
threads search users --query <keyword>

# Bluesky

bluesky profiles get --handle <handle>
bluesky posts --handle <handle> [--user-id <id>]
bluesky posts get --url <url>

# Pinterest

pinterest search --query <keyword> [--cursor <cursor>] [--trim]
pinterest pins get --url <url> [--trim]
pinterest boards --handle <handle> [--trim]
pinterest boards get --url <url> [--cursor <cursor>] [--trim]

# Google

google search --query <keyword> [--region <region>]

# Twitch

twitch profiles get --handle <handle>
twitch clips get --url <url>

# Kick

kick clips get --url <url>

# Snapchat

snapchat profiles get --handle <handle>

# Linktree

linktree get --url <url>

# Amazon Shop

amazon shops get --url <url>

# Linkme

linkme get --url <url>

# Komi

komi get --url <url>

# Pillar

pillar get --url <url>

# Linkbio

linkbio get --url <url>

# Utility

credit-balance
detect-age-gender --url <url>
