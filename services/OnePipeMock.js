const crypto = require("crypto");

class OnePipeMock {
  static async initiatePayment(amount, userDetails) {
    // Simulating v2/transact "collect" flow
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          status: "Successful",
          message: "Transaction processed successfully",
          data: {
            request_ref: `OP-${crypto
              .randomBytes(4)
              .toString("hex")
              .toUpperCase()}`,
            provider_response_code: "00",
          },
        });
      }, 800);
    });
  }
}

module.exports = OnePipeMock;
