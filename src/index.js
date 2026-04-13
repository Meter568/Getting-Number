function gettingNumber(number) {
    if(number === 1) {
        return '1';
    };
    if(number % 3 === 0) {
        const multResult = gettingNumber(number / 3);
        if(multResult !== null) {
            return `(${multResult} * 3)`;
        };
    };
    if(number >= 6) {
        const addResult = gettingNumber(number - 5);
        if(addResult !== null) {
            return `(${addResult} + 5)`;
        };
    };
    return null;
};

const result = gettingNumber(13);
console.log(result);