/*
 * This file is generated from npm/oxfmt/configuration_schema.json.
 * Run `just formatter-config-ts` to regenerate.
 */

export type ArrowParensConfig = "always" | "avoid";
/**
 * A set of glob patterns.
 * Patterns are matched against paths relative to the configuration file's directory.
 */
export type GlobSet = string[];
export type Language =
  | "javascript"
  | "jsx"
  | "typescript"
  | "tsx"
  | "json"
  | "jsonc"
  | "json5"
  | "css"
  | "scss"
  | "less"
  | "graphql"
  | "yaml"
  | "markdown"
  | "toml"
  | "html"
  | "angular-html"
  | "vue"
  | "svelte"
  | "astro"
  | "handlebars"
  | "mdx";
export type AstroUserConfig = boolean | AstroConfig;
export type AstroCompressHtmlConfig = "jsx" | "html" | "none";
export type EmbeddedLanguageFormattingConfig = "auto" | "off";
export type EndOfLineConfig = "lf" | "crlf" | "cr";
export type OperatorPositionConfig = "start" | "end";
export type HtmlWhitespaceSensitivityConfig = "css" | "strict" | "ignore";
export type JsdocUserConfig = boolean | JsdocConfig;
export type CommentLineStrategyConfig = "singleLine" | "multiline" | "keep";
export type LineWrappingStyleConfig = "greedy" | "balance";
export type ObjectWrapConfig = "preserve" | "collapse";
export type PrettierCompatConfig = "3.9";
export type ProseWrapConfig = "always" | "never" | "preserve";
export type QuotePropsConfig = "as-needed" | "consistent" | "preserve";
export type SortImportsUserConfig = boolean | SortImportsConfig;
export type SortCollationConfig = "natural" | "intl";
/**
 * Modifier matching the import characteristics in `customGroups` (see `sortImports.groups` for semantics).
 */
export type ImportModifierConfig = "side_effect" | "type" | "value" | "default" | "wildcard" | "named";
/**
 * Selector matching the import kind in `customGroups` (see `sortImports.groups` for semantics).
 */
export type ImportSelectorConfig =
  | "type"
  | "side_effect_style"
  | "side_effect"
  | "style"
  | "index"
  | "sibling"
  | "parent"
  | "subpath"
  | "internal"
  | "builtin"
  | "external"
  | "import";
export type SortGroupItemConfig = NewlinesBetweenMarker | string | string[];
export type SortOrderConfig = "asc" | "desc";
export type SortPackageJsonUserConfig = boolean | SortPackageJsonConfig;
export type SortPackageJsonPresetConfig = "oxfmt" | "sort-package-json";
export type SortTailwindcssUserConfig = boolean | SortTailwindcssConfig;
export type SvelteUserConfig = boolean | SvelteConfig;
/**
 * `svelte.sortOrder`: `prettier-plugin-svelte`'s `svelteSortOrder` choices,
 * the four sections in an order, or `none` to keep the order written.
 */
export type SvelteSortOrderConfig =
  | "options-scripts-markup-styles"
  | "options-scripts-styles-markup"
  | "options-markup-styles-scripts"
  | "options-markup-scripts-styles"
  | "options-styles-markup-scripts"
  | "options-styles-scripts-markup"
  | "scripts-options-markup-styles"
  | "scripts-options-styles-markup"
  | "markup-options-styles-scripts"
  | "markup-options-scripts-styles"
  | "styles-options-markup-scripts"
  | "styles-options-scripts-markup"
  | "scripts-markup-options-styles"
  | "scripts-styles-options-markup"
  | "markup-styles-options-scripts"
  | "markup-scripts-options-styles"
  | "styles-markup-options-scripts"
  | "styles-scripts-options-markup"
  | "scripts-markup-styles-options"
  | "scripts-styles-markup-options"
  | "markup-styles-scripts-options"
  | "markup-scripts-styles-options"
  | "styles-markup-scripts-options"
  | "styles-scripts-markup-options"
  | "none";
export type TrailingCommaConfig = "all" | "es5" | "none";

/**
 * Configuration options for Oxfmt.
 *
 * Most options are the same as Prettier's options, but not all of them.
 * In addition, some options are our own extensions.
 *
 * `Languages` is about the code, wherever it is written:
 * e.g. JS includes `<script>` in Vue and code blocks in Markdown.
 */
export interface Oxfmtrc {
  /**
   * Include parentheses around a sole arrow function parameter.
   *
   * - Languages: JS, JSX, TS, TSX
   * - Default: `"always"`
   */
  arrowParens?: ArrowParensConfig;
  /**
   * Format matched files as the given language, instead of detecting it from the file name.
   * e.g. Angular templates named `*.html`, or `*.wxml` files formatted as HTML.
   * When a file matches multiple associations, the later one takes precedence (array order matters).
   *
   * - Default: `[]`
   */
  associations?: OxfmtAssociationConfig[];
  /**
   * Options for Astro files, which are always formatted.
   * `false` does not skip them, use `ignorePatterns` instead.
   *
   * An object, even an empty one, also enables ` ```astro ` code blocks in MDX, which Oxfmt formats through `prettier-plugin-astro`.
   *
   * NOTE: For MDX, `prettier-plugin-astro` requires the `@astrojs/compiler-rs` package at runtime.
   * Oxfmt does NOT bundle it, so install it in your project, otherwise formatting fails.
   *
   * - Languages: Astro, MDX
   * - Default: Astro files formatted with the defaults below, MDX code blocks disabled
   */
  astro?: AstroUserConfig;
  /**
   * Put the `>` of a multi-line element at the end of the last line,
   * instead of being alone on the next line (does not apply to self-closing elements).
   *
   * - Languages: JSX, TSX, HTML, Angular, Vue, MJML, Svelte, Astro
   * - Default: `false`
   */
  bracketSameLine?: boolean;
  /**
   * Print spaces between brackets in object literals.
   *
   * - Languages: JS, JSX, TS, TSX, JSON, JSONC, JSON5, GraphQL, YAML
   * - Default: `true`
   */
  bracketSpacing?: boolean;
  /**
   * Control whether to format embedded parts in the file.
   * For example:
   * - CSS-in-JS: template literal
   * - JS-in-Vue: `<script>` block
   * - JS-in-Markdown: code fence
   * - YAML-in-CSS/Markdown: front matter
   *
   * With `"off"`, these parts are kept as-is.
   *
   * NOTE: Some languages behave differently.
   * For Svelte, `{}` expressions and block heads are Svelte's own syntax and are still formatted; `<script>` and `<style>` are kept as-is.
   * For Astro, the frontmatter and `{}` expressions are Astro's own language and are still formatted
   * (use `astro.skipFrontmatter` to keep the frontmatter as-is); `<script>` and `<style>` are kept as-is.
   *
   * - Languages: JS, JSX, TS, TSX, CSS, SCSS, Less, HTML, Vue, Angular, MJML, Handlebars, Svelte, Astro, Markdown, MDX
   * - Default: `"auto"`
   */
  embeddedLanguageFormatting?: EmbeddedLanguageFormattingConfig;
  /**
   * Which end of line characters to apply.
   *
   * NOTE: `"auto"` is not supported.
   *
   * - Languages: All
   * - Default: `"lf"`
   * - Overrides `.editorconfig.end_of_line`
   */
  endOfLine?: EndOfLineConfig;
  /**
   * When expressions wrap lines, print operators at the start of new lines (`"start"`)
   * or at the end of previous lines (`"end"`).
   *
   * - Languages: JS, JSX, TS, TSX
   * - Default: `"end"`
   */
  experimentalOperatorPosition?: OperatorPositionConfig;
  /**
   * Specify the global whitespace sensitivity.
   *
   * For Astro, it applies in every `astro.compressHTML` mode.
   * Under `"jsx"`, where whitespace with a line break renders nothing, `"ignore"` can drop a rendered space:
   * `<p>a <i>x</i> b</p>` prints `a<i>x</i>b`.
   *
   * - Languages: HTML, Angular, Vue, MJML, Handlebars, Svelte, Astro
   * - Default: `"css"`
   */
  htmlWhitespaceSensitivity?: HtmlWhitespaceSensitivityConfig;
  /**
   * Ignore files matching these glob patterns.
   * Patterns use gitignore-style matching, rooted at the directory containing the configuration file.
   * Files outside that directory cannot be matched; patterns containing `..` are rejected as a configuration error.
   *
   * - Default: `[]`
   */
  ignorePatterns?: string[];
  /**
   * Whether to insert a final newline at the end of the file.
   *
   * - Languages: All
   * - Default: `true`
   * - Overrides `.editorconfig.insert_final_newline`
   */
  insertFinalNewline?: boolean;
  /**
   * Enable JSDoc comment formatting.
   *
   * Normalizes JSDoc comments: tag aliases are canonicalized, descriptions are capitalized,
   * long lines are wrapped, and short comments are collapsed to single-line.
   *
   * Pass `true` or an object to enable, `false` to disable.
   *
   * - Languages: JS, JSX, TS, TSX
   * - Default: Disabled
   */
  jsdoc?: JsdocUserConfig;
  /**
   * Use single quotes instead of double quotes in JSX.
   *
   * For Astro, it applies to the template under `astro.compressHTML: "jsx"`, laid out as JSX.
   *
   * - Languages: JSX, TSX, Astro
   * - Default: `false`
   */
  jsxSingleQuote?: boolean;
  /**
   * Options for Markdown files and Markdown embedded in other languages.
   *
   * - Languages: Markdown
   */
  markdown?: MarkdownConfig;
  /**
   * How to wrap object literals when they could fit on one line or span multiple lines.
   *
   * By default, formats objects as multi-line if there is a newline prior to the first property.
   * Authors can use this heuristic to contextually improve readability, though it has some downsides.
   *
   * - Languages: JS, JSX, TS, TSX, JSON, JSONC, JSON5
   * - Default: `"preserve"`
   */
  objectWrap?: ObjectWrapConfig;
  /**
   * File-specific overrides.
   * When a file matches multiple overrides, the later override takes precedence (array order matters).
   *
   * Embedded code uses the options of the file that contains it:
   * e.g. an override for `*.css` does not apply to `<style>` in Vue.
   *
   * - Default: `[]`
   */
  overrides?: OxfmtOverrideConfig[];
  /**
   * Follow a newer Prettier version's output where Oxfmt deliberately keeps an earlier Prettier style.
   *
   * - `"3.9"`: a union type that does not fit on the line first retries flat on the indented next line,
   * and only then breaks one member per line; a union in a conditional type branch starts behind `? ` / `: `
   *
   * - Languages: JS, JSX, TS, TSX
   * - Default: Disabled
   */
  prettierCompat?: PrettierCompatConfig;
  /**
   * Specify the line length that the printer will wrap on.
   *
   * If you don't want line wrapping when formatting Markdown, you can set the `proseWrap` option to disable it.
   *
   * - Languages: All
   * - Default: `100`
   * - Overrides `.editorconfig.max_line_length`
   */
  printWidth?: number;
  /**
   * How to wrap prose.
   *
   * - `"always"`: Wrap prose to the print width
   * - `"never"`: Put each prose block on a single line, relying on editor/viewer soft wrapping
   * - `"preserve"`: Keep wrapping as-is
   *
   * By default, wrapping is preserved, since some services use a linebreak-sensitive renderer (e.g. GitHub comments, BitBucket).
   *
   * - Languages: Markdown, MDX, YAML
   * - Default: `"preserve"`
   */
  proseWrap?: ProseWrapConfig;
  /**
   * Change when properties in objects are quoted.
   *
   * - Languages: JS, JSX, TS, TSX, JSON5
   * - Default: `"as-needed"`
   */
  quoteProps?: QuotePropsConfig;
  /**
   * Print semicolons at the ends of statements.
   *
   * - Languages: JS, JSX, TS, TSX
   * - Default: `true`
   */
  semi?: boolean;
  /**
   * Enforce single attribute per line.
   *
   * - Languages: JSX, TSX, HTML, Angular, Vue, MJML, Svelte, Astro
   * - Default: `false`
   */
  singleAttributePerLine?: boolean;
  /**
   * Use single quotes instead of double quotes.
   *
   * For JSX, you can set the `jsxSingleQuote` option.
   *
   * - Languages: JS, JSX, TS, TSX, JSON5, CSS, Less, SCSS, Markdown, MDX, YAML, Handlebars
   * - Default: `false`
   * - Overrides `.editorconfig.quote_type`
   */
  singleQuote?: boolean;
  /**
   * Sort import statements.
   *
   * Uses a similar algorithm to [eslint-plugin-perfectionist/sort-imports](https://perfectionist.dev/rules/sort-imports).
   *
   * Pass `true` or an object to enable, `false` to disable.
   *
   * - Languages: JS, JSX, TS, TSX
   * - Default: Disabled
   */
  sortImports?: SortImportsUserConfig;
  /**
   * Sort `package.json` keys.
   *
   * The default order is NOT compatible with [prettier-plugin-packagejson](https://github.com/matzkoh/prettier-plugin-packagejson),
   * but we believe it is clearer and easier to navigate.
   * Set `preset` to `"sort-package-json"` for the order prettier-plugin-packagejson produces.
   *
   * - Languages: JSON (`package.json` only)
   * - Default: `true`
   */
  sortPackageJson?: SortPackageJsonUserConfig;
  /**
   * Sort Tailwind CSS classes.
   *
   * Uses the same algorithm as [prettier-plugin-tailwindcss](https://github.com/tailwindlabs/prettier-plugin-tailwindcss).
   * Option names omit the `tailwind` prefix used in the original plugin (e.g. `config` instead of `tailwindConfig`).
   *
   * Pass `true` or an object to enable, `false` to disable.
   *
   * - Languages: JS, JSX, TS, TSX, HTML, Vue, Angular, Handlebars, CSS, SCSS, Less, Svelte, Astro
   * - Default: Disabled
   */
  sortTailwindcss?: SortTailwindcssUserConfig;
  /**
   * Options for Svelte files, which are always formatted.
   * `false` does not skip them, use `ignorePatterns` instead.
   *
   * An object, even an empty one, also enables ` ```svelte ` code blocks in MDX, which Oxfmt formats through `prettier-plugin-svelte`.
   *
   * NOTE: For MDX, `prettier-plugin-svelte` requires the `svelte` package (`svelte/compiler`) at runtime.
   * Oxfmt does NOT bundle it, so install it in your project, otherwise formatting fails.
   *
   * - Languages: Svelte, MDX
   * - Default: Svelte files formatted with the defaults below, MDX code blocks disabled
   */
  svelte?: SvelteUserConfig;
  /**
   * Specify the number of spaces per indentation-level.
   *
   * - Languages: All
   * - Default: `2`
   * - Overrides `.editorconfig.indent_size` (falls back to `.editorconfig.tab_width`)
   */
  tabWidth?: number;
  /**
   * Options for TOML files and TOML embedded in other languages (front matter, Markdown code blocks).
   *
   * - Languages: TOML
   */
  toml?: TomlConfig;
  /**
   * Print trailing commas wherever possible in multi-line comma-separated syntactic structures.
   *
   * A single-line array, for example, never gets trailing commas.
   *
   * - Languages: JS, JSX, TS, TSX, JSONC, JSON5, TOML, SCSS, YAML
   * - Default: `"all"`
   */
  trailingComma?: TrailingCommaConfig;
  /**
   * Indent lines with tabs instead of spaces.
   *
   * - Languages: All
   * - Default: `false`
   * - Overrides `.editorconfig.indent_style`
   */
  useTabs?: boolean;
  /**
   * Whether or not to indent the code inside `<script>` and `<style>` tags in Vue files.
   *
   * - Languages: Vue
   * - Default: `false`
   */
  vueIndentScriptAndStyle?: boolean;
  [k: string]: unknown;
}
export interface OxfmtAssociationConfig {
  /**
   * Glob patterns to exclude from this association.
   */
  excludeFiles?: GlobSet;
  /**
   * Glob patterns to match files for this association.
   */
  files: GlobSet;
  /**
   * The language to format matched files as, named by its Shiki id (as in Markdown code fences).
   */
  language: Language;
  [k: string]: unknown;
}
export interface AstroConfig {
  /**
   * Whether to normalize matching identifier attributes to shorthand or explicit form.
   * When unset, the form that was written stays as-is.
   *
   * - Default: Unset
   */
  allowShorthand?: boolean;
  /**
   * Mirror of Astro's `compressHTML` config.
   * Tells the formatter which whitespace the compiler will collapse, and so how the template lays out:
   * `"jsx"` as JSX (as `prettier-plugin-astro` prints it), `"html"` and `"none"` as HTML.
   *
   * - Default: `"jsx"`
   */
  compressHTML?: AstroCompressHtmlConfig;
  /**
   * Whether to skip formatting the frontmatter.
   *
   * - Default: `false`
   */
  skipFrontmatter?: boolean;
  [k: string]: unknown;
}
export interface JsdocConfig {
  /**
   * Append default values to `@param` descriptions (e.g. "Default is `value`").
   *
   * - Default: `true`
   */
  addDefaultToDescription?: boolean;
  /**
   * Add spaces inside JSDoc type braces: `{string}` → `{ string }`.
   *
   * - Default: `false`
   */
  bracketSpacing?: boolean;
  /**
   * Capitalize the first letter of tag descriptions.
   *
   * - Default: `true`
   */
  capitalizeDescriptions?: boolean;
  /**
   * How to format comment blocks.
   *
   * - `"singleLine"`: Convert to single-line `/** content * /` when possible
   * - `"multiline"`: Always use multi-line format
   * - `"keep"`: Preserve original formatting
   *
   * By default, comments are collapsed to a single line when possible.
   *
   * - Default: `"singleLine"`
   */
  commentLineStrategy?: CommentLineStrategyConfig;
  /**
   * Emit `@description` tag instead of inline description.
   *
   * - Default: `false`
   */
  descriptionTag?: boolean;
  /**
   * Add a trailing dot to the end of descriptions.
   *
   * - Default: `false`
   */
  descriptionWithDot?: boolean;
  /**
   * Preserve indentation in unparsable `@example` code.
   *
   * - Default: `false`
   */
  keepUnparsableExampleIndent?: boolean;
  /**
   * Strategy for wrapping description lines at print width.
   *
   * - `"greedy"`: Always re-wrap text to fit within print width
   * - `"balance"`: Preserve original line breaks if all lines fit within print width
   *
   * By default, description lines are always re-wrapped.
   *
   * - Default: `"greedy"`
   */
  lineWrappingStyle?: LineWrappingStyleConfig;
  /**
   * Use fenced code blocks (```` ``` ````) instead of 4-space indentation for code without a language tag.
   *
   * - Default: `false`
   */
  preferCodeFences?: boolean;
  /**
   * Add a blank line between the last `@param` and `@returns`.
   *
   * - Default: `false`
   */
  separateReturnsFromParam?: boolean;
  /**
   * Add blank lines between different tag groups (e.g. between `@param` and `@returns`).
   *
   * - Default: `false`
   */
  separateTagGroups?: boolean;
  [k: string]: unknown;
}
export interface MarkdownConfig {
  /**
   * Print the continuation lines of a multi-line code span from column 0,
   * without the indentation or `>` markers of the enclosing list items and blockquotes
   * (lazy continuation lines), as Prettier does.
   *
   * Applies only when no continuation line starts with whitespace, so the code span reads the same.
   * Otherwise, and when disabled, continuation lines resume at the container's content column.
   *
   * - Default: `false`
   */
  lazyCodeSpanContinuation?: boolean;
  [k: string]: unknown;
}
export interface OxfmtOverrideConfig {
  /**
   * Glob patterns to exclude from this override.
   */
  excludeFiles?: GlobSet;
  /**
   * Glob patterns to match files for this override.
   */
  files: GlobSet;
  /**
   * Format options to apply for matched files.
   * Accepts the same options as the top-level format options.
   */
  options?: FormatConfig;
  [k: string]: unknown;
}
export interface FormatConfig {
  /**
   * Include parentheses around a sole arrow function parameter.
   *
   * - Languages: JS, JSX, TS, TSX
   * - Default: `"always"`
   */
  arrowParens?: ArrowParensConfig;
  /**
   * Options for Astro files, which are always formatted.
   * `false` does not skip them, use `ignorePatterns` instead.
   *
   * An object, even an empty one, also enables ` ```astro ` code blocks in MDX, which Oxfmt formats through `prettier-plugin-astro`.
   *
   * NOTE: For MDX, `prettier-plugin-astro` requires the `@astrojs/compiler-rs` package at runtime.
   * Oxfmt does NOT bundle it, so install it in your project, otherwise formatting fails.
   *
   * - Languages: Astro, MDX
   * - Default: Astro files formatted with the defaults below, MDX code blocks disabled
   */
  astro?: AstroUserConfig;
  /**
   * Put the `>` of a multi-line element at the end of the last line,
   * instead of being alone on the next line (does not apply to self-closing elements).
   *
   * - Languages: JSX, TSX, HTML, Angular, Vue, MJML, Svelte, Astro
   * - Default: `false`
   */
  bracketSameLine?: boolean;
  /**
   * Print spaces between brackets in object literals.
   *
   * - Languages: JS, JSX, TS, TSX, JSON, JSONC, JSON5, GraphQL, YAML
   * - Default: `true`
   */
  bracketSpacing?: boolean;
  /**
   * Control whether to format embedded parts in the file.
   * For example:
   * - CSS-in-JS: template literal
   * - JS-in-Vue: `<script>` block
   * - JS-in-Markdown: code fence
   * - YAML-in-CSS/Markdown: front matter
   *
   * With `"off"`, these parts are kept as-is.
   *
   * NOTE: Some languages behave differently.
   * For Svelte, `{}` expressions and block heads are Svelte's own syntax and are still formatted; `<script>` and `<style>` are kept as-is.
   * For Astro, the frontmatter and `{}` expressions are Astro's own language and are still formatted
   * (use `astro.skipFrontmatter` to keep the frontmatter as-is); `<script>` and `<style>` are kept as-is.
   *
   * - Languages: JS, JSX, TS, TSX, CSS, SCSS, Less, HTML, Vue, Angular, MJML, Handlebars, Svelte, Astro, Markdown, MDX
   * - Default: `"auto"`
   */
  embeddedLanguageFormatting?: EmbeddedLanguageFormattingConfig;
  /**
   * Which end of line characters to apply.
   *
   * NOTE: `"auto"` is not supported.
   *
   * - Languages: All
   * - Default: `"lf"`
   * - Overrides `.editorconfig.end_of_line`
   */
  endOfLine?: EndOfLineConfig;
  /**
   * When expressions wrap lines, print operators at the start of new lines (`"start"`)
   * or at the end of previous lines (`"end"`).
   *
   * - Languages: JS, JSX, TS, TSX
   * - Default: `"end"`
   */
  experimentalOperatorPosition?: OperatorPositionConfig;
  /**
   * Specify the global whitespace sensitivity.
   *
   * For Astro, it applies in every `astro.compressHTML` mode.
   * Under `"jsx"`, where whitespace with a line break renders nothing, `"ignore"` can drop a rendered space:
   * `<p>a <i>x</i> b</p>` prints `a<i>x</i>b`.
   *
   * - Languages: HTML, Angular, Vue, MJML, Handlebars, Svelte, Astro
   * - Default: `"css"`
   */
  htmlWhitespaceSensitivity?: HtmlWhitespaceSensitivityConfig;
  /**
   * Whether to insert a final newline at the end of the file.
   *
   * - Languages: All
   * - Default: `true`
   * - Overrides `.editorconfig.insert_final_newline`
   */
  insertFinalNewline?: boolean;
  /**
   * Enable JSDoc comment formatting.
   *
   * Normalizes JSDoc comments: tag aliases are canonicalized, descriptions are capitalized,
   * long lines are wrapped, and short comments are collapsed to single-line.
   *
   * Pass `true` or an object to enable, `false` to disable.
   *
   * - Languages: JS, JSX, TS, TSX
   * - Default: Disabled
   */
  jsdoc?: JsdocUserConfig;
  /**
   * Use single quotes instead of double quotes in JSX.
   *
   * For Astro, it applies to the template under `astro.compressHTML: "jsx"`, laid out as JSX.
   *
   * - Languages: JSX, TSX, Astro
   * - Default: `false`
   */
  jsxSingleQuote?: boolean;
  /**
   * Options for Markdown files and Markdown embedded in other languages.
   *
   * - Languages: Markdown
   */
  markdown?: MarkdownConfig;
  /**
   * How to wrap object literals when they could fit on one line or span multiple lines.
   *
   * By default, formats objects as multi-line if there is a newline prior to the first property.
   * Authors can use this heuristic to contextually improve readability, though it has some downsides.
   *
   * - Languages: JS, JSX, TS, TSX, JSON, JSONC, JSON5
   * - Default: `"preserve"`
   */
  objectWrap?: ObjectWrapConfig;
  /**
   * Follow a newer Prettier version's output where Oxfmt deliberately keeps an earlier Prettier style.
   *
   * - `"3.9"`: a union type that does not fit on the line first retries flat on the indented next line,
   * and only then breaks one member per line; a union in a conditional type branch starts behind `? ` / `: `
   *
   * - Languages: JS, JSX, TS, TSX
   * - Default: Disabled
   */
  prettierCompat?: PrettierCompatConfig;
  /**
   * Specify the line length that the printer will wrap on.
   *
   * If you don't want line wrapping when formatting Markdown, you can set the `proseWrap` option to disable it.
   *
   * - Languages: All
   * - Default: `100`
   * - Overrides `.editorconfig.max_line_length`
   */
  printWidth?: number;
  /**
   * How to wrap prose.
   *
   * - `"always"`: Wrap prose to the print width
   * - `"never"`: Put each prose block on a single line, relying on editor/viewer soft wrapping
   * - `"preserve"`: Keep wrapping as-is
   *
   * By default, wrapping is preserved, since some services use a linebreak-sensitive renderer (e.g. GitHub comments, BitBucket).
   *
   * - Languages: Markdown, MDX, YAML
   * - Default: `"preserve"`
   */
  proseWrap?: ProseWrapConfig;
  /**
   * Change when properties in objects are quoted.
   *
   * - Languages: JS, JSX, TS, TSX, JSON5
   * - Default: `"as-needed"`
   */
  quoteProps?: QuotePropsConfig;
  /**
   * Print semicolons at the ends of statements.
   *
   * - Languages: JS, JSX, TS, TSX
   * - Default: `true`
   */
  semi?: boolean;
  /**
   * Enforce single attribute per line.
   *
   * - Languages: JSX, TSX, HTML, Angular, Vue, MJML, Svelte, Astro
   * - Default: `false`
   */
  singleAttributePerLine?: boolean;
  /**
   * Use single quotes instead of double quotes.
   *
   * For JSX, you can set the `jsxSingleQuote` option.
   *
   * - Languages: JS, JSX, TS, TSX, JSON5, CSS, Less, SCSS, Markdown, MDX, YAML, Handlebars
   * - Default: `false`
   * - Overrides `.editorconfig.quote_type`
   */
  singleQuote?: boolean;
  /**
   * Sort import statements.
   *
   * Uses a similar algorithm to [eslint-plugin-perfectionist/sort-imports](https://perfectionist.dev/rules/sort-imports).
   *
   * Pass `true` or an object to enable, `false` to disable.
   *
   * - Languages: JS, JSX, TS, TSX
   * - Default: Disabled
   */
  sortImports?: SortImportsUserConfig;
  /**
   * Sort `package.json` keys.
   *
   * The default order is NOT compatible with [prettier-plugin-packagejson](https://github.com/matzkoh/prettier-plugin-packagejson),
   * but we believe it is clearer and easier to navigate.
   * Set `preset` to `"sort-package-json"` for the order prettier-plugin-packagejson produces.
   *
   * - Languages: JSON (`package.json` only)
   * - Default: `true`
   */
  sortPackageJson?: SortPackageJsonUserConfig;
  /**
   * Sort Tailwind CSS classes.
   *
   * Uses the same algorithm as [prettier-plugin-tailwindcss](https://github.com/tailwindlabs/prettier-plugin-tailwindcss).
   * Option names omit the `tailwind` prefix used in the original plugin (e.g. `config` instead of `tailwindConfig`).
   *
   * Pass `true` or an object to enable, `false` to disable.
   *
   * - Languages: JS, JSX, TS, TSX, HTML, Vue, Angular, Handlebars, CSS, SCSS, Less, Svelte, Astro
   * - Default: Disabled
   */
  sortTailwindcss?: SortTailwindcssUserConfig;
  /**
   * Options for Svelte files, which are always formatted.
   * `false` does not skip them, use `ignorePatterns` instead.
   *
   * An object, even an empty one, also enables ` ```svelte ` code blocks in MDX, which Oxfmt formats through `prettier-plugin-svelte`.
   *
   * NOTE: For MDX, `prettier-plugin-svelte` requires the `svelte` package (`svelte/compiler`) at runtime.
   * Oxfmt does NOT bundle it, so install it in your project, otherwise formatting fails.
   *
   * - Languages: Svelte, MDX
   * - Default: Svelte files formatted with the defaults below, MDX code blocks disabled
   */
  svelte?: SvelteUserConfig;
  /**
   * Specify the number of spaces per indentation-level.
   *
   * - Languages: All
   * - Default: `2`
   * - Overrides `.editorconfig.indent_size` (falls back to `.editorconfig.tab_width`)
   */
  tabWidth?: number;
  /**
   * Options for TOML files and TOML embedded in other languages (front matter, Markdown code blocks).
   *
   * - Languages: TOML
   */
  toml?: TomlConfig;
  /**
   * Print trailing commas wherever possible in multi-line comma-separated syntactic structures.
   *
   * A single-line array, for example, never gets trailing commas.
   *
   * - Languages: JS, JSX, TS, TSX, JSONC, JSON5, TOML, SCSS, YAML
   * - Default: `"all"`
   */
  trailingComma?: TrailingCommaConfig;
  /**
   * Indent lines with tabs instead of spaces.
   *
   * - Languages: All
   * - Default: `false`
   * - Overrides `.editorconfig.indent_style`
   */
  useTabs?: boolean;
  /**
   * Whether or not to indent the code inside `<script>` and `<style>` tags in Vue files.
   *
   * - Languages: Vue
   * - Default: `false`
   */
  vueIndentScriptAndStyle?: boolean;
  [k: string]: unknown;
}
export interface SortImportsConfig {
  /**
   * How import sources and specifier names are compared.
   *
   * - `"natural"`: Code point order, with digit runs compared as numbers.
   * - `"intl"`: The order of `a.localeCompare(b, 'en', { sensitivity: 'base', numeric: true })`,
   * as used by `@ianvs/prettier-plugin-sort-imports`.
   * Symbols sort before digits and digits before letters (e.g. `@scope/pkg` before `#subpath`, `a_b` before `a-b`).
   * The whole module specifier is compared, including any `?query`.
   * Case is always ignored; with `ignoreCase: false`, names that compare equal are ordered by code point.
   * Non-ASCII characters sort after ASCII letters by code point, which can differ from `Intl.Collator`.
   *
   * - Default: `"natural"`
   */
  collation?: SortCollationConfig;
  /**
   * Let `mergeDuplicates` merge type imports and value imports of the same source,
   * with the type import's named specifiers marked `type`.
   *
   * `@ianvs/prettier-plugin-sort-imports` turns this off when `importOrderTypeScriptVersion` is below 4.5.0.
   * Has no effect with `splitTypeSpecifiers`.
   *
   * ```js
   * // `true`
   * import { a, type A } from 'a'
   * // `false`
   * import { a } from 'a'
   * import type { A } from 'a'
   * ```
   *
   * - Default: `true`
   */
  combineTypeAndValueImports?: boolean;
  /**
   * Define your own groups for matching very specific imports.
   *
   * The first matching definition is used, and custom groups take precedence over predefined groups.
   * To give a predefined group precedence, define an equivalent custom group and put it first.
   *
   * When multiple conditions (`elementNamePattern`, `selector`, `modifiers`) are specified,
   * all of them must match.
   *
   * NOTE: Predefined group names (e.g. `side_effect`, `external`) and `unknown` are reserved and cannot be used as `groupName`.
   *
   * - Default: `[]`
   */
  customGroups?: CustomGroupItemConfig[];
  /**
   * List of import groups for sorting.
   *
   * Each import is assigned to a single group (or `unknown` if none matches), and groups are ordered as listed.
   * Within a group, imports are sorted according to `order`, `ignoreCase`, etc.
   *
   * A predefined group name is a single selector with optional modifiers, joined by `-` (e.g. `type-external`).
   * Modifiers can be in any order, but the selector must come last.
   *
   * Selectors, from most to least important:
   * - `type`: TypeScript type imports.
   * - `side_effect_style`: Side effect style imports.
   * - `side_effect`: Side effect imports.
   * - `style`: Style imports.
   * - `index`: Main file from the current directory.
   * - `sibling`: Modules from the same directory.
   * - `parent`: Modules from the parent directory.
   * - `subpath`: Node.js subpath imports.
   * - `internal`: Your internal modules.
   * - `builtin`: Node.js Built-in Modules.
   * - `external`: External modules installed in the project.
   * - `import`: Any import.
   *
   * Modifiers, from most to least important:
   * - `side_effect`: Side effect imports.
   * - `type`: TypeScript type imports.
   * - `value`: Value imports.
   * - `default`: Imports containing the default specifier.
   * - `wildcard`: Imports containing the wildcard (`* as`) specifier.
   * - `named`: Imports containing at least one named specifier.
   *
   * Wrap groups in an array to sort them together as a single group.
   * The order within the array is only used to break ties between imports from the same source,
   * e.g. `["type-external", "value-external"]` puts `import type { T } from "a"` before `import { v } from "a"`.
   * Like the order of groups, it is not reversed by `order: "desc"`.
   *
   * To override `newlinesBetween` at a specific group boundary,
   * put a `{ "newlinesBetween": boolean }` marker object at that position.
   *
   * - Default: See below
   * ```json
   * [
   * "builtin",
   * "external",
   * ["internal", "subpath"],
   * ["parent", "sibling", "index"],
   * "style",
   * "unknown"
   * ]
   * ```
   */
  groups?: SortGroupItemConfig[];
  /**
   * Move every top-level import into one block at the top of the file,
   * the way `@ianvs/prettier-plugin-sort-imports` does.
   *
   * The block follows the hashbang, the directives (and a blank line), and the comments directly after them.
   * A blank line separates the block from the rest of the file.
   * An import takes along the comments between the previous statement and itself,
   * except those on the line where the previous import starts, which stay with that import.
   * Comments that end on a line before the first import stay at the top of the block when imports are sorted.
   * A blank line separates an import's trailing comment from the next import's leading comment.
   * `export ... from` statements are not moved, and imports inside `declare module` blocks are not sorted.
   *
   * ```js
   * import { a } from 'a'
   * // Used by `run`.
   * import { b } from 'b'
   *
   * const x = 1
   * ```
   *
   * - Default: `false`
   */
  hoist?: boolean;
  /**
   * Ignore case when sorting.
   *
   * - Default: `true`
   */
  ignoreCase?: boolean;
  /**
   * Prefixes for identifying internal imports.
   *
   * - Default: `["~/", "@/", "#"]`
   */
  internalPattern?: string[];
  /**
   * Merge imports of the same source into one declaration,
   * the way `@ianvs/prettier-plugin-sort-imports` does.
   *
   * Imports are merged within the imports that are sorted together
   * (every top-level import with `hoist`, otherwise each run of imports, split by the `partitionBy*` options).
   * The first import of a source takes in the later ones, with their specifiers after its own
   * and the comments above them below its own comments.
   * Value imports merge with value imports and type imports with type imports.
   * With `combineTypeAndValueImports` and without `splitTypeSpecifiers`,
   * type imports also merge with value imports as inline `type` specifiers.
   *
   * These are not merged: an import with a namespace specifier, two imports with a default specifier,
   * a type import with a default specifier, side effect imports, suppressed imports,
   * imports with different import attributes, and imports with comments outside `{ ... }`.
   * An import that cannot merge still keeps later imports of its source from merging into an earlier one.
   *
   * ```js
   * import React, { useState } from 'react'
   * ```
   *
   * - Default: `false`
   */
  mergeDuplicates?: boolean;
  /**
   * Add newlines between groups.
   *
   * - Default: `true`
   */
  newlinesBetween?: boolean;
  /**
   * Sort in ascending or descending order.
   *
   * This applies to import sources only;
   * the order of `groups` (and of entries within a group) is kept as is.
   *
   * - Default: `"asc"`
   */
  order?: SortOrderConfig;
  /**
   * Use comments to separate imports into logical groups.
   *
   * When `true`, all comments are treated as delimiters.
   *
   * ```js
   * import { b1, b2 } from 'b'
   * // PARTITION
   * import { a } from 'a'
   * import { c } from 'c'
   * ```
   *
   * - Default: `false`
   */
  partitionByComment?: boolean;
  /**
   * Use empty lines to separate imports into logical groups.
   *
   * When `true`, imports are not sorted across an empty line.
   *
   * ```js
   * import { b1, b2 } from 'b'
   *
   * import { a } from 'a'
   * import { c } from 'c'
   * ```
   *
   * - Default: `false`
   */
  partitionByNewline?: boolean;
  /**
   * Use side effect imports to separate imports into logical groups.
   *
   * When `true`, imports are not sorted across a side effect import that keeps its position
   * (see `sortSideEffects`), or across an import suppressed with `prettier-ignore` / `oxfmt-ignore`.
   * Suppressed imports get the same blank lines as side effect imports.
   * An import with an empty `{}` and no comments (`import {} from 'a'`) is printed as the side effect import `import 'a'`,
   * as `@ianvs/prettier-plugin-sort-imports` does.
   *
   * If any group boundary inserts newlines (`newlinesBetween: true` or a `{ "newlinesBetween": true }` marker),
   * a run of side effect imports also gets a blank line after it, and one before it.
   * The blank line before is left out when the run starts with a comment
   * and no group boundary after the previous import's group inserts newlines.
   *
   * ```js
   * import { b } from 'b'
   * import { c } from 'c'
   *
   * import './setup'
   *
   * import { a } from 'a'
   * ```
   *
   * - Default: `false`
   */
  partitionBySideEffect?: boolean;
  /**
   * Sort side effect imports.
   *
   * Disabled by default for safety reasons.
   *
   * - Default: `false`
   */
  sortSideEffects?: boolean;
  /**
   * Sort named specifiers inside `{ ... }`.
   *
   * Value specifiers come before inline `type` specifiers, then specifiers are ordered by their local name,
   * following `collation`, `ignoreCase` and `order`.
   * Specifier lists that contain comments are left as written.
   *
   * ```js
   * import { alpha, Beta, Zed, type Alpha } from 'x'
   * ```
   *
   * - Default: `false`
   */
  sortSpecifiers?: boolean;
  /**
   * Split the inline `type` specifiers of a value import into a type import,
   * the way `@ianvs/prettier-plugin-sort-imports` does.
   *
   * Applies to a value import with more than one specifier, some but not all of them inline `type` specifiers.
   * `import { type A } from 'a'` and `import { type A, type B } from 'a'` are left as written,
   * as are imports with import attributes.
   * Splitting runs after `mergeDuplicates`, so the new type import is not merged with other type imports
   * of its source until the file is formatted again.
   *
   * With `hoist`, the comments of a split import move below the imports, as they do with Prettier.
   *
   * ```js
   * import { b } from 'a'
   * import type { A } from 'a'
   * ```
   *
   * - Default: `false`
   */
  splitTypeSpecifiers?: boolean;
  [k: string]: unknown;
}
export interface CustomGroupItemConfig {
  /**
   * List of glob patterns to match import sources for this group.
   */
  elementNamePattern?: string[];
  /**
   * Name of the custom group, used in the `groups` option.
   */
  groupName?: string;
  /**
   * Modifiers to match the import characteristics.
   * All specified modifiers must match.
   */
  modifiers?: ImportModifierConfig[];
  /**
   * Selector to match the import kind.
   */
  selector?: ImportSelectorConfig;
  [k: string]: unknown;
}
/**
 * A marker object for overriding `newlinesBetween` at a specific group boundary.
 */
export interface NewlinesBetweenMarker {
  newlinesBetween: boolean;
  [k: string]: unknown;
}
export interface SortPackageJsonConfig {
  /**
   * The field order and nested sorting rules.
   *
   * - `"oxfmt"`: Oxfmt's own order.
   * - `"sort-package-json"`: The order of the [sort-package-json](https://github.com/keithamus/sort-package-json) npm package 3.5.0,
   * which prettier-plugin-packagejson uses. `sortScripts` has no effect:
   * `scripts` are sorted with `pre<name>` and `post<name>` next to `<name>`,
   * unless an `npm-run-all` script runs a glob sequentially.
   *
   * - Default: `"oxfmt"`
   */
  preset?: SortPackageJsonPresetConfig;
  /**
   * Sort the `scripts` field alphabetically.
   *
   * - Default: `false`
   */
  sortScripts?: boolean;
  [k: string]: unknown;
}
export interface SortTailwindcssConfig {
  /**
   * List of additional attributes to sort beyond `class` and `className` (exact match).
   *
   * NOTE: Regex patterns are not yet supported.
   *
   * - Default: `[]`
   * - Example: `["myClassProp", ":class"]`
   */
  attributes?: string[];
  /**
   * Path to your Tailwind CSS configuration file (v3).
   *
   * NOTE: Paths are resolved relative to the Oxfmt configuration file.
   *
   * - Default: Automatically find `"tailwind.config.js"`
   */
  config?: string;
  /**
   * List of custom function names whose arguments should be sorted (exact match).
   *
   * NOTE: Regex patterns are not yet supported.
   *
   * - Default: `[]`
   * - Example: `["clsx", "cn", "cva", "tw"]`
   */
  functions?: string[];
  /**
   * Preserve duplicate classes.
   *
   * - Default: `false`
   */
  preserveDuplicates?: boolean;
  /**
   * Preserve whitespace around classes.
   *
   * - Default: `false`
   */
  preserveWhitespace?: boolean;
  /**
   * Path to your Tailwind CSS stylesheet (v4).
   *
   * NOTE: Paths are resolved relative to the Oxfmt configuration file.
   *
   * - Default: Installed Tailwind CSS's `theme.css`
   */
  stylesheet?: string;
  [k: string]: unknown;
}
export interface SvelteConfig {
  /**
   * Whether to allow attribute shorthand if attribute name and expression are the same.
   *
   * - Default: `true`
   */
  allowShorthand?: boolean;
  /**
   * Whether to indent code inside `<script>` and `<style>` tags.
   *
   * - Default: `true`
   */
  indentScriptAndStyle?: boolean;
  /**
   * The order in which Svelte component sections are printed:
   * `options`, `scripts`, `markup` and `styles` joined with `-` in the desired order,
   * or `none` to keep the original order.
   *
   * - Default: `"options-scripts-markup-styles"`
   */
  sortOrder?: SvelteSortOrderConfig;
  [k: string]: unknown;
}
export interface TomlConfig {
  /**
   * Align the `=` of consecutive entries.
   * A blank line, a comment line or a table header ends the run.
   *
   * - Default: `false`
   */
  alignEntries?: boolean;
  [k: string]: unknown;
}
