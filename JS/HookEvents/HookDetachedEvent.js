import HookManagerEvent from './HookManagerEvent.js';

export default class HookDetachedEvent extends HookManagerEvent {
  Hook = undefined

  constructor(hook) {
    super()
    this.Hook = hook
  }
}