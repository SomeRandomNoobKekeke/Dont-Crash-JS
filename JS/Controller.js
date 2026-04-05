import Utils from 'Utils.js';

class Controller {
  Strategy = undefined

  SelectStrategy(strategy) {
    this.Strategy?.Dispose()
    this.Strategy = strategy
    this.Strategy?.Init()
  }

  Process(event) {
    this.Strategy?.Process(event)
  }
}

export default new Controller()