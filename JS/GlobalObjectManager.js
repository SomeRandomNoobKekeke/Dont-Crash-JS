import * as Hooks from 'Hooks/Exports.js'
import * as Strategies from 'Strategies/Exports.js'
import HookManager from 'HookManager.js';
import Controller from 'Controller.js';
import Utils from 'Utils.js';

class Debugger {
  get Hooks() { return Hooks }
  get Strategies() { return Strategies }

  get Strategy() { return Controller.Strategy }
  set Strategy(value) { Controller.Strategy = value }

  DetachAllGuards() { HookManager.DetachAllGuards() }
  DetachAll() { HookManager.DetachAll() }
  Attach(hook) { HookManager.Attach(hook) }
  Detach(hook) { HookManager.Detach(hook) }
  Help() { GlobalObjectManager.PrintHelp() }
}

export default class GlobalObjectManager {
  static UpdateGlobalObject() {
    let global = new Debugger()

    Object.assign(global, Controller.Strategy.Exposed)

    JS.Global.Debugger = global
  }

  static PrintHelp() {
    Console.Log("help")
  }
}
