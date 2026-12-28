# Chassis: free app layout components for React, Next.js, Vue and HTML

[![Chassis demo: Navbar](media/chassis.jpg)](https://motionmart.store/p/chassis/navbar)

Chassis is a free set of app layout components. Five components: Navbar, Resizable Panels, File Manager, Scroll Progress and Action Sheet. MIT licensed. It comes in React, Next.js, TypeScript, Vue 3, HTML/CSS/JS, Tailwind CSS and Motion, with no dependencies.

**[Open the live demo](https://motionmart.store/p/chassis)**

Five pieces of app shell, each with the behaviour people expect from a finished product. Navbar slides a pill to the current link, follows the section you are reading, tucks away on the way down and returns when you scroll up, and folds links into a More menu one at a time as space runs out. Resizable Panels are split panes whose dividers are real separators: drag or use the arrow keys, push a pane below its minimum and it folds shut on a spring with a tab to pull it back, double-click to reset. File Manager is a folder tree and a sortable list with multi-select, type-to-jump, inline rename, new folder and delete with undo; folder sizes are added up from their contents and rows slide to their new places. Scroll Progress builds a table of contents from the article’s own headings, fills a rail exactly as far as you have read, section by section, and works out the minutes left from the words below you. Action Sheet is the phone-style bottom sheet as a real dialog: it follows the drag, rubber-bands when pulled up, closes on a flick, traps focus and returns it. Light and dark, keyboard and screen reader ready, reduced motion, zero dependencies.

## Components

| Component | What it does |
|---|---|
| [Navbar](https://motionmart.store/p/chassis/navbar) | A pill slides to the current link and stretches as it goes, the bar tucks away on the way down and returns the moment you scroll up, and links fold into a More menu one by one as the bar narrows. |
| [Resizable Panels](https://motionmart.store/p/chassis/resizable-panels) | Drag a divider and the panes follow exactly; push one below its minimum and it resists, then folds shut on a spring, leaving a tab to pull it back. Arrow keys, Home, End and Enter do the same. |
| [File Manager](https://motionmart.store/p/chassis/file-manager) | A folder tree and a sortable list with the keyboard of a desktop: arrows, Enter, Backspace, F2 to rename, Delete with undo, Shift and Ctrl to select several, type a letter to jump. Rows slide to their new places. |
| [Scroll Progress](https://motionmart.store/p/chassis/scroll-progress) | The contents are built from the article’s headings, and a rail beside them fills exactly as far as you have read, section by section, with the minutes left worked out from the words below you. |
| [Action Sheet](https://motionmart.store/p/chassis/action-sheet) | The phone-style sheet of actions: it rises on a spring, follows your finger, rubber-bands when pulled up, and a flick closes it while the backdrop fades with the drag. Focus is kept inside and returned. |

Each one has its own live demo on the store; click its name.

## Use it

Every component is one framework-free core file plus a thin wrapper, so all versions look and move the same.
Pick your framework folder, then the component folder, and copy its files into your project.

| Folder | Setup |
|---|---|
| `react/` React (TypeScript) | Copy both files into your components folder. No packages to install. |
| `next/` Next.js (App Router) | Put both component files in components/. The page imports it from a Server Component. |
| `vue/` Vue 3 | Copy both files into your components folder. No packages to install. |
| `html/` HTML/CSS/JS | Save both files side by side and serve the folder, for example with npx serve. No build step. |
| `tailwind/` Tailwind CSS v4 | Copy the files, and import the .css file once after tailwindcss in your global CSS. |
| `motion/` Motion | Copy the files into one folder, then npm i motion. |

Or let the shadcn CLI copy the React files for you, one component at a time or all 5 at once:

```bash
npx shadcn@latest add https://motionmart.store/r/navbar.json
npx motionmart add chassis
```

### With an AI coding agent

Claude Code can add Chassis for you. Connect the Motionmart server once:

```bash
claude mcp add --transport http --scope user motionmart https://motionmart.store/mcp
```

Then ask: "Add the Motionmart Chassis components to this project." Cursor and other agents: [setup for each one](https://motionmart.store/connect).

## Colour

The default accent is `#347231`. Set `--chassis-accent` (and `--chassis-ink` for text on the accent) on any parent element to recolour it:

```css
.my-app {
  --chassis-accent: #3d5a99;
}
```

## Questions

### Do the resizable panels work from the keyboard?

Yes. Each divider is a real separator: arrow keys, Home, End and Enter move it.

### Does the file manager read files from disk?

No. It shows the tree you pass in, with selection, sorting, rename, new folder, and delete with undo.

### Does Chassis work with Next.js and Vue?

Yes. The same design is here for React, Next.js, TypeScript, Vue 3, HTML/CSS/JS, Tailwind CSS and Motion. The `next/` files already have `'use client'` at the top.

### Do I have to install a package?

No. You copy the files into your project and they are yours to edit. Only the Motion version uses a package, `motion`.

### Can I use Chassis in commercial and client work?

Yes. The licence is MIT: use it, change it and ship it. Keep the copyright notice in the files.

## Other free component packs

- [Synapse](https://github.com/HubbaishRana/synapse-ai-ui-components): AI chat and voice UI components
- [Seek](https://github.com/HubbaishRana/seek-command-palette): command palette and search components
- [Stanza](https://github.com/HubbaishRana/stanza-text-editor-components): text editor components
- [Reckon](https://github.com/HubbaishRana/reckon-calculator-components): calculator and timer components
- [Boba](https://github.com/HubbaishRana/boba-bubble-tea-ui-components): bubble tea UI components
- [Betta](https://github.com/HubbaishRana/betta-fish-ui-components): betta fish UI components

All of them in one place: [motionmart-free](https://github.com/HubbaishRana/motionmart-free).

## License

MIT. Use, change and share it in personal and commercial projects, including client work. Keep the copyright notice.

## More

Chassis is one of the packs on **[Motionmart](https://motionmart.store)**: animated component packs, 3D landing pages, website templates and app UI kits in React, Next.js, Vue, HTML, Tailwind and Motion.
