import HookManagerEvent from './HookManagerEvent.js';

export default class HookAttachedEvent extends HookManagerEvent {
  Hook = undefined

  constructor(hook) {
    super()
    this.Hook = hook
  }
}