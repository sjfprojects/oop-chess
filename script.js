//check
//checkmate, stalemate
//en passant, castling, pawn promotion
/*
all game outcomes:
- win (checkmate)
- loss (checkmate, resign)
- draw (stalemate, repetition, 50 move rule, insufficient material)
*/
//computer

/*
click on piece
 -> valid moves higlighted (isSelected)
 -> click on square
 -> move piece, update piece/board
 -> previous move still highlighted
*/

class Piece {
    colour;

    constructor(pieceColour) {
        this.colour = pieceColour;
        this.isSelected = false;
        this.element = null;
    }
}

class Move {
    constructor(from, to, isCapture = false) {
        this.from = from;
        this.to = to;
        this.isCapture = isCapture;
    }
}

class Rook extends Piece {
    type = "r";
    value = 5;

    getValidMoves(board, row, col) {
        let validMoves = [];

        const offsets = [
            [
                [-1, 0],
                [-2, 0],
                [-3, 0],
                [-4, 0],
                [-5, 0],
                [-6, 0],
                [-7, 0],
            ],
            [
                [0, 1],
                [0, 2],
                [0, 3],
                [0, 4],
                [0, 5],
                [0, 6],
                [0, 7],
            ],
            [
                [0, -1],
                [0, -2],
                [0, -3],
                [0, -4],
                [0, -5],
                [0, -6],
                [0, -7],
            ],
            [
                [1, 0],
                [2, 0],
                [3, 0],
                [4, 0],
                [5, 0],
                [6, 0],
                [7, 0],
            ],
        ];

        offsets.forEach((direction) => {
            for (const [rowOffset, colOffset] of direction) {
                const destinationRow = row + rowOffset;
                const destinationCol = col + colOffset;

                if (
                    destinationRow < 0 ||
                    destinationRow > 7 ||
                    destinationCol < 0 ||
                    destinationCol > 7
                )
                    continue;

                const destination = board[destinationRow][destinationCol];

                if (destination.piece != null) {
                    if (destination.piece.colour == this.colour) {
                        break;
                    } else {
                        validMoves.push(
                            new Move(board[row][col], destination, true),
                        );
                        break;
                    }
                }

                validMoves.push(new Move(board[row][col], destination, false));
            }
        });

        return validMoves;
    }
}

class Knight extends Piece {
    type = "n";
    value = 3;

    getValidMoves(board, row, col) {
        let validMoves = [];

        const offsets = [
            [-2, -1],
            [-2, 1],
            [-1, -2],
            [-1, 2],
            [1, -2],
            [1, 2],
            [2, -1],
            [2, 1],
        ];

        for (const [rowOffset, colOffset] of offsets) {
            const destinationRow = row + rowOffset;
            const destinationCol = col + colOffset;

            if (
                destinationRow < 0 ||
                destinationRow > 7 ||
                destinationCol < 0 ||
                destinationCol > 7
            )
                continue;

            const destination = board[destinationRow][destinationCol];

            if (destination.piece != null) {
                if (destination.piece.colour == this.colour) {
                    continue;
                } else {
                    validMoves.push(
                        new Move(board[row][col], destination, true),
                    );
                    continue;
                }
            }

            validMoves.push(new Move(board[row][col], destination, false));
        }

        return validMoves;
    }
}

class Bishop extends Piece {
    type = "b";
    value = 3;

    getValidMoves(board, row, col) {
        let validMoves = [];

        const offsets = [
            [
                [-1, -1],
                [-2, -2],
                [-3, -3],
                [-4, -4],
                [-5, -5],
                [-6, -6],
                [-7, -7],
            ],
            [
                [-1, 1],
                [-2, 2],
                [-3, 3],
                [-4, 4],
                [-5, 5],
                [-6, 6],
                [-7, 7],
            ],
            [
                [1, -1],
                [2, -2],
                [3, -3],
                [4, -4],
                [5, -5],
                [6, -6],
                [7, -7],
            ],
            [
                [1, 1],
                [2, 2],
                [3, 3],
                [4, 4],
                [5, 5],
                [6, 6],
                [7, 7],
            ],
        ];

        offsets.forEach((direction) => {
            for (const [rowOffset, colOffset] of direction) {
                const destinationRow = row + rowOffset;
                const destinationCol = col + colOffset;

                if (
                    destinationRow < 0 ||
                    destinationRow > 7 ||
                    destinationCol < 0 ||
                    destinationCol > 7
                )
                    continue;

                const destination = board[destinationRow][destinationCol];

                if (destination.piece != null) {
                    if (destination.piece.colour == this.colour) {
                        break;
                    } else {
                        validMoves.push(
                            new Move(board[row][col], destination, true),
                        );
                        break;
                    }
                }

                validMoves.push(new Move(board[row][col], destination, false));
            }
        });

        return validMoves;
    }
}

class Queen extends Piece {
    type = "q";
    value = 9;

    getValidMoves(board, row, col) {
        let validMoves = [];

        const offsets = [
            [
                [-1, 0],
                [-2, 0],
                [-3, 0],
                [-4, 0],
                [-5, 0],
                [-6, 0],
                [-7, 0],
            ],
            [
                [0, 1],
                [0, 2],
                [0, 3],
                [0, 4],
                [0, 5],
                [0, 6],
                [0, 7],
            ],
            [
                [0, -1],
                [0, -2],
                [0, -3],
                [0, -4],
                [0, -5],
                [0, -6],
                [0, -7],
            ],
            [
                [1, 0],
                [2, 0],
                [3, 0],
                [4, 0],
                [5, 0],
                [6, 0],
                [7, 0],
            ],
            [
                [-1, -1],
                [-2, -2],
                [-3, -3],
                [-4, -4],
                [-5, -5],
                [-6, -6],
                [-7, -7],
            ],
            [
                [-1, 1],
                [-2, 2],
                [-3, 3],
                [-4, 4],
                [-5, 5],
                [-6, 6],
                [-7, 7],
            ],
            [
                [1, -1],
                [2, -2],
                [3, -3],
                [4, -4],
                [5, -5],
                [6, -6],
                [7, -7],
            ],
            [
                [1, 1],
                [2, 2],
                [3, 3],
                [4, 4],
                [5, 5],
                [6, 6],
                [7, 7],
            ],
        ];

        offsets.forEach((direction) => {
            for (const [rowOffset, colOffset] of direction) {
                const destinationRow = row + rowOffset;
                const destinationCol = col + colOffset;

                if (
                    destinationRow < 0 ||
                    destinationRow > 7 ||
                    destinationCol < 0 ||
                    destinationCol > 7
                )
                    continue;

                const destination = board[destinationRow][destinationCol];

                if (destination.piece != null) {
                    if (destination.piece.colour == this.colour) {
                        break;
                    } else {
                        validMoves.push(
                            new Move(board[row][col], destination, true),
                        );
                        break;
                    }
                }

                validMoves.push(new Move(board[row][col], destination, false));
            }
        });

        return validMoves;
    }
}

class King extends Piece {
    type = "k";
    value = 0;

    getValidMoves(board, row, col) {
        let validMoves = [];

        const offsets = [
            [-1, -1],
            [-1, 0],
            [-1, 1],
            [0, -1],
            [0, 1],
            [1, -1],
            [1, 0],
            [1, 1],
        ];

        for (const [rowOffset, colOffset] of offsets) {
            const destinationRow = row + rowOffset;
            const destinationCol = col + colOffset;

            if (
                destinationRow < 0 ||
                destinationRow > 7 ||
                destinationCol < 0 ||
                destinationCol > 7
            )
                continue;

            const destination = board[destinationRow][destinationCol];

            if (destination.piece != null) {
                if (destination.piece.colour == this.colour) {
                    continue;
                } else {
                    validMoves.push(
                        new Move(board[row][col], destination, true),
                    );
                    continue;
                }
            }

            validMoves.push(new Move(board[row][col], destination, false));
        }

        return validMoves;
    }
}

class Pawn extends Piece {
    type = "p";
    value = 1;

    getValidMoves(board, row, col) {
        let validMoves = [];

        let offsets = {};
        if (this.colour == "w") {
            offsets = {
                moves: [[-1, 0]],
                captures: [
                    [-1, -1],
                    [-1, 1],
                ],
            };

            if (board[row][col].row == 6 && board[row - 1][col].piece == null) {
                offsets.moves.push([-2, 0]);
            }
        } else {
            offsets = {
                moves: [[1, 0]],
                captures: [
                    [1, -1],
                    [1, 1],
                ],
            };

            if (board[row][col].row == 1 && board[row + 1][col].piece == null) {
                offsets.moves.push([2, 0]);
            }
        }

        for (const [rowOffset, colOffset] of offsets.moves) {
            const destinationRow = row + rowOffset;
            const destinationCol = col + colOffset;

            if (
                destinationRow < 0 ||
                destinationRow > 7 ||
                destinationCol < 0 ||
                destinationCol > 7
            )
                continue;

            const destination = board[destinationRow][destinationCol];

            if (destination.piece != null) {
                continue;
            }

            validMoves.push(new Move(board[row][col], destination, false));
        }

        for (const [rowOffset, colOffset] of offsets.captures) {
            const destinationRow = row + rowOffset;
            const destinationCol = col + colOffset;

            if (
                destinationRow < 0 ||
                destinationRow > 7 ||
                destinationCol < 0 ||
                destinationCol > 7
            )
                continue;

            const destination = board[destinationRow][destinationCol];

            if (
                destination.piece == null ||
                destination.piece.colour == this.colour
            ) {
                continue;
            }

            validMoves.push(new Move(board[row][col], destination, true));
        }

        return validMoves;
    }
}

class Square {
    constructor(row, col) {
        this.row = row;
        this.col = col;
        this.notation = "abcdefgh"[col] + (8 - row);
        this.piece = null;
        this.isLight = (row + col) % 2 === 0;
        this.isSelected = false;
        this.element = document.createElement("div");
    }
}

function createSquares() {
    const board = [];

    for (let i = 0; i < 8; i++) {
        const rows = [];
        for (let j = 0; j < 8; j++) {
            rows.push(new Square(i, j));
        }
        board.push(rows);
    }

    return board;
}

class Board {
    constructor(player, game) {
        this.player = player;
        this.game = game;

        this.container = document.getElementById("board-container");
        this.board = createSquares();

        this.selectedPiece = null;
        this.validMoves = [];
    }

    allSquares() {
        const squaresArray = [];

        for (let i = 0; i < 8; i++) {
            for (let j = 0; j < 8; j++) {
                const currentSquare =
                    this.board[this.player == "w" ? i : 7 - i][
                        this.player == "w" ? j : 7 - j
                    ];

                squaresArray.push(currentSquare);
            }
        }

        return squaresArray;
    }

    getMaterialDifference() {
        let whiteValue = 0;
        let blackValue = 0;

        for (const currentSquare of this.allSquares()) {
            if (currentSquare.piece?.colour == "w") {
                whiteValue += currentSquare.piece.value;
            } else if (currentSquare.piece?.colour == "b") {
                blackValue += currentSquare.piece.value;
            }
        }

        return whiteValue - blackValue;
    }

    setup() {
        for (const currentSquare of this.allSquares()) {
            const square = currentSquare.element;

            square.classList.add(
                "square",
                currentSquare.isLight ? "light-square" : "dark-square",
            );
            this.container.append(square);

            square.addEventListener("click", () => {
                this.handleSquareClick(currentSquare);
            });
        }

        //starting position
        {
            this.board[0][0].piece = new Rook("b");
            this.board[0][1].piece = new Knight("b"); //
            this.board[0][2].piece = new Bishop("b");
            this.board[0][3].piece = new Queen("b");
            this.board[0][4].piece = new King("b");
            this.board[0][5].piece = new Bishop("b"); //
            this.board[0][6].piece = new Knight("b");
            this.board[0][7].piece = new Rook("b");

            this.board[1][0].piece = new Pawn("b");
            this.board[1][1].piece = new Pawn("b");
            this.board[1][2].piece = new Pawn("b");
            this.board[1][3].piece = new Pawn("b");
            this.board[1][4].piece = new Pawn("b"); //
            this.board[1][5].piece = new Pawn("b");
            this.board[1][6].piece = new Pawn("b");
            this.board[1][7].piece = new Pawn("b");

            this.board[6][0].piece = new Pawn("w");
            this.board[6][1].piece = new Pawn("w");
            this.board[6][2].piece = new Pawn("w");
            this.board[6][3].piece = new Pawn("w");
            this.board[6][4].piece = new Pawn("w"); //
            this.board[6][5].piece = new Pawn("w");
            this.board[6][6].piece = new Pawn("w");
            this.board[6][7].piece = new Pawn("w");

            this.board[7][0].piece = new Rook("w");
            this.board[7][1].piece = new Knight("w");
            this.board[7][2].piece = new Bishop("w");
            this.board[7][3].piece = new Queen("w");
            this.board[7][4].piece = new King("w");
            this.board[7][5].piece = new Bishop("w"); //
            this.board[7][6].piece = new Knight("w"); //
            this.board[7][7].piece = new Rook("w");
        }
    }

    handleSquareClick(square) {
        //if (this.game.currentTurn != this.player) return; (actual)

        if (this.selectedPiece != null) {
            const move = this.validMoves.find((move) => move.to === square);

            if (move != null) {
                this.game.makeMove(move);
                return;
            }
        }

        //if (square.piece?.colour == this.player) { (actual)
        if (square.piece?.colour == this.game.currentTurn) {
            this.selectPiece(square);
        } else {
            this.deselectPiece();
        }
    }

    selectPiece(square) {
        this.deselectPiece();

        this.selectedPiece = square.piece;

        this.validMoves = this.selectedPiece.getValidMoves(
            this.board,
            square.row,
            square.col,
        );

        square.element.classList.add("selected-square");
        for (const move of this.validMoves) {
            const circle = document.createElement("div");

            circle.classList.add(move.isCapture ? "capture-circle" : "circle");

            move.to.element.append(circle);
        }
    }

    deselectPiece() {
        if (this.selectedPiece != null) {
            this.selectedPiece.element.parentNode.classList.remove(
                "selected-square",
            );
        }

        this.selectedPiece = null;
        this.validMoves = [];

        document
            .querySelectorAll(".circle, .capture-circle")
            .forEach((c) => c.remove());
    }

    highlightLastMove() {
        document.querySelectorAll(".last-move").forEach((square) => {
            square.classList.remove("last-move");
        });

        if (this.game.lastMove == null) return;

        this.game.lastMove.from.element.classList.add("last-move");
        this.game.lastMove.to.element.classList.add("last-move");
    }

    render() {
        for (const currentSquare of this.allSquares()) {
            const square = currentSquare.element;

            square.querySelector(".pieces")?.remove();
            if (currentSquare.piece != null) {
                const icon = document.createElement("img");
                icon.classList = "pieces";
                icon.src = `./pieces/${currentSquare.piece.colour}${currentSquare.piece.type}.svg`;
                icon.draggable = false;

                square.append(icon);
                currentSquare.piece.element = icon;
            }
        }
    }
}

function setPlayerColour(colour) {
    playerColour = colour;

    const topPlayerColour = document.getElementById("top-player-colour");
    const bottomPlayerColour = document.getElementById("bottom-player-colour");
    if (colour == "w") {
        bottomPlayerColour.innerHTML = "White";
        topPlayerColour.innerHTML = "Black";
    } else {
        bottomPlayerColour.innerHTML = "Black";
        topPlayerColour.innerHTML = "White";
    }

    document.getElementById("start-button").disabled = false;
}

const pieceOrder = {
    q: 0,
    r: 1,
    b: 2,
    n: 3,
    p: 4,
};

class Game {
    constructor() {
        this.player = playerColour;
        this.currentTurn = "w";

        this.topCapturesContainer = document.getElementById(
            "top-captures-container",
        );
        this.bottomCapturesContainer = document.getElementById(
            "bottom-captures-container",
        );

        this.capturedPieces = {
            w: [],
            b: [],
        };

        this.lastMove = null;

        this.board = new Board(this.player, this);
        this.board.setup();
        this.board.render();
    }

    createCapturedIcon(piece) {
        const icon = document.createElement("img");
        icon.classList.add("captured-piece");
        icon.src = `./pieces/${piece.colour}${piece.type}.svg`;
        icon.draggable = false;

        return icon;
    }

    renderCapturedPieces() {
        this.capturedPieces.w.sort((a, b) => {
            return pieceOrder[a.type] - pieceOrder[b.type];
        });

        this.capturedPieces.b.sort((a, b) => {
            return pieceOrder[a.type] - pieceOrder[b.type];
        });

        this.topCapturesContainer.innerHTML = "";
        this.bottomCapturesContainer.innerHTML = "";

        for (const piece of this.capturedPieces.w) {
            const icon = this.createCapturedIcon(piece);

            this.player == "w"
                ? this.bottomCapturesContainer.append(icon)
                : this.topCapturesContainer.append(icon);
        }

        for (const piece of this.capturedPieces.b) {
            const icon = this.createCapturedIcon(piece);

            this.player == "b"
                ? this.bottomCapturesContainer.append(icon)
                : this.topCapturesContainer.append(icon);
        }

        const difference = this.board.getMaterialDifference();

        if (difference != 0) {
            const advantage = document.createElement("p");
            advantage.textContent = "+ " + Math.abs(difference);

            if (difference > 0) {
                (this.player == "w"
                    ? this.bottomCapturesContainer
                    : this.topCapturesContainer
                ).append(advantage);
            } else {
                (this.player == "b"
                    ? this.bottomCapturesContainer
                    : this.topCapturesContainer
                ).append(advantage);
            }
        }
    }

    makeMove(move) {
        const piece = move.from.piece;

        if (move.isCapture) {
            const capturedPiece = move.to.piece;
            this.capturedPieces[this.currentTurn].push(capturedPiece);
        }

        move.to.piece = piece;
        move.from.piece = null;

        this.lastMove = move;

        this.currentTurn = this.currentTurn == "w" ? "b" : "w";

        this.board.deselectPiece();
        this.board.render();
        this.board.highlightLastMove();

        this.renderCapturedPieces();
    }
}

function start() {
    document.getElementById("white-button").disabled = true;
    document.getElementById("random-button").disabled = true;
    document.getElementById("black-button").disabled = true;
    document.getElementById("start-button").disabled = true;
    new Game();
}
