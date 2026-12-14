# Site images

Drop your own photos into `services/` using these exact filenames. Two per
service: the first is used on the Home page card, both are shown on the
Services page.

```
services/
  fire-alarm-1.jpg          fire-alarm-2.jpg          -> Fire Alarm Systems
  sprinkler-hydrant-1.jpg   sprinkler-hydrant-2.jpg   -> Sprinkler & Hydrant Systems
  fire-extinguisher-1.jpg   fire-extinguisher-2.jpg   -> Fire Extinguishers
  cctv-1.jpg                cctv-2.jpg                -> CCTV Surveillance
  amc-1.jpg                 amc-2.jpg                 -> Annual Maintenance (AMC)
  biometric-1.jpg           biometric-2.jpg           -> Biometric Access Control
```

Any image you don't supply is hidden automatically — no broken-image icons,
no empty gaps. So you can launch with none, or only a few, and add the rest later.

Using `.png` or `.webp` instead? Rename the paths to match in
`src/data/businessData.js` (each service's `image` and `images` fields).

Recommended: landscape, at least 1200x800, compressed to under ~300 KB.
