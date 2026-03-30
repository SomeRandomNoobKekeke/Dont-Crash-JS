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
  public enum ExceptionSource
  {
    GameServerUpdate
  }


  public partial class GameState
  {
    public ErrorQueue UpdateQueue = new();

    public Dictionary<string, ExceptionWrapper> KnownExceptions = new();

    public void PrintKnownExceptions()
    {
      Mod.Log($"Unhandled exceptions intercepted in this session:");
      foreach (ExceptionWrapper wrapper in KnownExceptions.Values)
      {
        Mod.Log(wrapper.FullPrint);
      }
    }

    /// <summary>
    /// Was there any exceptions?
    /// </summary>
    /// <returns> false - ignore exception, true - rethrow </returns>
    public bool ReportMethodState(Exception exception, ExceptionSource source)
    {
      // very ugly logic, but i too sleepy to untangle it
      bool firstTime = false;
      ExceptionWrapper wrapper;

      if (exception == null)
      {
        wrapper = null;
      }
      else
      {
        wrapper = KnownExceptions.GetValueOrDefault($"{exception}");

        if (wrapper == null)
        {
          firstTime = true;

          wrapper = new ExceptionWrapper(exception);
          KnownExceptions[$"{exception}"] = wrapper;
        }
        else
        {
          wrapper.TimesThrown++;
        }
      }

      if (wrapper != null)
      {
        if (firstTime)
        {
          Mod.Warning(wrapper.FullPrint);
        }
        else
        {
          Mod.Warning(wrapper.ShortPrint);
        }
      }

      if (source == ExceptionSource.GameServerUpdate) UpdateQueue.Enqueue(wrapper);

      CheckHealth();

      return Dead;
    }

  }
}