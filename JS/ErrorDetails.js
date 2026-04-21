import Utils from 'Utils.js';

export default class ErrorDetails {
  Exception = undefined
  Instance = undefined
  Args = undefined
  StackTrace = undefined

  TargetSiteName = undefined
  Message = undefined

  get TargetSite() { return this.Exception.TargetSite }
  get TargetType() { return this.TargetSite?.DeclaringType }
  get Source() { return this.Exception.Source }
  // get StackTrace() { return new lib.System.Diagnostics.StackTrace(this.Exception, true) } // it's truncated for some reason
  get StackTraceString() { return this.Exception.StackTrace }
  get InnerException() { return this.Exception.InnerException }


  constructor(exception, instance, args) {
    this.Exception = exception
    this.Instance = instance
    this.Args = Object.assign({}, args)
    this.StackTrace = AudioParam.Utils.GetStackTrace()



    this.TargetSiteName = Utils.GetMethodFullName(this.TargetSite)
    this.Message = this.Exception.Message
  }
}