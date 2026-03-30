using System;
using System.Reflection;
using System.Collections.Generic;
using System.Linq;

using Barotrauma;
using HarmonyLib;
using Microsoft.Xna.Framework;
using Barotrauma.Networking;

namespace DontCrash
{
  public partial class Mod : IAssemblyPlugin
  {
    public void PatchFinalizers()
    {
      var patches = Harmony.GetPatchInfo(typeof(GameServer).GetMethod("Update", AccessTools.all));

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
        original: typeof(GameServer).GetMethod("Update", AccessTools.all),
        finalizer: new HarmonyMethod(typeof(Finalizers).GetMethod("GameServer_Update_Finalizer"))
      );

      Log($"<<< Unhandled exception protection enabled >>>", Color.Lime);
    }

    public void UnpatchFinalizers()
    {
      harmony.Unpatch(typeof(GameServer).GetMethod("Update", AccessTools.all), HarmonyPatchType.Finalizer);

      Log($"<<< Unhandled exception protection disabled >>>", Color.Red);
    }
    public partial void PatchAll()
    {
      PatchFinalizers();

      if (Debug)
      {
        harmony.Patch(
          original: typeof(GameServer).GetMethod("Update", AccessTools.all),
          prefix: new HarmonyMethod(typeof(Thrower).GetMethod("GameServer_Update_Prefix_Throw"))
        );
      }
    }

    public partial void Initialize()
    {
      Instance = this;
      PatchAll();
    }

    public partial void Dispose()
    {
      harmony.UnpatchSelf();
      Instance = null;
    }
  }
}