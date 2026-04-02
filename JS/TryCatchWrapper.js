import DontCrash from 'DontCrash.js';
import ErrorDetails from 'ErrorDetails.js';
import Utils from 'Utils.js';

export default class TryCatchWrapper {

  Method = undefined
  MethodName = undefined
  HookID = undefined
  ErrorCount = 0

  Attach() {
    this.HookID = JSHook.Finalizers.Add(this.Method, new JSHook.JSFinalizer(this.WrapperFunc.bind(this)))
  }

  Detach() {
    JSHook.Finalizers.Remove(this.Method, this.HookID)
  }

  UpdateErrorCount() {
    this.ErrorCount++

    if (this.ErrorCount == 3) {
      lib.Barotrauma.DebugConsole.IsOpen = true
    }
  }

  WrapperFunc(instance, args, result, error) {
    try {
      if (error != null) {
        Console.Log(`Ooops, barotrauma just crashed: [${error.Message}]`)

        DontCrash.ReportError(
          new ErrorDetails(error, instance, args)
        )

        this.UpdateErrorCount()
      }
      return null;
    } catch (e) {
      Console.Log(`error in js finalizer: [${e}]`)
    }

    return null;
  }

  constructor(method) {
    this.Method = method;
    this.MethodName = Utils.GetMethodName(method)
  }
}