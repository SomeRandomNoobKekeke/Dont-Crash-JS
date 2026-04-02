import DontCrash from 'DontCrash.js';

class DontCrashPublic {
  get WrappersMap() { return DontCrash.WrappersMap }

  get Wrappers() { return DontCrash.Wrappers }

  get ErrorMap() { return DontCrash.ErrorMap }

  get Errors() { return DontCrash.Errors }

  Crash() { DontCrash.Crash() }

  RemoveAllWrappers() { DontCrash.RemoveAllWrappers() }

  Wrap(method) { DontCrash.Wrap(method) }

  Unwrap(tryCatchWrapper) { DontCrash.Unwrap(tryCatchWrapper) }

  UnwrapMethod(method) { DontCrash.UnwrapMethod(method) }

  PrintHelp() { DontCrash.PrintHelp() }

  PrintErrors() { DontCrash.PrintErrors() }
}


export default new DontCrashPublic()