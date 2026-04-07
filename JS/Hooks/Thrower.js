import HookBase from 'Hooks/HookBase.js';

export default class Thrower extends HookBase {
  ThrewOnce = false

  ThrowChance = 1.0

  ThrowOnce() {

  }

  ThrowFunc(instance, args, result, exception) {

    if (!this.ThrewOnce) {
      this.ThrewOnce = true
      return new lib.System.Exception("You Died!")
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