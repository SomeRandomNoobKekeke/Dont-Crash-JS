using System;
using System.Collections.Generic;
using System.Linq;
using System.Reflection;
using System.Diagnostics;
using System.IO;

using Barotrauma;
using Microsoft.Xna.Framework;
using HarmonyLib;

namespace DontCrash
{
  public partial class Mod
  {
    public List<DebugConsole.Command> AddedCommands = new List<DebugConsole.Command>();

    public void AddCommands()
    {
      if (Debug)
      {
        AddedCommands.Add(new DebugConsole.Command("throw", "", (string[] args) =>
        {
          Thrower.shouldThrow = true;
        }));

        AddedCommands.Add(new DebugConsole.Command("thrownow", "", (string[] args) =>
        {
          throw new ExecutionEngineException("Die");
        }));

        AddedCommands.Add(new DebugConsole.Command("throw_chance", "", (string[] args) =>
        {
          if (args.Length == 0) return;
          if (float.TryParse(args[0], out float f))
          {
            Thrower.throwChance = f;
          }
        }));

        AddedCommands.Add(new DebugConsole.Command("throw_wave", "", (string[] args) =>
        {
          if (args.Length == 0) return;
          if (float.TryParse(args[0], out float f))
          {
            Thrower.throwWave = f;
          }
        }));
      }

      AddedCommands.Add(new DebugConsole.Command("enable_exception_protection", "", (string[] args) =>
      {
        Mod.Instance?.PatchFinalizers();
      }));

      AddedCommands.Add(new DebugConsole.Command("disable_exception_protection", "", (string[] args) =>
      {
        Mod.Instance?.UnpatchFinalizers();
      }));



      DebugConsole.Commands.InsertRange(0, AddedCommands);
    }

    public void RemoveCommands()
    {
      AddedCommands.ForEach(c => DebugConsole.Commands.Remove(c));
      AddedCommands.Clear();
    }

    public static void PermitCommands(Identifier command, ref bool __result)
    {
      if (Mod.Instance == null) return;
      if (Mod.Instance.AddedCommands.Any(c => c.Names.Contains(command.Value))) __result = true;
    }
  }
}