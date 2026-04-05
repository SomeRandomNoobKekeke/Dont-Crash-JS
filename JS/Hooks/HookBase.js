import Utils from 'Utils.js';

export default class HookBase {
  Method = undefined

  get MethodName() { return Utils.GetMethodName(this.Method) }

  Attach() {
    throw new Error("not implemented")
  }

  Detach() {
    throw new Error("not implemented")
  }

  constructor(method) {
    this.Method = method
  }

  toString() {
    return `[${this.constructor.name} hook]`
  }
}