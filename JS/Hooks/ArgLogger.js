import HookBase from 'Hooks/HookBase.js';
import { HookErrorEvent } from 'HookEvents/Exports.js';
import Controller from 'Controller.js';

export default class ArgLogger extends HookBase {


  HookFunc(instance, args, result) {
    try {
      Console.Log(
        JSON.stringify(
          Object.fromEntries(
            Object.entries(args).map(([key, value]) =>
              [
                key,
                value.ToString === undefined ? value.toString() : value.ToString()
              ]
            )
          ), null, 2
        )
      )
    } catch (e) {
      Controller.Process(new HookErrorEvent(this, e))
    }

    return true
  }

  HookID = undefined

  Attach() {
    this.HookID = JSHook.Prefixes.Add(this.Method, new JSHook.JSPrefix(this.HookFunc.bind(this)), 700)
  }

  Detach() {
    JSHook.Prefixes.Remove(this.Method, this.HookID)
  }
}