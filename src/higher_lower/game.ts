import { Card,  giveCardSuit , giveCardRank } from "../card/card.ts"
import { questionContinue , questionHigherLower } from "./questions.ts"
//import { text, wallet } from "../money/wallet.ts"

export function mainGame() {
    let cardNow = new Card(giveCardSuit(), giveCardRank())
    while (true) {
        let cardNext = new Card(giveCardSuit(), giveCardRank())
        console.log(cardNow.printCard())
        let answerHigherLower: boolean = questionHigherLower()
        if (answerHigherLower && cardNow.value < cardNext.value) {
            console.log("Nice you guessed correctly!" + "\n" + "card was: ")
            console.log(cardNext.printCard())
        } else if (!answerHigherLower && cardNow.value > cardNext.value) {
            console.log("Nice you guessed correctly!" + "\n" + "card was: ")
            console.log(cardNext.printCard())
        } else if (cardNow.value === cardNext.value) {
            console.log("Tie, game continues" + "\n" + "card was: ")
            cardNext.printCard()
            cardNow = cardNext
            continue
        } else {
            console.log("Sorry your guess was incorrect :c" + "\n" + "card was: ")
            console.log(cardNext.printCard())
        }
        let answerContinue = questionContinue();
        if (answerContinue) {
            cardNow = cardNext
        } else{
            break
        }
    }
}

mainGame()