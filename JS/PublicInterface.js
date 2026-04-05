import * as Hooks from 'Hooks/Exports.js'
import * as Strategies from 'Strategies/Exports.js'
import HookManager from 'HookManager.js';
import Controller from 'Controller.js';
import Utils from 'Utils.js';

class PublicInterface {
  get Hooks() { return Hooks }
  get Strategies() { return Strategies }
  get HookManager() { return HookManager }
  get CurrentStrategy() { return Controller.Strategy }
  set CurrentStrategy(value) { return Controller.SelectStrategy(value) }
  get State() { return CurrentStrategy.Exposed }
  get Utils() { return Utils }
}

export default new PublicInterface()