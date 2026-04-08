import HookBase from 'Hooks/HookBase.js';
import { ThrowerStopedEvent } from 'HookEvents/Exports.js';
import Controller from 'Controller.js';

export default class Thrower extends HookBase {
  LeftToThrow = 0
  Active = false

  constructor(method, count = 1) {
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

  ShouldThrow = false

  SkipOriginalPrefix(instance, args, result) {
    if (this.Active) {
      if (this.LeftToThrow-- <= 0) {
        this.Active = false

        Controller.Process(new ThrowerStopedEvent(this))
        this.ShouldThrow = false
        return true
      }

      this.ShouldThrow = true
      return false
    }

    this.ShouldThrow = false
    return true
  }

  ThrowingFinalizer(instance, args, result, exception) {
    if (this.ShouldThrow) {
      return new lib.System.Exception("balls")
    } else {
      return exception
    }
  }

  PrefixHookID = undefined
  FinalizerHookID = undefined

  Attach() {
    this.PrefixHookID = JSHook.Prefixes.Add(this.Method, new JSHook.JSPrefix(this.SkipOriginalPrefix.bind(this)), 700)
    this.FinalizerHookID = JSHook.Finalizers.Add(this.Method, new JSHook.JSFinalizer(this.ThrowingFinalizer.bind(this)), 700)
  }

  Detach() {
    JSHook.Prefixes.Remove(this.Method, this.PrefixHookID)
    JSHook.Finalizers.Remove(this.Method, this.FinalizerHookID)
  }


}