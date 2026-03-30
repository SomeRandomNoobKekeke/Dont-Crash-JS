using System;
using System.Reflection;
using System.Collections.Generic;
using System.Linq;

using Barotrauma;
using HarmonyLib;
using Microsoft.Xna.Framework;


namespace DontCrash
{
  public partial class Finalizers
  {
    public static Exception GameMain_Update_Finalizer(ref Exception __exception, GameTime gameTime)
    {
      if (Mod.GameState == null) return null;
      if (__exception != null) SimplifiedMethods.GameMain_Update_Simplified();
      if (Mod.GameState.ReportMethodState(__exception, ExceptionSource.GameMainUpdate))
      {
        return __exception;
      }
      return null;
    }

    public static Exception GameMain_Draw_Finalizer(ref Exception __exception, GameTime gameTime)
    {
      if (Mod.GameState == null) return null;
      if (__exception != null) SimplifiedMethods.GameMain_Draw_Simplified();
      if (Mod.GameState.ReportMethodState(__exception, ExceptionSource.GameMainDraw))
      {
        return __exception;
      }
      return null;
    }
  }
}