using System;
using System.Reflection;
using System.Collections.Generic;
using System.Linq;

using Barotrauma;
using HarmonyLib;
using Microsoft.Xna.Framework;


namespace DontCrash
{
  public partial class Mod : IAssemblyPlugin
  {
    public void PatchFinalizers()
    {
      var patches = Harmony.GetPatchInfo(typeof(GameMain).GetMethod("Update", AccessTools.all));

      if (patches != null)
      {
        foreach (var patch in patches.Finalizers)
        {
          if (patch.owner == harmony.Id)
          {
            Log($"Already enabled", Color.Lime);
            return;
          }
        }
      }


      harmony.Patch(
        original: typeof(GameMain).GetMethod("Update", AccessTools.all),
        finalizer: new HarmonyMethod(typeof(Finalizers).GetMethod("GameMain_Update_Finalizer"))
      );

      harmony.Patch(
        original: typeof(GameMain).GetMethod("Draw", AccessTools.all),
        finalizer: new HarmonyMethod(typeof(Finalizers).GetMethod("GameMain_Draw_Finalizer"))
      );

      Log($"<<< Unhandled exception protection enabled >>>", Color.Lime);
    }

    public void UnpatchFinalizers()
    {
      Log($"<<< Unhandled exception protection disabled >>>", Color.Red);
      GameState.PrintKnownExceptions();

      harmony.Unpatch(typeof(GameMain).GetMethod("Update", AccessTools.all), HarmonyPatchType.Finalizer);
      harmony.Unpatch(typeof(GameMain).GetMethod("Draw", AccessTools.all), HarmonyPatchType.Finalizer);
    }
    public partial void PatchAll()
    {
      PatchFinalizers();

      if (Debug)
      {
        harmony.Patch(
        original: typeof(GameMain).GetMethod("Update", AccessTools.all),
        prefix: new HarmonyMethod(typeof(Thrower).GetMethod("GameMain_Update_Prefix_Throw"))
      );

        harmony.Patch(
          original: typeof(GameMain).GetMethod("Update", AccessTools.all),
          postfix: new HarmonyMethod(typeof(Thrower).GetMethod("GameMain_Update_Postfix_Throw"))
        );
      }

      //:BaroDev:
      harmony.Patch(
        original: typeof(LuaCsLogger).GetMethod("AddToGUIUpdateList", AccessTools.all),
        postfix: new HarmonyMethod(typeof(ErrorOverlay).GetMethod("AddToGUIUpdateList"))
      );

      harmony.Patch(
        original: typeof(LuaGame).GetMethod("IsCustomCommandPermitted"),
        postfix: new HarmonyMethod(typeof(Mod).GetMethod("PermitCommands"))
      );
    }
    public partial void Initialize()
    {
      Instance = this;
      AddCommands();
      PatchAll();
    }

    public partial void Dispose()
    {
      harmony.UnpatchSelf();
      RemoveCommands();
      Instance = null;
    }
  }
}