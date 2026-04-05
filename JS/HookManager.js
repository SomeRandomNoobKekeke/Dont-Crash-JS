import Utils from 'Utils.js';
import Logger from 'Logger.js';
import HookBase from 'Hooks/HookBase.js';

class HookManager {
  Hooks = new Map()

  get HooksByMethod() {
    let result = {}

    for (const hook of this.Hooks.values) {
      if (!(hook.MethodName in result)) { result[hook.MethodName] = [] }

      result[hook.MethodName].push(hook)
    }

    return result
  }


  CreateHookID(hook) {
    return `${Utils.GetMethodName(hook.Method)} ${Utils.TypeOf(hook)}`
  }

  DetachAll() {
    for (const hook of this.Hooks.values) {
      hook.Detach()
    }

    this.Hooks.clear()
  }

  Attach(hook) {
    if (!(hook instanceof HookBase)) {
      Logger.Warning(`it's not a Hook`)
      return
    }

    let id = this.CreateHookID(hook)

    if (this.Hooks.has(id)) {
      Logger.Warning(`${id} already attached`)
      return
    }

    this.Hooks.set(id, hook)
    hook.Attach()
  }

  Detach(hook) {
    if (!(hook instanceof HookBase)) {
      Logger.Warning(`it's not a Hook`)
      return
    }

    let id = this.CreateHookID(hook)

    if (!this.Hooks.has(id)) {
      Logger.Warning(`${id} not attached`)
      return
    }

    this.Hooks.delete(id)
    hook.Detach()
  }
}

export default new HookManager()