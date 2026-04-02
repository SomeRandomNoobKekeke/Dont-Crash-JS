import DontCrashPublic from 'DontCrashPublic.js';

DontCrashPublic.Wrap(
  xHost.typeOf(lib.Barotrauma.GameMain).GetMethod("Update", lib.HarmonyLib.AccessTools.all)
)

DontCrashPublic.Wrap(
  xHost.typeOf(lib.Barotrauma.GameMain).GetMethod("Draw", lib.HarmonyLib.AccessTools.all)
)

JS.Global.DontCrash = DontCrashPublic

DontCrashPublic.PrintHelp()
