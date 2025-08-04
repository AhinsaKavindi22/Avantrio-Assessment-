import logo from './logo.svg';
import { useEffect, useReducer } from 'react';
import { gameReducer } from './reducer';
import { intialState } from './initialState';
import { generateCards } from './utils/generateCards';
import { ScoreTimer } from './Components/ScoreTimer';
import { GameBoard } from './Components/GameBoard';

function App() {
  const [state, dispatch] = useReducer(gameReducer, intialState );

  useEffect(() => {
    const cards = generateCards();
    dispatch({ type: 'SET_CARDS', payload: cards });
  }, []);

  useEffect(() => {
    if (state.flippedCards.length === 2) {
      const [firstId] = state.flippedCards;
      const firstCard = state.cards.find(card => card.id === firstId);

      if ( firstCard.type === 'trap') {
        setTimeout(() => {
          dispatch({ type: 'TRAP_CARD' });
        }, 500);
      } else {
        setTimeout(() => {
          dispatch({ type: 'CHECK_MATCH' });
        }, 1000);
      }
    }
  }, [state.flippedCards]);



  useEffect(() => {
    if( !state.gameOver) {
      const timer = setInterval(() => {
        dispatch({ type: 'TICK' });
      }, 1000);

      return () => clearInterval(timer);
    }

  }, [ state.gameOver]);


  const handleCardClick = (card) => {
    if(card.isFlipped || card.isMatched || state.flippedCards.length === 2) return;
    dispatch({ type: 'FLIP_CARD', payload: card.id });
  };

  return (
    <div style={{ textAlign: 'center' , padding: '20rem' }}>
      <h1>Memory Card Game</h1>
      <ScoreTimer 
      score={state.score}
      timeLeft={state.timeLeft}
      mismatches={state.mismatches}/>

      <GameBoard cards= {state.cards} onCardClick={handleCardClick} />
      {state.gameOver && <h2>Game Over!</h2>}

   
    </div>
  );
}

export default App;
