class ResponseBuilder<T> {
  private response = {
    success: true,
    message: "Success",
    data: null as T | null,
    meta: null as object | null
  };

  setMessage(message: string) {
    this.response.message = message;
    return this;
  }

  setData(data: T) {
    this.response.data = data;
    return this;
  }

  setMeta(meta: object) {
    this.response.meta = meta;
    return this;
  }

  build() {
    return this.response;
  }
}

export default ResponseBuilder;