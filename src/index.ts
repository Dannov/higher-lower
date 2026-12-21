import { mainGame } from "./higher_lower/game.ts"
import { mainMenu } from "./higher_lower/questions.ts"
//import { text, wallet } from "../money/wallet.ts"

async function main() {
    while (true) {
        let answer: string | undefined = await mainMenu()
        if (answer === "play") {
            mainGame()
        } else if (answer === "add funds") {
            console.log("in mid development, please be patient")
        } else if(answer === "show balance"){
            console.log("in mid development, please be patient")
        } else if (answer === "exit") {
            console.log("game has been closed")
            process.exit(0)
        }
    }
}
