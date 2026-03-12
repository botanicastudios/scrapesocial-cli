export type CommandOptionCatalogEntry = {
  name: string;
  required: boolean;
  takesValue: boolean;
  placeholder: string | null;
  queryName: string | null;
  description: string | null;
  creditCost?: number | null;
};

export type CommandVariantCatalogEntry = {
  id: string;
  commandPath: string[];
  endpoint: string;
  title: string;
  example: string;
  options: CommandOptionCatalogEntry[];
  creditCost?: number | null;
};

export const COMMAND_VARIANTS: CommandVariantCatalogEntry[] = [
  {
    "id": "tiktok users profile",
    "commandPath": [
      "tiktok",
      "users",
      "profile"
    ],
    "endpoint": "/v1/tiktok/profile",
    "title": "Profile",
    "example": "scrapesocial tiktok users profile --user-handle <handle>",
    "options": [
      {
        "name": "user-handle",
        "required": true,
        "takesValue": true,
        "placeholder": "handle",
        "queryName": "handle",
        "description": "TikTok handle"
      }
    ]
  },
  {
    "id": "tiktok users audience",
    "commandPath": [
      "tiktok",
      "users",
      "audience"
    ],
    "endpoint": "/v1/tiktok/user/audience",
    "title": "User's Audience Demographics",
    "example": "scrapesocial tiktok users audience --user-handle <handle>",
    "creditCost": 26,
    "options": [
      {
        "name": "user-handle",
        "required": true,
        "takesValue": true,
        "placeholder": "handle",
        "queryName": "handle",
        "description": "TikTok handle"
      }
    ]
  },
  {
    "id": "tiktok users videos",
    "commandPath": [
      "tiktok",
      "users",
      "videos"
    ],
    "endpoint": "/v3/tiktok/profile/videos",
    "title": "Profile Videos",
    "example": "scrapesocial tiktok users videos --user-handle <handle> [--user-id <id>] [--sort-by <latest|popular>] [--region <region>] [--max-cursor <cursor>] [--trim]",
    "options": [
      {
        "name": "user-handle",
        "required": true,
        "takesValue": true,
        "placeholder": "handle",
        "queryName": "handle",
        "description": "TikTok handle"
      },
      {
        "name": "user-id",
        "required": false,
        "takesValue": true,
        "placeholder": "id",
        "queryName": "user_id",
        "description": "TikTok user id. Use this for faster responses."
      },
      {
        "name": "sort-by",
        "required": false,
        "takesValue": true,
        "placeholder": "latest|popular",
        "queryName": "sort_by",
        "description": "What to sort by"
      },
      {
        "name": "region",
        "required": false,
        "takesValue": true,
        "placeholder": "region",
        "queryName": "region",
        "description": "Region (Country) you want the proxy in. Defaults to US."
      },
      {
        "name": "max-cursor",
        "required": false,
        "takesValue": true,
        "placeholder": "cursor",
        "queryName": "max_cursor",
        "description": "Cursor to get more videos. Get 'max_cursor' from previous response."
      },
      {
        "name": "trim",
        "required": false,
        "takesValue": false,
        "placeholder": null,
        "queryName": "trim",
        "description": "Set to true for a trimmed down version of the response"
      }
    ]
  },
  {
    "id": "tiktok users live",
    "commandPath": [
      "tiktok",
      "users",
      "live"
    ],
    "endpoint": "/v1/tiktok/user/live",
    "title": "TikTok Live",
    "example": "scrapesocial tiktok users live --user-handle <handle>",
    "options": [
      {
        "name": "user-handle",
        "required": true,
        "takesValue": true,
        "placeholder": "handle",
        "queryName": "handle",
        "description": "TikTok handle"
      }
    ]
  },
  {
    "id": "tiktok users following",
    "commandPath": [
      "tiktok",
      "users",
      "following"
    ],
    "endpoint": "/v1/tiktok/user/following",
    "title": "Following",
    "example": "scrapesocial tiktok users following --user-handle <handle> [--min-time <int>] [--trim]",
    "options": [
      {
        "name": "user-handle",
        "required": true,
        "takesValue": true,
        "placeholder": "handle",
        "queryName": "handle",
        "description": "TikTok handle"
      },
      {
        "name": "min-time",
        "required": false,
        "takesValue": true,
        "placeholder": "int",
        "queryName": "min_time",
        "description": "Used to paginate. Get 'min_time' from previous response."
      },
      {
        "name": "trim",
        "required": false,
        "takesValue": false,
        "placeholder": null,
        "queryName": "trim",
        "description": "Set to true to get a trimmed response"
      }
    ]
  },
  {
    "id": "tiktok users followers",
    "commandPath": [
      "tiktok",
      "users",
      "followers"
    ],
    "endpoint": "/v1/tiktok/user/followers",
    "title": "Followers",
    "example": "scrapesocial tiktok users followers --user-handle <handle> [--user-id <id>] [--min-time <int>] [--trim]",
    "options": [
      {
        "name": "user-handle",
        "required": true,
        "takesValue": true,
        "placeholder": "handle",
        "queryName": "handle",
        "description": "TikTok handle"
      },
      {
        "name": "user-id",
        "required": false,
        "takesValue": true,
        "placeholder": "id",
        "queryName": "user_id",
        "description": "User id. Use this for faster response times."
      },
      {
        "name": "min-time",
        "required": false,
        "takesValue": true,
        "placeholder": "int",
        "queryName": "min_time",
        "description": "Used to paginate. Get 'min_time' from previous response."
      },
      {
        "name": "trim",
        "required": false,
        "takesValue": false,
        "placeholder": null,
        "queryName": "trim",
        "description": "Set to true to get a trimmed response"
      }
    ]
  },
  {
    "id": "tiktok users search",
    "commandPath": [
      "tiktok",
      "users",
      "search"
    ],
    "endpoint": "/v1/tiktok/search/users",
    "title": "Search Users",
    "example": "scrapesocial tiktok users search --query <keyword> [--cursor <cursor>] [--trim]",
    "options": [
      {
        "name": "query",
        "required": true,
        "takesValue": true,
        "placeholder": "keyword",
        "queryName": "query",
        "description": "Search query for users"
      },
      {
        "name": "cursor",
        "required": false,
        "takesValue": true,
        "placeholder": "cursor",
        "queryName": "cursor",
        "description": "Cursor to get more users. Get 'cursor' from previous response."
      },
      {
        "name": "trim",
        "required": false,
        "takesValue": false,
        "placeholder": null,
        "queryName": "trim",
        "description": "Set to true to get a trimmed response"
      }
    ]
  },
  {
    "id": "tiktok users popular",
    "commandPath": [
      "tiktok",
      "users",
      "popular"
    ],
    "endpoint": "/v1/tiktok/creators/popular",
    "title": "Get popular creators",
    "example": "scrapesocial tiktok users popular",
    "options": []
  },
  {
    "id": "tiktok videos get",
    "commandPath": [
      "tiktok",
      "videos",
      "get"
    ],
    "endpoint": "/v2/tiktok/video",
    "title": "Video Info",
    "example": "scrapesocial tiktok videos get --video-url <url> [--transcript] [--region <region>] [--trim]",
    "options": [
      {
        "name": "video-url",
        "required": true,
        "takesValue": true,
        "placeholder": "url",
        "queryName": "url",
        "description": "TikTok video URL"
      },
      {
        "name": "transcript",
        "required": false,
        "takesValue": false,
        "placeholder": null,
        "queryName": "get_transcript",
        "description": "Get transcript of the video"
      },
      {
        "name": "region",
        "required": false,
        "takesValue": true,
        "placeholder": "region",
        "queryName": "region",
        "description": "Region of the proxy. Sometimes you'll need to specify the region if you're not getting a response. Commonly for videos from the Phillipines, in which case you'd use 'PH'. Use 2 letter country codes like US, GB, FR, etc"
      },
      {
        "name": "trim",
        "required": false,
        "takesValue": false,
        "placeholder": null,
        "queryName": "trim",
        "description": "Set to true to get a trimmed response"
      }
    ]
  },
  {
    "id": "tiktok videos transcript",
    "commandPath": [
      "tiktok",
      "videos",
      "transcript"
    ],
    "endpoint": "/v1/tiktok/video/transcript",
    "title": "Transcript",
    "example": "scrapesocial tiktok videos transcript --video-url <url> [--language <e.g. `en`, `fr`, etc>] [--use-ai-as-fallback]",
    "options": [
      {
        "name": "video-url",
        "required": true,
        "takesValue": true,
        "placeholder": "url",
        "queryName": "url",
        "description": "TikTok video URL"
      },
      {
        "name": "language",
        "required": false,
        "takesValue": true,
        "placeholder": "e.g. `en`, `fr`, etc",
        "queryName": "language",
        "description": "Language of the transcript. 2 letter language code, ie 'en', 'es', 'fr', 'de', 'it', 'ja', 'ko', 'zh'"
      },
      {
        "name": "use-ai-as-fallback",
        "required": false,
        "takesValue": false,
        "placeholder": null,
        "queryName": "use_ai_as_fallback",
        "description": "Use AI as a fallback when no transcript is found. Costs 10 credits and only works for videos under 2 minutes.",
        "creditCost": 10
      }
    ]
  },
  {
    "id": "tiktok videos comments",
    "commandPath": [
      "tiktok",
      "videos",
      "comments"
    ],
    "endpoint": "/v1/tiktok/video/comments",
    "title": "Comments",
    "example": "scrapesocial tiktok videos comments --video-url <url> [--cursor <cursor>] [--trim]",
    "options": [
      {
        "name": "video-url",
        "required": true,
        "takesValue": true,
        "placeholder": "url",
        "queryName": "url",
        "description": "TikTok video URL"
      },
      {
        "name": "cursor",
        "required": false,
        "takesValue": true,
        "placeholder": "cursor",
        "queryName": "cursor",
        "description": "Cursor to get more comments. Get 'cursor' from previous response."
      },
      {
        "name": "trim",
        "required": false,
        "takesValue": false,
        "placeholder": null,
        "queryName": "trim",
        "description": "Set to true to get a trimmed response"
      }
    ]
  },
  {
    "id": "tiktok videos search hashtag",
    "commandPath": [
      "tiktok",
      "videos",
      "search"
    ],
    "endpoint": "/v1/tiktok/search/hashtag",
    "title": "Search by Hashtag",
    "example": "scrapesocial tiktok videos search --hashtag <hashtag> [--region <region>] [--cursor <cursor>] [--trim]",
    "options": [
      {
        "name": "hashtag",
        "required": true,
        "takesValue": true,
        "placeholder": "hashtag",
        "queryName": "hashtag",
        "description": "Hashtag to search for (without #)"
      },
      {
        "name": "region",
        "required": false,
        "takesValue": true,
        "placeholder": "region",
        "queryName": "region",
        "description": "Region the proxy will be set to. Note: this isn't going to grab you all tiktoks from this region, you're just setting the proxy there."
      },
      {
        "name": "cursor",
        "required": false,
        "takesValue": true,
        "placeholder": "cursor",
        "queryName": "cursor",
        "description": "Cursor to get more videos. Get 'cursor' from previous response."
      },
      {
        "name": "trim",
        "required": false,
        "takesValue": false,
        "placeholder": null,
        "queryName": "trim",
        "description": "Set to true to get a trimmed response"
      }
    ]
  },
  {
    "id": "tiktok videos search query",
    "commandPath": [
      "tiktok",
      "videos",
      "search"
    ],
    "endpoint": "/v1/tiktok/search/keyword",
    "title": "Search by Keyword",
    "example": "scrapesocial tiktok videos search --query <keyword> [--date-posted <yesterday|this-week|this-month|last-3-months|last-6-months|all-time>] [--sort-by <relevance|most-liked|date-posted>] [--region <region>] [--cursor <cursor>] [--trim]",
    "options": [
      {
        "name": "query",
        "required": true,
        "takesValue": true,
        "placeholder": "keyword",
        "queryName": "query",
        "description": "Keyword to search for"
      },
      {
        "name": "date-posted",
        "required": false,
        "takesValue": true,
        "placeholder": "yesterday|this-week|this-month|last-3-months|last-6-months|all-time",
        "queryName": "date_posted",
        "description": "Time Frame"
      },
      {
        "name": "sort-by",
        "required": false,
        "takesValue": true,
        "placeholder": "relevance|most-liked|date-posted",
        "queryName": "sort_by",
        "description": "Sort by"
      },
      {
        "name": "region",
        "required": false,
        "takesValue": true,
        "placeholder": "region",
        "queryName": "region",
        "description": "Note, this doesn't filter the tiktoks only in a specfic region, it puts the proxy there. Use it in case you want to scrape posts only available for some country. Use 2 letter country codes like US, GB, FR, etc"
      },
      {
        "name": "cursor",
        "required": false,
        "takesValue": true,
        "placeholder": "cursor",
        "queryName": "cursor",
        "description": "Cursor to get more videos. Get 'cursor' from previous response."
      },
      {
        "name": "trim",
        "required": false,
        "takesValue": false,
        "placeholder": null,
        "queryName": "trim",
        "description": "Set to true to get a trimmed response"
      }
    ]
  },
  {
    "id": "tiktok videos search top",
    "commandPath": [
      "tiktok",
      "videos",
      "search"
    ],
    "endpoint": "/v1/tiktok/search/top",
    "title": "Top Search",
    "example": "scrapesocial tiktok videos search --top --query <keyword> [--publish-time <yesterday|this-week|this-month|last-3-months|last-6-months|all-time>] [--sort-by <relevance|most-liked|date-posted>] [--region <region>] [--cursor <cursor>]",
    "options": [
      {
        "name": "top",
        "required": true,
        "takesValue": false,
        "placeholder": null,
        "queryName": null,
        "description": "Use --top to search top results with this command"
      },
      {
        "name": "query",
        "required": true,
        "takesValue": true,
        "placeholder": "keyword",
        "queryName": "query",
        "description": "Keyword to search for"
      },
      {
        "name": "publish-time",
        "required": false,
        "takesValue": true,
        "placeholder": "yesterday|this-week|this-month|last-3-months|last-6-months|all-time",
        "queryName": "publish_time",
        "description": "Time Frame TikTok was posted"
      },
      {
        "name": "sort-by",
        "required": false,
        "takesValue": true,
        "placeholder": "relevance|most-liked|date-posted",
        "queryName": "sort_by",
        "description": "Sort by"
      },
      {
        "name": "region",
        "required": false,
        "takesValue": true,
        "placeholder": "region",
        "queryName": "region",
        "description": "Note, this doesn't filter the tiktoks only in a specfic region, it puts the proxy there. Use it in case you want to scrape posts only available for some country. Use 2 letter country codes like US, GB, FR, etc"
      },
      {
        "name": "cursor",
        "required": false,
        "takesValue": true,
        "placeholder": "cursor",
        "queryName": "cursor",
        "description": "Cursor to get more videos. Get 'cursor' from previous response."
      }
    ]
  },
  {
    "id": "tiktok videos popular",
    "commandPath": [
      "tiktok",
      "videos",
      "popular"
    ],
    "endpoint": "/v1/tiktok/videos/popular",
    "title": "Get popular videos",
    "example": "scrapesocial tiktok videos popular",
    "options": []
  },
  {
    "id": "tiktok videos trending",
    "commandPath": [
      "tiktok",
      "videos",
      "trending"
    ],
    "endpoint": "/v1/tiktok/get-trending-feed",
    "title": "Trending Feed",
    "example": "scrapesocial tiktok videos trending [--region <region>] [--cursor <cursor>] [--trim]",
    "options": [
      {
        "name": "region",
        "required": false,
        "takesValue": true,
        "placeholder": "region",
        "queryName": "region",
        "description": "Where you want the proxy to be. This doesn't mean that you will only see TikToks from this region, you will just see the content that isn't banned in that region."
      },
      {
        "name": "cursor",
        "required": false,
        "takesValue": true,
        "placeholder": "cursor",
        "queryName": "cursor",
        "description": null
      },
      {
        "name": "trim",
        "required": false,
        "takesValue": false,
        "placeholder": null,
        "queryName": "trim",
        "description": "Set to true to get a trimmed response."
      }
    ]
  },
  {
    "id": "tiktok songs popular",
    "commandPath": [
      "tiktok",
      "songs",
      "popular"
    ],
    "endpoint": "/v1/tiktok/songs/popular",
    "title": "Get popular songs",
    "example": "scrapesocial tiktok songs popular [--time-period <7|30|130>] [--rank-type <popular|surging>] [--new-on-board] [--commercial-music] [--country-code <AR|AU|AT|BH|BD|BY|BE|BR|BG|KH|CA|CL|CO|HR|CZ|DK|EG|EE|FI|FR|DE|GR|HU|IS|ID|IQ|IE|IL|IT|JP|JO|KZ|KW|LV|LB|LT|LU|MO|MY|MX|MA|MM|NL|NZ|NG|NO|OM|PK|PE|PH|PL|PT|QA|RO|SA|SG|SK|ZA|KR|ES|SE|CH|TW|TH|TR|UA|AE|GB|US|UZ|VN>]",
    "options": [
      {
        "name": "time-period",
        "required": false,
        "takesValue": true,
        "placeholder": "7|30|130",
        "queryName": "timePeriod",
        "description": "Time period to get popular songs from"
      },
      {
        "name": "rank-type",
        "required": false,
        "takesValue": true,
        "placeholder": "popular|surging",
        "queryName": "rankType",
        "description": "Get popular or surging songs"
      },
      {
        "name": "new-on-board",
        "required": false,
        "takesValue": false,
        "placeholder": null,
        "queryName": "newOnBoard",
        "description": "New to top 100"
      },
      {
        "name": "commercial-music",
        "required": false,
        "takesValue": false,
        "placeholder": null,
        "queryName": "commercialMusic",
        "description": "Approved for business use?"
      },
      {
        "name": "country-code",
        "required": false,
        "takesValue": true,
        "placeholder": "AR|AU|AT|BH|BD|BY|BE|BR|BG|KH|CA|CL|CO|HR|CZ|DK|EG|EE|FI|FR|DE|GR|HU|IS|ID|IQ|IE|IL|IT|JP|JO|KZ|KW|LV|LB|LT|LU|MO|MY|MX|MA|MM|NL|NZ|NG|NO|OM|PK|PE|PH|PL|PT|QA|RO|SA|SG|SK|ZA|KR|ES|SE|CH|TW|TH|TR|UA|AE|GB|US|UZ|VN",
        "queryName": "countryCode",
        "description": "Country code to get popular songs from"
      }
    ]
  },
  {
    "id": "tiktok songs get",
    "commandPath": [
      "tiktok",
      "songs",
      "get"
    ],
    "endpoint": "/v1/tiktok/song",
    "title": "Get Song Details",
    "example": "scrapesocial tiktok songs get --clip-id <id>",
    "options": [
      {
        "name": "clip-id",
        "required": true,
        "takesValue": true,
        "placeholder": "id",
        "queryName": "clipId",
        "description": "This is a little confusing because this isn't songId like you'd think. It is the clipId. I guess because you can clip different portions of a song 🤷‍♂️"
      }
    ]
  },
  {
    "id": "tiktok songs videos",
    "commandPath": [
      "tiktok",
      "songs",
      "videos"
    ],
    "endpoint": "/v1/tiktok/song/videos",
    "title": "TikToks using Song",
    "example": "scrapesocial tiktok songs videos --clip-id <id> [--cursor <cursor>]",
    "options": [
      {
        "name": "clip-id",
        "required": true,
        "takesValue": true,
        "placeholder": "id",
        "queryName": "clipId",
        "description": "This is clipId. Can be found on a url like so: https://www.tiktok.com/music/That%27s-Who-I-Praise-7370375686554782506, where 7370375686554782506 is the clipId"
      },
      {
        "name": "cursor",
        "required": false,
        "takesValue": true,
        "placeholder": "cursor",
        "queryName": "cursor",
        "description": "The cursor to get the next page of results."
      }
    ]
  },
  {
    "id": "tiktok hashtags popular",
    "commandPath": [
      "tiktok",
      "hashtags",
      "popular"
    ],
    "endpoint": "/v1/tiktok/hashtags/popular",
    "title": "Get popular hashtags",
    "example": "scrapesocial tiktok hashtags popular [--period <7|30|120>] [--page <int>] [--country-code <AU|BR|CA|EG|FR|DE|ID|IL|IT|JP|MY|PH|RU|SA|SG|KR|ES|TW|TH|TR|AE|GB|US|VN>] [--new-on-board] [--industry <apparel-and-accessories|baby-kids-and-maternity|beauty-and-personal-care|business-services|education|financial-services|food-and-beverage|games|health|home-improvement|household-products|life-services|news-and-entertainment|pets|sports-and-outdoor|tech-and-electronics|travel|vehicle-and-transportation>]",
    "options": [
      {
        "name": "period",
        "required": false,
        "takesValue": true,
        "placeholder": "7|30|120",
        "queryName": "period",
        "description": "Time period in days (7, 30, or 120)"
      },
      {
        "name": "page",
        "required": false,
        "takesValue": true,
        "placeholder": "int",
        "queryName": "page",
        "description": "Page number"
      },
      {
        "name": "country-code",
        "required": false,
        "takesValue": true,
        "placeholder": "AU|BR|CA|EG|FR|DE|ID|IL|IT|JP|MY|PH|RU|SA|SG|KR|ES|TW|TH|TR|AE|GB|US|VN",
        "queryName": "countryCode",
        "description": "Country code to get popular hashtags from"
      },
      {
        "name": "new-on-board",
        "required": false,
        "takesValue": false,
        "placeholder": null,
        "queryName": "newOnBoard",
        "description": "Show only newly trending hashtags"
      },
      {
        "name": "industry",
        "required": false,
        "takesValue": true,
        "placeholder": "apparel-and-accessories|baby-kids-and-maternity|beauty-and-personal-care|business-services|education|financial-services|food-and-beverage|games|health|home-improvement|household-products|life-services|news-and-entertainment|pets|sports-and-outdoor|tech-and-electronics|travel|vehicle-and-transportation",
        "queryName": "industry",
        "description": "Industry to get popular hashtags from."
      }
    ]
  },
  {
    "id": "tiktok shops search",
    "commandPath": [
      "tiktok",
      "shops",
      "search"
    ],
    "endpoint": "/v1/tiktok/shop/search",
    "title": "Shop Search",
    "example": "scrapesocial tiktok shops search --query <keyword> [--page <int>] [--region <US|GB|DE|FR|IT|ID|MY|MX|PH|SG|ES|TH|VN|BR|JP|IE>]",
    "options": [
      {
        "name": "query",
        "required": true,
        "takesValue": true,
        "placeholder": "keyword",
        "queryName": "query",
        "description": "Term you want to search for"
      },
      {
        "name": "page",
        "required": false,
        "takesValue": true,
        "placeholder": "int",
        "queryName": "page",
        "description": "Page number to retrieve"
      },
      {
        "name": "region",
        "required": false,
        "takesValue": true,
        "placeholder": "US|GB|DE|FR|IT|ID|MY|MX|PH|SG|ES|TH|VN|BR|JP|IE",
        "queryName": "region",
        "description": "Region to search shop products in."
      }
    ]
  },
  {
    "id": "tiktok shops products list",
    "commandPath": [
      "tiktok",
      "shops",
      "products",
      "list"
    ],
    "endpoint": "/v1/tiktok/shop/products",
    "title": "Shop Products",
    "example": "scrapesocial tiktok shops products list --url <url> [--cursor <cursor>] [--region <US|GB|DE|FR|IT|ID|MY|MX|PH|SG|ES|TH|VN|BR|JP|IE>]",
    "options": [
      {
        "name": "url",
        "required": true,
        "takesValue": true,
        "placeholder": "url",
        "queryName": "url",
        "description": "The TikTok Shop store URL."
      },
      {
        "name": "cursor",
        "required": false,
        "takesValue": true,
        "placeholder": "cursor",
        "queryName": "cursor",
        "description": "Cursor parameter from the previous response to retrieve the next page of products. Omit for the first page."
      },
      {
        "name": "region",
        "required": false,
        "takesValue": true,
        "placeholder": "US|GB|DE|FR|IT|ID|MY|MX|PH|SG|ES|TH|VN|BR|JP|IE",
        "queryName": "region",
        "description": "Region to get shop products from. Defaults to US if not provided."
      }
    ]
  },
  {
    "id": "tiktok shops products get",
    "commandPath": [
      "tiktok",
      "shops",
      "products",
      "get"
    ],
    "endpoint": "/v1/tiktok/product",
    "title": "Product Details",
    "example": "scrapesocial tiktok shops products get --url <url> [--get-related-videos] [--region <region>]",
    "options": [
      {
        "name": "url",
        "required": true,
        "takesValue": true,
        "placeholder": "url",
        "queryName": "url",
        "description": "The URL of the product to get details for."
      },
      {
        "name": "get-related-videos",
        "required": false,
        "takesValue": false,
        "placeholder": null,
        "queryName": "get_related_videos",
        "description": "Whether to get related videos for the product. These are affiliate videos promoting the product."
      },
      {
        "name": "region",
        "required": false,
        "takesValue": true,
        "placeholder": "region",
        "queryName": "region",
        "description": "Region the proxy will be set to so you can access products from that country. Use 2 letter country codes like US, GB, FR, etc. For England, don't use UK, use GB."
      }
    ]
  },
  {
    "id": "tiktok shops products reviews",
    "commandPath": [
      "tiktok",
      "shops",
      "products",
      "reviews"
    ],
    "endpoint": "/v1/tiktok/shop/product/reviews",
    "title": "Product Reviews",
    "example": "scrapesocial tiktok shops products reviews --url <url> [--product-id <id>] [--page <int>]",
    "options": [
      {
        "name": "url",
        "required": true,
        "takesValue": true,
        "placeholder": "url",
        "queryName": "url",
        "description": "The URL of the product (required if product_id is not provided)"
      },
      {
        "name": "product-id",
        "required": false,
        "takesValue": true,
        "placeholder": "id",
        "queryName": "product_id",
        "description": "The ID of the product (required if url is not provided)"
      },
      {
        "name": "page",
        "required": false,
        "takesValue": true,
        "placeholder": "int",
        "queryName": "page",
        "description": "The page number of the reviews"
      }
    ]
  },
  {
    "id": "instagram profiles get",
    "commandPath": [
      "instagram",
      "profiles",
      "get"
    ],
    "endpoint": "/v1/instagram/profile",
    "title": "Profile",
    "example": "scrapesocial instagram profiles get --handle <handle> [--trim]",
    "options": [
      {
        "name": "handle",
        "required": true,
        "takesValue": true,
        "placeholder": "handle",
        "queryName": "handle",
        "description": "Instagram handle"
      },
      {
        "name": "trim",
        "required": false,
        "takesValue": false,
        "placeholder": null,
        "queryName": "trim",
        "description": "Set to true to get a trimmed response"
      }
    ]
  },
  {
    "id": "instagram profiles basic",
    "commandPath": [
      "instagram",
      "profiles",
      "basic"
    ],
    "endpoint": "/v1/instagram/basic-profile",
    "title": "Basic Profile",
    "example": "scrapesocial instagram profiles basic --user-id <id>",
    "options": [
      {
        "name": "user-id",
        "required": true,
        "takesValue": true,
        "placeholder": "id",
        "queryName": "userId",
        "description": "Instagram user id"
      }
    ]
  },
  {
    "id": "instagram posts",
    "commandPath": [
      "instagram",
      "posts"
    ],
    "endpoint": "/v2/instagram/user/posts",
    "title": "Posts",
    "example": "scrapesocial instagram posts --handle <handle> [--next-max-id <cursor>] [--trim]",
    "options": [
      {
        "name": "handle",
        "required": true,
        "takesValue": true,
        "placeholder": "handle",
        "queryName": "handle",
        "description": "Instagram handle"
      },
      {
        "name": "next-max-id",
        "required": false,
        "takesValue": true,
        "placeholder": "cursor",
        "queryName": "next_max_id",
        "description": "Cursor to get next page of results."
      },
      {
        "name": "trim",
        "required": false,
        "takesValue": false,
        "placeholder": null,
        "queryName": "trim",
        "description": "Set to true to get a trimmed response"
      }
    ]
  },
  {
    "id": "instagram posts get",
    "commandPath": [
      "instagram",
      "posts",
      "get"
    ],
    "endpoint": "/v1/instagram/post",
    "title": "Post/Reel Info",
    "example": "scrapesocial instagram posts get --url <url> [--trim]",
    "options": [
      {
        "name": "url",
        "required": true,
        "takesValue": true,
        "placeholder": "url",
        "queryName": "url",
        "description": "Instagram post or reel URL"
      },
      {
        "name": "trim",
        "required": false,
        "takesValue": false,
        "placeholder": null,
        "queryName": "trim",
        "description": "Set to true to get a trimmed response"
      }
    ]
  },
  {
    "id": "instagram transcript",
    "commandPath": [
      "instagram",
      "transcript"
    ],
    "endpoint": "/v2/instagram/media/transcript",
    "title": "Transcript",
    "example": "scrapesocial instagram transcript --url <url>",
    "options": [
      {
        "name": "url",
        "required": true,
        "takesValue": true,
        "placeholder": "url",
        "queryName": "url",
        "description": "Instagram post or reel URL"
      }
    ]
  },
  {
    "id": "instagram reels search",
    "commandPath": [
      "instagram",
      "reels",
      "search"
    ],
    "endpoint": "/v2/instagram/reels/search",
    "title": "Search Reels",
    "example": "scrapesocial instagram reels search --query <keyword> [--page <int>]",
    "options": [
      {
        "name": "query",
        "required": true,
        "takesValue": true,
        "placeholder": "keyword",
        "queryName": "query",
        "description": "The keyword to search for"
      },
      {
        "name": "page",
        "required": false,
        "takesValue": true,
        "placeholder": "int",
        "queryName": "page",
        "description": "The page number to return."
      }
    ]
  },
  {
    "id": "instagram comments",
    "commandPath": [
      "instagram",
      "comments"
    ],
    "endpoint": "/v2/instagram/post/comments",
    "title": "Comments",
    "example": "scrapesocial instagram comments --url <url> [--cursor <cursor>]",
    "options": [
      {
        "name": "url",
        "required": true,
        "takesValue": true,
        "placeholder": "url",
        "queryName": "url",
        "description": "The URL of the post or reel to get comments from"
      },
      {
        "name": "cursor",
        "required": false,
        "takesValue": true,
        "placeholder": "cursor",
        "queryName": "cursor",
        "description": "The cursor to get more comments. Get 'cursor' from previous response."
      }
    ]
  },
  {
    "id": "instagram reels",
    "commandPath": [
      "instagram",
      "reels"
    ],
    "endpoint": "/v1/instagram/user/reels",
    "title": "Reels",
    "example": "scrapesocial instagram reels --handle <handle> [--user-id <id>] [--max-id <cursor>] [--trim]",
    "options": [
      {
        "name": "handle",
        "required": true,
        "takesValue": true,
        "placeholder": "handle",
        "queryName": "handle",
        "description": "Instagram handle. Use user_id for faster response times."
      },
      {
        "name": "user-id",
        "required": false,
        "takesValue": true,
        "placeholder": "id",
        "queryName": "user_id",
        "description": "Instagram user id. Use this for faster response times."
      },
      {
        "name": "max-id",
        "required": false,
        "takesValue": true,
        "placeholder": "cursor",
        "queryName": "max_id",
        "description": "Max id to get more reels. Get 'max_id' from previous response."
      },
      {
        "name": "trim",
        "required": false,
        "takesValue": false,
        "placeholder": null,
        "queryName": "trim",
        "description": "Set to true for a trimmed down version of the response"
      }
    ]
  },
  {
    "id": "instagram highlights",
    "commandPath": [
      "instagram",
      "highlights"
    ],
    "endpoint": "/v1/instagram/user/highlights",
    "title": "Story Highlights",
    "example": "scrapesocial instagram highlights --handle <handle> [--user-id <id>]",
    "options": [
      {
        "name": "handle",
        "required": true,
        "takesValue": true,
        "placeholder": "handle",
        "queryName": "handle",
        "description": "Instagram handle. Use user_id for faster response times."
      },
      {
        "name": "user-id",
        "required": false,
        "takesValue": true,
        "placeholder": "id",
        "queryName": "user_id",
        "description": "Instagram user id. Use for faster response times."
      }
    ]
  },
  {
    "id": "instagram highlights detail",
    "commandPath": [
      "instagram",
      "highlights",
      "detail"
    ],
    "endpoint": "/v1/instagram/user/highlight/detail",
    "title": "Highlights Details",
    "example": "scrapesocial instagram highlights detail --id <highlight-id>",
    "options": [
      {
        "name": "id",
        "required": true,
        "takesValue": true,
        "placeholder": "highlight-id",
        "queryName": "id",
        "description": "The ID of the highlight to get details for"
      }
    ]
  },
  {
    "id": "instagram embed",
    "commandPath": [
      "instagram",
      "embed"
    ],
    "endpoint": "/v1/instagram/user/embed",
    "title": "Embed HTML",
    "example": "scrapesocial instagram embed --handle <handle>",
    "options": [
      {
        "name": "handle",
        "required": true,
        "takesValue": true,
        "placeholder": "handle",
        "queryName": "handle",
        "description": "Instagram handle"
      }
    ]
  },
  {
    "id": "youtube channels get",
    "commandPath": [
      "youtube",
      "channels",
      "get"
    ],
    "endpoint": "/v1/youtube/channel",
    "title": "Channel Details",
    "example": "scrapesocial youtube channels get --url <url> [--handle <handle>] [--channel-id <id>]",
    "options": [
      {
        "name": "url",
        "required": true,
        "takesValue": true,
        "placeholder": "url",
        "queryName": "url",
        "description": "YouTube channel URL. Can pass a channelId, handle or url"
      },
      {
        "name": "handle",
        "required": false,
        "takesValue": true,
        "placeholder": "handle",
        "queryName": "handle",
        "description": "YouTube channel handle. Can pass a channelId, handle or url"
      },
      {
        "name": "channel-id",
        "required": false,
        "takesValue": true,
        "placeholder": "id",
        "queryName": "channelId",
        "description": "YouTube channel ID. Can pass a channelId, handle or url"
      }
    ]
  },
  {
    "id": "youtube channels videos",
    "commandPath": [
      "youtube",
      "channels",
      "videos"
    ],
    "endpoint": "/v1/youtube/channel-videos",
    "title": "Channel Videos",
    "example": "scrapesocial youtube channels videos --handle <handle> [--channel-id <id>] [--sort <latest|popular>] [--continuation-token <token>] [--include-extras]",
    "options": [
      {
        "name": "handle",
        "required": true,
        "takesValue": true,
        "placeholder": "handle",
        "queryName": "handle",
        "description": "YouTube channel handle"
      },
      {
        "name": "channel-id",
        "required": false,
        "takesValue": true,
        "placeholder": "id",
        "queryName": "channelId",
        "description": "YouTube channel ID"
      },
      {
        "name": "sort",
        "required": false,
        "takesValue": true,
        "placeholder": "latest|popular",
        "queryName": "sort",
        "description": "Sort by latest or popular"
      },
      {
        "name": "continuation-token",
        "required": false,
        "takesValue": true,
        "placeholder": "token",
        "queryName": "continuationToken",
        "description": "Continuation token to get more videos. Get 'continuationToken' from previous response."
      },
      {
        "name": "include-extras",
        "required": false,
        "takesValue": false,
        "placeholder": null,
        "queryName": "includeExtras",
        "description": "This will get you the like + comment count and the description. To get the full details of the video, use the youtube videos get command. This will slow down the response slightly."
      }
    ]
  },
  {
    "id": "youtube channels shorts",
    "commandPath": [
      "youtube",
      "channels",
      "shorts"
    ],
    "endpoint": "/v1/youtube/channel/shorts",
    "title": "Channel Shorts",
    "example": "scrapesocial youtube channels shorts --handle <handle> [--channel-id <id>] [--sort <newest|popular>] [--continuation-token <token>]",
    "options": [
      {
        "name": "handle",
        "required": true,
        "takesValue": true,
        "placeholder": "handle",
        "queryName": "handle",
        "description": "Can pass channelId or handle"
      },
      {
        "name": "channel-id",
        "required": false,
        "takesValue": true,
        "placeholder": "id",
        "queryName": "channelId",
        "description": "Can pass channelId or handle"
      },
      {
        "name": "sort",
        "required": false,
        "takesValue": true,
        "placeholder": "newest|popular",
        "queryName": "sort",
        "description": "Sort by newest or popular"
      },
      {
        "name": "continuation-token",
        "required": false,
        "takesValue": true,
        "placeholder": "token",
        "queryName": "continuationToken",
        "description": "Continuation token to get more videos. Get 'continuationToken' from previous response."
      }
    ]
  },
  {
    "id": "youtube videos get",
    "commandPath": [
      "youtube",
      "videos",
      "get"
    ],
    "endpoint": "/v1/youtube/video",
    "title": "Video/Short Details",
    "example": "scrapesocial youtube videos get --url <url>",
    "options": [
      {
        "name": "url",
        "required": true,
        "takesValue": true,
        "placeholder": "url",
        "queryName": "url",
        "description": "YouTube video or short URL"
      }
    ]
  },
  {
    "id": "youtube transcript",
    "commandPath": [
      "youtube",
      "transcript"
    ],
    "endpoint": "/v1/youtube/video/transcript",
    "title": "Transcript",
    "example": "scrapesocial youtube transcript --url <url> [--language <e.g. `en`, `fr`, etc>]",
    "options": [
      {
        "name": "url",
        "required": true,
        "takesValue": true,
        "placeholder": "url",
        "queryName": "url",
        "description": "YouTube video or short URL"
      },
      {
        "name": "language",
        "required": false,
        "takesValue": true,
        "placeholder": "e.g. `en`, `fr`, etc",
        "queryName": "language",
        "description": "2 letter language code, ie 'en', 'es', 'fr' etc. If the transcript is not available in the language you specify, the transcript will be null."
      }
    ]
  },
  {
    "id": "youtube search",
    "commandPath": [
      "youtube",
      "search"
    ],
    "endpoint": "/v1/youtube/search",
    "title": "Search",
    "example": "scrapesocial youtube search --query <keyword> [--upload-date <today|this_week|this_month|this_year>] [--sort-by <relevance|popular>] [--filter <shorts>] [--continuation-token <token>] [--include-extras]",
    "options": [
      {
        "name": "query",
        "required": true,
        "takesValue": true,
        "placeholder": "keyword",
        "queryName": "query",
        "description": "Search query"
      },
      {
        "name": "upload-date",
        "required": false,
        "takesValue": true,
        "placeholder": "today|this_week|this_month|this_year",
        "queryName": "uploadDate",
        "description": "Upload date"
      },
      {
        "name": "sort-by",
        "required": false,
        "takesValue": true,
        "placeholder": "relevance|popular",
        "queryName": "sortBy",
        "description": "Sort by"
      },
      {
        "name": "filter",
        "required": false,
        "takesValue": true,
        "placeholder": "shorts",
        "queryName": "filter",
        "description": "Filter by these options. Note this doesn't work when you use either 'uploadDate' or 'sortBy'. It basically only works when you have a query."
      },
      {
        "name": "continuation-token",
        "required": false,
        "takesValue": true,
        "placeholder": "token",
        "queryName": "continuationToken",
        "description": "Continuation token to get more videos. Get 'continuationToken' from previous response."
      },
      {
        "name": "include-extras",
        "required": false,
        "takesValue": false,
        "placeholder": null,
        "queryName": "includeExtras",
        "description": "This will get you the like + comment count and the description. To get the full details of the video, use the youtube videos get command. This will slow down the response slightly."
      }
    ]
  },
  {
    "id": "youtube search hashtag",
    "commandPath": [
      "youtube",
      "search",
      "hashtag"
    ],
    "endpoint": "/v1/youtube/search/hashtag",
    "title": "Search by Hashtag",
    "example": "scrapesocial youtube search hashtag --hashtag <hashtag> [--continuation-token <token>] [--type <all|shorts>]",
    "options": [
      {
        "name": "hashtag",
        "required": true,
        "takesValue": true,
        "placeholder": "hashtag",
        "queryName": "hashtag",
        "description": "Hashtag to search for"
      },
      {
        "name": "continuation-token",
        "required": false,
        "takesValue": true,
        "placeholder": "token",
        "queryName": "continuationToken",
        "description": "Continuation token to get more videos. Get 'continuationToken' from previous response."
      },
      {
        "name": "type",
        "required": false,
        "takesValue": true,
        "placeholder": "all|shorts",
        "queryName": "type",
        "description": "Search for all types of content or only shorts"
      }
    ]
  },
  {
    "id": "youtube comments",
    "commandPath": [
      "youtube",
      "comments"
    ],
    "endpoint": "/v1/youtube/video/comments",
    "title": "Comments",
    "example": "scrapesocial youtube comments --url <url> [--continuation-token <token>] [--order <top|newest>]",
    "options": [
      {
        "name": "url",
        "required": true,
        "takesValue": true,
        "placeholder": "url",
        "queryName": "url",
        "description": "YouTube video URL"
      },
      {
        "name": "continuation-token",
        "required": false,
        "takesValue": true,
        "placeholder": "token",
        "queryName": "continuationToken",
        "description": "Continuation token to get more comments. Get 'continuationToken' from previous response."
      },
      {
        "name": "order",
        "required": false,
        "takesValue": true,
        "placeholder": "top|newest",
        "queryName": "order",
        "description": "Order of comments"
      }
    ]
  },
  {
    "id": "youtube shorts trending",
    "commandPath": [
      "youtube",
      "shorts",
      "trending"
    ],
    "endpoint": "/v1/youtube/shorts/trending",
    "title": "Trending Shorts",
    "example": "scrapesocial youtube shorts trending",
    "options": []
  },
  {
    "id": "youtube playlists get",
    "commandPath": [
      "youtube",
      "playlists",
      "get"
    ],
    "endpoint": "/v1/youtube/playlist",
    "title": "Playlist",
    "example": "scrapesocial youtube playlists get --playlist-id <id>",
    "options": [
      {
        "name": "playlist-id",
        "required": true,
        "takesValue": true,
        "placeholder": "id",
        "queryName": "playlist_id",
        "description": "The ID of the YouTube playlist. In the YouTube URL it will be the 'list' parameter."
      }
    ]
  },
  {
    "id": "youtube community posts get",
    "commandPath": [
      "youtube",
      "community",
      "posts",
      "get"
    ],
    "endpoint": "/v1/youtube/community-post",
    "title": "Community Post Details",
    "example": "scrapesocial youtube community posts get --url <url>",
    "options": [
      {
        "name": "url",
        "required": true,
        "takesValue": true,
        "placeholder": "url",
        "queryName": "url",
        "description": "The URL of the YouTube community post to get"
      }
    ]
  },
  {
    "id": "linkedin profiles get",
    "commandPath": [
      "linkedin",
      "profiles",
      "get"
    ],
    "endpoint": "/v1/linkedin/profile",
    "title": "Person's Profile",
    "example": "scrapesocial linkedin profiles get --url <url>",
    "options": [
      {
        "name": "url",
        "required": true,
        "takesValue": true,
        "placeholder": "url",
        "queryName": "url",
        "description": "The URL of the LinkedIn profile to get"
      }
    ]
  },
  {
    "id": "linkedin companies get",
    "commandPath": [
      "linkedin",
      "companies",
      "get"
    ],
    "endpoint": "/v1/linkedin/company",
    "title": "Company Page",
    "example": "scrapesocial linkedin companies get --url <url>",
    "options": [
      {
        "name": "url",
        "required": true,
        "takesValue": true,
        "placeholder": "url",
        "queryName": "url",
        "description": "The URL of the LinkedIn company page to get"
      }
    ]
  },
  {
    "id": "linkedin companies posts",
    "commandPath": [
      "linkedin",
      "companies",
      "posts"
    ],
    "endpoint": "/v1/linkedin/company/posts",
    "title": "Company Posts",
    "example": "scrapesocial linkedin companies posts --url <url> [--page <int>]",
    "options": [
      {
        "name": "url",
        "required": true,
        "takesValue": true,
        "placeholder": "url",
        "queryName": "url",
        "description": "The URL of the LinkedIn company page to get"
      },
      {
        "name": "page",
        "required": false,
        "takesValue": true,
        "placeholder": "int",
        "queryName": "page",
        "description": "The page number to get"
      }
    ]
  },
  {
    "id": "linkedin posts get",
    "commandPath": [
      "linkedin",
      "posts",
      "get"
    ],
    "endpoint": "/v1/linkedin/post",
    "title": "Post",
    "example": "scrapesocial linkedin posts get --url <url>",
    "options": [
      {
        "name": "url",
        "required": true,
        "takesValue": true,
        "placeholder": "url",
        "queryName": "url",
        "description": "The URL of the LinkedIn post to get"
      }
    ]
  },
  {
    "id": "facebook profiles get",
    "commandPath": [
      "facebook",
      "profiles",
      "get"
    ],
    "endpoint": "/v1/facebook/profile",
    "title": "Profile",
    "example": "scrapesocial facebook profiles get --url <url> [--get-business-hours]",
    "options": [
      {
        "name": "url",
        "required": true,
        "takesValue": true,
        "placeholder": "url",
        "queryName": "url",
        "description": "Facebook profile URL"
      },
      {
        "name": "get-business-hours",
        "required": false,
        "takesValue": false,
        "placeholder": null,
        "queryName": "get_business_hours",
        "description": "Get the business's hours"
      }
    ]
  },
  {
    "id": "facebook profiles reels",
    "commandPath": [
      "facebook",
      "profiles",
      "reels"
    ],
    "endpoint": "/v1/facebook/profile/reels",
    "title": "Profile Reels",
    "example": "scrapesocial facebook profiles reels --url <url> [--page-id <id>] [--cursor <cursor>]",
    "options": [
      {
        "name": "url",
        "required": true,
        "takesValue": true,
        "placeholder": "url",
        "queryName": "url",
        "description": "Facebook page URL"
      },
      {
        "name": "page-id",
        "required": false,
        "takesValue": true,
        "placeholder": "id",
        "queryName": "next_page_id",
        "description": "To paginate through to the next page"
      },
      {
        "name": "cursor",
        "required": false,
        "takesValue": true,
        "placeholder": "cursor",
        "queryName": "cursor",
        "description": "To paginate through to the next page"
      }
    ]
  },
  {
    "id": "facebook profiles photos",
    "commandPath": [
      "facebook",
      "profiles",
      "photos"
    ],
    "endpoint": "/v1/facebook/profile/photos",
    "title": "Profile Photos",
    "example": "scrapesocial facebook profiles photos --url <url> [--page-id <id>] [--cursor <cursor>]",
    "options": [
      {
        "name": "url",
        "required": true,
        "takesValue": true,
        "placeholder": "url",
        "queryName": "url",
        "description": "Facebook page URL"
      },
      {
        "name": "page-id",
        "required": false,
        "takesValue": true,
        "placeholder": "id",
        "queryName": "next_page_id",
        "description": "To paginate through to the next page"
      },
      {
        "name": "cursor",
        "required": false,
        "takesValue": true,
        "placeholder": "cursor",
        "queryName": "cursor",
        "description": "To paginate through to the next page"
      }
    ]
  },
  {
    "id": "facebook profiles posts",
    "commandPath": [
      "facebook",
      "profiles",
      "posts"
    ],
    "endpoint": "/v1/facebook/profile/posts",
    "title": "Profile Posts",
    "example": "scrapesocial facebook profiles posts --url <url> [--page-id <id>] [--cursor <cursor>]",
    "options": [
      {
        "name": "url",
        "required": true,
        "takesValue": true,
        "placeholder": "url",
        "queryName": "url",
        "description": "Facebook profile URL"
      },
      {
        "name": "page-id",
        "required": false,
        "takesValue": true,
        "placeholder": "id",
        "queryName": "pageId",
        "description": "Facebook profile page id"
      },
      {
        "name": "cursor",
        "required": false,
        "takesValue": true,
        "placeholder": "cursor",
        "queryName": "cursor",
        "description": "To paginate through the posts"
      }
    ]
  },
  {
    "id": "facebook groups posts",
    "commandPath": [
      "facebook",
      "groups",
      "posts"
    ],
    "endpoint": "/v1/facebook/group/posts",
    "title": "Facebook Group Posts",
    "example": "scrapesocial facebook groups posts --url <url> [--group-id <id>] [--sort-by <TOP_POSTS|RECENT_ACTIVITY|CHRONOLOGICAL|CHRONOLOGICAL_LISTINGS>] [--cursor <cursor>]",
    "options": [
      {
        "name": "url",
        "required": true,
        "takesValue": true,
        "placeholder": "url",
        "queryName": "url",
        "description": "The URL of the group"
      },
      {
        "name": "group-id",
        "required": false,
        "takesValue": true,
        "placeholder": "id",
        "queryName": "group_id",
        "description": "The ID of the group"
      },
      {
        "name": "sort-by",
        "required": false,
        "takesValue": true,
        "placeholder": "TOP_POSTS|RECENT_ACTIVITY|CHRONOLOGICAL|CHRONOLOGICAL_LISTINGS",
        "queryName": "sort_by",
        "description": "How to sort the posts"
      },
      {
        "name": "cursor",
        "required": false,
        "takesValue": true,
        "placeholder": "cursor",
        "queryName": "cursor",
        "description": "The cursor to paginate to the next page"
      }
    ]
  },
  {
    "id": "facebook posts get",
    "commandPath": [
      "facebook",
      "posts",
      "get"
    ],
    "endpoint": "/v1/facebook/post",
    "title": "Post",
    "example": "scrapesocial facebook posts get --url <url> [--get-comments] [--get-transcript]",
    "options": [
      {
        "name": "url",
        "required": true,
        "takesValue": true,
        "placeholder": "url",
        "queryName": "url",
        "description": "The URL of the post to get"
      },
      {
        "name": "get-comments",
        "required": false,
        "takesValue": false,
        "placeholder": null,
        "queryName": "get_comments",
        "description": "Whether you want to get the first several comments of the post"
      },
      {
        "name": "get-transcript",
        "required": false,
        "takesValue": false,
        "placeholder": null,
        "queryName": "get_transcript",
        "description": "Whether you want to get the transcript of the post"
      }
    ]
  },
  {
    "id": "facebook transcript",
    "commandPath": [
      "facebook",
      "transcript"
    ],
    "endpoint": "/v1/facebook/post/transcript",
    "title": "Transcript",
    "example": "scrapesocial facebook transcript --url <url>",
    "options": [
      {
        "name": "url",
        "required": true,
        "takesValue": true,
        "placeholder": "url",
        "queryName": "url",
        "description": "Facebook post URL"
      }
    ]
  },
  {
    "id": "facebook comments",
    "commandPath": [
      "facebook",
      "comments"
    ],
    "endpoint": "/v1/facebook/post/comments",
    "title": "Comments",
    "example": "scrapesocial facebook comments --url <url> [--feedback-id <id>] [--cursor <cursor>]",
    "options": [
      {
        "name": "url",
        "required": true,
        "takesValue": true,
        "placeholder": "url",
        "queryName": "url",
        "description": "Facebook post URL (or reel URL)"
      },
      {
        "name": "feedback-id",
        "required": false,
        "takesValue": true,
        "placeholder": "id",
        "queryName": "feedback_id",
        "description": "Using feedback_id instead of url will really speed up the request. You can get the feedback_id from the facebook posts get command."
      },
      {
        "name": "cursor",
        "required": false,
        "takesValue": true,
        "placeholder": "cursor",
        "queryName": "cursor",
        "description": "Cursor to get more comments. Get 'cursor' from previous response."
      }
    ]
  },
  {
    "id": "facebook ads get",
    "commandPath": [
      "facebook",
      "ads",
      "get"
    ],
    "endpoint": "/v1/facebook/adLibrary/ad",
    "title": "Ad Details",
    "example": "scrapesocial facebook ads get --id <ad-id> [--url <url>] [--get-transcript] [--trim]",
    "options": [
      {
        "name": "id",
        "required": true,
        "takesValue": true,
        "placeholder": "ad-id",
        "queryName": "id",
        "description": "Facebook Ad Id"
      },
      {
        "name": "url",
        "required": false,
        "takesValue": true,
        "placeholder": "url",
        "queryName": "url",
        "description": "Facebook Ad URL"
      },
      {
        "name": "get-transcript",
        "required": false,
        "takesValue": false,
        "placeholder": null,
        "queryName": "get_transcript",
        "description": "Get the transcript of the ad. Only works if the video is under 2 minutes."
      },
      {
        "name": "trim",
        "required": false,
        "takesValue": false,
        "placeholder": null,
        "queryName": "trim",
        "description": "Set to true for a trimmed down version of the response"
      }
    ]
  },
  {
    "id": "facebook ads search",
    "commandPath": [
      "facebook",
      "ads",
      "search"
    ],
    "endpoint": "/v1/facebook/adLibrary/search/ads",
    "title": "Search",
    "example": "scrapesocial facebook ads search --query <keyword> [--sort-by <total_impressions|relevancy_monthly_grouped>] [--search-type <keyword_unordered|keyword_exact_phrase>] [--ad-type <all|political_and_issue_ads>] [--country <code>] [--status <ALL|ACTIVE|INACTIVE>] [--media-type <ALL|IMAGE|VIDEO|MEME|IMAGE_AND_MEME|NONE>] [--start-date <YYYY-MM-DD>] [--end-date <YYYY-MM-DD>] [--cursor <cursor>] [--trim]",
    "options": [
      {
        "name": "query",
        "required": true,
        "takesValue": true,
        "placeholder": "keyword",
        "queryName": "query",
        "description": "Keyword to search for"
      },
      {
        "name": "sort-by",
        "required": false,
        "takesValue": true,
        "placeholder": "total_impressions|relevancy_monthly_grouped",
        "queryName": "sort_by",
        "description": "Sort by impressions (high to low), or Most Recent (relevancy_monthly_grouped). Defaults to impressions."
      },
      {
        "name": "search-type",
        "required": false,
        "takesValue": true,
        "placeholder": "keyword_unordered|keyword_exact_phrase",
        "queryName": "search_type",
        "description": "If you want to search by exact phrase or not"
      },
      {
        "name": "ad-type",
        "required": false,
        "takesValue": true,
        "placeholder": "all|political_and_issue_ads",
        "queryName": "ad_type",
        "description": "Search for all ads or only political and issue ads"
      },
      {
        "name": "country",
        "required": false,
        "takesValue": true,
        "placeholder": "code",
        "queryName": "country",
        "description": "This can only be one country. It has to be the 2 letter code for the country. It defaults to ALL."
      },
      {
        "name": "status",
        "required": false,
        "takesValue": true,
        "placeholder": "ALL|ACTIVE|INACTIVE",
        "queryName": "status",
        "description": "Status of the ad. Defaults to ACTIVE."
      },
      {
        "name": "media-type",
        "required": false,
        "takesValue": true,
        "placeholder": "ALL|IMAGE|VIDEO|MEME|IMAGE_AND_MEME|NONE",
        "queryName": "media_type",
        "description": "Media type of the ad. Defaults to ALL. Meme just means the ad has text and an image. No clue why they call it meme."
      },
      {
        "name": "start-date",
        "required": false,
        "takesValue": true,
        "placeholder": "YYYY-MM-DD",
        "queryName": "start_date",
        "description": "Impressions start date. Needs to be in YYYY-MM-DD format."
      },
      {
        "name": "end-date",
        "required": false,
        "takesValue": true,
        "placeholder": "YYYY-MM-DD",
        "queryName": "end_date",
        "description": "Impressions end date. Needs to be in YYYY-MM-DD format."
      },
      {
        "name": "cursor",
        "required": false,
        "takesValue": true,
        "placeholder": "cursor",
        "queryName": "cursor",
        "description": "Cursor to paginate through results"
      },
      {
        "name": "trim",
        "required": false,
        "takesValue": false,
        "placeholder": null,
        "queryName": "trim",
        "description": "Set to true for a trimmed down version of the response"
      }
    ]
  },
  {
    "id": "facebook ads companies get",
    "commandPath": [
      "facebook",
      "ads",
      "companies",
      "get"
    ],
    "endpoint": "/v1/facebook/adLibrary/company/ads",
    "title": "Company Ads",
    "example": "scrapesocial facebook ads companies get --page-id <id> [--company-name <name>] [--country <code>] [--status <ALL|ACTIVE|INACTIVE>] [--media-type <ALL|IMAGE|VIDEO|MEME|IMAGE_AND_MEME|NONE>] [--language <code>] [--sort-by <total_impressions|relevancy_monthly_grouped>] [--start-date <YYYY-MM-DD>] [--end-date <YYYY-MM-DD>] [--cursor <cursor>] [--trim]",
    "options": [
      {
        "name": "page-id",
        "required": true,
        "takesValue": true,
        "placeholder": "id",
        "queryName": "pageId",
        "description": "The company's ad library page ID. You can get this from the facebook ads companies search command. You can use this or companyName."
      },
      {
        "name": "company-name",
        "required": false,
        "takesValue": true,
        "placeholder": "name",
        "queryName": "companyName",
        "description": "The name of the company. Can either use this or pageId"
      },
      {
        "name": "country",
        "required": false,
        "takesValue": true,
        "placeholder": "code",
        "queryName": "country",
        "description": "This can only be one country. It has to be the 2 letter code for the country. It defaults to ALL."
      },
      {
        "name": "status",
        "required": false,
        "takesValue": true,
        "placeholder": "ALL|ACTIVE|INACTIVE",
        "queryName": "status",
        "description": "Status of the ad. Defaults to ACTIVE."
      },
      {
        "name": "media-type",
        "required": false,
        "takesValue": true,
        "placeholder": "ALL|IMAGE|VIDEO|MEME|IMAGE_AND_MEME|NONE",
        "queryName": "media_type",
        "description": "Media type of the ad. Defaults to ALL. Meme refers to ads with image and text. Not sure why they call it meme."
      },
      {
        "name": "language",
        "required": false,
        "takesValue": true,
        "placeholder": "code",
        "queryName": "language",
        "description": "Language to filter ads on. Needs to be 2 letter language code, ie EN, ES, FR, etc"
      },
      {
        "name": "sort-by",
        "required": false,
        "takesValue": true,
        "placeholder": "total_impressions|relevancy_monthly_grouped",
        "queryName": "sort_by",
        "description": "Sort by impressions (high to low), or Most Recent (relevancy_monthly_grouped). Defaults to impressions."
      },
      {
        "name": "start-date",
        "required": false,
        "takesValue": true,
        "placeholder": "YYYY-MM-DD",
        "queryName": "start_date",
        "description": "Start date to search for. Format: YYYY-MM-DD"
      },
      {
        "name": "end-date",
        "required": false,
        "takesValue": true,
        "placeholder": "YYYY-MM-DD",
        "queryName": "end_date",
        "description": "End date to search for. Format: YYYY-MM-DD"
      },
      {
        "name": "cursor",
        "required": false,
        "takesValue": true,
        "placeholder": "cursor",
        "queryName": "cursor",
        "description": "Cursor to paginate through results"
      },
      {
        "name": "trim",
        "required": false,
        "takesValue": false,
        "placeholder": null,
        "queryName": "trim",
        "description": "Set to true for a trimmed down version of the response"
      }
    ]
  },
  {
    "id": "facebook ads companies search",
    "commandPath": [
      "facebook",
      "ads",
      "companies",
      "search"
    ],
    "endpoint": "/v1/facebook/adLibrary/search/companies",
    "title": "Search for Companies",
    "example": "scrapesocial facebook ads companies search --query <keyword>",
    "options": [
      {
        "name": "query",
        "required": true,
        "takesValue": true,
        "placeholder": "keyword",
        "queryName": "query",
        "description": "Keyword to search for"
      }
    ]
  },
  {
    "id": "google ads advertisers get",
    "commandPath": [
      "google",
      "ads",
      "advertisers",
      "get"
    ],
    "endpoint": "/v1/google/company/ads",
    "title": "Advertiser Ads",
    "example": "scrapesocial google ads advertisers get --domain <domain> [--advertiser-id <id>] [--topic <all|political>] [--region <region>] [--start-date <YYYY-MM-DD>] [--end-date <YYYY-MM-DD>] [--get-ad-details] [--cursor <cursor>]",
    "options": [
      {
        "name": "domain",
        "required": true,
        "takesValue": true,
        "placeholder": "domain",
        "queryName": "domain",
        "description": "The domain of the company"
      },
      {
        "name": "advertiser-id",
        "required": false,
        "takesValue": true,
        "placeholder": "id",
        "queryName": "advertiser_id",
        "description": "The advertiser id of the company"
      },
      {
        "name": "topic",
        "required": false,
        "takesValue": true,
        "placeholder": "all|political",
        "queryName": "topic",
        "description": "The topic to search for. If you search for 'political', you will also need to pass a 'region', like 'US' or 'AU'"
      },
      {
        "name": "region",
        "required": false,
        "takesValue": true,
        "placeholder": "region",
        "queryName": "region",
        "description": "The region to search for. Defaults to anywhere"
      },
      {
        "name": "start-date",
        "required": false,
        "takesValue": true,
        "placeholder": "YYYY-MM-DD",
        "queryName": "start_date",
        "description": "Start date to search for. Format: YYYY-MM-DD"
      },
      {
        "name": "end-date",
        "required": false,
        "takesValue": true,
        "placeholder": "YYYY-MM-DD",
        "queryName": "end_date",
        "description": "End date to search for. Format: YYYY-MM-DD"
      },
      {
        "name": "get-ad-details",
        "required": false,
        "takesValue": false,
        "placeholder": null,
        "queryName": "get_ad_details",
        "description": "Set to true to get the ad details. Will cost 25 credits.",
        "creditCost": 25
      },
      {
        "name": "cursor",
        "required": false,
        "takesValue": true,
        "placeholder": "cursor",
        "queryName": "cursor",
        "description": "Cursor to paginate through results"
      }
    ]
  },
  {
    "id": "google ads get",
    "commandPath": [
      "google",
      "ads",
      "get"
    ],
    "endpoint": "/v1/google/ad",
    "title": "Ad Details",
    "example": "scrapesocial google ads get --url <url>",
    "options": [
      {
        "name": "url",
        "required": true,
        "takesValue": true,
        "placeholder": "url",
        "queryName": "url",
        "description": "The url of the ad"
      }
    ]
  },
  {
    "id": "google ads advertisers search",
    "commandPath": [
      "google",
      "ads",
      "advertisers",
      "search"
    ],
    "endpoint": "/v1/google/adLibrary/advertisers/search",
    "title": "Advertiser Search",
    "example": "scrapesocial google ads advertisers search --query <keyword>",
    "options": [
      {
        "name": "query",
        "required": true,
        "takesValue": true,
        "placeholder": "keyword",
        "queryName": "query",
        "description": "The query to search for"
      }
    ]
  },
  {
    "id": "linkedin ads search",
    "commandPath": [
      "linkedin",
      "ads",
      "search"
    ],
    "endpoint": "/v1/linkedin/ads/search",
    "title": "Search Ads",
    "example": "scrapesocial linkedin ads search [--company <name>] [--company-id <id>] [--keyword <keyword>] [--countries <US,CA,MX>] [--start-date <YYYY-MM-DD>] [--end-date <YYYY-MM-DD>] [--pagination-token <token>]",
    "options": [
      {
        "name": "company",
        "required": false,
        "takesValue": true,
        "placeholder": "name",
        "queryName": "company",
        "description": "The company name to search for. 'Microsoft' for example"
      },
      {
        "name": "company-id",
        "required": false,
        "takesValue": true,
        "placeholder": "id",
        "queryName": "companyId",
        "description": "The company id to search for"
      },
      {
        "name": "keyword",
        "required": false,
        "takesValue": true,
        "placeholder": "keyword",
        "queryName": "keyword",
        "description": "The keyword to search for"
      },
      {
        "name": "countries",
        "required": false,
        "takesValue": true,
        "placeholder": "US,CA,MX",
        "queryName": "countries",
        "description": "Comma separated list of countries. Example: US,CA,MX"
      },
      {
        "name": "start-date",
        "required": false,
        "takesValue": true,
        "placeholder": "YYYY-MM-DD",
        "queryName": "startDate",
        "description": "Start date to search for. Format: YYYY-MM-DD"
      },
      {
        "name": "end-date",
        "required": false,
        "takesValue": true,
        "placeholder": "YYYY-MM-DD",
        "queryName": "endDate",
        "description": "End date to search for. Format: YYYY-MM-DD"
      },
      {
        "name": "pagination-token",
        "required": false,
        "takesValue": true,
        "placeholder": "token",
        "queryName": "paginationToken",
        "description": "Pagination token to paginate through results"
      }
    ]
  },
  {
    "id": "linkedin ads get",
    "commandPath": [
      "linkedin",
      "ads",
      "get"
    ],
    "endpoint": "/v1/linkedin/ad",
    "title": "Ad Details",
    "example": "scrapesocial linkedin ads get --url <url>",
    "options": [
      {
        "name": "url",
        "required": true,
        "takesValue": true,
        "placeholder": "url",
        "queryName": "url",
        "description": "The url of the ad"
      }
    ]
  },
  {
    "id": "x profiles get",
    "commandPath": [
      "x",
      "profiles",
      "get"
    ],
    "endpoint": "/v1/twitter/profile",
    "title": "Profile",
    "example": "scrapesocial x profiles get --handle <handle>",
    "options": [
      {
        "name": "handle",
        "required": true,
        "takesValue": true,
        "placeholder": "handle",
        "queryName": "handle",
        "description": "X handle"
      }
    ]
  },
  {
    "id": "x posts",
    "commandPath": [
      "x",
      "posts"
    ],
    "endpoint": "/v1/twitter/user-tweets",
    "title": "User Posts",
    "example": "scrapesocial x posts --handle <handle> [--trim]",
    "options": [
      {
        "name": "handle",
        "required": true,
        "takesValue": true,
        "placeholder": "handle",
        "queryName": "handle",
        "description": "X handle"
      },
      {
        "name": "trim",
        "required": false,
        "takesValue": false,
        "placeholder": null,
        "queryName": "trim",
        "description": "Set to true for a trimmed down version of the response"
      }
    ]
  },
  {
    "id": "x posts get",
    "commandPath": [
      "x",
      "posts",
      "get"
    ],
    "endpoint": "/v1/twitter/tweet",
    "title": "Post Details",
    "example": "scrapesocial x posts get --url <url> [--trim]",
    "options": [
      {
        "name": "url",
        "required": true,
        "takesValue": true,
        "placeholder": "url",
        "queryName": "url",
        "description": "Post URL"
      },
      {
        "name": "trim",
        "required": false,
        "takesValue": false,
        "placeholder": null,
        "queryName": "trim",
        "description": "Set to true for a trimmed down version of the response"
      }
    ]
  },
  {
    "id": "x transcript",
    "commandPath": [
      "x",
      "transcript"
    ],
    "endpoint": "/v1/twitter/tweet/transcript",
    "title": "Transcript",
    "example": "scrapesocial x transcript --url <url>",
    "options": [
      {
        "name": "url",
        "required": true,
        "takesValue": true,
        "placeholder": "url",
        "queryName": "url",
        "description": "Post URL"
      }
    ]
  },
  {
    "id": "x communities get",
    "commandPath": [
      "x",
      "communities",
      "get"
    ],
    "endpoint": "/v1/twitter/community",
    "title": "Community",
    "example": "scrapesocial x communities get --url <url>",
    "options": [
      {
        "name": "url",
        "required": true,
        "takesValue": true,
        "placeholder": "url",
        "queryName": "url",
        "description": "Community URL"
      }
    ]
  },
  {
    "id": "x communities posts",
    "commandPath": [
      "x",
      "communities",
      "posts"
    ],
    "endpoint": "/v1/twitter/community/tweets",
    "title": "Community Posts",
    "example": "scrapesocial x communities posts --url <url>",
    "options": [
      {
        "name": "url",
        "required": true,
        "takesValue": true,
        "placeholder": "url",
        "queryName": "url",
        "description": "Community URL"
      }
    ]
  },
  {
    "id": "reddit subreddits get",
    "commandPath": [
      "reddit",
      "subreddits",
      "get"
    ],
    "endpoint": "/v1/reddit/subreddit/details",
    "title": "Subreddit Details",
    "example": "scrapesocial reddit subreddits get --subreddit <name> [--url <url>]",
    "options": [
      {
        "name": "subreddit",
        "required": true,
        "takesValue": true,
        "placeholder": "name",
        "queryName": "subreddit",
        "description": "Subreddit name. MUST be case sensitive. So 'AskReddit' not 'askreddit'."
      },
      {
        "name": "url",
        "required": false,
        "takesValue": true,
        "placeholder": "url",
        "queryName": "url",
        "description": "Subreddit URL"
      }
    ]
  },
  {
    "id": "reddit subreddits posts",
    "commandPath": [
      "reddit",
      "subreddits",
      "posts"
    ],
    "endpoint": "/v1/reddit/subreddit",
    "title": "Subreddit Posts",
    "example": "scrapesocial reddit subreddits posts --subreddit <name> [--timeframe <all|day|week|month|year>] [--sort <best|hot|new|top|rising>] [--after <cursor>] [--trim]",
    "options": [
      {
        "name": "subreddit",
        "required": true,
        "takesValue": true,
        "placeholder": "name",
        "queryName": "subreddit",
        "description": "Subreddit name"
      },
      {
        "name": "timeframe",
        "required": false,
        "takesValue": true,
        "placeholder": "all|day|week|month|year",
        "queryName": "timeframe",
        "description": "Timeframe to get posts from"
      },
      {
        "name": "sort",
        "required": false,
        "takesValue": true,
        "placeholder": "best|hot|new|top|rising",
        "queryName": "sort",
        "description": "Sort order"
      },
      {
        "name": "after",
        "required": false,
        "takesValue": true,
        "placeholder": "cursor",
        "queryName": "after",
        "description": "After to get more posts. Get 'after' from previous response."
      },
      {
        "name": "trim",
        "required": false,
        "takesValue": false,
        "placeholder": null,
        "queryName": "trim",
        "description": "Set to true for a trimmed down version of the response"
      }
    ]
  },
  {
    "id": "reddit subreddits search",
    "commandPath": [
      "reddit",
      "subreddits",
      "search"
    ],
    "endpoint": "/v1/reddit/subreddit/search",
    "title": "Subreddit Search",
    "example": "scrapesocial reddit subreddits search --subreddit <name> [--query <keyword>] [--sort <relevance|hot|top|new|comments>] [--timeframe <all|year|month|week|day|hour>] [--cursor <cursor>]",
    "options": [
      {
        "name": "subreddit",
        "required": true,
        "takesValue": true,
        "placeholder": "name",
        "queryName": "subreddit",
        "description": "Subreddit name (e.g. 'Fitness', not 'r/Fitness' or a full URL)"
      },
      {
        "name": "query",
        "required": false,
        "takesValue": true,
        "placeholder": "keyword",
        "queryName": "query",
        "description": "Search query to find matching content"
      },
      {
        "name": "sort",
        "required": false,
        "takesValue": true,
        "placeholder": "relevance|hot|top|new|comments",
        "queryName": "sort",
        "description": "Sort order. For posts/media: relevance, hot, top, new, comments. For comments: relevance, top, new"
      },
      {
        "name": "timeframe",
        "required": false,
        "takesValue": true,
        "placeholder": "all|year|month|week|day|hour",
        "queryName": "timeframe",
        "description": "Timeframe to filter results"
      },
      {
        "name": "cursor",
        "required": false,
        "takesValue": true,
        "placeholder": "cursor",
        "queryName": "cursor",
        "description": "Cursor to get more results. Get 'cursor' from previous response."
      }
    ]
  },
  {
    "id": "reddit posts comments",
    "commandPath": [
      "reddit",
      "posts",
      "comments"
    ],
    "endpoint": "/v1/reddit/post/comments",
    "title": "Post Comments",
    "example": "scrapesocial reddit posts comments --url <url> [--cursor <cursor>] [--trim]",
    "options": [
      {
        "name": "url",
        "required": true,
        "takesValue": true,
        "placeholder": "url",
        "queryName": "url",
        "description": "Reddit post URL"
      },
      {
        "name": "cursor",
        "required": false,
        "takesValue": true,
        "placeholder": "cursor",
        "queryName": "cursor",
        "description": "Cursor to get more comments, or replies."
      },
      {
        "name": "trim",
        "required": false,
        "takesValue": false,
        "placeholder": null,
        "queryName": "trim",
        "description": "Set to true for a trimmed down version of the response"
      }
    ]
  },
  {
    "id": "reddit search",
    "commandPath": [
      "reddit",
      "search"
    ],
    "endpoint": "/v1/reddit/search",
    "title": "Search",
    "example": "scrapesocial reddit search --query <keyword> [--sort <relevance|new|top|comment_count>] [--timeframe <all|day|week|month|year>] [--after <cursor>] [--trim]",
    "options": [
      {
        "name": "query",
        "required": true,
        "takesValue": true,
        "placeholder": "keyword",
        "queryName": "query",
        "description": "Search query"
      },
      {
        "name": "sort",
        "required": false,
        "takesValue": true,
        "placeholder": "relevance|new|top|comment_count",
        "queryName": "sort",
        "description": "Sort by"
      },
      {
        "name": "timeframe",
        "required": false,
        "takesValue": true,
        "placeholder": "all|day|week|month|year",
        "queryName": "timeframe",
        "description": "Timeframe"
      },
      {
        "name": "after",
        "required": false,
        "takesValue": true,
        "placeholder": "cursor",
        "queryName": "after",
        "description": "Used to paginate to next page"
      },
      {
        "name": "trim",
        "required": false,
        "takesValue": false,
        "placeholder": null,
        "queryName": "trim",
        "description": "Set to true for a trimmed down version of the response"
      }
    ]
  },
  {
    "id": "reddit ads search",
    "commandPath": [
      "reddit",
      "ads",
      "search"
    ],
    "endpoint": "/v1/reddit/ads/search",
    "title": "Search Ads",
    "example": "scrapesocial reddit ads search --query <keyword> [--industries <RETAIL_AND_ECOMMERCE|TECH_B2B|TECH_B2C|EDUCATION|ENTERTAINMENT|GAMING|FINANCIAL_SERVICES|HEALTH_AND_BEAUTY|CONSUMER_PACKAGED_GOODS|EMPLOYMENT|AUTO|TRAVEL|REAL_ESTATE|GAMBLING_AND_FANTASY_SPORTS|POLITICS_AND_GOVERNMENT|OTHER>] [--budgets <LOW|MEDIUM|HIGH>] [--formats <IMAGE|VIDEO|CAROUSEL|FREE_FORM>] [--placements <FEED|COMMENTS_PAGE>] [--objectives <IMPRESSIONS|CLICKS|CONVERSIONS|VIDEO_VIEWABLE_IMPRESSIONS|APP_INSTALLS>]",
    "options": [
      {
        "name": "query",
        "required": true,
        "takesValue": true,
        "placeholder": "keyword",
        "queryName": "query",
        "description": "Search query"
      },
      {
        "name": "industries",
        "required": false,
        "takesValue": true,
        "placeholder": "RETAIL_AND_ECOMMERCE|TECH_B2B|TECH_B2C|EDUCATION|ENTERTAINMENT|GAMING|FINANCIAL_SERVICES|HEALTH_AND_BEAUTY|CONSUMER_PACKAGED_GOODS|EMPLOYMENT|AUTO|TRAVEL|REAL_ESTATE|GAMBLING_AND_FANTASY_SPORTS|POLITICS_AND_GOVERNMENT|OTHER",
        "queryName": "industries",
        "description": "Industries to filter by"
      },
      {
        "name": "budgets",
        "required": false,
        "takesValue": true,
        "placeholder": "LOW|MEDIUM|HIGH",
        "queryName": "budgets",
        "description": "Budgets to filter by"
      },
      {
        "name": "formats",
        "required": false,
        "takesValue": true,
        "placeholder": "IMAGE|VIDEO|CAROUSEL|FREE_FORM",
        "queryName": "formats",
        "description": "Formats to filter by"
      },
      {
        "name": "placements",
        "required": false,
        "takesValue": true,
        "placeholder": "FEED|COMMENTS_PAGE",
        "queryName": "placements",
        "description": "Placements to filter by"
      },
      {
        "name": "objectives",
        "required": false,
        "takesValue": true,
        "placeholder": "IMPRESSIONS|CLICKS|CONVERSIONS|VIDEO_VIEWABLE_IMPRESSIONS|APP_INSTALLS",
        "queryName": "objectives",
        "description": "Objectives to filter by"
      }
    ]
  },
  {
    "id": "reddit ads get",
    "commandPath": [
      "reddit",
      "ads",
      "get"
    ],
    "endpoint": "/v1/reddit/ad",
    "title": "Get Ad",
    "example": "scrapesocial reddit ads get --id <ad-id>",
    "options": [
      {
        "name": "id",
        "required": true,
        "takesValue": true,
        "placeholder": "ad-id",
        "queryName": "id",
        "description": "Ad id"
      }
    ]
  },
  {
    "id": "threads profiles get",
    "commandPath": [
      "threads",
      "profiles",
      "get"
    ],
    "endpoint": "/v1/threads/profile",
    "title": "Profile",
    "example": "scrapesocial threads profiles get --handle <handle>",
    "options": [
      {
        "name": "handle",
        "required": true,
        "takesValue": true,
        "placeholder": "handle",
        "queryName": "handle",
        "description": "Threads username"
      }
    ]
  },
  {
    "id": "threads posts",
    "commandPath": [
      "threads",
      "posts"
    ],
    "endpoint": "/v1/threads/user/posts",
    "title": "Posts",
    "example": "scrapesocial threads posts --handle <handle> [--trim]",
    "options": [
      {
        "name": "handle",
        "required": true,
        "takesValue": true,
        "placeholder": "handle",
        "queryName": "handle",
        "description": "Threads username"
      },
      {
        "name": "trim",
        "required": false,
        "takesValue": false,
        "placeholder": null,
        "queryName": "trim",
        "description": "Set to true for a trimmed down version of the response"
      }
    ]
  },
  {
    "id": "threads posts get",
    "commandPath": [
      "threads",
      "posts",
      "get"
    ],
    "endpoint": "/v1/threads/post",
    "title": "Post",
    "example": "scrapesocial threads posts get --url <url> [--trim]",
    "options": [
      {
        "name": "url",
        "required": true,
        "takesValue": true,
        "placeholder": "url",
        "queryName": "url",
        "description": "The URL of the post to get"
      },
      {
        "name": "trim",
        "required": false,
        "takesValue": false,
        "placeholder": null,
        "queryName": "trim",
        "description": "Set to true for a trimmed down version of the response"
      }
    ]
  },
  {
    "id": "threads search users",
    "commandPath": [
      "threads",
      "search",
      "users"
    ],
    "endpoint": "/v1/threads/search/users",
    "title": "Search Users",
    "example": "scrapesocial threads search users --query <keyword>",
    "options": [
      {
        "name": "query",
        "required": true,
        "takesValue": true,
        "placeholder": "keyword",
        "queryName": "query",
        "description": "Username to search for"
      }
    ]
  },
  {
    "id": "bluesky profiles get",
    "commandPath": [
      "bluesky",
      "profiles",
      "get"
    ],
    "endpoint": "/bluesky/profile",
    "title": "Profile",
    "example": "scrapesocial bluesky profiles get --handle <handle>",
    "options": [
      {
        "name": "handle",
        "required": true,
        "takesValue": true,
        "placeholder": "handle",
        "queryName": "handle",
        "description": "Bluesky handle"
      }
    ]
  },
  {
    "id": "bluesky posts",
    "commandPath": [
      "bluesky",
      "posts"
    ],
    "endpoint": "/bluesky/user/posts",
    "title": "Posts",
    "example": "scrapesocial bluesky posts --handle <handle> [--user-id <id>]",
    "options": [
      {
        "name": "handle",
        "required": true,
        "takesValue": true,
        "placeholder": "handle",
        "queryName": "handle",
        "description": "Bluesky handle"
      },
      {
        "name": "user-id",
        "required": false,
        "takesValue": true,
        "placeholder": "id",
        "queryName": "user_id",
        "description": "Bluesky user id ('did')"
      }
    ]
  },
  {
    "id": "bluesky posts get",
    "commandPath": [
      "bluesky",
      "posts",
      "get"
    ],
    "endpoint": "/bluesky/post",
    "title": "Post",
    "example": "scrapesocial bluesky posts get --url <url>",
    "options": [
      {
        "name": "url",
        "required": true,
        "takesValue": true,
        "placeholder": "url",
        "queryName": "url",
        "description": "Bluesky post URL"
      }
    ]
  },
  {
    "id": "pinterest search",
    "commandPath": [
      "pinterest",
      "search"
    ],
    "endpoint": "/v1/pinterest/search",
    "title": "Search",
    "example": "scrapesocial pinterest search --query <keyword> [--cursor <cursor>] [--trim]",
    "options": [
      {
        "name": "query",
        "required": true,
        "takesValue": true,
        "placeholder": "keyword",
        "queryName": "query",
        "description": "Search query"
      },
      {
        "name": "cursor",
        "required": false,
        "takesValue": true,
        "placeholder": "cursor",
        "queryName": "cursor",
        "description": "Cursor"
      },
      {
        "name": "trim",
        "required": false,
        "takesValue": false,
        "placeholder": null,
        "queryName": "trim",
        "description": "Set to true for a trimmed down version of the response"
      }
    ]
  },
  {
    "id": "pinterest pins get",
    "commandPath": [
      "pinterest",
      "pins",
      "get"
    ],
    "endpoint": "/v1/pinterest/pin",
    "title": "Pin",
    "example": "scrapesocial pinterest pins get --url <url> [--trim]",
    "options": [
      {
        "name": "url",
        "required": true,
        "takesValue": true,
        "placeholder": "url",
        "queryName": "url",
        "description": "Pinterest pin URL"
      },
      {
        "name": "trim",
        "required": false,
        "takesValue": false,
        "placeholder": null,
        "queryName": "trim",
        "description": "Set to true for a trimmed down version of the response"
      }
    ]
  },
  {
    "id": "pinterest boards",
    "commandPath": [
      "pinterest",
      "boards"
    ],
    "endpoint": "/v1/pinterest/user/boards",
    "title": "User Boards",
    "example": "scrapesocial pinterest boards --handle <handle> [--trim]",
    "options": [
      {
        "name": "handle",
        "required": true,
        "takesValue": true,
        "placeholder": "handle",
        "queryName": "handle",
        "description": "The username of the user to get boards for. (e.g. broadstbullycom from https://www.pinterest.com/broadstbullycom/)"
      },
      {
        "name": "trim",
        "required": false,
        "takesValue": false,
        "placeholder": null,
        "queryName": "trim",
        "description": "Set to true for a trimmed down version of the response"
      }
    ]
  },
  {
    "id": "pinterest boards get",
    "commandPath": [
      "pinterest",
      "boards",
      "get"
    ],
    "endpoint": "/v1/pinterest/board",
    "title": "Board",
    "example": "scrapesocial pinterest boards get --url <url> [--cursor <cursor>] [--trim]",
    "options": [
      {
        "name": "url",
        "required": true,
        "takesValue": true,
        "placeholder": "url",
        "queryName": "url",
        "description": "The URL of the board to get"
      },
      {
        "name": "cursor",
        "required": false,
        "takesValue": true,
        "placeholder": "cursor",
        "queryName": "cursor",
        "description": "The cursor to get the next page of results"
      },
      {
        "name": "trim",
        "required": false,
        "takesValue": false,
        "placeholder": null,
        "queryName": "trim",
        "description": "Set to true for a trimmed down version of the response"
      }
    ]
  },
  {
    "id": "google search",
    "commandPath": [
      "google",
      "search"
    ],
    "endpoint": "/v1/google/search",
    "title": "Search",
    "example": "scrapesocial google search --query <keyword> [--region <region>]",
    "options": [
      {
        "name": "query",
        "required": true,
        "takesValue": true,
        "placeholder": "keyword",
        "queryName": "query",
        "description": "Search query"
      },
      {
        "name": "region",
        "required": false,
        "takesValue": true,
        "placeholder": "region",
        "queryName": "region",
        "description": "2 letter country code, ie US, UK, CA, etc This will show results from that country"
      }
    ]
  },
  {
    "id": "twitch profiles get",
    "commandPath": [
      "twitch",
      "profiles",
      "get"
    ],
    "endpoint": "/v1/twitch/profile",
    "title": "Profile",
    "example": "scrapesocial twitch profiles get --handle <handle>",
    "options": [
      {
        "name": "handle",
        "required": true,
        "takesValue": true,
        "placeholder": "handle",
        "queryName": "handle",
        "description": "Twitch handle"
      }
    ]
  },
  {
    "id": "twitch clips get",
    "commandPath": [
      "twitch",
      "clips",
      "get"
    ],
    "endpoint": "/v1/twitch/clip",
    "title": "Clip",
    "example": "scrapesocial twitch clips get --url <url>",
    "options": [
      {
        "name": "url",
        "required": true,
        "takesValue": true,
        "placeholder": "url",
        "queryName": "url",
        "description": "Twitch clip URL"
      }
    ]
  },
  {
    "id": "kick clips get",
    "commandPath": [
      "kick",
      "clips",
      "get"
    ],
    "endpoint": "/v1/kick/clip",
    "title": "Clip",
    "example": "scrapesocial kick clips get --url <url>",
    "options": [
      {
        "name": "url",
        "required": true,
        "takesValue": true,
        "placeholder": "url",
        "queryName": "url",
        "description": "Kick clip URL"
      }
    ]
  },
  {
    "id": "snapchat profiles get",
    "commandPath": [
      "snapchat",
      "profiles",
      "get"
    ],
    "endpoint": "/v1/snapchat/profile",
    "title": "User Profile",
    "example": "scrapesocial snapchat profiles get --handle <handle>",
    "options": [
      {
        "name": "handle",
        "required": true,
        "takesValue": true,
        "placeholder": "handle",
        "queryName": "handle",
        "description": "Snapchat username"
      }
    ]
  },
  {
    "id": "linktree get",
    "commandPath": [
      "linktree",
      "get"
    ],
    "endpoint": "/v1/linktree",
    "title": "Linktree page",
    "example": "scrapesocial linktree get --url <url>",
    "options": [
      {
        "name": "url",
        "required": true,
        "takesValue": true,
        "placeholder": "url",
        "queryName": "url",
        "description": "URL to Linktree page"
      }
    ]
  },
  {
    "id": "amazon shops get",
    "commandPath": [
      "amazon",
      "shops",
      "get"
    ],
    "endpoint": "/v1/amazon/shop",
    "title": "Amazon Shop page",
    "example": "scrapesocial amazon shops get --url <url>",
    "options": [
      {
        "name": "url",
        "required": true,
        "takesValue": true,
        "placeholder": "url",
        "queryName": "url",
        "description": "URL to Amazon Shop page"
      }
    ]
  },
  {
    "id": "linkme get",
    "commandPath": [
      "linkme",
      "get"
    ],
    "endpoint": "/v1/linkme",
    "title": "Profile",
    "example": "scrapesocial linkme get --url <url>",
    "options": [
      {
        "name": "url",
        "required": true,
        "takesValue": true,
        "placeholder": "url",
        "queryName": "url",
        "description": "Linkme profile URL"
      }
    ]
  },
  {
    "id": "komi get",
    "commandPath": [
      "komi",
      "get"
    ],
    "endpoint": "/v1/komi",
    "title": "Komi page",
    "example": "scrapesocial komi get --url <url>",
    "options": [
      {
        "name": "url",
        "required": true,
        "takesValue": true,
        "placeholder": "url",
        "queryName": "url",
        "description": "URL to Komi page"
      }
    ]
  },
  {
    "id": "pillar get",
    "commandPath": [
      "pillar",
      "get"
    ],
    "endpoint": "/v1/pillar",
    "title": "Pillar page",
    "example": "scrapesocial pillar get --url <url>",
    "options": [
      {
        "name": "url",
        "required": true,
        "takesValue": true,
        "placeholder": "url",
        "queryName": "url",
        "description": "URL to Pillar page"
      }
    ]
  },
  {
    "id": "linkbio get",
    "commandPath": [
      "linkbio",
      "get"
    ],
    "endpoint": "/v1/linkbio",
    "title": "Linkbio page",
    "example": "scrapesocial linkbio get --url <url>",
    "options": [
      {
        "name": "url",
        "required": true,
        "takesValue": true,
        "placeholder": "url",
        "queryName": "url",
        "description": "URL to Linkbio (lnk.bio) page"
      }
    ]
  },
  {
    "id": "credit-balance",
    "commandPath": [
      "credit-balance"
    ],
    "endpoint": "/v1/credit-balance",
    "title": "Get credit balance",
    "example": "scrapesocial credit-balance",
    "options": []
  },
  {
    "id": "detect-age-gender",
    "commandPath": [
      "detect-age-gender"
    ],
    "endpoint": "/v1/detect-age-gender",
    "title": "Get Age and Gender",
    "example": "scrapesocial detect-age-gender --url <url>",
    "options": [
      {
        "name": "url",
        "required": true,
        "takesValue": true,
        "placeholder": "url",
        "queryName": "url",
        "description": "URL to users social profile"
      }
    ]
  }
];
