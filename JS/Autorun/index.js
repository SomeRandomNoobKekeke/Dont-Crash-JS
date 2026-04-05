import PublicInterface from 'PublicInterface.js';


PublicInterface.CurrentStrategy = new PublicInterface.Strategies.DontCrashStrategy()

JS.Global.Debugger = PublicInterface
console.log(PublicInterface)