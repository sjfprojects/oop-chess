//turns and game loop
//capturing stored in Game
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
    let board = [];

    for (i = 0; i < 8; i++) {
        let rows = [];
        for (j = 0; j < 8; j++) {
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

    setup() {
        for (let i = 0; i < 8; i++) {
            for (let j = 0; j < 8; j++) {
                let currentSquare =
                    this.board[this.player == "w" ? i : 7 - i][
                        this.player == "w" ? j : 7 - j
                    ];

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
        }

        //italian
        this.board[4][4].piece = new Pawn("w");
        this.board[3][4].piece = new Pawn("b");
        this.board[5][5].piece = new Knight("w");
        this.board[2][2].piece = new Knight("b");
        this.board[4][2].piece = new Bishop("w");
        this.board[3][2].piece = new Bishop("b");

        //starting position
        {
            this.board[0][0].piece = new Rook("b");
            //this.board[0][1].piece = new Knight("b");
            this.board[0][2].piece = new Bishop("b");
            this.board[0][3].piece = new Queen("b");
            this.board[0][4].piece = new King("b");
            //this.board[0][5].piece = new Bishop("b");
            this.board[0][6].piece = new Knight("b");
            this.board[0][7].piece = new Rook("b");

            this.board[1][0].piece = new Pawn("b");
            this.board[1][1].piece = new Pawn("b");
            this.board[1][2].piece = new Pawn("b");
            this.board[1][3].piece = new Pawn("b");
            //this.board[1][4].piece = new Pawn("b");
            this.board[1][5].piece = new Pawn("b");
            this.board[1][6].piece = new Pawn("b");
            this.board[1][7].piece = new Pawn("b");

            this.board[6][0].piece = new Pawn("w");
            this.board[6][1].piece = new Pawn("w");
            this.board[6][2].piece = new Pawn("w");
            this.board[6][3].piece = new Pawn("w");
            //this.board[6][4].piece = new Pawn("w");
            this.board[6][5].piece = new Pawn("w");
            this.board[6][6].piece = new Pawn("w");
            this.board[6][7].piece = new Pawn("w");

            this.board[7][0].piece = new Rook("w");
            this.board[7][1].piece = new Knight("w");
            this.board[7][2].piece = new Bishop("w");
            this.board[7][3].piece = new Queen("w");
            this.board[7][4].piece = new King("w");
            //this.board[7][5].piece = new Bishop("w");
            //this.board[7][6].piece = new Knight("w");
            this.board[7][7].piece = new Rook("w");
        }
    }

    handleSquareClick(square) {
        if (this.game.currentTurn != this.player) return;

        if (this.selectedPiece != null) {
            const move = this.validMoves.find((move) => move.to === square);

            if (move != null) {
                this.game.makeMove(move);
                return;
            }
        }

        if (square.piece?.colour == this.player) {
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

    render() {
        for (let i = 0; i < 8; i++) {
            for (let j = 0; j < 8; j++) {
                let currentSquare =
                    this.board[this.player == "w" ? i : 7 - i][
                        this.player == "w" ? j : 7 - j
                    ];
                const square = currentSquare.element;

                square.querySelector(".pieces")?.remove();
                if (currentSquare.piece != null) {
                    const icon = document.createElement("img");
                    icon.classList = "pieces";
                    icon.src = `./pieces/${currentSquare.piece.colour}${currentSquare.piece.type}.svg`;

                    square.append(icon);
                    currentSquare.piece.element = icon;
                }
            }
        }
    }
}

function setPlayerColour(colour) {
    playerColour = colour;
    document.getElementById("start-button").disabled = false;
}

class Game {
    constructor() {
        this.player = playerColour;
        this.currentTurn = "w";

        this.board = new Board(this.player, this);
        this.board.setup();
        this.board.render();
    }

    makeMove(move) {
        move.to.piece = move.from.piece;
        move.from.piece = null;

        this.board.deselectPiece();
        this.board.render();

        this.currentTurn = this.currentTurn == "w" ? "b" : "w";
    }
}

function start() {
    document.getElementById("white-button").disabled = true;
    document.getElementById("random-button").disabled = true;
    document.getElementById("black-button").disabled = true;
    document.getElementById("start-button").disabled = true;
    new Game();
}
