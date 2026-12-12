# @mapconductor/js-for-openlayers

The framework-independent half of the MapConductor OpenLayers provider:
controller, marker/vector controllers, raster layers, designs and view state. UI bindings add only a map view on top:
`@mapconductor/vue-for-openlayers` today, `react-for-openlayers` later (see `../VUE_PORT.md`).

Moved out of react-for-openlayers without behaviour changes (only `index.ts` and
the view-state file, which lost its React hook, differ). Until react-for-openlayers is
switched over, the same code exists in both places: fix bugs in both.

Apps do not install this directly; it comes with the binding package.

```shell
npm run build   # tsup + style.css (OpenLayers' CSS)
npm test        # 9 node:test cases, no DOM needed
```
