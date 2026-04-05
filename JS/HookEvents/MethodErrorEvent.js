import HooksEventBase from 'HookEvents/HooksEventBase.js';

export default class MethodErrorEvent extends HooksEventBase {
  Method = undefined
  Hook = undefined
  ErrorDetails = undefined

  constructor(method, hook, errorDetails) {
    super()
    this.Method = method
    this.Hook = hook
    this.ErrorDetails = errorDetails
  }
}