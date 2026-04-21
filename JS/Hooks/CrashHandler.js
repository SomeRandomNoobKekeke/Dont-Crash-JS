import HookBase from 'Hooks/HookBase.js';

export default class CrashHandler extends HookBase {

  Action = undefined

  constructor(action) {
    super(
      xHost.typeOf(lib.Barotrauma.Program).GetMethod("CrashHandler", lib.HarmonyLib.AccessTools.all)
    )

    this.Action = action
  }

  HookID = undefined

  Prefix(instance, args, result) {
    this.Action?.(args['ExceptionObject'])
    return true
  }

  Attach() {
    this.HookID = API.JSHook.Prefixes.Add(this.Method, this.Prefix.bind(this))
  }

  Detach() {
    API.JSHook.Prefixes.Remove(this.Method, this.HookID)
  }
}