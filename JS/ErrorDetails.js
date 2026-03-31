import Utils from 'Utils.js';

export default class ErrorDetails {

  TargetSite = undefined
  TargetSiteName = undefined
  Source = undefined
  StackTrace = undefined
  Message = undefined
  Exception = undefined
  InnerException = undefined

  TargetType = undefined

  Instance = undefined
  Args = undefined

  constructor(error, instance, args) {
    try {
      this.TargetSite = error.TargetSite
      this.Source = error.Source
      this.StackTrace = error.StackTrace
      this.Message = error.Message

      this.Exception = error
      this.InnerException = error.InnerException

      this.TargetSiteName = Utils.GetMethodName(this.TargetSite)

      this.TargetType = this.TargetSite?.DeclaringType
      this.Instance = instance
      this.Args = Object.assign({}, args)
    } catch (e) {
      console.error(e)
    }
  }

  toJSONCompatibleObject() {
    let args = {}
    for (const key in this.Args) {
      if (this.Args[key].ToString !== undefined) {
        args[key] = this.Args[key].ToString()
      } else {
        args[key] = this.Args[key].toString() //TODO how is this even possible?
      }
    }

    return {
      Instance: this.Instance.ToString(),
      Args: args,
      TargetSite: this.TargetSiteName,
      Message: this.Message,
      StackTrace: this.StackTrace,
    };
  }
}