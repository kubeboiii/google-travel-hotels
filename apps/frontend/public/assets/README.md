# Frontend assets (Google Hotels scrape)

Organized media from the Chrome extension download folder.

## Layout

| Folder | Purpose |
|---|---|
| `icons/` | UI SVG icons (`icon-001.svg` …) |
| `hotels/` | Hotel listing, gallery, and named property photos |
| `destinations/` | Suggested-destination carousel images |
| `map/` | Map tile textures |
| `ui/` | Empty states, Google G mark, avatars, placeholders |

## Usage

Paths are served from Next.js `public/`:

```tsx
<img src="/assets/hotels/hotel-listing-01.webp" alt="" />
<img src="/assets/icons/icon-001.svg" alt="" />
```

See `manifest.json` for original filename → new path mapping.
