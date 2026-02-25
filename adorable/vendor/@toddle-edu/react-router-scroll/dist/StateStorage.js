import { readState, saveState } from "history/lib/DOMStateStorage";
var STATE_KEY_PREFIX = "@@scroll|";
export default class StateStorage {
  constructor(router) {
    this.getFallbackLocationKey = router.createPath;
  }
  read(location, key) {
    try {
      return readState(this.getStateKey(location, key));
    } catch (e) {
      return [0, 0];
    }
  }
  save(location, key, value) {
    try {
      saveState(this.getStateKey(location, key), value);
    } catch (e) {
      //session storage is not avaliable to write
    }
  }
  getStateKey(location, key) {
    var locationKey = location.pathname || this.getFallbackLocationKey(location);
    var stateKeyBase = "".concat(STATE_KEY_PREFIX).concat(locationKey);
    return key == null ? stateKeyBase : "".concat(stateKeyBase, "|").concat(key);
  }
}