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
  public partial class Finalizers
  {
    public static Exception GameServer_Update_Finalizer(ref Exception __exception, float deltaTime)
    {
      if (Mod.GameState == null) return null;
      if (Mod.GameState.ReportMethodState(__exception, ExceptionSource.GameServerUpdate))
      {
        return __exception;
      }
      return null;
    }
  }
}