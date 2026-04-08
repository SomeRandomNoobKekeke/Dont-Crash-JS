import HookBase from 'Hooks/HookBase.js';
import Utils from 'Utils.js';
import Controller from 'Controller.js';
import ErrorDetails from 'ErrorDetails.js';

import { MethodErrorEvent, GuardBreakEvent, HookErrorEvent } from 'HookEvents/Exports.js';

export default class Guard extends HookBase {
  Errors = []

  ErrorCount = 0
  BreakThreshold = 3


  GuardFunc(instance, args, result, exception) {
    try {
      if (exception != null) {
        let errorDetails = new ErrorDetails(exception, instance, args)
        this.Errors.push(errorDetails)

        Controller.Process(new MethodErrorEvent(
          this.Method, this, errorDetails
        ))

        if (this.ErrorCount++ == this.BreakThreshold) {
          Controller.Process(new GuardBreakEvent(this, errorDetails))
        }
      }
      return null;

    } catch (e) {
      Controller.Process(new HookErrorEvent(this, e))
    }

    return null;
  }

  HookID = undefined

  Attach() {
    this.HookID = JSHook.Finalizers.Add(this.Method, new JSHook.JSFinalizer(this.GuardFunc.bind(this)), 400)
  }

  Detach() {
    JSHook.Finalizers.Remove(this.Method, this.HookID)
  }
}