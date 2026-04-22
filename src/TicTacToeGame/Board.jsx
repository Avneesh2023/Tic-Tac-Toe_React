import React, { useState, useEffect } from 'react'
import Square from './square'

const Board = () => {
    const [state, setState] = useState(Array(9).fill(null));

    const checkWinner = () => {
        const win = [
            [0, 1, 2],
            [3, 4, 5],
            [6, 7, 8],
            [0, 3, 6],
            [1, 4, 7],
            [2, 5, 8],
            [0, 4, 8],
            [2, 4, 6],
        ];
        for (let i = 0; i < win.length; i++) {
            const [a, b, c] = win[i];
            if (state[a] && state[a] === state[b] && state[a] === state[c]) {
                return state[a];
            }
        }
        return null;
    };
    const isWinner = checkWinner();
    const [isXturn, setIsXTurn] = useState(true);
    const handleClick = (index) => {
        if (state[index] !== null) return;
        const copyState = [...state];
        copyState[index] = isXturn ? 'X' : 'O';
        setState(copyState);
        setIsXTurn(!isXturn);
    };
    const handleReset = () => {
        setState(Array(9).fill(null));
        setIsXTurn(true);
    };
    return (
        <div className="board-container">
            {isWinner ? (
                <>
                    <h2>{isWinner} won the game</h2>
                </>
            ) : (
                <>
                    <h2>current player : {isXturn ? 'X' : 'O'}</h2>
                </>
            )}
            <button onClick={handleReset}>Reset</button>
            <div className="board-row">
                <Square onClick={() => handleClick(0)} value={state[0]} />
                <Square onClick={() => handleClick(1)} value={state[1]} />
                <Square onClick={() => handleClick(2)} value={state[2]} />
            </div>
            <div className="board-row">
                <Square onClick={() => handleClick(3)} value={state[3]} />
                <Square onClick={() => handleClick(4)} value={state[4]} />
                <Square onClick={() => handleClick(5)} value={state[5]} />
            </div>
            <div className="board-row">
                <Square onClick={() => handleClick(6)} value={state[6]} />
                <Square onClick={() => handleClick(7)} value={state[7]} />
                <Square onClick={() => handleClick(8)} value={state[8]} />
            </div>
        </div>
    );
};

export default Board;
