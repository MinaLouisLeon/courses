# Customising Bootstrap for devices and viewports

```bash
npm install
npm run build:css     # scss/custom.scss → css/custom.css
```

`css/custom.css` is already built, so `index.html` works without installing anything.

What `scss/custom.scss` shows:

1. A seventh breakpoint (`xxxl`, 1800px) and a wider container: every responsive class gets an `-xxxl-` version.
2. The utility API making width utilities responsive (`.w-md-50`, `.w-lg-auto`).
3. Responsive font sizes (RFS) and reduced motion.
4. Bootstrap's breakpoint mixins (`media-breakpoint-up`, `-between`) in your own components.
5. Media features beyond width: `pointer: coarse`, orientation, print.
6. A container query, which Bootstrap 5.3 doesn't provide.

The colour-mode buttons save the choice in `localStorage`; "Auto" follows the system setting.
