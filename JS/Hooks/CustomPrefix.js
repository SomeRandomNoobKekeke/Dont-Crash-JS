import HookBase from 'Hooks/HookBase.js';
import { HookErrorEvent } from 'HookEvents/Exports.js';
import Controller from 'Controller.js';

export default class CustomPrefix extends HookBase {
  Func = undefined

  HookFunc(instance, args, result) {
    try {
      return this.Func(instance, args, result)
    } catch (e) {
      Controller.Process(new HookErrorEvent(this, e))
    }

    return true
  }

  constructor(method, prefix) {
    super(method)

    if (typeof prefix == 'function') {
      this.Func = prefix
    } else {
      throw new Error("prefix must be a bool function(instance, args, result)")
    }
  }

  HookID = undefined

  Attach() {
    this.HookID = JSHook.Prefixes.Add(this.Method, new JSHook.JSPrefix(this.HookFunc.bind(this)))
  }

  Detach() {
    JSHook.Prefixes.Remove(this.Method, this.HookID)
  }
}