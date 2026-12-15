# Changelog

What changed in each kit release, newest first. Each release is a git tag; `npm create agentic-bp-ds@<version>` installs that exact release.

Releases marked **Breaking** rename or remove something, or change how a piece behaves. Read their Breaking list before you move screens to that version. The rename scripts are listed in the README under "Getting updates".

## v0.12.9 — 2026-12-15

### Added

- The side nav's Products menu has three pricing setup links after Rate Classes: Rate Ramp Methods, Price Indexes and Ramp Run History. Admins set up rate ramps there, next to the rate classes they price. Their ids are `products-rate-ramp-methods`, `products-price-indexes` and `products-ramp-run-history`; pass one as `current` on the screen it marks.

## v0.12.8 — 2026-12-14

### Added

- FormPage takes `preview`: what the fields make, shown while they are filled in, like a pricing method's example price or a rate's year-by-year schedule. Pass kit Sections holding FormDisplay rows or a Table. With room for both (930px of page) the preview stands in a column at the end, a third of the page wide, between `--layout-rail` (352px) and `--layout-column-max` (554px). It stays in view under the header and the notice while the fields scroll, and scrolls on its own when it is taller than the window. On a narrower page it moves under the fields, in the order it is read, so nobody has to scroll to the foot of the page to see what their input did. Beside a preview the fields default to one column; a `columns` set on the page still wins. To let people put it away, hold `previewOpen` in the screen and pass `onPreviewOpenChange`: the panel gets a Hide preview button, and closing it slides the panel out to the right while the fields take the room back, leaving a slim rail with Show preview (on a narrow page, a Show preview button under the fields). Each icon Button has a kit Tooltip naming what it does (Hide preview, Show preview, after `previewLabel`), its focus ring is drawn whole at the panel's edge, focus moves to the Button that undoes the press, and reduced motion skips the slide. The contract sets the rule for where it starts: is there anything to show yet? A blank create form starts it closed and opens it the first time a field is filled in; an edit page, or a create form whose fields start filled, starts it open. Once the person presses Hide or Show the choice is theirs, kept for their next visit, so closing it turns it off. The playground starts on "First input" with blank fields, and its "Preview starts" control shows the other starts. The preview is a region named by `previewLabel` (Preview by default), read after the fields, not a live region, and it boots as bars with the page. The playground's Preview panel has a "Preview beside the fields" switch (a rate ramp method you can type into) and a "Preview starts" control (first input, open, closed, remembered), and Variants has a "With a preview" example, open and closed.

## v0.12.7 — 2026-12-10

### Added

- RecordPage takes `reloading` and `tabLoading`, the loading rule for a record's tabs. When a tab already opened reloads, or the whole record refreshes, its content stays on screen dimmed to the disabled opacity (48%), then fades back when the data lands. Only the summary and details dim: name, trail, tabs, notice and bar stay at full strength, with no scrim and no spinner. Reduced motion skips the fade. A tab opened for the first time draws only its content as the boot skeleton. The Variants tab has a new "Reloading" example.
- AppNav takes `loadingFill`: `brand` (default) or `neutral`. With `neutral`, the booting rail is a grey band, not brand blue. It is proposed for white-label orgs, because the skeleton paints before the customer's branding loads. Design has not decided yet, so brand stays the default. Every page pattern's Preview panel has a "Nav while booting" control to compare the two.

### Changed

- A booting record is read only and has no Scoreboard. The skeleton draws only what the record passes, so a record with no summary boots without a Scoreboard. The RecordPage example "Booting" is now "Booting, read only". The edit form boots from FormPage, as before.
- On every page pattern, the loading controls in the Preview panel now sit last, in one States group under Boot. ListPage and Dashboard used to show theirs at the top.
- In a Lookup field, hovering the lookup button now fills it right to the field's border. Before, a gap was left on its right.

## v0.12.6 — 2026-12-07

### Added

- A `status-breakdown` widget template: how many records sit in each status, as one kit UsageBar split by status with a kit Legend under it writing each status, its count and its share. Every part of the bar is a used part in its status's colour, so the bar has no empty track — it is the whole count, split. A status with a count of 0 keeps its legend key (0 · 0%) but draws no part. Two to six statuses, in the sizes 4x1, 6x1, 6x2 and 12x1, and the total can sit in the tile header as a neutral kit Count.

### Changed

- Count writes thousands separators, so a header reads 7,989 rather than 7989. Screen readers hear the same.
- A UsageBar part that is almost nothing still shows. Every part now keeps a minimum width, and the parts still add up to the track instead of spilling past its end. A bar whose parts carry no captions no longer leaves an empty caption row under it taking up space.
- The `bp-ds-builder` skill covers organisms and page templates, not just tokens, atoms and molecules: what each level is built from, how boot, reflow and columns work inside one, and a pass/fail checklist for a page template.

## v0.12.5 — 2026-12-04

### Changed

- The tree Cell's toggle square no longer clips what it holds. The 12px square was hiding anything that reached past the 10px inside its outline, which would shave a glyph on every side instead of centring it; the plus and minus it draws today were never cut. The square, its outline and where the glyph sits are unchanged.

## v0.12.4 — 2026-12-03

### Changed

- DataGrid cells no longer shift or jump when a field gets focus or a cell opens. An open cell keeps its column's width, and every editable row keeps one height, whether a cell is at rest, open or still loading. Formula cells still grow taller while you edit them.
- Hovering a group of joined rows in DataGrid no longer changes the bracket's colour. Before, only the upright line turned blue and the corners stayed pale. Each AND seam in the group still shows the unlink button.

## v0.12.3 — 2026-12-02

### Added

- DataGrid takes `rowJoin`: each row says how it joins the row above it, AND or OR, so a list of rule conditions reads as (row 1 AND row 2) OR row 3. AND binds first. By default a rail beside the rows draws a bracket round each group of rows joined by AND, with a Badge on every seam; `display: "column"` puts a Join column after # instead, with Where on the first row. Hover a group and each AND seam shows an unlink button with a Tooltip like "Separate rows 3 and 4"; an OR badge joins the rows. `readOnly` shows the joins without changing them.
- DataGrid takes `canMoveRows`: Move up and Move down on each row, so rows of one group can be brought together.
- A text column in DataGrid takes `suggestions`, a list of choices for the open cell that can differ by row, like the values a sample file holds for the field the row picked. People can still type anything. With `multiple`, a cell holds several picks as one comma-separated string. At rest, a cell with choices looks like a dropdown.
- Toolbar takes `searchHints`: with `searchGroups`, the search field shows an Enter icon and the results show the key hints (arrows to move, Enter to pick).

### Changed

- The GlobalSearch key hints wrap in a narrow panel, and each hint stays on one line.

## v0.12.2 — 2026-12-01

### Added

- DataGrid takes `inlineActions`: all three row actions — add, remove and the trash — stand on the row itself instead of Delete hiding in a More menu. Delete still asks first in the AlertDialog.

## v0.12.1 — 2026-11-23

### Added

- A header action in AppHeader can carry a count. Pass `count` on an item in `actions`, with `countIntent` (`info`, `danger` or `neutral`; `danger` by default) and `countLabel` (`new` by default). The kit Count sits on the icon button's top end corner and takes no clicks; the button's name and its Tooltip read the count too, as in "Notifications, 3 new". At phone width the More actions menu shows the same count. Nothing is drawn at 0.

### Changed

- The standard header icon set is now Notifications, Help and Feedback. The header holds three icons at most, so What's new steps aside. The AppHeader examples, the playground preview and the AppShell demos all lead with the Notifications bell.

## v0.12.0 — 2026-11-19

A screen starts as a JSON spec. The spec is checked against the contracts before any code exists, the screen is written from it, and a loop renders, reviews, type-checks and repairs it until it passes.

### Added
- **A screen is written as a JSON spec first.** `scripts/spec/schema.mjs` describes one: one pattern (level `template`), its regions filled with kit components by contract name, the pattern's own values under `props`, the copy, and the states the screen answers (`ready`, `loading`, `empty`, `error`). Everything is checked against `contracts/index.json` and the contracts themselves, so the spec cannot name a pattern or component the kit does not have, a region a pattern does not have, a prop no contract lists, a value outside a closed enum, a record field an `itemShape` does not carry, a Button `emphasis` × `intent` pair the kit does not allow, or a side-nav id that does not exist — and it refuses two strong brand Buttons and an empty state with nothing in it. Regions come from the pattern's own props, so the schema follows the contracts instead of repeating them.
- **`validate_spec`**, a read-only MCP tool beside `review_ui`. Takes `spec` (the object) or `path` (a spec file) and answers `{ ok, errors, warnings, regions, states, pattern }`. `npm run build-screen -- <spec.json> --dry` is the same check from the terminal.
- **`npm run build-screen -- <spec.json>`** writes `src/app/(examples)/<name>/page.tsx`, one page per declared state. The frame is fixed: AppShell with the whole side nav, AppHeader, and a PageHeader whose breadcrumbs start at Home — unless the pattern draws its own header (FormPage, GuidedProcessPage), where the frame draws none so the screen keeps one `h1`. A spec with an error writes nothing.
- **`npm run loop -- <spec.json>`** closes the loop: it builds the screen, starts `next dev` with the inspect tag on, reviews every page twice (its code and the served HTML), type-checks the pages it wrote, takes a 1440×900 screenshot of each state in light and dark, repairs what is mechanical, writes those repairs back into the spec file, and goes round again — three attempts at most. The report lands in `reports/loop/<name>.md`: pass or fail per rule, every attempt with its findings, every screenshot, and what was saved back. Flags: `--attempts`, `--port`, `--no-shots`, `--update-references`, `--json`.
- **What the loop repairs on its own**, always by changing the spec and never the generated page: a second `emphasis="strong" intent="brand"` Button (`bp/one-primary`), a `PageHeader` inside a region when the frame already draws one (`bp/landmark`), `Home` listed in `breadcrumbs` (`bp/screen-frame`), and a raw colour, spacing or radius in a `style` prop (`bp/raw-value`). The last one is what makes the retry real: the spec check cannot refuse it, because `style` is a prop every React element takes, so no contract lists it. The screen is written, the review reports the raw value, the token goes into the spec, and the next attempt passes. Everything else the report names for a person to decide.
- **Nine reference specs** in `docs/references/`, one per screen pattern, each with the screen it builds and the screenshot it is measured against: `invoices-list.json`, `usage-overview.json`, `payments-empty.json` (ListPage), `account-create.json` (FormPage), `account-record.json` (RecordPage), `billing-dashboard.json` (Dashboard), `approvals-queue.json` (ListDetail), `settings-home.json` (SettingsPage) and `usage-import.json` (GuidedProcessPage). AppShell, AccountFlow and ChatWindow are named exceptions; a test fails if any other pattern loses its spec.
- **The loop type-checks the pages it writes.** `scripts/spec/typecheck.mjs` runs the local `tsc` over them every attempt, inside the repo's own project — same options, same `@/*` aliases, same Next types. A prop a component does not take, like `style` on a Section, is a `bp/typecheck` error with a row in the report. The review reads no types, so without this a screen could pass every rule and still fail `tsc --noEmit`.
- Agent instructions for all of it: "Spec first, then the loop" in `CLAUDE.md`, a pointer in `AGENTS.md`, two lines in `get_rules`, step 1 of the `prototype-from-kit` skill, and the README, `/start/mcp` and `/start/prompting` pages. `npm run review` stays the last word everywhere.

### Changed
- **The installer carries the spec loop.** A prototype keeps zod (the schema is written in it) and `docs/references` (a prototype starts from a spec), and drops `src/app/(examples)` and `reports`, which are this repo's own loop output. A test follows everything `build-screen` and the loop import and fails if any of it is dropped.
- **A repaired `style` keeps its shape.** `repairRawValue()` replaces each raw part of a value — every px amount, every colour literal, outside `calc()` — and leaves the rest of the string alone, so `padding: "8px 16px"` becomes two tokens and `border: "1px solid #ccc"` keeps its width. A part no token fits (a 1px border width) and a shadow shorthand, whose parts mean nothing on their own, are left as they are and named under "Left for a person" in the report. Narrower than before: a raw `boxShadow` used to be rewritten to `var(--shadow-raised)`, which destroyed its offsets and blur, and is now reported instead.

### Fixed
- **The loop left a dev server listening.** It spawned `npx next dev` and signalled only the wrapper, so next kept holding the port and the next run started against a stale server or failed outright. It now runs `node_modules/.bin/next` (falling back to npx where there is no install), spawns it detached so it leads its own process group, and signals the whole group on stop — SIGTERM, then SIGKILL if it is still there.
- **A repaired spec came back as a different file.** The spec was written back from the schema-parsed object, so the file returned with the schema's key order, the defaults it had filled in, and every hand-written line reflowed — an inline `"breadcrumbs": ["Mediation"]` became three lines and the repair was lost in the diff. The loop now keeps the file's own text and edits only the values that changed, where they sit, so inline arrays and inline props objects keep their shape. An edit it cannot trust falls back to rewriting the whole file and says so.

## v0.11.1 — 2026-11-14

A new prototype carries only the kit, and nothing in what it installs has a critical advisory.

### Changed
- **The installer leaves the kit's own machinery behind.** `DROP` in `packages/create-agentic-bp-ds/index.mjs` now also takes all of `tests/`, `vitest.config.mts`, `.claude/launch.json` and the three `anomaly-detection*` demo screens, along with the `test` and `test:watch` scripts and the nine test-only devDependencies (`vitest`, `@vitejs/plugin-react`, `vite-tsconfig-paths`, `jsdom`, `axe-core` and the four `@testing-library/*` packages). The kit's tests check the kit's own components, not a prototype's screens, and the anomaly-detection screens are the kit's own exploration work, not a starting point for anyone else's. A prototype installs 439 packages and nothing it does not use.
- `next` 16.3.4 to 16.4.6, which closes the critical advisory in what a prototype installs: `npm audit --omit=dev` now reports no vulnerabilities.
- The five Figma guidelines files are 94.9 KB instead of 114.9 KB, back under the 100 KB Figma asks for, with room for about seven more components. The generator drops rule sentences about things that happen over time — a skeleton arriving, a shimmer, a hover, what a screen reader says, millisecond timings — because the agent draws one state of one screen; it keeps three rule sentences a component, two sentences of a property note, one do-not where the usage already carries a rule and four do-nots a pattern. Every closed property list is untouched. Repo-only: the files are uploaded to the Figma library by hand.

### Fixed
- The table scroll anti-pattern in the Figma guidelines still said a too-wide table makes the page scroll sideways. Since v0.7.15 the table's own box takes the sideways scroll, the page never slides, and the first column freezes against the start edge with the checkbox column beside it.

## v0.11.0 — 2026-11-14

The whole screen boots: a 2px line over the content column, then one skeleton for the chrome and the page together, on one timing rule.

### Added
- **The kit reviews a screen against its own contracts.** `npm run review -- src/app/invoices/page.tsx` (or `agentic-bp-ds-kit review <path...>`) reads the contracts and reports what drifts, with the line, the contract and a fix. Eight rules: `bp/raw-value` (a colour, or a px spacing, radius or shadow, typed in by hand), `bp/primitive-token` (a `--ref-*` or `--ui-*` ramp outside `src/tokens`, or a token no token file defines), `bp/local-cousin` (a kit piece rebuilt in the file or imported from anywhere but `@/ui` and `@/patterns`, or UI taken from another screen's folder; a screen's own folder is fine, so a screen can still be split into files), `bp/closed-enum` (a prop or value no contract allows: `tone=`, Button `variant=`, an `emphasis` x `intent` pair that is not allowed), `bp/one-primary` (a second strong brand Button), `bp/use-pattern` (a screen that builds most of a pattern by hand), `bp/use-bigger-piece` (a screen that builds an organism out of its own parts) and `bp/screen-frame` (no `AppShell` and side nav, breadcrumbs that do not start at Home, or a page grid written by hand). The first five are errors, the last three warnings, and the command exits 1 on any error. `--json` prints one object for a machine; `--all` includes the kit's own folders, which are left out by default. It is static and offline: it parses TSX with the TypeScript compiler API, reads CSS itself, and reuses the token knowledge in `scripts/audit-tokens.mjs` rather than carrying a second token checker. The engine lives in `scripts/review/` and exports `reviewFiles(paths)` and `reviewSource(code, filename)`.
- **The Kit fit score, and the review on every pull request.** `npm run review -- --score <paths>` prints one number for a screen: `Kit fit = round(100 × kit elements ÷ all UI elements) − 5 × errors, kept inside 0–100`. Kit elements are the components and patterns in `contracts/index.json`; all UI elements are every element that draws something, kit pieces and plain tags alike, with tags that draw nothing (like `<title>` or a fragment) left out. Only errors cost points, warnings cost nothing, and a file with no elements scores 100. `--json` carries the same numbers and the formula under `score`. `.github/workflows/kit-review.yml` runs the review on the `.tsx` and `.css` files a pull request touches under `src/app`, `src/patterns` and `starters` and posts one comment with the score and the top ten findings, updated in place on every push. It only reports: it never fails a pull request. Delete the workflow file to turn it off. The installer drops `.github`, so a prototype does not carry the kit's own workflows.
- A **Review** page at `/start/review`: what the score means, the formula, each rule with a small off-the-kit / from-the-kit example, how to run it locally, and how to check a running screen with `--url`. It sits after Prompting in the sidebar.
- **The review checks a running screen, not only its code.** `npm run review -- --url http://localhost:3000/invoices` (or `agentic-bp-ds-kit review --url`) fetches the server-rendered HTML and lists the kit pieces on it, grouped by level, biggest first, with how many times each one is drawn. It flags a missing landmark (`bp/landmark`: no `<main>`, no `<nav>`, anything but one `<h1>`), says when a screen uses no pattern (`bp/no-pattern`, a warning), and says when the page carries no name tags at all (`bp/no-tags`). `--json` prints the same read as one object, and it exits 1 on any error, like the file check. No browser and no new dependency: the page is text. The `review_ui` MCP tool takes the same `url`.
- **Name tags on a running screen.** Every kit component and pattern spreads `inspect("<contract name>")` from `src/ui/inspect.ts` on its root, so with `NEXT_PUBLIC_BP_INSPECT=1` the root carries `data-bp-kit="<contract name>"` and `--url` can read what a screen is built from. Development only: a production build settles the switch at build time, so the attribute never reaches the output. With the switch off the call returns an empty object, so nothing on the page looks or behaves differently either way.
- The MCP server has a sixth read-only tool, `review_ui`: it takes `path` for a file or folder, or `code` (plus `filename`) for a draft that was never saved, and returns the findings and a one-line summary. So an assistant can check a screen before it hands it back, which the server instructions now tell it to do.
- `composes` on 14 organisms — the parts each one is made of, the same field the patterns already carry: `PageHeader`, `Toolbar`, `Table`, `Section`, `Form`, `FormDisplay`, `Modal`, `Drawer`, `AlertDialog`, `Scoreboard`, `Timeline`, `ListView`, `AppHeader` and `AppNav`. `contracts/index.json` does not carry it; the contract is the source of truth. `bp/use-bigger-piece` reads it.
- **Starter pages.** `starters/` holds eight finished screens — `list`, `record`, `form`, `dashboard`, `list-detail`, `settings`, `guided-process` and `blank` — each a pattern in the AppShell with the whole side nav, a trail that starts at Home, and a little realistic sample content. `starters/index.json` lists them. They are pages, not contracts: a template filled with real-looking content, so they have no `level` and are not in `contracts/index.json`. Each one only composes kit pieces and patterns, and `starters/**/*.tsx` is type-checked, so a kit change that breaks one fails CI.
- `npm run new-screen -- --template dashboard --route sales` copies a starter page into `src/app/<route>/page.tsx`. `--template` takes a starter id or the name of the pattern it is built on, in any case; `--route` defaults to the starter's id and is lowercased, so `--route Sales` lands at `/sales`, but has to be a plain slug otherwise; `--force` overwrites a page that is already there. It refuses a route the playground owns (`components`, `patterns`, `foundations`, `start`), and an unknown template prints the list of real ones. `scripts/new-screen.mjs` is plain Node with no dependencies and exports `newScreen()` for other callers.
- `--template <id>` (and `--route <slug>`) on the installer: `npm create agentic-bp-ds@latest my-app -- --template dashboard` unpacks the kit and writes that screen before it installs, then prints the screen's address. It works once a release with a `starters/` folder is tagged; on an older release it says this kit version has no starter pages yet and carries on without a screen.
- A **Start here** page at `/start/start-here`, written for people who do not write code: what the kit is in two sentences, the three steps (pick a starting screen, run the command, ask for changes in your own words), three prompts to paste, the words we use (page, template, organism, molecule, atom), and when to ask an engineer. It is first under Overview in the sidebar and the first tile in "Where to next" on the Overview.
- `level` on every component and pattern contract: `atom`, `molecule`, `organism` or `template`, the classic atomic design levels. The 10 patterns are the templates; no component is. `layout.json` is a foundation and has none. A page is a template filled with real content, so screens are not contracts and have no level.
- `npm run sync:index` copies each contract's `level` into its row in `contracts/index.json`. The contract is the source of truth, so a level is never hand-typed in the index. `node scripts/sync-index.mjs --check` reports the rows that drift and exits 1.
- The MCP `list` tool takes an optional `level` (`atom`, `molecule`, `organism`, `template`): `template` returns the patterns, the others return components. `list`, `get` and `search` all carry each piece's level now.
- The components gallery has a level filter (All, Atom, Molecule, Organism) beside the search. It works with the search and keeps the choice in the URL (`?level=organism`). A component or pattern page shows its level as a Badge next to the title.
- A "Build order" section in `CLAUDE.md`: start from the biggest piece that fits — pattern (`template`), then `organism`, `molecule`, `atom` — and never rebuild an organism or a pattern by hand when the kit has it.
- `LoadingLine` — the 2px indeterminate line a screen shows while it is fetching. A `--bg-brand-subtle` track with a `--bg-brand` bar that passes across it; `track="none"` drops the track and leaves the bar. Reduced motion stops the pass and breathes the line instead. It is not `ProgressBar`, which is the 20px determinate bar with a number behind it.
- `AppShell` takes `loading`, `loadingLabel` and `bootTiming`, and runs the boot for everything inside it. The line sits over the content column only, level with the top of the side nav, and one rule times the whole frame: 200ms before any skeleton shows, 400ms it stays once shown, 150ms to settle. So a fast answer never flashes a skeleton, and a slow one never blinks it away.
- `loading` on the pieces that own a band: `AppHeader`, `AppNav`, `PageHeader`, `Toolbar` and `Section`. Each draws its own shape — the header's logo, search and user; the nav's icons and labels; the crumbs and title; the toolbar's controls; a section's heading. A button in a skeleton is a plain block with nothing inside it.
- `loading` and `loadingRows` on the patterns that own a screen: `ListPage` (plus `loadingColumns`), `RecordPage`, `FormPage`, `Dashboard`, `ListDetail`, and `SettingsPage` with `loadingTiles`. Each boots as the screen it draws, so a list shows a head row and rows, a record shows label and value pairs, a form shows labels and inputs.
- `AccountFlow` takes `loading`, `loadingLabel` and `bootTiming`, the same as `AppShell`. It hands `loading` to the page that is showing — the `ListPage`, `RecordPage` or `FormPage`, and the `PageHeader` that page carries — so the accounts list, an account and the new account and new product forms each boot as their own skeleton, on the frame's line / hold / settle sequence. Outside a frame it runs the same sequence itself. The catalog's AccountFlow has Boot and Loading, with Start still picking the page.
- `DataGrid` boots in place inside a loading page, like `Table`: its own columns, widths, header line and row heights (38 / 40), a 64x8 bar per column name and a 10px bar per value, with its # column, tick column, detail toggle and action column kept and Add row, the total row and the key kept only when passed. It takes no `loading` prop; it reads the page's loading on `FormLayoutContext`. A `ListPage`, `FormPage` or `RecordPage` holding a DataGrid no longer shows real, editable cells while it loads. The catalog's DataGrid has a Loading state, and its ListPage a Rows as control that swaps in a DataGrid.
- `Skeleton` takes `tone`: `default`, `band` for a skeleton on a filled bar, `brand` for one on the brand rail. One `Skeleton` still, no cousins.
- The catalog plays the boot. Every pattern with a loading state has an off / fast / typical / slow control that runs the real timing and lights each step as it happens, with the elapsed total and a Play again button.
- Two named opacity tokens, `--opacity-skeleton-pulse` (0.55) and `--opacity-line-breathe` (0.35), and the motion tokens the boot runs on (`--motion-slide-*`, `--motion-boot-line`, `--motion-boot-hold`, `--motion-boot-settle`, `--motion-breathe-duration`).
- `insertLabel` on `DataGrid`: what the `canInsertRows` + button is named and its Tooltip says, for a grid whose rows have a name of their own, like `insertLabel="Add condition"`. Without it the button stays `Add row below row 2`.

### Changed
- A two- or three-column form or record is one column below 1280px of viewport. Above it the box still decides, exactly as before — the column counts, the label widths and every turn they took are unchanged. Below it, fields stack, so a wide box on a narrow window no longer reads as two cramped columns. This is the one change here that is not about loading: it reaches every `Form`, `FormPage`, `RecordPage` and `Section` with `columns` set.
- `Dashboard`'s `loadingTiles` is now `loadingRows`, for one name across the patterns.

### Fixed
- `Skeleton` with an explicit `width` kept `width: 100%` on its root and put the width on the inner bone, so a sized skeleton stretched to fill a flex row instead of measuring what it was given. The width is on the root now.

## v0.10.2 — 2026-11-12

A section's menu can group its links, and the catalog explains a piece the way an agent reads it.

### Added
- `AppNav` menu children can be groups. A child is now either a link or `{ label, items }`, which draws a named folder header on the rule above its links: a 36px row with a 12px semibold label. Pinned, the header carries a chevron at the far right that folds the group away; in a flyout it is the rule and the label alone and nothing collapses. Groups start open, and a collapse lasts only while the menu is out. The links keep the same 16px inset, so the menu is no wider than before. The kit's own `APP_NAV` uses it on AR — Ledgers, Payments, Lockbox, Credits — over the links that section already had.
- `Dropdown` takes `iconStyle`, `tile` or `plain`, default `tile`. `plain` drops the tinted square behind a row's icon and leaves the glyph on its own. Same prop and same two values as `GlobalSearch`.

### Changed
- A component or pattern page in the catalog now reads its contract the way an agent does. When to use sits beside When not to use as plain bullets, with `doNot` split by what each rule says: a rule about the wrong job for the piece goes under When not to use, the rest stay rules you follow while using it. A quiet "What an agent reads" panel lists must, defaults and stops if, with the import line on the heading row and the contract file named at the foot. Under it, a props table — the kit `Table` — with Name, Type, Required, Default and Notes, and Previous / Next at the bottom in the catalog's A to Z order. No component, contract or token changed for this.
- The catalog's own view switchers are the kit `Segmented`, not `Tabs`: Preview | Variants on every component and pattern page, and the token switchers on Color, Typography, Grid, Motion and the scale pages. The `Tabs` demos still show `Tabs`, since that is the piece they document.
- "Copy prompt" is one small button per tool — Claude, ChatGPT, Cursor, v0, then MCP — and a plain Copy, on the view bar beside Preview | Variants instead of in a card of its own. A tool button copies that tool's prompt and opens the tool with it already in the query string; MCP and Copy only copy. ChatGPT and v0 get a prompt written for a chat with no checkout behind it, naming the public catalog, the repo and the scaffold command instead of a file path. A pre-filled URL is capped at 8000 characters, so the three heaviest contracts (`BarChart`, `DataGrid`, `Cell`) open the tool empty rather than half-filled; the clipboard still holds the whole prompt.
- The MCP server from v0.10.1 has a catalog page at `/start/mcp`, listed in the sidebar and the ⌘K palette: what it answers from, that it is for working on the kit and not part of a prototype, how to run it, and the five tools with a real call and answer each.
- `WaterfallChart` and the catalog shell no longer trip the `react-hooks` lint rules. Same running totals, same ⌘K / Ctrl K hint, no hydration mismatch.
- The Figma guidelines are 110.0 KB across the five files, down from 154.9 KB, so they fit the size Figma asks for. Property lines are written tight (`size sm|md*|lg`), event handlers are gone, and a property note now keeps every sentence that states a rule — Table's `columns` note had lost all but its first, and with it what `key`, `numeric`, `emphasis`, `width`, `maxWidth` and `opensDetail` do. Re-upload them after this release (step 9 in RELEASING.md).

### Breaking
- `AppNav`'s expanded rail has no cascade chevron. It is gone from the markup when `expanded` is true, not hidden, because the section row itself now carries `aria-expanded` and `aria-controls`, and Enter on the row opens the menu and moves focus into it; a mouse click still opens the section's first page. The collapsed 56px icon rail keeps its chevron as before. If a screen or a test reaches for that chevron in the expanded state, point it at the section row instead. There is no script to run.
- The menu header's pin and × sit 16px from the right edge, not 8px, matching the panel's inset on both sides. Nothing to change unless a screenshot test measures it.

Nothing is renamed or removed, so screens on v0.10.1 move over as they are — but read the Breaking list above if a screen or a test reaches into `AppNav`'s expanded rail.

## v0.10.1 — 2026-11-11

Two ways for an agent to read the kit without opening every file.

### Added
- A "Copy prompt for" control on every component and pattern page in the catalog. It writes the prompt for you from that piece's contract — the import line, what it is for, the snippet, the key props, `useWhen`, `doNot`, the a11y notes — with the kit rules on top, and copies it ready to paste. Three targets: Claude Code, Cursor, and MCP (which points the agent at the server below instead of spelling the contract out). Built from the kit's own `Segmented` and `Button`.
- An MCP server for the kit's contracts and tokens, read-only, over stdio: `npm run mcp`. Tools are `list`, `get`, `search`, `get_tokens` and `get_rules`; it serves components and screen patterns alike, each labelled by kind. This one is for working on the kit itself, in an editor pointed at this repo. It does not ship into a prototype: a scaffolded app has no `bin/`, no `mcp/`, no `mcp` script and none of its dependencies.

Nothing is renamed or removed, so screens on v0.10.0 move over as they are.

## v0.10.0 — 2026-11-09

Six charts the kit was missing, and lines that step.

### Added
- `RadarChart`: several measures on one web, one filled outline per series, so two things can be compared on every measure at once. From BP | Components 9131:7152. Three or more axes, `levels` rings, `max` for a known top, `fill` off past two series, `showScale` for the ring values.
- `FunnelChart`: steps that narrow, as one solid stack of equal-height bands, a colour a step. From BP | Components 9122:8394 (Accumulation Chart), whose shape it draws exactly. `direction` funnel or pyramid; `labels` names the steps in the keys or beside their bands with the counts.
- `WaterfallChart`: how a balance got from one total to another, with the rises and falls between and a dotted line joining them. Handles a run that goes under zero.
- `ScatterChart`: two measures against each other, a dot a record, with `size` on a point for a third measure as a bubble.
- `Heatmap`: a grid weighted by value, one intent in five steps, with 2D arrow-key reading and empty cells for gaps.
- `Sparkline`: a trend small enough for a table cell or a tile, as a line, an area or bars, in three sizes.

### Changed
- `LineChart` series take `curve: "step"`, which holds each value to the next category and jumps there, for a measure that only changes at a moment, like the seats on a plan. With `area` the fill follows the same steps, and a dashed forecast steps too.

Nothing is renamed or removed, so screens on v0.9.4 move over as they are. There is no Gauge: `Meter` already is one, with `shape` circle or semicircle.

## v0.9.4 — 2026-11-09

A dashboard's first group sits one section gap under its toolbar, not two.

### Fixed
- Dashboard with a `toolbar`: the scroll shadow under the sticky bar is a child of the dashboard column, so the column gap landed above and below it and the first group sat 56px under the bar instead of about 32px (the section gap plus the bar's foot). The shadow now pulls back one gap at its head and its own height at its foot, so it takes no space. Its sticky position and the lift when the bar is held are unchanged. Dashboards without a toolbar were not affected.

## v0.9.3 — 2026-11-06

The ranked bar example says what its colour means.

### Changed
- BarChart's ranked example in the catalog names the first and last bar in `highlight`, which it never said out loud, so changing the Highlight intent looked like it coloured two bars at random. The subtitle now reads "Highest and lowest picked out, this period", and the hint says the other four bars keep the series gray. Catalog copy only — no component, contract or token changed.

## v0.9.2 — 2026-11-05

The catalog hides a control that cannot do anything.

### Fixed
- On BarChart's Master, the Highlight intent control did nothing with the stacked bars. `highlightIntent` only paints the categories named in `highlight`, and only the ranked bars name any, so the control sat there taking clicks and changing nothing. It now shows with the ranked bars and is gone with the stacked ones. The component was right; the catalog was offering a choice it could not act on.

### Changed
- A catalog entry's `hide` can be a function of the current state, not only a fixed list of props, for a control that means something in one of the entry's modes and nothing in another.

## v0.9.1 — 2026-11-05

One-series charts pick their own colour.

### Changed
- The catalog and demo charts that draw a single series now name their intent instead of taking the first colour in the series order. Revenue is green, money coming in rather than pink by position, and the ranked bars on BarChart stay gray so the highlight on the top and bottom bar carries the meaning. The series order is for telling several series apart; with one series there is nothing to tell apart, so the colour should say what the number is. Charts with more than one series still take the order. Examples only — no component, contract or token changed.

## v0.9.0 — 2026-11-05 · Breaking

Series colours follow BP's order, and red is kept for danger.

### Breaking
- Every chart, Legend, UsageBar and Calendar hands out colours in BP's documented series order — pink, orange, gray, cyan, mint, green, olive, yellow, purple — instead of the kit's old green, olive, cyan, orange, pink, gray, purple, yellow, red, mint. **Red is no longer handed out at all**: it is the danger colour, so a tenth series taking it read as a problem it was not. A series only draws red now by asking for it, and past the ninth the order starts again. Nothing is renamed or removed — `intent` still takes all ten hues, including red — but any chart that let the kit pick its colours changes colour on upgrade. Pass `intent` on each series to keep the colours a screen had.
- Calendar used a third order of its own (orange, cyan, green, purple, pink, olive, yellow, mint, red, gray), so a Calendar and a chart on one screen coloured the same thing differently. It now reads the same list as everything else.

### Changed
- The order lives in one place, `INTENTS` in `src/ui/Legend/Legend.tsx`, and Chart, UsageBar and Calendar read it from there instead of each keeping a copy.
- Series colours stay on the 500 step. BP's own charts bind the 400 step and use 500 for hover, so the kit draws one step darker than BP's data visualization on purpose.

## v0.8.2 — 2026-11-05

Prop notes reach the Figma agent.

### Changed
- The Figma guidelines generator now writes a prop's `note` into `03-components.md` when its contract marks it `noteForFigma: true`, each on its own line under the component's property list. Until now no prop note was emitted at all, so rules that only the note carries — Toolbar `field` holding more than one control, Card `actions` stopping at two, Drawer's four widths — never reached the agent designing with the library. 70 notes across 45 contracts are marked: the ones carrying a count, a size, which values pair, or where the prop may be used. A note that explains a callback, a piece of state or what a screen reader hears stays out, and so do the nine field `labelWidth` notes, which say the same thing nine times. Nothing in the kit itself changes; re-upload the guidelines to pick it up.

## v0.8.1 — 2026-11-04

BP AI opens the assistant from the app header.

### Added
- AppHeader `assistant` (`{ label?, open?, onToggle }`): a BP AI button before the utility icons, as the BP product header has it — the white AI mark and its name on the AI brand blend. Wire `onToggle` to the AppShell `assistantOpen` and pass `open`, and it shows pressed while the assistant is open. The bar never moves when the assistant opens beside the page, so the button stays under the pointer, where a page-header button slides away by the panel's width. On a phone-width bar only the mark shows; its name is still read.

### Changed
- The AppShell demos open the assistant from BP AI in the header instead of an Ask the assistant button in the page header, and the AppHeader contract now says not to put one there.

## v0.8.0 — 2026-11-04 · Breaking

A section title stands on its own.

### Breaking
- `Section` drops `description`, and a `Form` section (`sections[].description`) drops it with it, since a form section is drawn by Section. No rename to run: `tsc` flags every call site. A sentence about a section goes in the section's own content, where the reader is already looking, or becomes `help` — the question mark beside the title, which opens it in a HelpPopover. PageHeader is now the only piece that carries a line under its title.

### Changed
- The install options on `/start/installation` and each pattern on `/start/patterns` now open with that sentence as the first paragraph of their body. The Summary sections on the invoices and dashboard screens said what the Scoreboard under them already said, so those lines are gone.

## v0.7.18 — 2026-11-04

Every field can pick its own start-label column.

### Added
- `labelWidth` on Input, Textarea, Select, DatePicker, Cascader, Lookup, FormulaEditor, RadioGroup and FormDisplay: how wide that field's own start-label column is, `sm` 140px, `md` 234px (the kit's own) or `lg` 320px. Until now the column width lived only on Form, so a field standing on its own — a bare `labelPosition="start"` field, as the catalog is full of — sat on the 234px column whatever its label said, and a short name like Status floated 170px past the start of its column. The field keeps its own width at every step, and the point where the label goes back on top of the field moves with the column: 460px (sm), 554px (md) or 640px (lg).
- A field in a Form still stands on the Form's column, since the Form sets the width the field reads. `labelWidth` on a field is for one outside a Form; inside one, keep setting it on the Form, or the labels down a column stop lining up. `md` changes nothing, so every screen built before this renders as it did.

## v0.7.17 — 2026-10-30

The pattern contracts now say what a too-wide Table does.

### Fixed
- ListPage, Dashboard and RecordPage each described a Table's column names as holding under the page's own bar, and ListPage said the page is the only thing that scrolls. Since v0.7.15 a table wider than its box scrolls inside that box and holds its names at the top of it, so all three said something that is not true of a wide table. Each now says what happens and why. No behaviour changed; only the contracts and the Figma guidelines built from them.

## v0.7.16 — 2026-10-30

A UsageBar caption fix, and the Figma guidelines now carry how each component behaves.

### Fixed
- UsageBar: the caption of a part too narrow to hold one kept its end padding, and that padding was the box's floor, so it could not shrink to its part. A 4.5px sliver had an 8px caption and every caption after it sat 2.5px past the part it names. Found by the Figma recreation check.

### Changed
- The Figma guidelines (`npm run figma:guidelines`) now include each component's full usage paragraph, so the agent drawing with the library knows how a piece behaves and not only what props it takes — that a wide Table scrolls inside its box and freezes its first column, for instance. The set grows from 108 KB to 170 KB, within Figma's 200 KB cap. Re-upload them through Library > Manage guidelines… to pick this up.

## v0.7.15 — 2026-10-30

A table too wide for its box now scrolls inside it, and freezes its first column.

### Changed
- Table: a table wider than its box takes the sideways scroll itself, so the page never slides sideways with it. The first column, which names the row, freezes against the start edge at any width while the rest of the row slides under it — before this it only froze under 640px. With `selectable`, the checkbox column freezes with it.
- A table that fits its box is unchanged: no scroll of its own, and its column names still hold at the top of the page through `--table-stick-top`.

### Fixed
- Table marked its box a focus stop when the table overflowed, so arrow keys could scroll it, but the box could not scroll. Tabbing into it did nothing. It scrolls now.
- The Table contract said both that the table keeps no scroll box of its own and that a wide table scrolls inside its box. Both halves now say the same thing.

### Worth knowing
- A cell can only hold still against whatever scrolls. Once a table's box scrolls, its column names hold at the top of that box rather than the top of the page. So a table that is only a little too wide trades names pinned to the page for a frozen first column. Tables that fit are not affected.

## v0.7.14 — 2026-10-30

Bigger figures on UsageBar, and a legend key for the part used most recently.

### Added
- Legend keys take `strong`: the strong step of the key's colour, for a darker part drawn in the same colour as the whole it came out of.
- UsageBar: a `recent` segment that sets `legend` now takes its own key, in that darker colour, right after the key of the part it follows. A `recent` segment without a `legend` still shares that key, so nothing changes unless you name one.

### Changed
- UsageBar figures now use the kit display type, 26px, instead of the 16px metric type. They are the first thing read on the bar, so they stand clear of the captions under it.

## v0.7.13 — 2026-10-29

Fixes to UsageBar from using it on a real account, and a fourth shape for Legend.

### Added
- Legend `shape` takes `outline`: the empty box, for what is left rather than used. It takes the grey a bar's empty track takes, with a thin edge, and carries no colour of its own. Set it for the whole legend or for one key.
- UsageBar: two more examples in the catalog — an account with nothing left and an overspend, and a single limit drawn in the chart grey, like API requests against a daily limit.

### Changed
- UsageBar keys what is left as an outline rather than a grey square, so it no longer reads as one more colour. A `left` segment can name that key itself with `legend`, like `Left today`; without one it stays `Left to use`.
- UsageBar no longer draws a rule where the allowance ran out. An `outside` part follows the allowance after the usual gap; its red, its caption and its legend key already say it is past the end.

### Fixed
- UsageBar: the figure at the start collapsed to one word a row when no part was left to spend. It was held to the share of the bar before the first part still to spend, which is nothing when everything is used. It now takes its own width whenever there is no part to line up with.

## v0.7.12 — 2026-10-29

A new component: UsageBar.

### Added
- **UsageBar** — one bar for everything available in a period, split into the parts it came from. Use it where an allowance has more than one source, like free credits, a plan and a top-up, and people need to see in one line where it went and how much is left. Pass `segments`, each with an `id`, a `value` and a `kind`: `used` takes a chart colour, `left` is the empty track, and `outside` is what was spent past the allowance. Each part can carry a `label` and a `note`, written under it as wide as the part; a part too narrow for its caption goes without one. `recent` draws a darker sliver of the same colour for the last hour, day or week. `figures` writes up to three big numbers above the bar — at the start, over the first part still to spend, and at the end — each able to take a warning or danger colour. The kit Legend sits under it unless you pass `showLegend` false. An overspend is drawn after a marker showing where the allowance ran out, and is left out of what the bar measures, so the bar still reads against what was available.

## v0.7.11 — 2026-10-29

A fix to the Toolbar field slot, and more of each component's props in the Figma guidelines.

### Changed
- Toolbar `field` is now a row of its own, spaced like the rest of the bar. Pass two controls in a fragment (a Dropdown and a Collapse all Button, say) and they sit 8px apart instead of touching. One control looks exactly as it did on v0.7.10, so nothing to change on existing screens.
- The Figma guidelines the library hands its agent now list every prop, not only the enum and boolean ones. Each component's line carries its value props with their types and its row and item field names, a Functions line for the accessors that decide how a row or cell looks (`rowParent`, `cellStatus`, `cellLink`), and an Events line for the `on*` handlers. Props added in v0.7.7 to v0.7.10 — PageHeader `back` among them — reached the agent not at all before this.

## v0.7.10 — 2026-10-29

A back arrow on PageHeader. New and optional, so screens render exactly as on v0.7.9.

### Added
- PageHeader `back`: a minimal arrow at the start of the title line that goes back to where the page was opened from, for a record page opened from a list. `{ label, href?, onClick? }` — `label` names where it goes ("Back to accounts") and is both the button's name for screen readers and its tooltip. `onClick` wins; otherwise `href` is followed; with neither, it goes back one step in history. The breadcrumb still tells you where the page sits, so pass `back` beside it, never instead of it. In `sticky` the arrow leads the compact bar, before the trail.

## v0.7.9 — 2026-10-29

A catalog example, no kit changes. Screens render exactly as on v0.7.8.

### Changed
- DataGrid: the Revenue schedule catalog example uses the default medium (2px) line under its header.

## v0.7.8 — 2026-10-29

A fix to v0.7.7's grouped rows. Screens without rowParent render exactly as on v0.7.7.

### Changed
- DataGrid: with `rowParent`, the header line now runs under the first column's group toggle too, so it is unbroken across the header like every other header cell.

## v0.7.7 — 2026-10-29

DataGrid can now lay out a schedule: grouped rows, status marks, link cells and a total row. Everything is new and optional, so screens render exactly as on v0.7.6.

### Added
- DataGrid `rowParent`: groups rows under a parent row. The parent gets a square toggle at the start of its first cell that hides and shows its rows, and the first column's header gets one toggle for every group. `collapsed`, `defaultCollapsed` and `onCollapsedChange` hold which groups are shut.
- DataGrid `cellStatus`: a filled status icon after a cell's value, like a green Posted check or an orange Unposted mark, named for screen readers. `tint` fills the cell with the intent's faint background.
- DataGrid `cellReadOnly`: makes single cells read only, on top of a column's `readOnly`.
- DataGrid `cellLink` and `onCellLink`: draw a value as a link. A read-only one is a kit Link that calls `onCellLink`; one that edits is underlined in the brand colour and still opens its editor.
- DataGrid `totalRow`: a read-only total at the bottom of the grid, like Period total.
- DataGrid `legend`: a key under the grid to the status icons, like Posted and Unposted.
- DataGrid catalog example: Revenue schedule.

## v0.7.6 — 2026-10-29

A catalog example, no kit changes. Screens render exactly as on v0.7.5.

### Changed
- BarChart: the catalog's Against a grant example now shows its step note, Top-up Sep 18 · granted 1,350, over the first step of the grant line, so it matches the Figma example.

## v0.7.5 — 2026-10-29

From the price ramps, AI usage and account prototypes. Nothing is renamed or removed; a screen that passes none of the new props renders as before.

### Added
- DataGrid: row selection — `selectable`, `selected` / `defaultSelected`, `onSelectionChange` and `rowLabel`. A checkbox column pinned at the start, with a select-all in the header that shows a dash when only some rows are picked.
- DataGrid: `actionsFor(row)` picks each row's own actions (`insert`, `remove`, `delete`), so saved rows can offer a real delete while new rows only come out of the grid.
- Toolbar: `field` puts one control after the search, like an Effective on date that applies to the whole list, and `selectedCount` says N selected before More and the actions.
- ListPage and Dashboard: `meta`, one quiet line under the bar saying when the numbers were read, like Updated 09:45 UTC. One per page; hidden on a list while its bulk bar is up.
- BarChart and LineChart: a stepped reference line takes `note` — a few words over the category its level changed on, like Top-up Oct 16 · granted 3,150 — also read out in the chart's hidden list.

### Changed
- RecordPage: a tab's content starts 16px (`--space-medium`) under its toolbar, as a Toolbar sits over its table in a Section. The scroll shadow under the bar took a section gutter of its own, so the content landed about 44px down.
- AppShell: the side nav's flyout covers the pinned bars of the page (the page is its own stacking context), instead of opening under a sticky toolbar.

## v0.7.4 — 2026-10-29

### Added
- Form: `labelWidth` — how wide the start-label column is. `sm` is 140px for a form of short names (Email, Status, Currency), `md` stays the product's own 234px, and `lg` is 320px where the names run longer. The field beside the label stays 308px at every step, so the column itself is what narrows or widens; the points where the labels go back on top and where columns give way move with it (labels on top under 460 / 554 / 640, three columns give way at 1019 / 1301 / 1559, two at 679 / 867 / 1039). Read only with `labelPosition="start"`, and set for the whole form, never one field, or the labels in a column stop lining up. A form that does not pass it renders exactly as before.

## v0.7.3 — 2026-10-28

### Added
- Catalog: BarChart example "Two scales" — credits on the start scale and API requests with their Request limit on a second scale at the end (`axis: "end"`, since v0.6.1), the first example to show it.

### Changed
- RadioGroup: a card group stops at `--layout-column-max` (554px) instead of a fixed 480px. With a start label the cards are 308 wide again, the width a field keeps beside its label since v0.5.3; before, they had shrunk to 234.

## v0.7.2 — 2026-10-27

### Added
- FormulaEditor: `onAiAssist` and `aiActive` — an "AI assistant" button at the start of the toolbar that opens the screen's assistant, and stays toggled on while it is open. Hidden unless the screen passes `onAiAssist`, and disabled with the rest of the toolbar when the formula is locked.
- ChatMessage: `apply` — `{ label, onApply }` draws one button under an assistant answer, so a reply that works out a formula can put it straight into the editor. Only on assistant messages, never on your own or on a status line.

### Changed
- DataGrid: a `date` column marked `readOnly` now reads as a date (`Jan 1, 2027`) instead of printing the raw `2027-01-01`. Same wording the editable date cell shows, from one place, so a grid that mixes read and edit rows reads the same down the column.

## v0.7.1 — 2026-10-23

### Added
- BarChart: clickable categories — `selected`, `onSelectedChange`. Click a bar (anywhere in its band, so a day worth one pixel is as easy to hit as a spike) to pick that category, and click it again to let go; Enter or Space does the same on the focused category. The picked category keeps its full colour inside the kit selection ring with its tick label in semibold, and the rest step back, so a screen can pick a day and list who used the credits that day. The pick is controlled: a chart with no `onSelectedChange` draws exactly as before.

### Fixed
- DataGrid built each row's action list while the row was drawing, which read a ref during render. The list is names and icons now, and what each action does is looked up when it is used.

## v0.7.0 — 2026-10-21

### Breaking
- DataGrid: `canRemoveRows` now draws an X, not a trash, and means what it says — the row comes out of this grid and nothing else in the app changes. Screens that meant a real delete add `canDeleteRows` beside it. No rename to run: the prop is the same, its icon and its meaning are narrower.
- DataGrid: `canInsertRows` draws its + at the end of the row with the other actions, not at the start. The start of a row is spoken for — the expand chevron sits there and selection goes there next — so an action kept there has to move every time either arrives.

### Added
- DataGrid: `canDeleteRows` puts a trash in the action column for the destructive one. The row goes and so does the record behind it, everywhere it is used. The grid asks first in a kit AlertDialog and only then calls the new `onDeleteRow`; nothing happens on Cancel.
- DataGrid: `deleteConfirm` words that confirmation. Without it the title names the row by its first column — Delete API calls (per 10K)? — and the description says the record goes everywhere and cannot be brought back.
- DataGrid: two row actions stand on the row and any after that go in a More menu at the end, so the column keeps its width however many a grid turns on. With add, remove and delete all on, Delete is the one behind the menu, which suits the only one that cannot be undone.
- The published Figma library carries the kit's rules as guidelines files, so Figma's agent designs on-system instead of from the variants alone: the rules, the tokens and layout, every component with its closed prop lists, the screen patterns, and the anti-patterns this system keeps catching. `npm run figma:guidelines` builds them from the contracts and the tokens into `docs/figma/guidelines/`, and uploading them is step 9 of RELEASING.md.

## v0.6.2 — 2026-10-20

### Changed
- Every page holds its top the same way. A list, a record and a dashboard each pin a bar under the page name and bring a Table's column names to rest under that bar; they were doing it three different ways, or not at all, so screens drifted apart from one another. The measuring lives in one place now (`src/patterns/band.ts`).
- AppShell shrinks the page name to the kit's compact bar on its own once the top of the page has scrolled away, so a screen passes a plain PageHeader and wires nothing. `onPageHeaderStick` still reports the boolean to screens that want it, and a PageHeader with `sticky` set keeps what it was given.
- While a pinned band below is lifted, the page name's bar gives up its own line and shadow: two edges a few pixels apart read as a seam. A page with nothing pinned under the bar keeps them.
- A held header gives up its own line as soon as the band pins, not when the first row reaches it, so there is no thin border under the column names and nothing flickers between the two states.
- A record's and a dashboard's bar carry four pixels at their foot, so what passes under a held bar is not flush against it. The bar paints the strip and takes the measure off its margin, so nothing moves while the page sits unscrolled.
- The catalog's own chrome is evenly inset: the content area is 28 all round (it was 40 at the start, 28 at the end), the top bar's end matches it, and the brand select carries its chevron further from its border.

### Added
- `--stick-frozen-cell`, `--stick-head-cell`, `--stick-frozen-head-cell`, `--stick-bar`, `--stick-lift` and `--stick-page-head`: one order for everything that holds still on a page, from the rows up. A piece that pins something takes its z-index from that scale instead of picking a number.

### Fixed
- A record's related list and a dashboard's tables pinned their column names at the very top of the page, crossing the page name on the way, because nothing told them where to stop. A dashboard's names also came to rest above its bar while rows were still in view.
- Frozen first-column cells painted over a pinned bar: both were z-index 1 and the cells come later in the document. The new scale settles it.

## v0.6.1 — 2026-10-20

Kit edits made for the Utilization prototype that never reached a release, so v0.6.0 dropped them. They are back, on top of v0.6.0.

### Added
- BarChart: a series or a reference line can read against a second scale at the end of the chart (`axis: "end"`), for a unit of another size, like API requests beside credits. Its ticks share the start scale's grid lines; series on different scales sit side by side, and with `stacked` each scale stacks on its own.
- Charts key their dashed reference lines in the legend as lines, after the series squares. Legend keys take their own `shape` for this.
- Cell `progress` takes `intent`: info, success, warning or danger colour the bar, like amber for running low; neutral and highlight keep it blue.
- Section `line="none"`, for a block inside a section that reads as one part of it; `heading` (md, sm, xs) to set the title size outright; and `spacing="tight"`, 8px from the header to a table that belongs right under its title.

### Changed
- Section actions line up with the bottom of the description when there is one, and with the title row when there isn't.

## v0.6.0 — 2026-10-14 · Breaking

### Changed
- A list page scrolls as one page. The Toolbar holds at the top under the compact PageHeader bar, the Table's column names hold under the Toolbar, and the page name with whatever sits between it and the list — a summary, a notice — scrolls away behind the trail.
- Under that pinned band is a scroll shadow: a lift that reaches both page edges while the bar and the table keep the page's side padding. It is drawn only once the band has pinned, and the column names give up their own line for as long as it is, so the two never stack. Without a table the bar is the whole band and the shadow sits under it.
- RecordPage's bar holds under the compact header instead of leaving with the tabs. It was inside the block that scrolls away, and a sticky box can only hold inside its own parent.

### Breaking
- Table no longer keeps a scroll box of its own. A table wider than the page used to scroll sideways inside that box; now it makes the page scroll sideways. A box that scrolls on either axis is what a sticky header holds against, so the column names could not hold against the page while that box existed. This changes every Table in the kit, including ones in a record's Sections.
- `contracts/table.json` no longer promises that the page never scrolls sideways. Check any screen with a wide table before moving it to this version.

## v0.5.3 — 2026-10-08

### Changed
- Start labels sit in a 234px column, not 160. Labels as ordinary as View Recent Invoices or Account Ledger Number used to wrap; they read on one line now. This moves every field, FormDisplay row and RadioGroup legend that uses `labelPosition="start"`.
- `--layout-column-max` grows with it, 480px to 554px, so a field keeps its 308px: a column is still a label, a 12px gap and the field.
- The widths where a start label gives up its column, and where columns give way to fewer, move by the label column for each column they hold, so a field is as wide as it was: 480 to 554 for one column, 719 to 867 for two, 1079 to 1301 for three. Labels on top are untouched at 720 and 560.
- The fourteen contracts that stated 160px or 480px state 234px and 554px, as do the Grid foundation page and the playground hints.

## v0.5.2 — 2026-10-08

### Added
- Section takes `columns` again (1, 2 or 3), and a Section without its own columns follows the RecordPage around it, as it did before v0.5.0. A Section of FormDisplay rows or fields can read side by side instead of as one long list. v0.5.0 removed the prop; this release puts it back.

### Changed
- A Section with columns now takes the width of the box around it. Measuring its own width for the columns had cost it its content width, so wherever the parent sized the Section by its content it fell to 0 wide and every value wrapped one letter to a line. That collapse is what v0.5.0 set out to end; the width fix ends it without losing the columns.
- Section, RecordPage, FormDisplay and AccountFlow contracts, and the catalog's Section Columns example and RecordPage Columns controls, describe columns again.

## v0.5.1 — 2026-10-08

### Changed
- AppNav: every section's menu is the same width, the longest link in the whole nav (still within `--side-nav-panel-min` and `--side-nav-panel-max`), so the menu no longer resizes as people move from section to section, with the rail expanded or collapsed.
- AppNav: the menu's header row, which holds the section name and the pin, is 48px like a rail row, over 40px link rows. New token `--side-nav-panel-head`; the link rows keep `--side-nav-panel-row`.

## v0.5.0 — 2026-10-08 · Breaking

### Removed
- Section `columns`. A Section of FormDisplay rows or fields reads as one column, and it no longer takes the columns of the RecordPage around it.

### Changed
- RecordPage and FormPage keep `columns`, but it now reaches only a Form in their children, which lays its fields out in that many columns. Sections of rows, and Sections of Tables, are one column.
- Catalog: the Section page drops its Columns example, and RecordPage drops the Columns chips that no longer changed anything on that record.

### Breaking
- `<Section columns={2}>` no longer compiles: drop the prop. Rows that were side by side now stack in one column.
- A record whose details relied on `<RecordPage columns={2}>` to put its rows in two columns now reads as one column. Where fields really belong side by side, wrap them in a kit `Form` with its own `columns`.

## v0.4.10 — 2026-10-07

### Added
- Form: example "Rate bands in a form": a two-column Form with start labels, a few Inputs and a DataGrid of rate bands (USD 10,000 1,800.00; 50,000 1,620.00; No limit 1,440.00).

### Changed
- A DataGrid inside a Form with `columns` spans the row, like a Textarea, since it needs the width for its columns. With start labels it starts at the section's edge, under the title, rather than past the label column: its column headers stand in for a label. The same holds in a one-column Form with start labels. The Form and DataGrid contracts say so.
- Catalog: wide Form examples (three columns, start labels) keep to the Variants stage on a narrow window instead of spilling past it.

## v0.4.9 — 2026-10-06

### Added
- More values in a cell (DataGrid, Table, Lookup). A column with `opensDetail` shows the cell's first value, then a Button holding a Count of the other values (`detailCount`) with an expand arrow; it opens and closes the row's `detail`. The open detail lines up under that column, at least 360px wide (`--data-grid-detail-min`, `--table-detail-min`), and slides back to fit. Built for tiered rates: "USD 0–10,000: 1,800.00" with 2 more bands. The button is named "2 more, row 1" and has aria-expanded. Lookup passes `detail` and `detailCount` to its Table; opening a detail never picks the row. In a table wider than its box, the open detail stays in view while the columns scroll.
- DataGrid: a row whose `detail` is null gets no toggle and cannot open. With an `opensDetail` column the grid drops its toggle column.
- DataGrid: cell styles now stay on the grid's own cells, so a kit Table inside an open detail keeps the Table look.
- Table: `TableColumn.maxWidth` caps a column; a long value ends with an ellipsis and shows in full on hover (title) and to screen readers. Example "Long names".

## v0.4.8 — 2026-10-06

### Changed
- A reference label (BarChart and LineChart) now keeps clear of the marker line, not just the marker's label. When the line runs through the label's spot at the end, the label slides left until it is clear. In the BarChart example Against a grant, the Today line no longer cuts through "Grant 1.8K".

## v0.4.7 — 2026-10-05

### Changed
- A reference line whose level changes now reads both ends in the hidden list screen readers get, like "Grant: 1,150 to 1,750". Before it gave only the level the line ends at, so the change was lost. A line that stays flat reads as it did.
- The BarChart contract describes `referenceLines`, `projectedFrom` and `marker` in its usage, the way LineChart does, and says how they reach screen readers.

## v0.4.6 — 2026-10-05

### Added
- BarChart `referenceLines` and `marker`, the same as LineChart's, on upright charts: a dashed line across at a value (like a grant or a limit), drawn over the bars so it stays visible where they pass it, and a thin line down at one category (like today). The reference label moves clear of the bars.
- BarChart series `projectedFrom`: bars from that category on draw see-through in their color, and the tooltip and the screen-reader table say projected.
- Reference lines (BarChart and LineChart) take `values`, one level per category, for a limit that changes during the period, like a grant a top-up raises: the line steps on the category it changed, and its label reports the level it ends at.
- Catalog: BarChart example Against a grant.

## v0.4.5 — 2026-10-02

### Added
- `CHANGELOG.md` (this file, back to v0.3.0) and `RELEASING.md`, the steps a release follows.
- AccountFlow holds 36 accounts, so the list has pages to turn.

### Changed
- ListPage: Table View runs to the bottom of the page, so Pagination sits at the foot instead of partway up. More rows than fit still scroll inside the table. List and Card views keep their own height.
- AccountFlow list: Table View is the default and the view picker is controlled; List View shows the same page of accounts as a ListView. 25 rows a page, so the table fills the page.
- AccountFlow list trail reads Home › Accounts: the list is the Accounts section's own page, so there is no second Account crumb.
- AccountFlow Details is one column. Account information, Billing profile and System information put their labels at the start, and the side sections (Payments, Shipping address, Quick links) move below Account products, each collapsible and closed. The new-account form puts its labels at the start too.
- AppHeader background is `bg-neutral-faint`, flat instead of a radial wash to white, and the search field has no shadow behind it.

## v0.4.4 — 2026-10-01 · Breaking

### Added
- Toast loading mode: pass `progress` (0–100, or `"indeterminate"`). A loading toast sits at the top center, shows a Spinner, its title as a TextLoader and a thin Meter bar (with the percent when you pass a number). It never closes on its own; its action (like Cancel) runs `onAction`, then `onClose`.
- Meter `value="indeterminate"` (bar only): a segment slides along the bar, with no percent.
- Catalog: a Loading switch on Toast (off, indeterminate, percent), and indeterminate on the Meter value switch.

### Changed
- Every Toast is 360px wide (was 400).
- Escape closes a confirmation toast while focus is inside it.

### Removed
- The close (X) button on every Toast.

### Breaking
- Toasts no longer have a close button.
- Toasts with an action now close after 8 seconds (before, they stayed until closed). `duration` defaults to 5000, or 8000 with `actionLabel`. To keep one open, pass `duration={null}` and close it yourself.

## v0.4.3 — 2026-10-01

### Added
- Token `--layout-column-max` (480px: a 160px label, a 12px gap and a 308px field).
- Section `columns` (1, 2 or 3): fields and rows flow left to right, each column at most 480px wide, kept at the start. Tables inside stay full width.
- RecordPage `columns` (default 2) and `labelPosition` (default start). FormPage `columns` (default 2).
- Catalog: Columns chips on Section, RecordPage and FormPage; 1920, 2560 and 3008 stage widths; a Field column row on the Grid foundation page.

### Changed
- Form columns stop at 480px each and stay at the start; the rest of a wide page stays empty. Never more than 3 columns.
- Form `columns` has no default any more. Inside a FormPage or RecordPage it takes the page's columns, so a Form there with no `columns` now shows 2 columns, not 1. Outside one it is a single column that fills its box. Modal and Drawer start again at one column.

## v0.4.2 — 2026-09-30

### Added
- Spacing and layout tokens: `--ref-space-1700` (64px; 60 compact, 68 comfortable), `--layout-gutter-2xl` (48), `--layout-margin-xl` (48) and `--layout-margin-2xl` (64), with their `--grid-*` versions.
- `.layout-metrics--fixed-5`: up to five dashboard slots (3 columns at 1024px and below, 1 at 640px and below).
- `.layout-split--quarters`: four blocks, two by two at 1024px and below.
- `.layout-header` is now a documented layout class.
- A Drawer measures its own width, so layouts inside narrow, medium and wide drawers drop to one column.
- Catalog: a "Blocks inside" Drawer example, a "Three columns" Form example, and use names (Page Title, Section Title, Field Labels…) under the type rows.

### Changed
- `.text-metric` is 16px semibold (was 24px medium), the same as `.text-ref-metric`. Scoreboard uses it.
- `.layout-app` is a header row over a canvas row; `.layout-canvas` is app nav, page and assistant side by side. AppShell looks the same. If you built a screen from the raw classes, the nav aside now goes inside `.layout-canvas`; `.layout-app > aside` no longer makes a 224px sidebar.
- Type samples in the catalog use title case.

## v0.4.1 — 2026-09-29

### Added
- RadioGroup `labelPosition` (top or start, default top). Start puts the legend in the 160px label column, level with the first option. It follows the Form's setting when unset, and goes back on top below 480px. New example: "Legend at the start".

## v0.4.0 — 2026-09-28 · Breaking

### Changed
- Cell `popupTrigger` shows a small `open_in_full` icon after its text.
- Cell `treeToggle` defaults to `box`; `chevron` is still an option.

### Removed
- Cell types `icon`, `linkSecondary`, `radio`, `rating` and `select`, and the props only they used: `external`, `options` and `onValueChange`.

### Breaking
- Screens that use the removed Cell types or props stop compiling. Use `status` for a status icon, `link` or `redirect` for `linkSecondary`, and a Select or RadioGroup outside the Cell for `select` and `radio`.

## v0.3.3 — 2026-09-25

### Added
- New Cell types: `number` (end-aligned, even-width digits), `date` (shows "Mar 12, 2024"), `status` (colored dot and label, by `intent`), `icon`, `switch`, `radio`, `popupTrigger`, `linkSecondary`, `textBlock` (wraps on md, one line on sm) and `redirect` (brand Link with an `arrow_outward` icon).
- RadioGroup option `hideLabel`: the label is read by screen readers only.
- Table example "Reference cell types".

## v0.3.2 — 2026-09-25

### Changed
- Checkbox labels are Medium weight with a 120% line height.
- RadioGroup option labels use a 120% line height.
- Cell text has a 1.5 line height; row heights do not change.
- Component text now uses the named type roles, with the same look: field labels and FormDisplay terms (`text-ref-label-form`), Badge (`text-ref-label-badge`), DataGrid cells (`text-ref-cell`), Callout (`text-ref-alert`), Breadcrumb and dialog descriptions (`text-body`), Legend.
- Fix: Table emphasis columns keep their Medium weight.

## v0.3.1 — 2026-09-25 · Breaking

### Added
- Minimal brand and minimal danger Button looks, with tokens `--bg-brand-faint-press` and `--bg-danger-faint-press`.

### Breaking
- Button `variant` is now `emphasis` × `intent`, allowed pairs only: primary → `emphasis="strong" intent="brand"`, secondary → `emphasis="subtle"` (the default), tertiary → `emphasis="minimal"`, danger → `emphasis="strong" intent="danger"`.
- Button `pressed` is now `toggle` (subtle and minimal neutral only).
- The same change on Dropdown's button, Cell and GuidedProcess actions. AlertDialog `actionVariant` ("primary", "danger") is now `actionIntent` ("brand", "danger").
- Types: `ButtonVariant` is gone; use `ButtonEmphasis`, `ButtonIntent`, `ButtonLook` or `ButtonPair`. `AlertDialogActionVariant` is now `AlertDialogActionIntent`.
- Rule: one `emphasis="strong" intent="brand"` Button per view.
- Run `node scripts/codemod-a4a-button.mjs src/app` (after the v0.3.0 scripts), then `npx tsc --noEmit`.

## v0.3.0 — 2026-09-25 · Breaking · not published to npm

Tagged, but never published to npm. v0.3.1 is the first published release with these changes.

### Added
- Compact and Comfortable density tokens. Kit sizes now come from one size ramp; the minimum click target is fixed at 24px.
- Type roles: bold titles (`text-title-xl` to `text-title-xxs`), `text-label-sm`, `text-caption-strong`, button labels (`text-button-small`, `-medium`, `-large`) and 16 use-named roles (`text-ref-page`, `text-ref-section`, `text-ref-cell`, `text-ref-label-form`…).
- Link color tokens (`--ref-brand-link*`, `--ui-brand-link*`).
- Paired dark contrast tokens that replace one-off dark fixes inside components (no visible change).
- Avatar and AvatarGroup size `xs` (24px).
- An invoices example screen at `/invoices`.

### Changed
- Button and FilterButton labels are semibold (600).
- Cobalt links are one step lighter. Sunset dark brand text is one step lighter.
- Modal and Drawer titles are 20px bold (were 24px). PageHeader title is bold with normal letter spacing.
- Inputs, Cell, Checkbox, RadioGroup, Switch, Tooltip and others use the snug line height (1.35) instead of 1.4.
- Table and Cell rows are 36px (sm) and 40px (md), down from 48 and 56; header cells are 40px. DataGrid sm rows are 38px.
- Fixes in dark mode: strong neutral icons are visible again; a pressed Button keeps its text color on hover.
- Modal close button is centered in the header.

### Breaking
- Pieces renamed: Alert → Callout, Empty → EmptyState, Progress → Meter, ProgressLegacy → ProgressBar, ButtonFilter → FilterButton, SegmentedControl → Segmented, Stepper → Steps, DropdownMenu → Dropdown, ShimmerText → TextLoader, Command → GlobalSearch, Tile → NavTile, SideNav → AppNav. Old catalog links redirect.
- `tone` is now `intent` everywhere, with the same values: props (`badgeTone` → `badgeIntent`, `messageTone`, `environmentTone`, `highlightTone`), data fields, types and helpers.
- Props renamed:
  - Modal `size="full"` → `"fullscreen"`; ListView `groupSize` → `size`
  - BarChart, LineChart, PieChart `legend` → `legendPosition`, `showTitle` → `showHeader`
  - Legend `orientation` row/column → horizontal/vertical, `align` → `alignment`
  - Meter `thresholds="track"` → `"plotArea"`
  - Tooltip and HelpPopover `placement` → `position` (top/bottom → above/below)
  - Dropdown `align` → `alignment` (start/end → left/right)
  - Cell, HeaderCell, Carousel, PieChart and Table columns `align` → `alignment`
  - Callout `dismissible` → `closeButton`
  - Section, Form sections and Accordion `open` / `defaultOpen` / `onOpenChange` → `expanded` / `defaultExpanded` / `onExpandedChange`
  - Cascader `showLegend` → `hasLegend`; DatePicker `mode` → `type` (range → dual); Logo and LogoAI `variant` → `type`
- Density now changes the size tokens instead of switching controls to sm or lg. Controls stay md and grow or shrink with the tokens (compact Button 32px, comfortable 36px). `useDensitySize` no longer reads Density; popups keep the density they were opened from.
- Run `node scripts/codemod-a2-rulings.mjs src/app`, then `node scripts/codemod-a3-renames.mjs src/app`, then `npx tsc --noEmit`. Both scripts are safe to run twice.

## Before 0.3.0 — 2026-09-13 to 2026-09-22

v0.2.0 to v0.2.37 built the kit:

- A code-first kit with a catalog (Foundations, Components, Patterns; Preview and Variants on every page), one JSON contract per piece, and semantic tokens with light, dark and brand themes.
- The `npm create agentic-bp-ds` installer, which downloads the matching release.
- 77 components and 10 patterns by v0.2.37, including UsageList, ListView and the ListDetail pattern.
- DataGrid dates and row details; LineChart reference lines and projections; DatePicker month and year menus.
- Layout classes such as `.layout-stack`; title-case headings; subtler field borders.
- One full app nav in AppShell; PageHeader phone layouts.
- Catalog search, a phone menu, and Do's and Don'ts beside Usage on component pages.
- The catalog is live at agentic-bp-ds-kit.vercel.app.
