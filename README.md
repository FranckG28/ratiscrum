![image](https://github.com/FranckG28/Ratiscrum/assets/19238963/f1f618bc-0b4b-4ceb-8259-69dc631f82ab)

Homepage for the Ratiscrum team, with projects, members, videos, rewards and gallery. [Visit >](https://ratiscrum.vercel.app)

## Getting Started

First, install packages

```bash
pnpm install
```

Then, to run the development server:

```bash
pnpm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.


## Editing content

### Events 

Events are located in `content/events`. The slug of an event is its filename.

e.g. : `content/events/2021.mdx`

Take at look at the existing events to see how to write it.

#### Projet images

To add **images** to an event, simple put images files into `public/events/<slug>/project/` & `public/events/<slug>/gallery/`.

Supported images types are `.jpg`, `.jpeg`, `.png` and `.webp`.

Make sure to upload well compressed image (<5MB). Our deployement platform (Vercel) has a limit for the whole project.
You can compress medias efficiently with [Squoosh](https://squoosh.app/).

#### Metadata

The metadatas are generated automatically from the event content. However, you can set your own OG image (800x600px) by adding an `og` file (`.jpg`, `.jpeg`, `.png` or `.webp`) in `public/events/<slug>/`.


### Translations

French is the reference. `content/events/<lang>/<slug>.mdx` (`en`, `de`, `it`) holds the translated text of an event; its frontmatter overrides the French one, so give it only what changes (`excerpt`, `members` roles, `rewards`). Interface strings are in `src/i18n/dictionaries.ts`.

### Homepage

The homepage is a timeline built from the events' frontmatter. Each event gives `projectName`, and optionally `logo` (the app's icon, a path under `public/`), `logoBackground` (a tile color for an icon cut out on transparency) and `accent`, the color of what follows "Rati" in the name. `teams` is the number of teams at the start of the national subject. At the top of the page, each edition's column shows the national subject's rank first, then the company challenges, and its `emblem` (the team's rat drawn for that year's theme) on its `color`. The screenshot of the timeline below is the first image of `public/events/<year>/project/`.

### Members

Members are located in `content/members`. Each member has his own .mdx file.
To reference a member in an event, use his mdx file name (without the extension). 
The slug of a member is its filename.

The avatar of the member should be located in `public/members/<slug>` with a `.jpg`, `.jpeg`, `.png` or `.webp` extension.
