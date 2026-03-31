import TryCatchWrapper from 'TryCatchWrapper.js';
// import ErrorWrapper from 'ErrorWrapper.js';

class DontCrash {
  WrappedMethods = new Map()

  Errors = []

  Wrap(method) {
    // if(method is real && not wrapped yet)
    if (this.WrappedMethods.has(method)) {
      console.log(`${method.ToString()} is already wrapped`)
      return;
    }

    this.WrappedMethods.set(method, new TryCatchWrapper(method))
    this.WrappedMethods.get(method).Attach()
    Console.Log(`${method.ToString()} wrapped`)
  }

  Unwrap(method) {
    if (!this.WrappedMethods.has(method)) {
      console.log(`${method.ToString()} is not wrapped yet`)
      return;
    }

    this.WrappedMethods.get(method).Detach()
    this.WrappedMethods.delete(method)
    Console.Log(`${method.ToString()} unwrapped`)
  }

  ReportError(error) {
    // this.Errors.push(new ErrorWrapper(error))
  }
}


export default new DontCrash()