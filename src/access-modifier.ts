/* 

balance
pin
phone
history


*/

//acess modifier: public, private, protected

class bkashAccount { 
    public balance : number
    private phone: string
    private pin: number
    protected history: any = []

    constructor(phone:string, balance: number, pin: number){
        this.phone = phone
        this.balance = balance
        this.pin = pin
        
    }

    getBalance(pin:number){
        if(this.pin === pin){
            return this.balance
        }
        return `Wrong Pin`;
    }


}

const bkashAcc = new bkashAccount("084238", 5000, 7886);

// console.log(bkashAcc);
// console.log(bkashAcc.balance, bkashAcc.pin, bkashAcc.history);

console.log(bkashAcc.getBalance(7886))
