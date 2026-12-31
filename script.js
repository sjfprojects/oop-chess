//move history
//resignation

//computer
//game settings
//preferences
//css

let isOpen = false;

const backdrop = document.getElementById("backdrop");
backdrop.addEventListener("click", () => {
    toggleSidebar();
});

function toggleSidebar() {
    isOpen = !isOpen;

    const sidebarOpenIcon = document.getElementById("sidebar-open-icon");
    const sidebarCloseIcon = document.getElementById("sidebar-close-icon");

    const sidebar = document.getElementById("sidebar");

    if (isOpen) {
        sidebarOpenIcon.style.opacity = 0;
        sidebarCloseIcon.style.opacity = 1;

        sidebar.classList.add("open");

        backdrop.classList.add("backdrop-active");
    } else {
        sidebarOpenIcon.style.opacity = 1;
        sidebarOpenIcon.style.stroke = "var(--contrast)";
        sidebarCloseIcon.style.opacity = 0;

        sidebar.classList.remove("open");

        backdrop.classList.remove("backdrop-active");
    }
}

function toggleTheme() {
    const currentTheme = document.documentElement.dataset.theme;
    document.documentElement.dataset.theme =
        currentTheme === "light" ? "dark" : "light";
}

class Piece {
    constructor(pieceColour) {
        this.colour = pieceColour;
        this.isSelected = false;
        this.element = null;
    }
}

class Move {
    constructor(from, to, options = {}) {
        this.from = from;
        this.to = to;

        this.isCapture = options.isCapture ?? false;
        this.isCastling = options.isCastling ?? false;
        this.isDoublePawnPush = options.isDoublePawnPush ?? false;
        this.isEnPassant = options.isEnPassant ?? false;
        this.isPromotion = options.isPromotion ?? false;
        this.promotionPiece = options.promotionPiece ?? null;

        this.isCheck = false;
        this.isCheckmate = false;
    }
}

class Rook extends Piece {
    type = "r";
    initialType = "r";
    value = 5;

    getPossibleMoves(board, row, col) {
        let possibleMoves = [];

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

                if (destination.piece !== null) {
                    if (destination.piece.colour === this.colour) {
                        break;
                    } else {
                        possibleMoves.push(
                            new Move(board[row][col], destination, {
                                isCapture: true,
                            }),
                        );
                        break;
                    }
                }

                possibleMoves.push(new Move(board[row][col], destination));
            }
        });

        return possibleMoves;
    }

    getAttackedSquares(board, row, col) {
        let attackedSquares = [];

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

                if (destination.piece !== null) {
                    if (
                        destination.piece.colour !== this.colour &&
                        destination.piece.type === "k"
                    ) {
                        destination.isAttacked[this.colour] = true;
                        attackedSquares.push(destination);
                        continue;
                    }

                    destination.isAttacked[this.colour] = true;
                    attackedSquares.push(destination);
                    break;
                }

                destination.isAttacked[this.colour] = true;
                attackedSquares.push(destination);
            }
        });

        return attackedSquares;
    }
}

class Knight extends Piece {
    type = "n";
    initialType = "n";
    value = 3;

    getPossibleMoves(board, row, col) {
        let possibleMoves = [];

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

            if (destination.piece !== null) {
                if (destination.piece.colour === this.colour) {
                    continue;
                } else {
                    possibleMoves.push(
                        new Move(board[row][col], destination, {
                            isCapture: true,
                        }),
                    );
                    continue;
                }
            }

            possibleMoves.push(new Move(board[row][col], destination));
        }

        return possibleMoves;
    }

    getAttackedSquares(board, row, col) {
        let attackedSquares = [];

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

            destination.isAttacked[this.colour] = true;
            attackedSquares.push(destination);
        }

        return attackedSquares;
    }
}

class Bishop extends Piece {
    type = "b";
    initialType = "b";
    value = 3;

    getPossibleMoves(board, row, col) {
        let possibleMoves = [];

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

                if (destination.piece !== null) {
                    if (destination.piece.colour === this.colour) {
                        break;
                    } else {
                        possibleMoves.push(
                            new Move(board[row][col], destination, {
                                isCapture: true,
                            }),
                        );
                        break;
                    }
                }

                possibleMoves.push(new Move(board[row][col], destination));
            }
        });

        return possibleMoves;
    }

    getAttackedSquares(board, row, col) {
        let attackedSquares = [];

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

                if (destination.piece !== null) {
                    if (
                        destination.piece.colour !== this.colour &&
                        destination.piece.type === "k"
                    ) {
                        destination.isAttacked[this.colour] = true;
                        attackedSquares.push(destination);
                        continue;
                    }

                    destination.isAttacked[this.colour] = true;
                    attackedSquares.push(destination);
                    break;
                }

                destination.isAttacked[this.colour] = true;
                attackedSquares.push(destination);
            }
        });

        return attackedSquares;
    }
}

class Queen extends Piece {
    type = "q";
    initialType = "q";
    value = 9;

    getPossibleMoves(board, row, col) {
        let possibleMoves = [];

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

                if (destination.piece !== null) {
                    if (destination.piece.colour === this.colour) {
                        break;
                    } else {
                        possibleMoves.push(
                            new Move(board[row][col], destination, {
                                isCapture: true,
                            }),
                        );
                        break;
                    }
                }

                possibleMoves.push(new Move(board[row][col], destination));
            }
        });

        return possibleMoves;
    }

    getAttackedSquares(board, row, col) {
        let attackedSquares = [];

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

                if (destination.piece !== null) {
                    if (
                        destination.piece.colour !== this.colour &&
                        destination.piece.type === "k"
                    ) {
                        destination.isAttacked[this.colour] = true;
                        attackedSquares.push(destination);
                        continue;
                    }

                    destination.isAttacked[this.colour] = true;
                    attackedSquares.push(destination);
                    break;
                }

                destination.isAttacked[this.colour] = true;
                attackedSquares.push(destination);
            }
        });

        return attackedSquares;
    }
}

class King extends Piece {
    type = "k";
    initialType = "k";
    value = 0;

    getPossibleMoves(board, row, col, castlingRights) {
        let possibleMoves = [];

        let offsets = {
            moves: [
                [-1, -1],
                [-1, 0],
                [-1, 1],
                [0, -1],
                [0, 1],
                [1, -1],
                [1, 0],
                [1, 1],
            ],
            castling: [
                [0, -2],
                [0, 2],
            ],
        };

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

            if (destination.piece !== null) {
                if (destination.piece.colour === this.colour) {
                    continue;
                } else {
                    possibleMoves.push(
                        new Move(board[row][col], destination, {
                            isCapture: true,
                        }),
                    );
                    continue;
                }
            }

            possibleMoves.push(new Move(board[row][col], destination));
        }

        for (const [rowOffset, colOffset] of offsets.castling) {
            const destinationRow = row + rowOffset;
            const destinationCol = col + colOffset;

            const destination = board[destinationRow][destinationCol];

            const opponentColour = this.colour === "w" ? "b" : "w";

            if (destinationCol === 2) {
                const right = this.colour === "w" ? "Q" : "q";
                if (!castlingRights[right]) continue;

                const rook = board[row][0].piece;
                if (rook?.type !== "r" || rook.colour !== this.colour) continue;

                if (
                    board[row][1].piece !== null ||
                    board[row][2].piece !== null ||
                    board[row][3].piece !== null
                )
                    continue;

                if (
                    board[row][2].isAttacked[opponentColour] ||
                    board[row][3].isAttacked[opponentColour] ||
                    board[row][4].isAttacked[opponentColour]
                )
                    continue;

                possibleMoves.push(
                    new Move(board[row][col], destination, {
                        isCastling: true,
                    }),
                );
            } else {
                const right = this.colour === "w" ? "K" : "k";
                if (!castlingRights[right]) continue;

                const rook = board[row][7].piece;
                if (rook?.type !== "r" || rook.colour !== this.colour) continue;

                if (
                    board[row][5].piece !== null ||
                    board[row][6].piece !== null
                )
                    continue;

                if (
                    board[row][4].isAttacked[opponentColour] ||
                    board[row][5].isAttacked[opponentColour] ||
                    board[row][6].isAttacked[opponentColour]
                )
                    continue;

                possibleMoves.push(
                    new Move(board[row][col], destination, {
                        isCastling: true,
                    }),
                );
            }
        }

        return possibleMoves;
    }

    getAttackedSquares(board, row, col) {
        let attackedSquares = [];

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

            destination.isAttacked[this.colour] = true;
            attackedSquares.push(destination);
        }

        return attackedSquares;
    }
}

class Pawn extends Piece {
    type = "p";
    initialType = "p";
    value = 1;

    getPossibleMoves(board, row, col, castlingRights, enPassantTarget) {
        let possibleMoves = [];

        let offsets = {};
        if (this.colour === "w") {
            offsets = {
                moves: [[-1, 0]],
                captures: [
                    [-1, -1],
                    [-1, 1],
                ],
            };

            if (
                board[row][col].row === 6 &&
                board[row - 1][col].piece === null
            ) {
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

            if (
                board[row][col].row === 1 &&
                board[row + 1][col].piece === null
            ) {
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

            if (destination.piece !== null) {
                continue;
            }

            if (Math.abs(rowOffset) === 2) {
                possibleMoves.push(
                    new Move(board[row][col], destination, {
                        isDoublePawnPush: true,
                    }),
                );
                continue;
            }

            const isPromotionRow = destinationRow === 7 || destinationRow === 0;

            if (isPromotionRow) {
                possibleMoves.push(
                    new Move(board[row][col], destination, {
                        isPromotion: true,
                        promotionPiece: "q",
                    }),
                    new Move(board[row][col], destination, {
                        isPromotion: true,
                        promotionPiece: "n",
                    }),
                    new Move(board[row][col], destination, {
                        isPromotion: true,
                        promotionPiece: "r",
                    }),
                    new Move(board[row][col], destination, {
                        isPromotion: true,
                        promotionPiece: "b",
                    }),
                );
                continue;
            }

            possibleMoves.push(new Move(board[row][col], destination));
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
                destinationRow === enPassantTarget?.row &&
                destinationCol === enPassantTarget?.col
            ) {
                possibleMoves.push(
                    new Move(board[row][col], destination, {
                        isCapture: true,
                        isEnPassant: true,
                    }),
                );
                continue;
            }

            const isPromotionRow = destinationRow === 7 || destinationRow === 0;

            if (
                destination.piece !== null &&
                destination.piece.colour !== this.colour &&
                isPromotionRow
            ) {
                possibleMoves.push(
                    new Move(board[row][col], destination, {
                        isCapture: true,
                        isPromotion: true,
                        promotionPiece: "q",
                    }),
                    new Move(board[row][col], destination, {
                        isCapture: true,
                        isPromotion: true,
                        promotionPiece: "n",
                    }),
                    new Move(board[row][col], destination, {
                        isCapture: true,
                        isPromotion: true,
                        promotionPiece: "r",
                    }),
                    new Move(board[row][col], destination, {
                        isCapture: true,
                        isPromotion: true,
                        promotionPiece: "b",
                    }),
                );
                continue;
            }

            if (
                destination.piece === null ||
                destination.piece.colour === this.colour
            )
                continue;

            possibleMoves.push(
                new Move(board[row][col], destination, {
                    isCapture: true,
                }),
            );
        }

        return possibleMoves;
    }

    getAttackedSquares(board, row, col) {
        let attackedSquares = [];

        let offsets = [];

        if (this.colour === "w") {
            offsets = [
                [-1, -1],
                [-1, 1],
            ];
        } else {
            offsets = [
                [1, -1],
                [1, 1],
            ];
        }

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

            destination.isAttacked[this.colour] = true;
            attackedSquares.push(destination);
        }

        return attackedSquares;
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
        this.isAttacked = { w: false, b: false };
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

        this.observing = false;

        this.selectedPiece = null;
        this.legalMoves = [];
    }

    allSquares(board = this.board, orientation = this.player) {
        const squaresArray = [];

        for (let i = 0; i < 8; i++) {
            for (let j = 0; j < 8; j++) {
                const currentSquare =
                    board[orientation === "w" ? i : 7 - i][
                        orientation === "w" ? j : 7 - j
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
            if (currentSquare.piece?.colour === "w") {
                whiteValue += currentSquare.piece.value;
            } else if (currentSquare.piece?.colour === "b") {
                blackValue += currentSquare.piece.value;
            }
        }

        return whiteValue - blackValue;
    }

    getAllAttackedSquares(board = this.board) {
        const attackedSquares = { w: [], b: [] };

        for (const currentSquare of this.allSquares(board)) {
            currentSquare.isAttacked = { w: false, b: false };
        }

        for (const currentSquare of this.allSquares(board)) {
            if (currentSquare.piece) {
                currentSquare.piece.getAttackedSquares(
                    board,
                    currentSquare.row,
                    currentSquare.col,
                );
            }
        }

        for (const currentSquare of this.allSquares(board)) {
            if (currentSquare.isAttacked.w)
                attackedSquares.w.push(currentSquare);
            if (currentSquare.isAttacked.b)
                attackedSquares.b.push(currentSquare);
        }

        return attackedSquares;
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

        this.renderCheck();
    }

    handleSquareClick(square) {
        if (this.observing) return;

        //if (this.game.currentTurn !== this.player) return; (actual)

        if (this.selectedPiece !== null) {
            const move = this.legalMoves.find((move) => move.to === square);

            if (move) {
                if (move.isPromotion) {
                    this.renderPromotionMenu(move.to);
                    return;
                }

                this.game.makeMove(move);
                return;
            }
        }

        //if (square.piece?.colour === this.player) { (actual)
        if (square.piece?.colour === this.game.currentTurn) {
            this.selectPiece(square);
        } else {
            this.deselectPiece();
        }
    }

    selectPiece(square) {
        this.deselectPiece();

        this.selectedPiece = square.piece;

        this.legalMoves = this.game.getLegalMoves(this.selectedPiece, square);

        square.element.classList.add("selected-square");

        const renderedCircles = new Set();

        for (const move of this.legalMoves) {
            if (renderedCircles.has(move.to.element)) continue;
            renderedCircles.add(move.to.element);

            const circle = document.createElement("div");

            if (move.isCapture && !move.isEnPassant) {
                circle.classList.add("capture-circle");

                const svg = document.createElementNS(
                    "http://www.w3.org/2000/svg",
                    "svg",
                );

                svg.setAttribute("viewBox", "0 0 100 100");

                const ring = document.createElementNS(
                    "http://www.w3.org/2000/svg",
                    "circle",
                );

                ring.classList.add("capture-ring");

                ring.setAttribute("cx", "50");
                ring.setAttribute("cy", "50");
                ring.setAttribute("r", "46.875");
                ring.setAttribute("fill", "none");
                ring.setAttribute("stroke", "black");
                ring.setAttribute("stroke-width", "12.5");
                ring.setAttribute("opacity", "0.5");

                svg.append(ring);
                circle.append(svg);
            } else {
                circle.classList.add("circle");
            }

            move.to.element.append(circle);
        }
    }

    deselectPiece() {
        if (this.selectedPiece !== null) {
            this.selectedPiece.element.parentNode.classList.remove(
                "selected-square",
            );
        }

        this.selectedPiece = null;
        this.legalMoves = [];

        document.querySelectorAll(".promotion-menu").forEach((c) => c.remove());

        document
            .querySelectorAll(".circle, .capture-circle")
            .forEach((c) => c.remove());
    }

    highlightLastMove() {
        document.querySelectorAll(".last-move").forEach((square) => {
            square.classList.remove("last-move");
        });

        if (this.game.lastMove === null) return;

        this.game.lastMove.from.element.classList.add("last-move");
        this.game.lastMove.to.element.classList.add("last-move");
    }

    createPieceIcon(piece) {
        const icon = document.createElement("img");
        icon.classList.add("pieces");
        icon.src = `./pieces/${piece.colour}${piece.type}.svg`;
        icon.draggable = false;

        return icon;
    }

    render() {
        for (const currentSquare of this.allSquares()) {
            const square = currentSquare.element;

            square.querySelector(".pieces")?.remove();
            if (currentSquare.piece !== null) {
                const icon = this.createPieceIcon(currentSquare.piece);

                square.append(icon);
                currentSquare.piece.element = icon;
            }
        }
    }

    getKingSquare(colour, board = this.board) {
        for (const currentSquare of this.allSquares(board)) {
            if (
                currentSquare.piece?.type === "k" &&
                currentSquare.piece?.colour === colour
            )
                return currentSquare;
        }
    }

    createBoardCopy() {
        return this.board.map((row) =>
            row.map((square) => {
                const copiedSquare = new Square(square.row, square.col);
                copiedSquare.piece = square.piece;
                return copiedSquare;
            }),
        );
    }

    renderCheck() {
        document.querySelectorAll(".in-check").forEach((c) => c.remove());

        for (const currentSquare of this.allSquares()) {
            if (
                currentSquare.piece?.type === "k" &&
                this.game.isInCheck(currentSquare.piece.colour)
            ) {
                const visualCheck = document.createElement("div");
                visualCheck.classList.add("in-check");
                currentSquare.element.append(visualCheck);
            }
        }
    }

    renderPromotionMenu(destination) {
        document
            .querySelectorAll(".promotion-menu")
            .forEach((menu) => menu.remove());

        const menu = document.createElement("div");
        menu.classList.add("promotion-menu");

        const promotionArray = ["q", "n", "r", "b"];

        const promotionMoves = this.legalMoves.filter(
            (move) => move.to === destination && move.isPromotion,
        );

        for (let i = 0; i < 4; i++) {
            const promotionPieceContainer = document.createElement("div");
            promotionPieceContainer.classList.add("promotion-piece-container");

            const promotionOption = promotionArray[i];

            const promotionPieceIcon = document.createElement("img");
            promotionPieceIcon.classList.add("promotion-piece-icon");
            promotionPieceIcon.src = `./pieces/${this.selectedPiece.colour}${promotionOption}.svg`;
            promotionPieceIcon.draggable = false;

            promotionPieceContainer.append(promotionPieceIcon);

            const promotionMove = promotionMoves.find(
                (move) => move.promotionPiece === promotionOption,
            );

            promotionPieceContainer.onclick = () => {
                this.game.makeMove(promotionMove);
            };

            menu.append(promotionPieceContainer);
        }

        const promotionExitContainer = document.createElement("div");
        promotionExitContainer.classList.add("promotion-exit-container");

        const promotionExitIcon = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "svg",
        );

        promotionExitIcon.classList.add("promotion-exit-icon");
        promotionExitIcon.draggable = false;

        promotionExitIcon.setAttribute("viewBox", "0 0 24 24");
        promotionExitIcon.setAttribute("fill", "none");
        promotionExitIcon.setAttribute("stroke", "currentColor");
        promotionExitIcon.setAttribute("stroke-width", "2");
        promotionExitIcon.setAttribute("stroke-linecap", "round");
        promotionExitIcon.setAttribute("stroke-linejoin", "round");

        const path = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "path",
        );

        path.setAttribute("d", "M18 6 6 18 M6 6 18 18");

        promotionExitIcon.append(path);

        promotionExitContainer.append(promotionExitIcon);

        promotionExitContainer.onclick = () => {
            this.deselectPiece();
        };

        menu.append(promotionExitContainer);

        destination.element.append(menu);
    }
}

function setPlayerColour(colour) {
    playerColour = colour;

    const topPlayerColour = document.getElementById("top-player-colour");
    const bottomPlayerColour = document.getElementById("bottom-player-colour");
    if (colour === "w") {
        bottomPlayerColour.innerHTML = "White";
        topPlayerColour.innerHTML = "Black";
    } else {
        bottomPlayerColour.innerHTML = "Black";
        topPlayerColour.innerHTML = "White";
    }

    document.getElementById("start-button").disabled = false;
}

const pieceOrder = {
    p: 0,
    n: 1,
    b: 2,
    r: 3,
    q: 4,
};

class FEN {
    constructor(game) {
        this.game = game;

        this.piecePlacement = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR";
        this.activeColour = "w";
        this.castlingRights = "KQkq";
        this.enPassantTarget = "-";
        this.halfMoveClock = 0;
        this.fullMoveNumber = 1;
    }

    fullString() {
        return [
            this.piecePlacement,
            this.activeColour,
            this.castlingRights,
            this.enPassantTarget,
            this.halfMoveClock,
            this.fullMoveNumber,
        ].join(" ");
    }

    updateFEN() {
        this.piecePlacement = this.updatePiecePlacement();
        this.activeColour = this.game.currentTurn;
        this.castlingRights = this.game.getCastlingRights();
        this.enPassantTarget = this.game.enPassantTarget
            ? this.game.enPassantTarget.notation
            : "-";
        this.halfMoveClock = this.game.halfMoveClock;
        this.fullMoveNumber = this.game.fullMoveNumber;
    }

    updatePiecePlacement() {
        const newPlacement = [];

        let rowCount = 0;
        let emptySquareCount = 0;

        for (const currentSquare of this.game.board.allSquares(
            this.game.board.board,
            "w",
        )) {
            if (currentSquare.piece !== null) {
                if (emptySquareCount !== 0) {
                    newPlacement.push(emptySquareCount.toString());
                }
                emptySquareCount = 0;

                newPlacement.push(
                    currentSquare.piece.colour === "w"
                        ? currentSquare.piece.type.toUpperCase()
                        : currentSquare.piece.type,
                );
            } else {
                emptySquareCount += 1;
            }

            rowCount += 1;
            if (rowCount === 8) {
                rowCount = 0;

                if (emptySquareCount !== 0) {
                    newPlacement.push(emptySquareCount.toString());
                }
                emptySquareCount = 0;

                newPlacement.push("/");
            }
        }

        newPlacement.pop();

        return newPlacement.join("");
    }

    getPositionKey() {
        const enPassant = this.game
            .getAllLegalMoves(this.game.currentTurn)
            .some((move) => move.isEnPassant)
            ? this.enPassantTarget
            : "-";

        return [
            this.piecePlacement,
            this.activeColour,
            this.castlingRights,
            enPassant,
        ].join(" ");
    }
}

class Game {
    constructor() {
        this.player = playerColour;
        this.opponent = this.player === "w" ? "b" : "w";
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

        this.castlingRights = {
            K: true,
            Q: true,
            k: true,
            q: true,
        };

        this.enPassantTarget = null;

        this.lastMove = null;

        this.winner = null;
        this.result = "ongoing";

        this.board = new Board(this.player, this);
        this.board.setup();
        this.board.render();

        this.fen = new FEN(this);
        this.halfMoveClock = 0;
        this.fullMoveNumber = 1;

        this.fen.updateFEN();

        this.positionHistory = [this.fen.getPositionKey()];
    }

    getOpponentTurn() {
        return this.currentTurn === "w" ? "b" : "w";
    }

    createCapturedIcon(piece) {
        const icon = document.createElement("img");
        icon.classList.add("captured-piece");
        icon.src = `./pieces/${piece.colour}${piece.initialType}.svg`;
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

            this.player === "w"
                ? this.bottomCapturesContainer.append(icon)
                : this.topCapturesContainer.append(icon);
        }

        for (const piece of this.capturedPieces.b) {
            const icon = this.createCapturedIcon(piece);

            this.player === "b"
                ? this.bottomCapturesContainer.append(icon)
                : this.topCapturesContainer.append(icon);
        }

        const difference = this.board.getMaterialDifference();

        if (difference !== 0) {
            const advantage = document.createElement("p");
            advantage.textContent = "+ " + Math.abs(difference);

            if (difference > 0) {
                (this.player === "w"
                    ? this.bottomCapturesContainer
                    : this.topCapturesContainer
                ).append(advantage);
            } else {
                (this.player === "b"
                    ? this.bottomCapturesContainer
                    : this.topCapturesContainer
                ).append(advantage);
            }
        }
    }

    isInCheck(colour, board = this.board.board) {
        const kingSquare = this.board.getKingSquare(colour, board);

        const opponentColour = colour === "w" ? "b" : "w";

        const attackedSquares =
            this.board.getAllAttackedSquares(board)[opponentColour];

        return attackedSquares.includes(kingSquare);
    }

    theoreticalMove(move, boardCopy) {
        const piece = boardCopy[move.from.row][move.from.col].piece;

        boardCopy[move.to.row][move.to.col].piece = piece;
        boardCopy[move.from.row][move.from.col].piece = null;

        if (move.isCastling) {
            const row = move.from.row;

            if (move.to.col < move.from.col) {
                boardCopy[row][0].piece = null;
                boardCopy[row][3].piece = new Rook(piece.colour);
            } else {
                boardCopy[row][7].piece = null;
                boardCopy[row][5].piece = new Rook(piece.colour);
            }
        }

        if (move.isEnPassant) {
            boardCopy[move.from.row][this.enPassantTarget.col].piece = null;
        }

        if (move.isPromotion) {
            const promotionClasses = {
                q: Queen,
                n: Knight,
                r: Rook,
                b: Bishop,
            };

            const PieceClass = promotionClasses[move.promotionPiece];

            boardCopy[move.to.row][move.to.col].piece = new PieceClass(
                piece.colour,
            );
        }
    }

    checkMoveLegality(move, colour) {
        const boardCopy = this.board.createBoardCopy();

        this.theoreticalMove(move, boardCopy);

        return !this.isInCheck(colour, boardCopy);
    }

    getLegalMoves(piece, square) {
        const possibleMoves = piece.getPossibleMoves(
            this.board.board,
            square.row,
            square.col,
            this.castlingRights,
            this.enPassantTarget,
        );

        return possibleMoves.filter((move) =>
            this.checkMoveLegality(move, piece.colour),
        );
    }

    getAllLegalMoves(colour) {
        const allLegalMoves = [];

        for (const currentSquare of this.board.allSquares()) {
            if (
                currentSquare.piece === null ||
                currentSquare.piece.colour != colour
            )
                continue;

            const currentLegalMoves = this.getLegalMoves(
                currentSquare.piece,
                currentSquare,
            );

            for (let i = 0; i < currentLegalMoves.length; i++) {
                allLegalMoves.push(currentLegalMoves[i]);
            }
        }

        return allLegalMoves;
    }

    updateCastlingRights(move) {
        const piece = move.from.piece;

        if (piece.type === "k") {
            if (piece.colour === "w") {
                this.castlingRights.K = false;
                this.castlingRights.Q = false;
            } else {
                this.castlingRights.k = false;
                this.castlingRights.q = false;
            }
        }

        if (piece.type === "r") {
            if (move.from.row === 7 && move.from.col === 0)
                this.castlingRights.Q = false;

            if (move.from.row === 7 && move.from.col === 7)
                this.castlingRights.K = false;

            if (move.from.row === 0 && move.from.col === 0)
                this.castlingRights.q = false;

            if (move.from.row === 0 && move.from.col === 7)
                this.castlingRights.k = false;
        }

        if (move.isCapture && move.to.piece?.type === "r") {
            if (move.to.row === 7 && move.to.col === 0)
                this.castlingRights.Q = false;

            if (move.to.row === 7 && move.to.col === 7)
                this.castlingRights.K = false;

            if (move.to.row === 0 && move.to.col === 0)
                this.castlingRights.q = false;

            if (move.to.row === 0 && move.to.col === 7)
                this.castlingRights.k = false;
        }
    }

    getCastlingRights() {
        let rights = "";

        for (const [right, available] of Object.entries(this.castlingRights)) {
            if (available) rights += right;
        }

        return rights || "-";
    }

    getResult() {
        const allLegalMoves = this.getAllLegalMoves(this.currentTurn);

        if (allLegalMoves.length === 0) {
            if (this.isInCheck(this.currentTurn)) {
                return "checkmate";
            }
            return "stalemate";
        }

        if (this.isInsufficientMaterial()) {
            return "insufficient material";
        }

        if (this.isThreefoldRepetition()) {
            return "threefold repetition";
        }

        if (this.halfMoveClock === 100) {
            return "50-move rule";
        }

        return "ongoing";
    }

    getWinner() {
        const gameResult = this.getResult();

        if (gameResult === "ongoing") return null;

        if (gameResult === "checkmate" || this.result === "resignation") {
            return this.getOpponentTurn();
        }

        return null;
    }

    isInsufficientMaterial() {
        const remainingPieces = this.board
            .allSquares()
            .map((square) => square.piece)
            .filter((piece) => piece && piece.type !== "k");

        if (
            remainingPieces.some((piece) =>
                ["q", "r", "p"].includes(piece.type),
            )
        )
            return false;

        const minorPieces = remainingPieces.filter((piece) =>
            ["b", "n"].includes(piece.type),
        );

        if (minorPieces.length <= 1) return true;

        const bishopSquares = this.board
            .allSquares()
            .filter((square) => square.piece?.type === "b");

        if (
            bishopSquares.length === 2 &&
            bishopSquares[0].isLight === bishopSquares[1].isLight
        )
            return true;

        return false;
    }

    isThreefoldRepetition() {
        const currentPosition = this.fen.getPositionKey();

        const repetitions = this.positionHistory.filter(
            (position) => position === currentPosition,
        ).length;

        return repetitions >= 3;
    }

    makeMove(move) {
        const piece = move.from.piece;

        this.updateCastlingRights(move);

        if (move.isCapture) {
            const capturedPiece = move.isEnPassant
                ? this.board.board[move.from.row][this.enPassantTarget.col]
                      .piece
                : move.to.piece;
            this.capturedPieces[this.currentTurn].push(capturedPiece);
        }

        if (move.isCastling) {
            const castlingRow = move.from.row;

            if (move.to.col < move.from.col) {
                this.board.board[castlingRow][0].piece = null;
                this.board.board[castlingRow][3].piece = new Rook(piece.colour);
            } else {
                this.board.board[castlingRow][7].piece = null;
                this.board.board[castlingRow][5].piece = new Rook(piece.colour);
            }
        }

        if (move.isEnPassant) {
            this.board.board[move.from.row][this.enPassantTarget.col].piece =
                null;
        }

        if (move.isDoublePawnPush) {
            this.enPassantTarget =
                this.board.board[
                    this.currentTurn === "w"
                        ? move.from.row - 1
                        : move.from.row + 1
                ][move.from.col];
        } else {
            this.enPassantTarget = null;
        }

        if (piece.type === "p" || move.isCapture) {
            this.halfMoveClock = 0;
        } else {
            this.halfMoveClock += 1;
        }

        if (move.isPromotion) {
            const promotionClasses = {
                q: Queen,
                n: Knight,
                r: Rook,
                b: Bishop,
            };

            const pieceClass = promotionClasses[move.promotionPiece];

            move.to.piece = new pieceClass(piece.colour);
            move.to.piece.initialType = "p";
        } else {
            move.to.piece = piece;
        }

        move.from.piece = null;

        if (this.currentTurn === "b") {
            this.fullMoveNumber += 1;
        }

        this.lastMove = move;

        this.currentTurn = this.getOpponentTurn();

        move.isCheck = this.isInCheck(this.currentTurn);
        this.board.renderCheck();

        this.board.deselectPiece();
        this.board.render();
        this.board.highlightLastMove();

        this.renderCapturedPieces();

        this.fen.updateFEN();
        this.positionHistory.push(this.fen.getPositionKey());

        this.winner = this.getWinner();
        this.result = this.getResult();

        if (this.result !== "ongoing") {
            this.board.observing = true;
        }

        console.log("Winner:", this.winner);
        console.log("Result:", this.result);

        console.log("FEN:", this.fen.fullString());
    }
}

function start() {
    document.getElementById("white-button").disabled = true;
    document.getElementById("random-button").disabled = true;
    document.getElementById("black-button").disabled = true;
    document.getElementById("start-button").disabled = true;
    new Game();
}
