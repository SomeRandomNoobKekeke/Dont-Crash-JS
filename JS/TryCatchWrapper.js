import DontCrash from 'DontCrash.js';
import ErrorDetails from 'ErrorDetails.js';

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
    try {
      if (error != null) {
        Console.Log(`oops, barotrauma just crashed: [${error.Message}]`)
        DontCrash.ReportError(
          new ErrorDetails(error, instance, args)
        )
      }
      return null;
    } catch (e) {
      Console.Log(`error in js finalizer: [${e}]`)
    }

    return null;
  }

  constructor(method) {
    this.Method = method;
  }
}