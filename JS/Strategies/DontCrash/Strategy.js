import Utils from 'Utils.js';
import Logger from 'Logger.js';
import StrategyBase from 'Strategies/StrategyBase.js';
import HookManager from 'HookManager.js';
import { Guard, CrashHandler, Thrower, OneTimeThrower } from 'Hooks/Exports.js'
import {
  MethodErrorEvent,
  GuardBreakEvent,
  HookErrorEvent,
  HookManagerEvent,
  HookAttachedEvent,
  HookDetachedEvent,
} from 'HookEvents/Exports.js'

export default class DontCrashStrategy extends StrategyBase {
  get Exposed() {
    let self = this
    return {
      get Errors() { return [...self.ErrorMap.values()] },
      get AutoIsolate() { return self.AutoIsolate },
      set AutoIsolate(value) { self.AutoIsolate = value },
      ReportErrorsBeforeQuit() { self.ReportErrorsBeforeQuit() },
      Crash() { self.Crash() },
      GetMethod(path, flags) { return self.GetMethod(path, flags) },
    }
  }

  ErrorMap = new Map()


  FirstCrash = true

  AutoIsolate = false
  AlreadyTriedToIsolate = new Set()



  Crash() {
    HookManager.DetachAll("Guard")

    new OneTimeThrower(
      xHost.typeOf(lib.Barotrauma.GameMain).GetMethod("Update", lib.HarmonyLib.AccessTools.all)
    ).Attach()
  }

  IsThisAHarmonyPatch(methodBase) {
    return methodBase.DeclaringType == null
  }

  TryToIsolate(event) {
    if (!this.AutoIsolate) return

    if (this.AlreadyTriedToIsolate.has(event.ErrorDetails.TargetSite)) {
      return
    }

    this.AlreadyTriedToIsolate.add(event.ErrorDetails.TargetSite)

    if (this.IsThisAHarmonyPatch(event.ErrorDetails.TargetSite)) {
      Logger.Log(`Cant isolate [${Utils.GetMethodName(event.ErrorDetails.TargetSite)}] it's cursed`)
      return
    }

    Logger.Log(`Trying to isolate [${Utils.GetMethodName(event.ErrorDetails.TargetSite)}]`)
    HookManager.Attach(new Guard(event.ErrorDetails.TargetSite))
  }

  ReportErrorsBeforeQuit() {
    Logger.Log(`----------------------->>> Crashing <<<-----------------------`)
    Logger.Log(`Errors that happened in this game session:`)
    for (const error of this.ErrorMap.values()) {
      this.LogError(error)
    }
  }

  LogError(error) {
    let cleanUp = (s) => s.replaceAll(" in E:\\Barotrauma-development\\", "\n     in <BaroDev>\\")

    // had to stack everything in one msg because in crash log they appear in reverse order
    Logger.Log(`>> ${error.Message} (${error.Exception.GetType().ToString()})\nTargetSite: ${Utils.GetMethodFullName(error.TargetSite)}\nStackTrace:\n${cleanUp(error.StackTraceString)}\n--------------------------------------------------------------------------------\n${cleanUp(error.StackTrace.ToString())}\n`)
  }

  Init() {
    HookManager.Attach(new Guard(
      xHost.typeOf(lib.Barotrauma.GameMain).GetMethod("Update", lib.HarmonyLib.AccessTools.all)
    ))

    HookManager.Attach(new Guard(
      xHost.typeOf(lib.Barotrauma.GameMain).GetMethod("Draw", lib.HarmonyLib.AccessTools.all)
    ))

    HookManager.Attach(new CrashHandler(
      this.ReportErrorsBeforeQuit.bind(this)
    ))
  }



  Process(event) {
    if (event instanceof HookManagerEvent) {
      if (event instanceof HookAttachedEvent) {
        Logger.Log(`Hook Attached >> ${event.Hook} at [${event.Hook.MethodName}]`)
      }

      else if (event instanceof HookDetachedEvent) {
        Logger.Log(`Hook Detached >> ${event.Hook} at [${event.Hook.MethodName}]`)
      }

      return
    }

    function CreateErrorEventID(event) {
      return `${event.ErrorDetails.TargetSiteName} ${event.ErrorDetails.Message}`
    }

    if (event instanceof MethodErrorEvent) {
      let id = CreateErrorEventID(event)

      if (this.ErrorMap.has(id)) {
        let errorDetails = this.ErrorMap.get(id)
        errorDetails.Happened += 1
        event.ErrorDetails.Happened = errorDetails.Happened
      } else {
        event.ErrorDetails.Happened = 1
        this.ErrorMap.set(id, event.ErrorDetails)
      }

      if (this.FirstCrash) {
        this.FirstCrash = false
        Logger.AnnoyinPopUp(`Oops, Barotrauma just crashed`)
        Logger.Warning(`Oops, Barotrauma just crashed >> [${event.ErrorDetails.Message}] at [${Utils.GetMethodName(event.Method)}]`)
        Logger.RedWarning(`Game is now in potentially corrupted state, debug it or quit, it's not safe to play anymore`)
      } else {
        Logger.Log(`Crash >> [${event.ErrorDetails.Message}] at [${Utils.GetMethodName(event.Method)}] x${event.ErrorDetails.Happened}`)
      }

      if (event.ErrorDetails.TargetSite != event.Method) {
        this.TryToIsolate(event)
      }

      return;
    }

    if (event instanceof GuardBreakEvent) {
      Logger.Warning(`Guard Break >> at [${event.Guard.MethodName}] with [${event.ErrorDetails.Message}]`)
      Logger.Warning(`There's a consistent crash at [${event.Guard.MethodName}]`)
      Logger.OpenConsole()
      return;
    }

    if (event instanceof HookErrorEvent) {
      Logger.RedWarning(`Hook Crash >> at [${event.Hook}] for [${event.Hook.MethodName}] [${event.jsError}]`)
      return;
    }
  }
}
