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
      throw new Error("fallback must be Exception function(instance, args, result, exception)")
      this.Func = () => exception
    }
  }

  HookID = undefined

  Attach() {
    this.HookID = API.JSHook.Finalizers.Add(this.Method, this.HookFunc.bind(this), 600)
  }

  Detach() {
    API.JSHook.Finalizers.Remove(this.Method, this.HookID)
  }
}