
const rockContainer = document.querySelector('.rock-container');
const paperContainer = document.querySelector('.paper-container');
const scissorsContainer = document.querySelector('.scissors-container');
const resultContainer = document.getElementById('result-container');
const countContainer = document.getElementById('count');
const resultColor = document.getElementById('result')


let count = 0;
let winCount = 0;
let lossCount = 0;
let tieCount = 0;
let autoPlayInterval = null;

document.addEventListener('keydown', (e) => {
    if(e.key === 'r') rockContainer.click();
    if(e.key === 'p') paperContainer.click();
    if(e.key === 's') scissorsContainer.click();
})

function gameIcon(text) {
    if(text === 'rock'){
        text =  '✊';
    }
    if(text === 'paper'){
        text =  '🖐️';
    }
    if(text === 'scissors'){
        text =  '✌️';
    }
    return text
}

function countDisplay() {
    countContainer.innerHTML = `Moves: ${count}, Wins: ${winCount}, Losses: ${lossCount}, Ties: ${tieCount}`
}

function pickComputerMove() {
    let moves = [gameIcon('rock'), gameIcon('paper'), gameIcon('scissors')];
    let randomIndex = Math.floor(Math.random() * moves.length);
    return moves[randomIndex];
}

// function playerGame(playerMove) {
//     resultContainer.innerHTML = `
//         <p>Waiting for the computer's move...</p>
//     `;

//     setTimeout(() => {
//         const computerMove = pickComputerMove();

//         let result;
//         if(playerMove === computerMove){
//             result =   `It's a Tie`;
//             tieCount ++;
//         }else if(
//             (playerMove === gameIcon('rock') && computerMove === gameIcon('scissors')) ||
//             (playerMove === gameIcon('paper') && computerMove === gameIcon('rock')) || 
//             (playerMove === gameIcon('scissors') && computerMove === gameIcon('paper'))
//         ){
//             result = 'You Win';
//             winCount ++;
//         }
//         else{
//             result = 'You Lose';
//             lossCount ++;
//         }

//         count++
//         countDisplay();

//         resultContainer.innerHTML = `
//             <div>
//                 <h2 id="result">${result}</h2>
//                 <div class='moves'>
//                     <h2>You <span>${playerMove}</span></h2>
//                     <h2><span>${computerMove}</span> Computer</h2>
//                 </div>
//             </div>
//         `
//     }, 3000);
    
// }
function awaitResultMessage() {
    return new Promise((resolve) => {
        resolve(`
            <p>Waiting for the computer's move...</p>
        `);
    })
}
async function playerGame(playerMove) {
    let result1 = await awaitResultMessage();
    resultContainer.innerHTML = result1;

    setTimeout(() => {
        const computerMove = pickComputerMove();

        let result;
        if(playerMove === computerMove){
            result =   `It's a Tie`;
            tieCount ++;
        }else if(
            (playerMove === gameIcon('rock') && computerMove === gameIcon('scissors')) ||
            (playerMove === gameIcon('paper') && computerMove === gameIcon('rock')) || 
            (playerMove === gameIcon('scissors') && computerMove === gameIcon('paper'))
        ){
            result = 'You Win';
            winCount ++;
        }
        else{
            result = 'You Lose';
            lossCount ++;
        }

        count++
        countDisplay();

        resultContainer.innerHTML = `
            <div>
                <h2 id="result">${result}</h2>
                <div class='moves'>
                    <h2>You <span>${playerMove}</span></h2>
                    <h2><span>${computerMove}</span> Computer</h2>
                </div>
            </div>
        `
    }, 500);
    
}

rockContainer.addEventListener('click', () => {
    resultContainer.innerHTML = playerGame(gameIcon('rock'));
})

paperContainer.addEventListener('click', () => {
    resultContainer.innerHTML = playerGame(gameIcon('paper'))
})

scissorsContainer.addEventListener('click', () => {
    resultContainer.innerHTML = playerGame(gameIcon('scissors'))
})





const resetScore = document.getElementById('resetScore');
const autoPlay = document.getElementById('autoPlay');

function autoPlayMoves() {
    const moves = [rockContainer, paperContainer, scissorsContainer];
    moves[Math.floor(Math.random() * moves.length)].click();
}

resetScore.addEventListener('click', () => {
    count = winCount = lossCount = tieCount = 0;
    resultContainer.innerHTML = ``;
    countDisplay();
})

autoPlay.addEventListener('click', () => {
    if (autoPlayInterval) {
        clearInterval(autoPlayInterval);
        autoPlayInterval = null;
        autoPlay.textContent = 'Start AutoPlay';
    } else {
        autoPlayInterval = setInterval(autoPlayMoves, 1000);
        autoPlay.textContent = 'Stop AutoPlay';
    }
});

countDisplay();