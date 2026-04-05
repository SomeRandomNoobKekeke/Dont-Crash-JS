import Utils from 'Utils.js';

class Logger {
  Log(msg) {
    Console.Log(msg)
  }

  Warning(msg) {
    Console.Warning(msg)
  }

  RedWarning(msg) {
    Console.Error(msg)
  }

  Error(msg) {
    Console.Error(msg)
    lib.Barotrauma.DebugConsole.IsOpen = true
  }

  OpenConsole() {
    lib.Barotrauma.DebugConsole.IsOpen = true
  }

  AnnoyinPopUp(msg) {
    lib.Barotrauma.GUI.AddMessage(msg, lib.Microsoft.Xna.Framework.Color.Red);
  }
}

export default new Logger()