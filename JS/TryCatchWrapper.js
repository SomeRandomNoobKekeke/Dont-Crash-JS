import DontCrash from 'DontCrash.js';

export default class TryCatchWrapper {

  Method = undefined
  HookID = undefined

  Attach() {
    this.HookID = JSHook.Finalizers.Add(this.Method, new JSHook.JSFinalizer(this.WrapperFunc))
  }

  Detach() {
    JSHook.Finalizers.Remove(this.Method, this.HookID)
  }

  WrapperFunc(instance, args, result, error) {
    if (error != null) {
      Console.Log(`oops, barotrauma just crashed: [${error.Message}]`)
      // DontCrash.ReportError(error)
    }
    return null;
  }

  constructor(method) {
    this.Method = method;
  }
}