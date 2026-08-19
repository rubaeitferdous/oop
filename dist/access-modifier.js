"use strict";
/*

balance
pin
phone
history


*/
Object.defineProperty(exports, "__esModule", { value: true });
//acess modifier: public, private, protected
class bkashAccount {
    balance;
    phone;
    pin;
    history = [];
    constructor(phone, balance, pin) {
        this.phone = phone;
        this.balance = balance;
        this.pin = pin;
    }
    getBalance(pin) {
        if (this.pin === pin) {
            return this.balance;
        }
        return `Wrong Pin`;
    }
}
const bkashAcc = new bkashAccount("084238", 5000, 7886);
// console.log(bkashAcc);
// console.log(bkashAcc.balance, bkashAcc.pin, bkashAcc.history);
console.log(bkashAcc.getBalance(7886));
//# sourceMappingURL=access-modifier.js.map