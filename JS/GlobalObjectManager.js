import * as Hooks from 'Hooks/Exports.js'
import * as Strategies from 'Strategies/Exports.js'
import HookManager from 'HookManager.js';
import Controller from 'Controller.js';
import Utils from 'Utils.js';

class Debugger {
  get HookTypes() { return Hooks }
  get Hooks() { return HookManager.HooksByMethod }
  get HooksByType() { return HookManager.HooksByType }

  get HookManager() { return HookManager }


  //There's only 1 strategy so wip
  // get Strategies() { return Strategies }
  // get Strategy() { return Controller.Strategy }
  // set Strategy(value) { Controller.Strategy = value }

  DetachAll(what) { HookManager.DetachAll(what) }
  Attach(hook) { HookManager.Attach(hook) }
  Detach(hook) { HookManager.Detach(hook) }
  // GetHook(methodBase, typeName) { HookManager.GetHook(methodBase, typeName) }
  Help() { GlobalObjectManager.PrintHelp() }
}

export default class GlobalObjectManager {
  static UpdateGlobalObject() {
    let global = new Debugger()

    Object.defineProperties(global, Object.getOwnPropertyDescriptors(Controller.Strategy.Exposed));
    // Object.assign(global, Controller.Strategy.Exposed)

    JS.Global.Debugger = global
    JS.Global.d = global
  }

  static PrintHelp() {
    Console.Log("All functionality is contained in Global.Debugger or Global.d object")
    Console.Log("--------------- General tips ---------------")
    Console.Log("lib global object is HostTypeCollection, it mimics the tree of .net and barotrauma types")
    Console.Log("you can get types from it like this: xHost.typeOf(lib.Barotrauma.GameMain)")
    Console.Log("and then get MethodBases with reflection like this: ")
    Console.Log("xHost.typeOf(lib.Barotrauma.GameMain).GetMethod('Draw', lib.HarmonyLib.AccessTools.all)")
    Console.Log("or you can use global GetMethod('Barotrauma.GameMain.Update')")
    Console.Log("--------------- Strategy specific ---------------")
    Console.Log("d.Guard(methodBase)  -  adds guard hook that swallows all exceptions")
    Console.Log("d.RemoveGuard(methodBase)  -  removes guard")
    Console.Log("d.Fallback(methodBase, customFinalizer)  -  adds custom finalizer, Exception function(instance, args, result, exception), call with null to remove")
    Console.Log("d.MapArgs(methodBase, mapper)  -  adds void prefix for arg mapping / logging, function(args), call with null to remove")
    Console.Log("d.LogArgs(methodBase)  -  adds prefix that tries to log args, but it uses simple ToString, it's toggle, call again to remove")
    Console.Log("d.AddCustomPrefix(methodBase, prefix)  -  adds normal prefix, bool function(instance, args, result), call with null to remove")
    Console.Log("d.ThrowAt(methodBase, count)  -  makes method throw count times and then detaches itself")
    Console.Log("d.ThrowChanceAt(methodBase, throwProbability)  -  makes method throw to that probability, set probability to 0 to detach")

    Console.Log("d.Errors  -  all errors that happened in this session")
    Console.Log("d.AutoIsolate  -  if set to true debugger with auto add guards to error.TargetSite, it can isolate the issue but will uglify the stack traces")
    Console.Log("d.ReportErrors()  -  prints list of all occured errors to console, same happens on crash")
    Console.Log("d.Crash()  -  detaches all guards, and throws from GameMain.Update, which will crash the game")
    Console.Log("d.EndSpriteBatch()  -  calls GameMain.spriteBatch.End(), call this manually if you get stuck in 'Begin cannot be called again until End has been successfully called.', but detach all throwers first or you'll get 'Cannot call Present when a render target is active.' inside monogame which is fatal")
    Console.Log("--------------- low level stuff that you don't need ---------------")
    Console.Log("d.HookTypes  -  create hooks with new operator, most of them require MethodBase as first arg")
    Console.Log("d.Hooks  -  dict of all hooks by method and type")
    Console.Log("d.HooksByType  -  dict of all hooks by type and method")
    Console.Log("d.HookManager  -  object that keeps track of all attached hooks")
    Console.Log("d.DetachAll(what)  -  = HookManager.DetachAll, accepts either MethodBase or hook type name")
    Console.Log("d.Attach(hook)  -  = HookManager.Attach, attaches a hook")
    Console.Log("d.Detach(hook)  -  = HookManager.Detach, detaches a hook")
    Console.Log("d.Help()  -  print this")
  }
}
