import HookBase from 'Hooks/HookBase.js';
import Utils from 'Utils.js';
import Controller from 'Controller.js';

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
    this.HookID = JSHook.Prefixes.Add(this.Method, new JSHook.JSPrefix(this.Prefix.bind(this)))
  }

  Detach() {
    JSHook.Prefixes.Remove(this.Method, this.HookID)
  }
}