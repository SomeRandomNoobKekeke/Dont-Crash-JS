import Utils from 'Utils.js';
import Logger from 'Logger.js';
import StrategyBase from 'Strategies/StrategyBase.js';
import HookManager from 'HookManager.js';
import * as Hooks from 'Hooks/Exports.js'
import * as HookEvent from 'HookEvents/Exports.js'

export default new class Actions {

  Guard(methodBase) {
    return HookManager.Attach(new Hooks.Guard(methodBase))
  }

  RemoveGuard(methodBase) {
    let guard = HookManager.GetHook(methodBase, "Guard")
    if (guard != null) HookManager.Detach(guard)
  }

  Fallback(methodBase, fallback) {
    if (fallback == null) {
      let hook = HookManager.GetHook(methodBase, "Fallback")
      if (hook != null) HookManager.Detach(hook)
    } else {
      return HookManager.Attach(new Hooks.Fallback(methodBase, fallback))
    }
  }

  MapArgs(methodBase, mapper) {
    if (mapper == null) {
      let hook = HookManager.GetHook(methodBase, "ArgMapper")
      if (hook != null) HookManager.Detach(hook)
    } else {
      return HookManager.Attach(new Hooks.ArgMapper(methodBase, mapper))
    }
  }

  LogArgs(methodBase) {
    let hook = HookManager.GetHook(methodBase, "ArgLogger")
    if (hook == null) {
      return HookManager.Attach(new Hooks.ArgLogger(methodBase))
    } else {
      HookManager.Detach(hook)
    }
  }

  AddCustomPrefix(methodBase, prefix) {
    if (prefix == null) {
      let hook = HookManager.GetHook(methodBase, "CustomPrefix")
      if (hook != null) HookManager.Detach(hook)
    } else {
      return HookManager.Attach(new Hooks.CustomPrefix(methodBase, prefix))
    }
  }


  ThrowAt(methodBase, count = 1) {
    return HookManager.Attach(new Hooks.Thrower(methodBase, count))
  }

  ThrowChanceAt(methodBase, throwProbability) {
    if (throwProbability <= 0) {
      let hook = HookManager.GetHook(methodBase, "ChanceThrower")
      if (hook != null) HookManager.Detach(hook)
    } else {
      return HookManager.Attach(new Hooks.ChanceThrower(methodBase, throwProbability))
    }
  }

  Crash() {
    HookManager.DetachAll("Guard")

    HookManager.Attach(new Hooks.Thrower(
      xHost.typeOf(lib.Barotrauma.GameMain).GetMethod("Update", lib.HarmonyLib.AccessTools.all)
    ))
  }

  EndSpriteBatch() {
    // lib.Barotrauma.GameMain.spriteBatch.End()
    Logger.Log(">> Calling GameMain.spriteBatch.End() manually :BaroDev(wide):")

    xHost.typeOf(lib.Barotrauma.GameMain)
      .GetField('spriteBatch', lib.HarmonyLib.AccessTools.all)
      .GetValue(null)
      .End()
  }


  TryToIsolate(event) {
    this.AlreadyTriedToIsolate.add(event.ErrorDetails.TargetSite)

    if (event.ErrorDetails.TargetSite.DeclaringType == null) {
      Logger.Log(`Cant isolate [${Utils.GetMethodName(event.ErrorDetails.TargetSite)}] it's cursed`)
      return
    }

    Logger.Log(`>> Isolating [${Utils.GetMethodName(event.ErrorDetails.TargetSite)}]`)
    HookManager.Attach(new Hooks.Guard(event.ErrorDetails.TargetSite))
  }

  ReportErrorsBeforeQuit() {
    Logger.Log(`----------------------->>> Crashing <<<-----------------------`)
    Logger.Log(`Errors that happened in this game session:`)


    function LogError(error) {
      let cleanUp = (s) => s.replaceAll(" in E:\\Barotrauma-development\\", "\n     in <BaroDev>\\")

      // had to stack everything in one msg because in crash log they appear in reverse order
      Logger.Log(`>> ${error.Message} (${error.Exception.GetType().ToString()})\nTargetSite: ${Utils.GetMethodFullName(error.TargetSite)}\nStackTrace:\n${cleanUp(error.StackTraceString)}\n   --------------------------------------------------------------------------------\n${cleanUp(error.StackTrace.ToString())}\n`)
    }

    for (const error of this.ErrorMap.values()) {
      LogError(error.ErrorDetails)
    }
  }


}
