/**
 * Minimal helpers for building Payload/Lexical `SerializedEditorState` JSON
 * from plain strings — used by the seed script.
 */

type Node = Record<string, unknown>

const textNode = (text: string): Node => ({
  type: 'text',
  detail: 0,
  format: 0,
  mode: 'normal',
  style: '',
  text,
  version: 1,
})

/** Plain inline text run, for use inside `paragraphOf`. */
export const text = (value: string): Node => textNode(value)

/** Inline hyperlink, for use inside `paragraphOf`. */
export const link = (label: string, url: string, newTab = true): Node => ({
  type: 'link',
  version: 3,
  format: '',
  indent: 0,
  direction: 'ltr',
  fields: {
    linkType: 'custom',
    url,
    newTab,
  },
  children: [textNode(label)],
})

export const paragraph = (text: string): Node => ({
  type: 'paragraph',
  format: '',
  indent: 0,
  version: 1,
  direction: 'ltr',
  textFormat: 0,
  textStyle: '',
  children: [textNode(text)],
})

/** A paragraph built from mixed inline nodes (text + links). */
export const paragraphOf = (children: Node[]): Node => ({
  type: 'paragraph',
  format: '',
  indent: 0,
  version: 1,
  direction: 'ltr',
  textFormat: 0,
  textStyle: '',
  children,
})

export const heading = (text: string, tag: 'h2' | 'h3' = 'h2'): Node => ({
  type: 'heading',
  tag,
  format: '',
  indent: 0,
  version: 1,
  direction: 'ltr',
  children: [textNode(text)],
})

export const bulletList = (items: string[]): Node => ({
  type: 'list',
  listType: 'bullet',
  tag: 'ul',
  start: 1,
  format: '',
  indent: 0,
  version: 1,
  direction: 'ltr',
  children: items.map((item, i) => ({
    type: 'listitem',
    value: i + 1,
    format: '',
    indent: 0,
    version: 1,
    direction: 'ltr',
    children: [textNode(item)],
  })),
})

/** Wrap a list of block nodes into a full editor state. */
export const richText = (children: Node[]) =>
  ({
    root: {
      type: 'root',
      format: '',
      indent: 0,
      version: 1,
      direction: 'ltr',
      children,
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  }) as any

/** Convenience: build an editor state from an array of plain paragraph strings. */
export const paragraphs = (texts: string[]) => richText(texts.map(paragraph))
