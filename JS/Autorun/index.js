import DontCrash from 'DontCrash.js';

DontCrash.Wrap(
  xHost.typeOf(lib.Barotrauma.GameMain).GetMethod("Update", lib.HarmonyLib.AccessTools.all)
)

DontCrash.Wrap(
  xHost.typeOf(lib.Barotrauma.GameMain).GetMethod("Draw", lib.HarmonyLib.AccessTools.all)
)

JS.Global.DontCrash = DontCrash

function PrintHelp() {

  console.log("Dont Crash help:")
  console.log("Inspect DontCrash object")
  console.log("DontCrash.Errors is a set of occurred errors, inspect them for details")
  console.log("DontCrash.Wrap lets you wrap any MethodBase in try catch, you can use TargetSite from ErrorDetails or find your method in lib.Barotrauma with reflection")
  console.log("DontCrash.Wrappers is array of TryCatchWrappers, you can remove them with DontCrash.Unwrap(wrapper), or DontCrash.RemoveAllWrappers")
  console.log("Also you can DontCrash.Crash() when you're done (not implemented yet)")

  console.log(DontCrash)
}

PrintHelp()

