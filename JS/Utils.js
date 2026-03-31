export default class Utils {
  static GetMethodName(methodBase) {
    return methodBase == null ?
      "" : `${methodBase.DeclaringType?.ToString()}.${methodBase.Name}`
  }
}