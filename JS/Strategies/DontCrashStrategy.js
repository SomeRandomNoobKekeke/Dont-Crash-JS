import Utils from 'Utils.js';
import Logger from 'Logger.js';
import StrategyBase from 'Strategies/StrategyBase.js';
import HookManager from 'HookManager.js';
import { Guard } from 'Hooks/Exports.js'
import { MethodErrorEvent, GuardBreakEvent, HookErrorEvent } from 'HookEvents/Exports.js'

export default class DontCrashStrategy extends StrategyBase {
  Init() {
    HookManager.Attach(new Guard(
      xHost.typeOf(lib.Barotrauma.GameMain).GetMethod("Update", lib.HarmonyLib.AccessTools.all)
    ))

    HookManager.Attach(new Guard(
      xHost.typeOf(lib.Barotrauma.GameMain).GetMethod("Draw", lib.HarmonyLib.AccessTools.all)
    ))
  }

  Process(event) {
    if (event instanceof MethodErrorEvent) {
      Logger.Log(`Crash >> at ${Utils.GetMethodName(event.Method)} [${event.ErrorDetails.Message}]`)
    }

    else if (event instanceof GuardBreakEvent) {
      Logger.Error(`Guard Break >> at ${event.Guard.Method} with [${event.ErrorDetails.Message}]`)
    }

    else if (event instanceof HookErrorEvent) {
      Logger.Warning(`Hook Crash >> at ${event.Hook} for [${event.Hook.MethodName}] [${event.jsError}]`)
    }
  }
}
