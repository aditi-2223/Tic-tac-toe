let boxes =  document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turn_O =  true; //if it is the turn of player O, it will print O else X
let tieMsg = document.querySelector("#tie");
let count = 0; //counter to keep the number of times the boxes were clicked
let gameOver = false; //boolean to check if its a tie or not

const winPatterns = [
    [0,1,2], 
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,4,6],
    [2,5,8],
    [3,4,5],
    [6,7,8],
];

/* this is foreach loop that goes through all boxes and add event listeners to it.
to check whose turn it is and what to print, we will use - if
i.e. - if the turn of O is true, it will print O and then set it to false so it doesn't become true again
and if the turn of O is false, will print X and then set it to true. */
boxes.forEach((box) => {
    box.addEventListener("click", () => {
        // console.log("Box was clicked.");
        count++;
        if(turn_O === true) //player O turn
        {
            box.innerText = "O";
            turn_O =  false;
        }else{ //player X turn
            box.innerText = "X";
            turn_O = true;
        }
        box.disabled = true; //this is to make sure, all the buttons are pressed only once. 

        checkWinner();
        if(count === 9 && gameOver === false)
        {
            tieMsg.classList.remove("hide2");
            gameOver = true;
        }
    });
});

const checkWinner = () => {
    for(let pattern of winPatterns)
    {
        // console.log(pattern[0], pattern[1], pattern[2]); //this checks the index of the pattern, 
        // as what position is box 1 on of pattern at index 0 
        // console.log(boxes[pattern[0]].innerText, //innertext shows what letter is written at that particular position
            // boxes[pattern[1]].innerText, 
            // boxes[pattern[2]].innerText); //this checks what element/box is present at what position, 
        //this says go to first position inside boxes, then go to second postion and so on

        let posVal1 = boxes[pattern[0]].innerText;
        let posVal2 = boxes[pattern[1]].innerText;
        let posVal3 = boxes[pattern[2]].innerText;

        if(posVal1 != "" && posVal2 != "" && posVal3 != "") //this ensures there's always an element in the next box and it's not empty
        {
            if(posVal1 === posVal2 && posVal2 === posVal3) //winning condition, all the positions are equal
            {
                console.log("WINNER", posVal1);
                showWinner(posVal1);
            }
        }

    }
};

//function to show the winner msg 
const showWinner = (WINNER) => {
    msg.innerText = `Congratulations! the winner is ${WINNER}.`;
    msgContainer.classList.remove("hide");
    disableBoxes();
    gameOver = true;
};

//function to disable the buttons after we found winner 
const disableBoxes = () => {
    for(let box of boxes)
    {
        box.disabled = true;
    }
};

//function to enable the buttons for a new game
const enableBoxes = () => {
    for(let box of boxes)
    {
        box.disabled = false;
        box.innerText = "";
    }
};

//function to reset the game completely
const resetGame = () => {
    turn_O = true;
    enableBoxes();
    msgContainer.classList.add("hide");
    tieMsg.classList.add("hide2");
    count = 0;
    gameOver =  false;
};

//eventlistener to start new game
newBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);