import Utils from 'Utils.js';
import GlobalObjectManager from 'GlobalObjectManager.js';


class Controller {
  _Strategy = undefined

  get Strategy() { return this._Strategy }
  set Strategy(value) {
    this._Strategy?.Dispose()
    this._Strategy = value
    this._Strategy?.Init()

    GlobalObjectManager.UpdateGlobalObject()
  }

  Process(event) {
    this.Strategy?.Process(event)
  }
}

export default new Controller()