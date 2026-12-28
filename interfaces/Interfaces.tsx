export interface Skill {
  name: string;
  src: string;
  link: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface Highlight {
  /** Shown in bold before the text, so a long list can be scanned. */
  label?: string;
  text: string;
}

export interface Job {
  id: number;
  title: string;
  company: string;
  /** What the company does, for a reader who has never heard of it. */
  about?: string;
  /** Where a reader can see the work for themselves. */
  url?: string;
  location: string;
  duration: {
    from: string;
    to: string;
  };
  /** Achievements with numbers where they exist. This is the section recruiters read. */
  highlights: Highlight[];
  stack: string[];
  /** e.g. "Promotion" — a small signal that says more than a job title alone. */
  badge?: string;
  companyLogo: {
    url: string;
    width: number;
    height: number;
    /** Set for marks that are a full badge rather than a bare glyph — they
        carry their own frame, so they sit better filling the tile than
        floating inset in it. */
    bleed?: boolean;
  };
}

/** A dev.to post, normalised by data/blogs.ts — see DevToArticle there for the raw shape. */
export interface BlogPost {
  id: number;
  title: string;
  description: string;
  url: string;
  coverImage: string;
  /** ISO 8601, straight from the feed. */
  publishedAt: string;
}

export interface Social {
  name: string;
  url: string;
  imageUrl: string;
  /** Analytics event name, read by components/Analytics/TrackClicks. */
  event: string;
}

export interface Testimonial {
  id: number;
  name: string;
  avatar: string;
  role: string;
  /** Where they worked together. A bare title can't be checked; a title at a company can. */
  company: string;
  description: string;
  /**
   * Also shows an excerpt under one role in Experience; the full text stays in
   * the carousel. `excerpt` must appear in `description` word for word, or the
   * build fails.
   */
  pinnedTo?: { jobId: number; excerpt: string };
}
