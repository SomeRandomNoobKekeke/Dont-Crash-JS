import HookBase from 'Hooks/HookBase.js';
import Utils from 'Utils.js';
import Controller from 'Controller.js';
import ErrorDetails from 'ErrorDetails.js';

import MethodErrorEvent from 'HookEvents/MethodErrorEvent.js';
import GuardBreakEvent from 'HookEvents/GuardBreakEvent.js';
import HookErrorEvent from 'HookEvents/HookErrorEvent.js';

export default class Guard extends HookBase {
  ErrorCount = 0
  BreakThreshold = 3


  GuardFunc(instance, args, result, exception) {
    try {
      if (exception != null) {
        Controller.Process(new MethodErrorEvent(
          this.Method, this, new ErrorDetails(exception, instance, args)
        ))

        if (this.ErrorCount++ == this.BreakThreshold) {
          Controller.Process(new GuardBreakEvent(
            this, new ErrorDetails(exception, instance, args)
          ))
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
    this.HookID = JSHook.Finalizers.Add(this.Method, new JSHook.JSFinalizer(this.GuardFunc.bind(this)))
  }

  Detach() {
    JSHook.Finalizers.Remove(this.Method, this.HookID)
  }
}