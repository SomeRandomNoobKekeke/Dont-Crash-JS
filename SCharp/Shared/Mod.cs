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
    public static Mod Instance;
    public static string Name = "Don't Crash";
    public Harmony harmony = new Harmony("dont.crash");
    public bool Debug = false;

    public static GameState GameState = new();

    public partial void Initialize();
    public partial void PatchAll();

    public void OnLoadCompleted() { }
    public void PreInitPatching() { }
    public partial void Dispose();

  }
}