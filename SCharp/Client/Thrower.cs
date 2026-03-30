using System;
using System.Reflection;
using System.Collections.Generic;
using System.Linq;

using Barotrauma;
using HarmonyLib;
using Microsoft.Xna.Framework;


namespace DontCrash
{
  public class Thrower
  {
    public static Random random = new Random();
    public static bool shouldThrow { get; set; } = false;
    public static float throwChance { get; set; } = 0.0f;
    public static float throwWave { get; set; } = 0.0f;


    public static void GameMain_Update_Prefix_Throw(GameTime gameTime)
    {
      if (shouldThrow)
      {
        shouldThrow = false;
        throw new Exception("lol");
      }

      if (throwChance != 0.0f)
      {
        float next = random.NextSingle();
        if (next < throwChance)
        {
          throw new Exception($"unlucky");
        }
      }

      if (throwWave != 0.0f)
      {
        float next = random.NextSingle();
        float wave = (float)(throwWave * Math.Sin(gameTime.TotalGameTime.TotalSeconds));
        if (next < wave)
        {
          throw new Exception($"unlucky");
        }
      }
    }
    public static void GameMain_Update_Postfix_Throw(GameTime gameTime)
    {
      // if (shouldThrow)
      // {
      //   shouldThrow = false;
      //   throw new Exception("lol");
      // }
    }
  }
}