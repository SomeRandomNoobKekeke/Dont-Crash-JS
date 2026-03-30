using System;
using System.Reflection;
using System.Collections.Generic;
using System.Linq;

using Barotrauma;
using HarmonyLib;
using Microsoft.Xna.Framework;

namespace DontCrash
{
  public class ErrorQueue
  {

    private int capacity; public int Capacity
    {
      get => capacity;
      set
      {
        capacity = value;
        LastExceptions = new(Enumerable.Repeat<ExceptionWrapper>(null, capacity));
      }
    }

    public Queue<ExceptionWrapper> LastExceptions = new();
    public int Sum;
    public float Proportion => (float)Sum / (float)Capacity;
    public bool Full => Sum == Capacity;

    public void Enqueue(ExceptionWrapper wrapper)
    {
      if (wrapper != null) Sum++;
      LastExceptions.Enqueue(wrapper);
      ExceptionWrapper last = LastExceptions.Dequeue();
      if (last != null) Sum--;
    }

    public ErrorQueue(int capacity = 100)
    {
      Capacity = capacity;
    }
  }
}