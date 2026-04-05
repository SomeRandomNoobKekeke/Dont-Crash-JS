import HooksEventBase from 'HookEvents/HooksEventBase.js';

export default class GuardBreakEvent extends HooksEventBase {
  constructor(guard, errorDetails) {
    super()
    this.Guard = guard
    this.ErrorDetails = errorDetails
  }
}