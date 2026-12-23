# StallPlan Lite

A free, browser-based 2D exhibition booth planner for designers, exhibitors and students. No installation or backend is required.

## Quick start

Open `index.html` in a modern browser, or host it on any static hosting service (including GitHub Pages).

1. Set booth width and depth in metres.
2. Add objects from the catalogue. Tap or click an object, then drag it into position.
3. Edit the object's size, coordinates and name using the selected-object controls.
4. Rotate by 90 degrees or delete objects as needed.
5. Save a JSON project to reopen later, or export a vector SVG for sharing.

The plan is automatically saved locally when supported by the browser. Export JSON for a portable backup. SVG exports use millimetres as their physical units; verify imported scale in your design software.

## Scope

This is a lightweight concept-layout tool, not a construction drawing, 3D renderer, structural design application, safety-compliance checker or CAD converter. Objects can overlap intentionally. Suggested object dimensions are illustrative and editable. Current support is for rectangular footprints and axis-aligned rotations.

## Contributing

Bug reports, feedback and pull requests are welcome. To develop, edit `index.html` and reload it in a browser. The project uses standard HTML, CSS and JavaScript with no dependencies. Test on desktop and mobile before submitting a change.
 Run the dependency-free logic smoke tests with `node test.cjs`.

## License

MIT (see LICENSE).
