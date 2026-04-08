import HookBase from 'Hooks/HookBase.js';
import { HookErrorEvent } from 'HookEvents/Exports.js';
import Controller from 'Controller.js';

export default class Fallback extends HookBase {
  Func = undefined

  HookFunc(instance, args, result, exception) {
    try {
      let nextException = this.Func(instance, args, result, exception)
      return nextException === undefined ? exception : nextException;
    } catch (e) {
      Controller.Process(new HookErrorEvent(this, e))
    }

    return exception;
  }

  constructor(method, fallback) {
    super(method)

    if (typeof fallback == 'function') {
      this.Func = fallback
    } else {
      throw new Error("fallback must be a function(instance, args, result, exception) => exception")
      this.Func = () => exception
    }
  }

  HookID = undefined

  Attach() {
    this.HookID = JSHook.Finalizers.Add(this.Method, new JSHook.JSFinalizer(this.HookFunc.bind(this)), 700)
  }

  Detach() {
    JSHook.Finalizers.Remove(this.Method, this.HookID)
  }
}