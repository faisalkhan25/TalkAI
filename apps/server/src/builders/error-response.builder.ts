class ErrorBuilder {
  private response = {
    success: false,
    message: "Internal server error",
    code: "INTERNAL_SERVER_ERROR",
    data: null,
    errors: null as unknown[] | null
  };

  setMessage(message: string) {
    this.response.message = message;
    return this;
  }

  setCode(code: string) {
    this.response.code = code;
    return this;
  }

  setErrors(errors: unknown[] | null) {
    this.response.errors = errors;
    return this;
  }

  build() {
    return this.response;
  }
}

export default ErrorBuilder;