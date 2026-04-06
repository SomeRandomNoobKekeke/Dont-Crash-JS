import Utils from 'Utils.js';
import Logger from 'Logger.js';
import HookBase from 'Hooks/HookBase.js';
import Controller from 'Controller.js';
import { HookAttachedEvent, HookDetachedEvent } from 'HookEvents/Exports.js'
import { Guard } from 'Hooks/Exports.js'

class HookManager {
  Hooks = new Map()

  get HooksByMethod() {
    let result = {}

    for (const hook of this.Hooks.values()) {
      if (!(hook.MethodName in result)) { result[hook.MethodName] = [] }

      result[hook.MethodName].push(hook)
    }

    return result
  }

  get HooksByType() {
    let result = {}

    for (const hook of this.Hooks.values()) {
      let type = Utils.TypeOf(hook)

      if (!(type in result)) { result[type] = [] }

      result[type].push(hook)
    }

    return result
  }

  // GetHook(methodBase, typeName) {
  //   let id = this.CreateHookID2(methodBase, typeName)
  //   console.log(id)
  //   return this.Hooks.get(id)
  // }


  CreateHookID(hook) {
    return this.CreateHookID2(hook.Method, Utils.TypeOf(hook))
  }

  CreateHookID2(methodBase, typeName) {
    return `${Utils.GetMethodFullName(methodBase)} ${typeName}`
  }

  DetachAllGuards() {
    for (const hook of this.Hooks.values()) {
      if (hook instanceof Guard) {
        this.Detach(hook)
      }
    }
  }

  DetachAll() {
    for (const hook of this.Hooks.values()) {
      this.Detach(hook)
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
  }
}

export default new HookManager()