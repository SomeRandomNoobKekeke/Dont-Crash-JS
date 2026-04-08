import HookBase from 'Hooks/HookBase.js';
import { HookErrorEvent } from 'HookEvents/Exports.js';
import Controller from 'Controller.js';

export default class ArgMapper extends HookBase {
  Func = undefined

  HookFunc(instance, args, result) {
    try {
      this.Func(args)
    } catch (e) {
      Controller.Process(new HookErrorEvent(this, e))
    }

    return true
  }

  constructor(method, mapper) {
    super(method)

    if (typeof mapper == 'function') {
      this.Func = mapper
    } else {
      throw new Error("argMapper func must be a void function(args)")
    }
  }

  HookID = undefined

  Attach() {
    this.HookID = JSHook.Prefixes.Add(this.Method, new JSHook.JSPrefix(this.HookFunc.bind(this)), 600)
  }

  Detach() {
    JSHook.Prefixes.Remove(this.Method, this.HookID)
  }
}