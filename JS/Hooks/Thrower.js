import HookBase from 'Hooks/HookBase.js';
import { ThrowerStopedEvent } from 'HookEvents/Exports.js';
import Controller from 'Controller.js';

export default class Thrower extends HookBase {
  LeftToThrow = 0
  Active = false

  constructor(method, count) {
    super(method)

    if (count !== undefined) {
      this.Throw(count)
    }
  }

  Throw(count) {
    if (count <= 0) return
    this.Active = true
    this.LeftToThrow = count
  }

  ThrowFunc(instance, args, result, exception) {
    if (this.Active) {
      if (this.LeftToThrow-- <= 0) {
        this.Active = false

        Controller.Process(new ThrowerStopedEvent(this))
        return null
      }

      return new lib.System.Exception("balls")
    }

    return null
  }

  HookID = undefined

  Attach() {
    this.HookID = JSHook.Finalizers.Add(this.Method, new JSHook.JSFinalizer(this.ThrowFunc.bind(this)))
  }

  Detach() {
    JSHook.Finalizers.Remove(this.Method, this.HookID)
  }


}