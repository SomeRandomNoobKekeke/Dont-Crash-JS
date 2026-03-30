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


    public static string DoSomething(string a, string b)
    {
      // throw new Exception("bruh");
      return $"{a} - {b}";
    }


    public void Initialize()
    {

    }


    public void OnLoadCompleted() { }
    public void PreInitPatching() { }
    public void Dispose()
    {

    }

  }
}