import Utils from 'Utils.js';

class Logger {
  Log(msg) {
    Console.Log(msg)
  }

  Warning(msg) {
    Console.Warning(msg)
    lib.Barotrauma.DebugConsole.IsOpen = true
  }

  Error(msg) {
    Console.Error(msg)
    lib.Barotrauma.DebugConsole.IsOpen = true
  }
}

export default new Logger()