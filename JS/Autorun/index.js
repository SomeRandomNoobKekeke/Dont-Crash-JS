import Debugger from 'Debugger.js';


Debugger.CurrentStrategy = new Debugger.Strategies.DontCrashStrategy()

JS.Global.Debugger = Debugger
console.log(Debugger)