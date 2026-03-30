using System;
using System.Reflection;
using System.Collections.Generic;
using System.Linq;

using Barotrauma;
using HarmonyLib;
using Microsoft.Xna.Framework;

namespace DontCrash
{

  public class ExceptionWrapper
  {
    public static int MaxExceptionID;
    public Exception Exception;
    public string FullPrint;
    public string ShortPrint => $"[{ID}]x{TimesThrown} {Exception.Message}";
    public int ID;
    public int TimesThrown = 1;
    public ExceptionWrapper(Exception exception)
    {
      ID = MaxExceptionID++;
      Exception = exception;
      FullPrint = $"[{ID}] {exception}";
    }
  }
}