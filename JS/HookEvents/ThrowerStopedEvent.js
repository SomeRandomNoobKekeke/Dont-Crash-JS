import HooksEventBase from 'HookEvents/HooksEventBase.js';

export default class ThrowerStopedEvent extends HooksEventBase {
  Thrower = undefined

  constructor(thrower) {
    super()
    this.Thrower = thrower
  }
}