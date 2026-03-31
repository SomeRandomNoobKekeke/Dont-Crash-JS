import DontCrash from 'DontCrash.js';

DontCrash.Wrap(
  xHost.typeOf(lib.Barotrauma.GameMain).GetMethod("Update", lib.HarmonyLib.AccessTools.all)
)

DontCrash.Wrap(
  xHost.typeOf(lib.Barotrauma.GameMain).GetMethod("Draw", lib.HarmonyLib.AccessTools.all)
)

JS.Global.DontCrash = DontCrash

