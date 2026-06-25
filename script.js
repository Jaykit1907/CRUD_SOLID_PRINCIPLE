class paymentservice {
    constructor(paymentmethod) {
        this.paymentmethod = paymentmethod;
    }

    payment() {
        this.paymentmethod.pay();
    }
}


class cardpayment {
    pay() {
        console.log("this is card payment");
    }
}

class upipayment {
    pay() {
        console.log("this is upipayment");
    }
}

const service = new paymentservice(new upipayment);

service.payment();
