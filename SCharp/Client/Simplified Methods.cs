using System;
using System.Reflection;
using System.Collections.Generic;
using System.Linq;

using Barotrauma;
using HarmonyLib;
using Microsoft.Xna.Framework;
using Microsoft.Xna.Framework.Graphics;

namespace DontCrash
{
  public class SimplifiedMethods
  {
    public static void GameMain_Draw_Simplified()
    {
      try
      {
        GameMain.spriteBatch.Begin(SpriteSortMode.Deferred, null, GUI.SamplerState, null, GameMain.ScissorTestEnable);

        GUI.Draw(Screen.Selected.Cam, GameMain.spriteBatch);

        GameMain.spriteBatch.End();
      }
      catch (Exception e)
      {
        Mod.Warning($"GameMain_Draw_Simplified failed");
        Mod.Warning($"{e.Message}");
      }
    }

    public static void GameMain_Update_Simplified()
    {
      try
      {
        DebugConsole.AddToGUIUpdateList();
        DebugConsole.Update((float)Timing.Step);
        GUI.Update((float)Timing.Step);
      }
      catch (Exception e)
      {
        Mod.Warning($"GameMain_Update_Simplified failed");
        Mod.Warning($"{e.Message}");
      }
    }
  }
}