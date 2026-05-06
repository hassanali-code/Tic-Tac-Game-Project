// tic tac game 

let player1 = document.querySelector("#p1");
let player2 = document.querySelector("#p2");

let current_player = "X";
player1.style.color = "green";
console.log("now player 1 turn");

let btn = document.querySelectorAll(".box");

btn.forEach(function (button) {
    button.addEventListener("click", () => {

        if (button.innerHTML !== "") {
            alert("button already clicked");
            return;
        }

        if (current_player == "X") {
            button.innerHTML = `&#10060;`;
            current_player = "O";
            player1.style.color = "black";
            player2.style.color = "green";
        } else {
            button.innerHTML = `&#11093;`;
            player2.style.color = "black";
            player1.style.color = "green";
            current_player = "X";
        }

        checkWinner();
    });
});

const Patterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

function checkWinner() {
    let isDraw = true;

    for (const box of Patterns) {
        let box1 = btn[box[0]].innerHTML;
        let box2 = btn[box[1]].innerHTML;
        let box3 = btn[box[2]].innerHTML;

        if (box1 !== "" && box1 == box2 && box2 == box3) {
            console.log("player win");

            if (player2.style.color == "green") {
                alert("winner is player 1");
            } else if (player1.style.color == "green") {
                alert("winner is player 2");
            }

            resetGame();
            return;
        }
    }

    // 🔥 Draw check
    btn.forEach(function (button) {
        if (button.innerHTML === "") {
            isDraw = false;
        }
    });

    if (isDraw) {
        alert("No one wins");
        resetGame();
    }
}

function resetGame() {
    btn.forEach(function (button) {
        button.innerHTML = "";
    });

    current_player = "X";
    player1.style.color = "green";
    player2.style.color = "black";
}