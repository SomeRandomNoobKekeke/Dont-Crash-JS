import HooksEventBase from 'HookEvents/HooksEventBase.js';

export default class HookErrorEvent extends HooksEventBase {
  constructor(hook, jsError) {
    super()
    this.Hook = hook
    this.jsError = jsError
  }
}