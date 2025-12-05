const containsChar = (str, letter) => {
    for (let i = 0; i < str.length; i++) {
        if (str[i] === letter) {
            return true
        }
    }
    return false
}

const reverse = (str) => {
    let newStr = ""
    for (let i = str.length-1;i>=0;i--){
        newStr += str[i]
    }
    return newStr
}

const wordsToRegister = (str) => {
    let newStr = ""
    for (let i = 0;str.length > i;i++){
        if (i%2===0){
            newStr += str[i].toLowerCase()
        } 
        else {
            newStr += str[i].toUpperCase()
        }
    }
    return newStr
}

const sumOfDigitsInString = (str) => {
    let newNum = 0
    for (let i = 0; i < str.length; i++) {
        const char = str[i]
        if (char >= '0' && char <= '9') {
            newNum += parseInt(char, 10)
        }
    }
    return newNum
}

const checkChars = (str, arg1,arg2) => {
    if (!containsChar(str, arg1)) {
        return 'Error';
    }


  let newStr = ""
  for (let i = 0; i < str.length; i++) {
    if (str[i] === arg1){
      newStr += arg2
    } else {
      newStr += str[i]
    }
  }
  return newStr
}