import TryCatchWrapper from 'TryCatchWrapper.js';
import Utils from 'Utils.js';

class DontCrash {
  WrappersMap = new Map()

  get Wrappers() {
    return [...this.WrappersMap.values()]
  }

  ErrorMap = new Map()

  get Errors() {
    return [...this.ErrorMap.values()]
  }

  Crash() {
    this.RemoveAllWrappers()

    Console.Log(`Errors that happened in this game session:`)
    Console.Log(JSON.stringify(this.Errors.map(e => e.toJSONCompatibleObject()), null, 2))

    Console.Log(`i actually don't know how to crash the game from js, kek`)
    Console.Log(`Propbably need to add some special console command for it`)
    // JS.Throw(new lib.System.Exception("You Died!"))
    // lib.Barotrauma.DebugConsole.ExecuteCommand("crash")
    // throw new Error("You Died!")
  }

  RemoveAllWrappers() {
    for (let wrapper of this.Wrappers) {
      this.Unwrap(wrapper)
    }
  }

  Wrap(method) {
    if (!xHost.isType(lib.System.Reflection.MethodBase, method)) {
      Console.Log(`dafak is this: [${method}]? give me MethodBase!`)
      return
    }

    if (this.WrappersMap.has(method)) {
      console.log(`${Utils.GetMethodName(method)} is already wrapped`)
      return;
    }

    this.WrappersMap.set(method, new TryCatchWrapper(method))
    this.WrappersMap.get(method).Attach()
    Console.Log(`${Utils.GetMethodName(method)} wrapped`)
  }

  Unwrap(tryCatchWrapper) {
    tryCatchWrapper.Detach()
    this.WrappersMap.delete(tryCatchWrapper.Method)
    Console.Log(`${tryCatchWrapper.MethodName} unwrapped`)
  }

  UnwrapMethod(method) {
    if (!this.WrappersMap.has(method)) {
      console.log(`${Utils.GetMethodName(method)} is not wrapped yet`)
      return;
    }

    this.WrappersMap.get(method).Detach()
    this.WrappersMap.delete(method)
    Console.Log(`${Utils.GetMethodName(method)} unwrapped`)
  }

  ReportError(error) {
    this.ErrorMap.set(error.StackTrace, error)
  }
}


export default new DontCrash()