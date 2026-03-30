JSHook.Prefixes.Add(
  xHost.typeOf(modlib.DontCrash.Mod).GetMethod("DoSomething"),
  new JSHook.JSPrefix((instance, args, result) => {
    Console.Log(`JSPrefix instance: [${instance}] args: [${args}] result: [${result}]`)
    args[1] = "qwefqwefw"

    Console.Log(JSON.stringify(Object.keys(args)))

    return true;
  })
)

JSHook.Finalizers.Add(
  xHost.typeOf(modlib.DontCrash.Mod).GetMethod("DoSomething"),
  new JSHook.JSFinalizer((instance, args, result, error) => {
    Console.Log(`JSPrefix instance: [${instance}] args: [${args}] result: [${result}] error: [${error}]`)
    return null;
  })
)

Console.Log(modlib.DontCrash.Mod.DoSomething('123', '321'))

