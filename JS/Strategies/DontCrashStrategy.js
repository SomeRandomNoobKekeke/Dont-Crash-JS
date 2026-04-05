import Utils from 'Utils.js';
import Logger from 'Logger.js';
import StrategyBase from 'Strategies/StrategyBase.js';
import HookManager from 'HookManager.js';
import { Guard } from 'Hooks/Exports.js'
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
    return {
      Errors: [...this.ErrorMap.values()]
    }
  }

  ErrorMap = new Map()


  FirstTime = true

  AlreadyTriedToIsolate = new Set()


  IsThisAHarmonyPatch(methodBase) {
    return methodBase.DeclaringType == null
  }

  TryToIsolate(event) {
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

  Init() {
    HookManager.Attach(new Guard(
      xHost.typeOf(lib.Barotrauma.GameMain).GetMethod("Update", lib.HarmonyLib.AccessTools.all)
    ))

    HookManager.Attach(new Guard(
      xHost.typeOf(lib.Barotrauma.GameMain).GetMethod("Draw", lib.HarmonyLib.AccessTools.all)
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


    if (event instanceof MethodErrorEvent) {
      this.ErrorMap.set(event.ErrorDetails.StackTrace, event.ErrorDetails)

      if (this.FirstTime) {
        this.FirstTime = false
        Logger.Error(`Oops, Barotrauma just crashed >> at ${Utils.GetMethodName(event.Method)} [${event.ErrorDetails.Message}]`)
        Logger.Error(`Game is now in potentially corrupted state, debug it or quit, it's not safe to play anymore`)
      } else {
        Logger.Log(`Crash >> [${event.ErrorDetails.Message}] at ${Utils.GetMethodName(event.Method)}`)
      }

      if (event.ErrorDetails.TargetSite != event.Method) {
        this.TryToIsolate(event)
      }

      return;
    }

    if (event instanceof GuardBreakEvent) {
      Logger.Error(`Guard Break >> at ${event.Guard.Method} with [${event.ErrorDetails.Message}]`)
      return;
    }

    if (event instanceof HookErrorEvent) {
      Logger.Warning(`Hook Crash >> at ${event.Hook} for [${event.Hook.MethodName}] [${event.jsError}]`)
      return;
    }
  }
}
