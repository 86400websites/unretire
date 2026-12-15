/**
 * Only what a first webinar starts from. Every webinar is made and changed in
 * the Webinar Manager (/report/webinar), never in this file.
 */

export type EventSession = {
  /** Stable id used in links (`?session=`): lowercase letters and digits. */
  readonly id: string;
  /** Local start time as HHMM (SAST); part of the session's seat tag. */
  readonly time: string;
};

export type WebinarEvent = {
  /** False until the owner approves these facts and words. */
  readonly approved: boolean;
  /** `webinar-YYYY-MM-DD` (the first session's date): the tag namespace. */
  readonly id: string;
  readonly durationMinutes: number;
  /**
   * "join": /conversation/join leads straight into the meeting (one shared
   * Zoom link). "registration": it leads to Zoom's registration page, and
   * Zoom emails each person their own joining link.
   */
  readonly meetingMode: "join" | "registration";
  /** One entry per session, in start order (most webinars have one). */
  readonly sessions: readonly EventSession[];
  /**
   * Every word on the landing page that is specific to this webinar. The
   * headline, the host, the form heading and the button are needed; any other
   * word may be "" and any list empty, and the page then leaves it out.
   */
  readonly page: {
    readonly eyebrow: string;
    readonly headline: string;
    readonly subheadline: string;
    readonly host: string;
    readonly hostLine: string;
    readonly getHeading: string;
    readonly get: readonly string[];
    readonly coverHeading: string;
    readonly cover: readonly string[];
    readonly formHeading: string;
    readonly submit: string;
    readonly closingHeading: string;
    readonly closingBody: string;
  };
  /** The replay page's offer block (shown only while an offer is set). */
  readonly offer: {
    readonly heading: string;
    readonly body: string;
    readonly cta: string;
    /** An existing page on this site. */
    readonly href: string;
  };
};

export const EVENT: WebinarEvent = {
  // Only the words a first webinar in the Webinar Manager starts from: write
  // the real ones there. Not approved, so this file alone shows no page.
  approved: false,
  id: "webinar-2026-12-04",
  durationMinutes: 60,
  meetingMode: "join",
  sessions: [{ id: "main", time: "0800" }],
  page: {
    eyebrow: "Free live webinar · (Un)Retire",
    headline: "Write your headline here",
    subheadline: "",
    host: "Maher Kaddoura",
    hostLine: "Hosted by Maher Kaddoura",
    getHeading: "What you’ll get",
    get: [],
    coverHeading: "What we’ll cover",
    cover: [],
    formHeading: "Save your free seat",
    submit: "Save my free seat",
    closingHeading: "",
    closingBody: "",
  },
  offer: {
    heading: "Write your offer’s heading here",
    body: "Write what your offer is here, and its price.",
    cta: "See the (Un)Retire Course →",
    href: "/learn/course",
  },
};
