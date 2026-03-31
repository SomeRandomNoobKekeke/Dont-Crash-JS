import TryCatchWrapper from 'TryCatchWrapper.js';
import Utils from 'Utils.js';

class DontCrash {
  WrappedMethods = new Map()

  ErrorMap = new Map()
  Errors = []

  Wrap(method) {
    // if(method is real && not wrapped yet)
    if (this.WrappedMethods.has(method)) {
      console.log(`${Utils.GetMethodName(method)} is already wrapped`)
      return;
    }

    this.WrappedMethods.set(method, new TryCatchWrapper(method))
    this.WrappedMethods.get(method).Attach()
    Console.Log(`${Utils.GetMethodName(method)} wrapped`)
  }

  Unwrap(method) {
    if (!this.WrappedMethods.has(method)) {
      console.log(`${Utils.GetMethodName(method)} is not wrapped yet`)
      return;
    }

    this.WrappedMethods.get(method).Detach()
    this.WrappedMethods.delete(method)
    Console.Log(`${Utils.GetMethodName(method)} unwrapped`)
  }

  ReportError(error) {
    this.ErrorMap.set(error.StackTrace, error)
    this.Errors = [...this.ErrorMap.values()]
  }
}


export default new DontCrash()