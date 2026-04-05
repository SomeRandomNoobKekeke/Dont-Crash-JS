import Utils from 'Utils.js';

export default class ErrorDetails {
  Exception = undefined
  Instance = undefined
  Args = undefined

  get TargetSite() { return this.Exception.TargetSite }
  get TargetSiteName() { return Utils.GetMethodName(this.TargetSite) }
  get TargetType() { return this.TargetSite?.DeclaringType }
  get Source() { return this.Exception.Source }
  get StackTrace() { return this.Exception.StackTrace }
  get Message() { return this.Exception.Message }
  get InnerException() { return this.Exception.InnerException }


  constructor(exception, instance, args) {
    this.Exception = exception
    this.Instance = instance
    this.Args = Object.assign({}, args)
  }
}