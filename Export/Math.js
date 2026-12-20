function add(a,b) {
    return a+b;
}

function subtract(a,b){
    return a-b;
}

function multiply(a,b){
    return a*b;
}

function dividequo(a,b){
    if(b==0){
        return `Not Possible`;
    }
    return a/b;
}

function dividerem(a,b){
    if(b==0){
        return `Not Possible`;
    }
    return a%b;
}

module.exports = {add,subtract,dividequo,dividerem,multiply};