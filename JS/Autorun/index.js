import Controller from 'Controller.js';
import * as Strategies from 'Strategies/Exports.js'

Controller.Strategy = new Strategies.DontCrashStrategy()


console.log(JS.Global.Debugger)