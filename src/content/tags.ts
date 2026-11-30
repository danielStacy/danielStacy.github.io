// The only tags articles may use. Keys go in frontmatter and URLs; values are shown on the page.
// key: lowercase
// value: sentence case
export const tags = {
	technical: 'Technical',
	webdev: 'Web development',
} as const;

export type Tag = keyof typeof tags;

/** The labels for some tag keys, ready to show, for example "Housing, Census". */
export const tagLabels = (keys: readonly Tag[]) => keys.map((key) => tags[key]).join(', ');
