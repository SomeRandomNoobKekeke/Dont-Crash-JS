// import Utils from 'Utils.js';
// import Logger from 'Logger.js';
// import StrategyBase from 'Strategies/StrategyBase.js';
// import HookManager from 'HookManager.js';
// import { Guard } from 'Hooks/Exports.js'
// import {
//   MethodErrorEvent,
//   GuardBreakEvent,
//   HookErrorEvent,
//   HookManagerEvent,
//   HookAttachedEvent,
//   HookDetachedEvent,
// } from 'HookEvents/Exports.js'

// export default class DontCrashStrategy extends StrategyBase {
//   get Exposed() {
//     return {
//       Errors: [...this.ErrorMap.values()]
//     }
//   }

//   ErrorMap = new Map()


//   FirstTime = true

//   Init() {
//     HookManager.Attach(new Guard(
//       xHost.typeOf(lib.Barotrauma.GameMain).GetMethod("Update", lib.HarmonyLib.AccessTools.all)
//     ))

//     HookManager.Attach(new Guard(
//       xHost.typeOf(lib.Barotrauma.GameMain).GetMethod("Draw", lib.HarmonyLib.AccessTools.all)
//     ))
//   }

//   Process(event) {
//     if (event instanceof HookManagerEvent) {
//       if (event instanceof HookAttachedEvent) {
//         Logger.Log(`Hook Attached >> ${event.Hook} at [${event.Hook.MethodName}]`)
//       }

//       else if (event instanceof HookDetachedEvent) {
//         Logger.Log(`Hook Detached >> ${event.Hook} at [${event.Hook.MethodName}]`)
//       }

//       return
//     }


//     if (event instanceof MethodErrorEvent) {
//       this.ErrorMap.set(event.ErrorDetails.StackTrace, event.ErrorDetails)

//       if (this.FirstTime) {
//         this.FirstTime = false
//         Logger.Error(`Oops, Barotrauma just crashed >> at ${Utils.GetMethodName(event.Method)} [${event.ErrorDetails.Message}]`)
//         Logger.Error(`Game is now in potentially corrupted state, debug it or quit, it's not safe to play anymore`)
//       } else {
//         Logger.Log(`Crash >> at ${Utils.GetMethodName(event.Method)} [${event.ErrorDetails.Message}]`)
//       }

//       return;
//     }

//     if (event instanceof GuardBreakEvent) {
//       Logger.Error(`Guard Break >> at ${event.Guard.Method} with [${event.ErrorDetails.Message}]`)
//       return;
//     }

//     if (event instanceof HookErrorEvent) {
//       Logger.Warning(`Hook Crash >> at ${event.Hook} for [${event.Hook.MethodName}] [${event.jsError}]`)
//       return;
//     }
//   }
// }
