class ApiError extends Error {
  constructor(
    statusCode,
    message = "Something went wrong",
    errors = [],
    stack = ""
  ){
     super(message)
     this.statusCode = statusCode;
     this.data = null;
     this.message = message;
     this.success = false;
     this.errors = errors

     if(stack){
        this.stack = stack
     }else{
      Error.captureStackTrace(this, this.constructor) // this refer to current object
     }
  }
}

export {ApiError}

/*
1. in java, we define & initial varible but here js is dynamic typed so directly initialze varible and js automatically declare it on run time.
2. When an error occurs, Js maintains information about the function calls that led to the error,This information is called a stack trace.
 ex-  suppose you have
     function first() {
        second();
     }
     function second() {
       third();
     }
     function third() {
      throw new Error("Something went wrong");
     }
     first();

    result:
     Error: Something went wrong
     at third()
     at second()
     at first()
    
3. You must manually call super() before using this inside a derived (child) class constructor, JS does not call it automatically if you define your own constructor.
*/