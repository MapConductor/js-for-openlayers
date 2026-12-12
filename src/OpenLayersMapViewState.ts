import {
  MapCameraPosition as MapCameraPositionNS,
  MapViewState,
  createRandomId,
  type MapCameraPosition,
  type MapViewControllerInterface,
  type MapViewStateInterface,
} from '@mapconductor/js-sdk-core';
import { OpenLayersDesign, type OpenLayersMapDesignType } from './OpenLayersDesign';

export interface OpenLayersMapViewStateInterface
  extends MapViewStateInterface<OpenLayersMapDesignType> {}

export interface OpenLayersMapViewStateParams {
  id?: string;
  mapDesignType?: OpenLayersMapDesignType;
  cameraPosition?: MapCameraPosition;
}

export class OpenLayersMapViewState
  extends MapViewState<OpenLayersMapDesignType>
  implements OpenLayersMapViewStateInterface {
  private _mapDesignType: OpenLayersMapDesignType;

  constructor({
    id = createRandomId(),
    mapDesignType = OpenLayersDesign.OpenStreetMap,
    cameraPosition = MapCameraPositionNS.Default,
  }: OpenLayersMapViewStateParams = {}) {
    super({ id, cameraPosition });
    this._mapDesignType = mapDesignType;
  }

  override get mapDesignType(): OpenLayersMapDesignType {
    return this._mapDesignType;
  }

  override set mapDesignType(value: OpenLayersMapDesignType) {
    this._mapDesignType = value;
    // Applied live by the controller; the view does not rebuild the map.
    const controller = this.attachedMapController as { setMapDesignType?: (design: OpenLayersMapDesignType) => void } | null;
    controller?.setMapDesignType?.(value);
    // Tells a view that only redraws on tracked changes (Vue) that the design
    // changed. Optional call: a js-sdk-core without it (0.5.0) simply has no listener.
    this.notifyMapDesignTypeChanged?.();
  }

  /** このプロバイダは接続時にカメラを動かさない（ビュー側が別経路で初期位置を当てる）。 */
  override setController(controller: MapViewControllerInterface | null): void {
    this.attachController(controller, false);
  }
}
