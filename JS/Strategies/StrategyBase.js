import Utils from 'Utils.js';
import HookManager from 'HookManager.js';



export default class StrategyBase {
  get Exposed() { return {} }

  Process(event) {
    throw new Error("not implemented")
  }

  Init() { }

  Dispose() {
    HookManager.DetachAll()
  }
}