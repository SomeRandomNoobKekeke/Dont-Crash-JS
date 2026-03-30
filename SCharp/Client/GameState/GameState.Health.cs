using System;
using System.Reflection;
using System.Collections.Generic;
using System.Linq;

using Barotrauma;
using HarmonyLib;
using Microsoft.Xna.Framework;

namespace DontCrash
{
  public enum GameHealthStatus
  {
    Ok, Alarming, Critical, Dead
  }
  public partial class GameState
  {
    public static float AlarmingTreshold = 0.5f;
    public static float CriticalTreshold = 0.8f;

    public GameHealthStatus HealthStatus;

    public bool Quarantined;
    public bool Dead;
    public void InitializeQuarantine()
    {
      if (Quarantined) return;

      Quarantined = true;
      DebugConsole.IsOpen = true;
      Mod.Log($"--------------------------------------------------------------");
      Mod.Log($"Game seems to be dead, every frame throws an error");
      Mod.Log($"Are you still in control? Do you know how to fix it?");
      Mod.Log($"Type disable_exception_protection to quit");
      Mod.Log($"--------------------------------------------------------------");
      //TODO revive logic
    }

    public GameHealthStatus DetermineHealth(GameState state)
    {
      if (state.DrawQueue.Full || state.UpdateQueue.Full) return GameHealthStatus.Dead;

      if (
        state.DrawQueue.Proportion > CriticalTreshold ||
        state.UpdateQueue.Proportion > CriticalTreshold
      ) return GameHealthStatus.Critical;

      if (
        state.DrawQueue.Proportion > AlarmingTreshold ||
        state.UpdateQueue.Proportion > AlarmingTreshold
      ) return GameHealthStatus.Alarming;

      return GameHealthStatus.Ok;
    }
    public void CheckHealth()
    {
      HealthStatus = DetermineHealth(this);
      if (HealthStatus != GameHealthStatus.Ok)
      {
        ErrorOverlay.ShowMessage($"Game State: {HealthStatus}");
      }

      if (HealthStatus == GameHealthStatus.Dead)
      {
        InitializeQuarantine();
      }

      if (HealthStatus == GameHealthStatus.Ok)
      {
        Quarantined = false;
      }
    }
  }
}