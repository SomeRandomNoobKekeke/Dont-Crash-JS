import Utils from 'Utils.js';
import Logger from 'Logger.js';
import StrategyBase from 'Strategies/StrategyBase.js';
import HookManager from 'HookManager.js';
import * as Hooks from 'Hooks/Exports.js'
import * as HookEvent from 'HookEvents/Exports.js'
import Actions from './Actions.js'

export default class DontCrashStrategy extends StrategyBase {
  get Exposed() {
    let self = this
    return {
      Guard(methodBase) { return self.Guard(methodBase) },
      RemoveGuard(methodBase) { return self.RemoveGuard(methodBase) },
      Fallback(methodBase, customFinalizer) { return self.Fallback(methodBase, customFinalizer) },
      MapArgs(methodBase, mapper) { return self.MapArgs(methodBase, mapper) },
      LogArgs(methodBase) { return self.LogArgs(methodBase) },
      AddCustomPrefix(methodBase, prefix) { return self.AddCustomPrefix(methodBase, prefix) },
      ThrowAt(methodBase, count) { return self.ThrowAt(methodBase, count) },
      ThrowChanceAt(methodBase, throwProbability) { return self.ThrowChanceAt(methodBase, throwProbability) },
      EndSpriteBatch() { return self.EndSpriteBatch() },

      get Errors() { return [...self.ErrorMap.values()] },
      get AutoIsolate() { return self.AutoIsolate },
      set AutoIsolate(value) { self.AutoIsolate = value },
      ReportErrors() { self.ReportErrorsBeforeQuit() },
      Crash() { self.Crash() },
    }
  }

  ErrorMap = new Map()

  FirstCrash = true

  AutoIsolate = false
  AlreadyTriedToIsolate = new Set()


  Guard = Actions.Guard.bind(this)
  RemoveGuard = Actions.RemoveGuard.bind(this)
  Fallback = Actions.Fallback.bind(this)
  MapArgs = Actions.MapArgs.bind(this)
  LogArgs = Actions.LogArgs.bind(this)
  AddCustomPrefix = Actions.AddCustomPrefix.bind(this)
  ThrowAt = Actions.ThrowAt.bind(this)
  ThrowChanceAt = Actions.ThrowChanceAt.bind(this)
  Crash = Actions.Crash.bind(this)
  TryToIsolate = Actions.TryToIsolate.bind(this)
  ReportErrorsBeforeQuit = Actions.ReportErrorsBeforeQuit.bind(this)

  EndSpriteBatch = Actions.EndSpriteBatch.bind(this)


  Init() {
    this.Guard(xHost.typeOf(lib.Barotrauma.GameMain).GetMethod("Update", lib.HarmonyLib.AccessTools.all))
    this.Guard(xHost.typeOf(lib.Barotrauma.GameMain).GetMethod("Draw", lib.HarmonyLib.AccessTools.all))


    //TODO this is not enough, it'll cause Cannot call Present when a render target is active. in next tick
    // this.Fallback(
    //   xHost.typeOf(lib.Barotrauma.GameMain).GetMethod("Draw", lib.HarmonyLib.AccessTools.all),
    //   (instance, args, result, exception) => {
    //     if (exception != null && exception.Message == "Begin cannot be called again until End has been successfully called.") {
    //       Logger.Warning(`SpriteBatch.End hasn't been called`)
    //       this.EndSpriteBatch()
    //     }

    //     return exception
    //   }
    // )



    HookManager.Attach(new Hooks.CrashHandler(this.ReportErrorsBeforeQuit))
  }

  Process(event) {
    if (event instanceof HookEvent.HookManagerEvent) {
      if (event instanceof HookEvent.HookAttachedEvent) {
        Logger.Log(`Hook Attached >> ${event.Hook} at [${event.Hook.MethodName}]`)
      }

      else if (event instanceof HookEvent.HookDetachedEvent) {
        Logger.Log(`Hook Detached >> ${event.Hook} at [${event.Hook.MethodName}]`)
      }

      return
    }

    if (event instanceof HookEvent.ThrowerStopedEvent) {
      HookManager.Detach(event.Thrower)
      return
    }

    function CreateErrorEventID(event) {
      return `${event.ErrorDetails.TargetSiteName} ${event.ErrorDetails.Message}`
    }

    if (event instanceof HookEvent.MethodErrorEvent) {
      let id = CreateErrorEventID(event)

      if (this.ErrorMap.has(id)) {
        let errorDetails = this.ErrorMap.get(id).ErrorDetails
        errorDetails.Happened += 1
        event.ErrorDetails.Happened = errorDetails.Happened
      } else {
        event.ErrorDetails.Happened = 1
        this.ErrorMap.set(id, event)
      }

      if (this.FirstCrash) {
        this.FirstCrash = false
        Logger.AnnoyinPopUp(`Oops, Barotrauma just crashed`)
        Logger.Warning(`Oops, Barotrauma just crashed >> [${event.ErrorDetails.Message}] at [${Utils.GetMethodName(event.ErrorDetails.TargetSite)}]`)
        Logger.RedWarning(`Game is now in potentially corrupted state`)
      } else {
        Logger.Log(`Crash >> [${event.ErrorDetails.Message}] at [${Utils.GetMethodName(event.ErrorDetails.TargetSite)}] x${event.ErrorDetails.Happened}`)
      }

      if (event.ErrorDetails.TargetSite != event.Method) {
        if (this.AutoIsolate && !this.AlreadyTriedToIsolate.has(event.ErrorDetails.TargetSite)) {
          this.TryToIsolate(event)
        }
      }

      return;
    }

    if (event instanceof HookEvent.GuardBreakEvent) {
      Logger.Warning(`Guard Break >> at [${event.Guard.MethodName}] with [${event.ErrorDetails.Message}]`)
      Logger.Warning(`There's a consistent crash at [${Utils.GetMethodName(event.ErrorDetails.TargetSite)}]`)
      Logger.OpenConsole()
      return;
    }

    if (event instanceof HookEvent.HookErrorEvent) {
      Logger.RedWarning(`Hook Crash >> at [${event.Hook}] for [${event.Hook.MethodName}] [${event.jsError}]`)
      return;
    }
  }
}
