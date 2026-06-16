
export const imgDiners = "/images/diners.png"
export const imgMaster = "/images/mastercard.png"
export const imgVisa = "/images/visa.png"

export const checkCard = (card : string) => {

    const dinersRegex = /^(?=(300)|(301)|(302)|(303)|(36)|(38))\d{15}$/
    const masterRegex = /^(?=5(1|2|3|4|5))\d{16}$/
    const visaRegex = /^(?=(4539)|(4556)|(4916)|(4532)|(4929)|(4485)|(4716))\d{16}$/
    if(dinersRegex.test(card)) {
      return imgDiners
    }
    else if(masterRegex.test(card)) {
      return imgMaster
    }
    else if(visaRegex.test(card)) {
      return imgVisa
    }
    else {
      return "" 
    }
}
