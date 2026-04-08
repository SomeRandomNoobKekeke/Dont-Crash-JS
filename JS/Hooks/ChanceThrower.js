import HookBase from 'Hooks/HookBase.js';
import Controller from 'Controller.js';

export default class ChanceThrower extends HookBase {
  ThrowProbability = 0.1
  Active = true

  constructor(method, throwProbability) {
    super(method)

    if (typeof throwProbability == 'number') {
      this.ThrowChance = throwProbability
    }
  }



  ShouldThrow = false

  SkipOriginalPrefix(instance, args, result) {
    if (this.Active) {
      if (Math.random() < this.ThrowProbability) {
        this.ShouldThrow = true
        return false
      }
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