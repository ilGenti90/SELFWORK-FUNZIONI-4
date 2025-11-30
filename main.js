function stringapalindroma(str) {
    str = str.replace(/\W/g, "");

    let strReverse = str.split("").reverse().join("");
    if (str === strReverse) {
        return true;
    } else {
        return false;
    }

}


console.log(stringapalindroma(`ecco delle belle bocce`)); // false
console.log(stringapalindroma(`ecco delle belle docce`)); // true
console.log(stringapalindroma(`angolo bar a bologna`)); // true
console.log(stringapalindroma(`i topi non avevano nipoti`)); // true
console.log(stringapalindroma(`o mordo tua nuora o aro un autodromo`)); // true
console.log(stringapalindroma(`ami Roma`)); // false

