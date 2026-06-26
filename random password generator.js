let passLength = 12
let lowercaseChars = "abcdefghijklmnopqrstuvwxyz"
let uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
let symbolChars = "!@$&()"
let numberChars = "0123456789"
function passwordGenerator(length, lowercases, uppercases, symbols, numbers) {
    let allowedChars = ""
    let includeLowercase = true
    let includeUppercase = true
    let includeSymbols = true
    let includeNumbers = true
    let password = ""
    if (includeLowercase) {
        allowedChars += lowercases
    }
    if (includeUppercase) {
        allowedChars += uppercases
    }
    if (includeSymbols) {
        allowedChars += symbols
    }
    if (includeNumbers) {
        allowedChars += numbers
    }
    for (let i = 0; i < passLength; i++) {
        let randomIndex = Math.floor(Math.random() * allowedChars.length)
        password += allowedChars[randomIndex]
    }
    let ggz = allowedChars.indexOf("(")
    console.log(ggz)
    return password
}
let generatedPassword = passwordGenerator(passLength, lowercaseChars, uppercaseChars, symbolChars, numberChars)
/* console.log(generatedPassword) */

allowedChars = "abcdefghijklmnopqrstuvwxyz" + "ABCDEFGHIJKLMNOPQRSTUVWXYZ" + "!@$&()" + "0123456789"