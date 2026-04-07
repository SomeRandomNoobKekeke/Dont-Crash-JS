import HookBase from 'Hooks/HookBase.js';

export default class OneTimeThrower extends HookBase {
  ThrowFunc(instance, args, result, exception) {
    this.Detach()
    throw new lib.System.ExecutionEngineException("You Died!")
  }

  HookID = undefined

  Attach() {
    this.HookID = JSHook.Finalizers.Add(this.Method, new JSHook.JSFinalizer(this.ThrowFunc.bind(this)), 100)
  }

  Detach() {
    JSHook.Finalizers.Remove(this.Method, this.HookID)
  }
}

