# sv

Everything you need to build a Svelte project, powered by [`sv`](https://github.com/sveltejs/cli).

## Creating a project

If you're seeing this, you've probably already done this step. Congrats!

```sh
# create a new project
npx sv create my-app
```

To recreate this project with the same configuration:

```sh
# recreate this project
npx sv@0.17.0 create --template minimal --types ts --add prettier eslint --install npm the-kings-council
```

## Developing

Once you've created a project and installed dependencies with `npm install` (or `pnpm install` or `yarn`), start a development server:

```sh
npm run dev

# or start the server and open the app in a new browser tab
npm run dev -- --open
```

## Building

To create a production version of your app:

```sh
npm run build
```

You can preview the production build with `npm run preview`.

## Testing

The card catalogue is validated against the rules of the game:

```sh
npm test
```

The tests also render every card in headless Chrome to check that its content fits within the card
height, so Chrome must be installed.

## Localisation

The game supports Catalan (`ca`, source language) and English (`en`). Canonical pages are prefixed
with the locale (`/ca/rules`, `/en/rules`). Visiting a locale-prefixed page or using the language
switcher records that locale in `localStorage` under `the-kings-council:locale`.

Unprefixed paths (including `/` and dynamic card/card-back URLs) are prerendered as Svelte redirect
pages that prepend the preferred locale. Preference order is: stored preferred locale, then the
browser's language preferences (`navigator.languages`), then English.

Card and model text lives inline as `{ ca, en }` records; component text uses the `Text` component
(`src/lib/components/Text.svelte`) and `translate()` from `#lib/i18n/localized`. English rules live
in `src/routes/[locale=locale]/rules/rules.en.md`.

When serving the static build, map extensionless routes to their flat `.html` files for locale and
unprefixed paths (for example `/ca/cards` → `/ca/cards.html`, `/en/cards/king` →
`/en/cards/king.html`, `/cards/king` → `/cards/king.html`).

> To deploy your app, you may need to install an [adapter](https://svelte.dev/docs/kit/adapters) for your target environment.
