using System;
using System.Reflection;
using System.Collections.Generic;
using System.Linq;

using Barotrauma;
using HarmonyLib;
using Microsoft.Xna.Framework;


namespace DontCrash
{
  /// <summary>
  /// Inspired by https://github.com/evilfactory/LuaCsForBarotrauma/blob/master/Barotrauma/BarotraumaClient/ClientSource/LuaCs/LuaCsLogger.cs
  /// </summary>
  public class ErrorOverlay
  {
    private static GUIFrame overlayFrame;
    private static GUITextBlock textBlock;
    private static double showTimer = 0;

    private static void CreateOverlay(string message)
    {
      overlayFrame = new GUIFrame(new RectTransform(new Vector2(0.4f, 0.03f), null), null, new Color(128, 0, 0, 255))
      {
        CanBeFocused = false
      };

      GUILayoutGroup layout = new GUILayoutGroup(new RectTransform(new Vector2(0.8f, 0.8f), overlayFrame.RectTransform, Anchor.CenterLeft), false, Anchor.Center)
      {

      };

      textBlock = new GUITextBlock(new RectTransform(new Vector2(1f, 0f), layout.RectTransform), message);
      overlayFrame.RectTransform.MinSize = new Point((int)(textBlock.TextSize.X * 1.2), 0);

      layout.Recalculate();
    }

    public static void AddToGUIUpdateList()
    {
      if (overlayFrame != null && Timing.TotalTime <= showTimer)
      {
        overlayFrame.AddToGUIUpdateList();
      }
    }

    public static void ShowMessage(string message, float time = 5f, float duration = 5f)
    {
      if (Timing.TotalTime > showTimer)
      {
        CreateOverlay(message);
      }
      else
      {
        textBlock.Text = message;
      }

      overlayFrame.Flash(Color.Red, duration, true);
      showTimer = Timing.TotalTime + time;
    }
  }
}