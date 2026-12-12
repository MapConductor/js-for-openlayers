// The framework-independent half of the OpenLayers provider: controller,
// overlay controllers, raster layers, designs and view state. A UI binding
// (`vue-for-openlayers`, and later `react-for-openlayers`) adds only its map
// view component on top. See VUE_PORT.md.
//
// Moved out of react-for-openlayers without changes, except that
// `useOpenLayersMapViewState` (a React hook) stays with the React binding.
export { OpenLayersDesign } from './OpenLayersDesign';
export type { OpenLayersMapDesignType } from './OpenLayersDesign';
export { OpenLayersMapViewController } from './OpenLayersMapViewController';
export { OpenLayersMapViewHolder } from './OpenLayersMapViewHolder';
export { OpenLayersMapViewState } from './OpenLayersMapViewState';
export type {
  OpenLayersMapViewStateInterface,
  OpenLayersMapViewStateParams,
} from './OpenLayersMapViewState';
export { OpenLayersProvider } from './OpenLayersProvider';
export type { OpenLayersConfig } from './OpenLayersProvider';
