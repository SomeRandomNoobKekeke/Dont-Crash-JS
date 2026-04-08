import Utils from 'Utils.js';
import Logger from 'Logger.js';
import HookBase from 'Hooks/HookBase.js';
import Controller from 'Controller.js';
import { HookAttachedEvent, HookDetachedEvent } from 'HookEvents/Exports.js'
import * as Hooks from 'Hooks/Exports.js'

class HookManager {
  Hooks = new Map()

  get HooksByMethod() {
    let result = {}

    for (const hook of this.Hooks.values()) {
      if (!(hook.MethodName in result)) { result[hook.MethodName] = {} }

      result[hook.MethodName][Utils.TypeOf(hook)] = hook
    }

    return result
  }

  get HooksByType() {
    let result = {}

    for (const hook of this.Hooks.values()) {
      let type = Utils.TypeOf(hook)

      if (!(type in result)) { result[type] = {} }

      result[type][hook.MethodName] = hook
    }

    return result
  }

  HasHook(methodBase, typeName) {
    return this.GetHook(methodBase, typeName) != null
  }

  GetHook(methodBase, typeName) {
    if (!xHost.isType(lib.System.Reflection.MethodBase, methodBase)) {
      Logger.Warning(`arg1 should be MethodBase`)
      return
    }

    let id = this.CreateHookID2(methodBase, typeName)
    return this.Hooks.get(id)
  }


  CreateHookID(hook) {
    return this.CreateHookID2(hook.Method, Utils.TypeOf(hook))
  }

  CreateHookID2(methodBase, typeName) {
    return `${Utils.GetMethodFullName(methodBase)} ${typeName}`
  }


  DetachAll(what) {
    if (xHost.isType(lib.System.Reflection.MethodBase, what)) {
      this.DetachAllHooksFromMethod(what)
      return
    }

    if (typeof what === 'string') {
      this.DetachAllTypeOfHooks(what)
      return
    }

    Logger.Warning('what should be either a MethodBase or hook type name')
  }

  DetachAllHooksFromMethod(methodBase) {
    for (const hook of this.Hooks.values()) {
      if (hook.Method == methodBase) {
        this.Detach(hook)
      }
    }
  }

  DetachAllTypeOfHooks(type) {
    if (!Object.keys(Hooks).includes(type)) {
      Logger.Warning(`there's not such hook type [${type}], valid types are: ${JSON.stringify(Object.keys(Hooks))}`)
      return
    }

    for (const hook of this.Hooks.values()) {
      if (Utils.TypeOf(hook) == type) {
        this.Detach(hook)
      }
    }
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
    Controller.Process(new HookAttachedEvent(hook))
    return hook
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
    Controller.Process(new HookDetachedEvent(hook))
    return hook
  }
}

export default new HookManager()