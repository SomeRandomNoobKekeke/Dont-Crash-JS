export default class Utils {
  //TODO add parameter types
  static GetMethodName(methodBase) {
    if (methodBase == null) return ""
    return `${methodBase.DeclaringType?.ToString() ?? ""}.${methodBase.Name}`
  }

  static GetMethodFullName(methodBase) {
    if (methodBase == null) return ""
    return `${methodBase.DeclaringType?.ToString()} ${methodBase.ToString()}`
  }

  static TypeOf(obj) {
    return obj.constructor.name
  }
}