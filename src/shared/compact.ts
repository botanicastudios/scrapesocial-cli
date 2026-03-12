type PlainObject = Record<string, unknown>;

function isPlainObject(value: unknown): value is PlainObject {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function pickExisting(obj: PlainObject, keys: string[]): PlainObject {
  const out: PlainObject = {};
  for (const key of keys) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) out[key] = obj[key];
  }
  return out;
}

export function compactUser(user: unknown): unknown {
  if (!isPlainObject(user)) return user;
  return pickExisting(user, [
    "id",
    "id_str",
    "rest_id",
    "name",
    "username",
    "screen_name",
    "verified",
    "is_blue_verified",
    "profile_image_url_https",
    "profile_image_url",
    "description",
    "location",
    "url",
    "created_at",
    "createdAt",
    "followers_count",
    "friends_count",
    "following_count",
    "statuses_count",
    "favourites_count",
  ]);
}

function compactMediaItem(media: unknown): unknown {
  if (!isPlainObject(media)) return media;
  const out = pickExisting(media, [
    "id",
    "id_str",
    "type",
    "url",
    "media_url",
    "media_url_https",
    "expanded_url",
    "display_url",
  ]);

  // Keep a minimal video_info if present (URLs are frequently needed).
  const videoInfo = media.video_info;
  if (isPlainObject(videoInfo)) {
    const variants = Array.isArray(videoInfo.variants) ? videoInfo.variants : undefined;
    out.video_info = {
      ...pickExisting(videoInfo, ["duration_millis"]),
      ...(variants
        ? {
            variants: variants
              .filter((v) => isPlainObject(v))
              .map((v) => pickExisting(v as PlainObject, ["bitrate", "content_type", "url"])),
          }
        : {}),
    };
  }

  return out;
}

export function compactExtendedEntities(value: unknown): unknown {
  if (!isPlainObject(value)) return value;
  const out: PlainObject = {};
  if (Array.isArray(value.media)) {
    out.media = value.media.map(compactMediaItem);
  }
  // Preserve any other keys if they’re already small/important.
  // (If a caller wants the full object, they should use --full.)
  return Object.keys(out).length > 0 ? out : value;
}

const TWEET_OMIT_KEYS = [
  "twitterUrl",
  "displayTextRange",
  "card",
  "place",
  "entities",
  "source",
];

export function compactTweet(tweet: unknown): unknown {
  if (!isPlainObject(tweet)) return tweet;

  // Preserve all top-level fields except those in TWEET_OMIT_KEYS, and compact nested objects.
  const out: PlainObject = {};
  for (const key of Object.keys(tweet)) {
    if (!TWEET_OMIT_KEYS.includes(key)) {
      out[key] = tweet[key];
    }
  }

  if (Object.prototype.hasOwnProperty.call(out, "user")) {
    out.user = compactUser(out.user);
  }
  if (Object.prototype.hasOwnProperty.call(out, "author")) {
    out.author = compactUser(out.author);
  }

  if (Object.prototype.hasOwnProperty.call(out, "extendedEntities")) {
    out.extendedEntities = compactExtendedEntities(out.extendedEntities);
  }
  if (Object.prototype.hasOwnProperty.call(out, "extended_entities")) {
    out.extended_entities = compactExtendedEntities(out.extended_entities);
  }

  // Common nested tweet objects.
  for (const key of [
    "quotedTweet",
    "quoted_tweet",
    "retweetedTweet",
    "retweeted_tweet",
    "retweeted_status",
    "quoted_status",
  ]) {
    if (Object.prototype.hasOwnProperty.call(out, key)) {
      out[key] = compactTweet(out[key]);
    }
  }

  return out;
}

export function compactUsersArray(value: unknown): unknown {
  if (!Array.isArray(value)) return value;
  return value.map(compactUser);
}

export function compactTweetsArray(value: unknown): unknown {
  if (!Array.isArray(value)) return value;
  return value.map(compactTweet);
}

export function compactObjectArrayKey(
  value: unknown,
  key: string,
  compactItem: (v: unknown) => unknown
): unknown {
  if (!isPlainObject(value)) return value;
  if (!Array.isArray(value[key])) return value;
  return { ...value, [key]: (value[key] as unknown[]).map(compactItem) };
}

