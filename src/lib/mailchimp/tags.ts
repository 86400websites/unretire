/**
 * Mailchimp tags that only the server may apply. No imports, so any module and
 * any spec can read them.
 *
 * BUYER_TAG marks someone who bought the course or Premium. The Stripe webhook
 * applies it after a paid grant, and emails with an offer skip the people who
 * have it. docs/webinar-site.json names the same tag as `buyerTag`.
 */
export const BUYER_TAG = "purchased-course";

/**
 * The tags of the webinar retired in S6.3. Nothing applies them any more, but
 * their Mailchimp flows may still exist, so nobody may name them either.
 */
export const RETIRED_FLOW_TAGS = ["conv1-registered", "conv1-toolkit"] as const;
