export const gameReducer = (state, action) => {
    switch (action.type) {
        case 'SET_CARDS':
            return {
                ...state,
                cards: action.payload,
            };
        case 'FLIP_CARD':
            if (state.flippedCards.length === 2 || state.flippedCards.includes(action.payload)) return state;
            return {
                ...state,
                flippedCards: [...state.flippedCards, action.payload],
                cards: state.cards.map(card =>
                    card.id === action.payload ? { ...card, isFlipped: true } : card
                ),
            };
        case 'CHECK_MATCH':
            const [firstId, secondId] = state.flippedCards;
            const firstCard = state.cards.find(card => card.id === firstId);
            const secondCard = state.cards.find(card => card.id === secondId);
            if (!firstCard || !secondCard) return state;

            let updatedCards = [...state.cards];
            let matched = [...state.matched];
            let score = state.score;
            let mismatches = state.mismatches;

            const isMatch = (
                firstCard.value === secondCard.value ||
                firstCard.type === 'wildcard' || secondCard.type === 'wildcard'

            );

            if (isMatch) {
                updatedCards = updatedCards.map(card =>
                    card.id === firstId || card.id === secondId ? { ...card, isMatched: true } : card
                );
                matched.push(firstId, secondId);
                score += 100;
            }
            else {
                mismatches += 1;
                score -= 20;
                updatedCards = updatedCards.map(card =>
                    card.id === firstId || card.id === secondId ? { ...card, isFlipped: false } : card
                );
            }

            return {
                ...state,
                cards: updatedCards,
                matched,
                score,
                mismatches,
                flippedCards: [],
            };

        case 'TYPE_CARD':
            return {
                ...state,
                cards: state.cards.map(card =>
                    card.isMatched ? { ...card, isFlipped: false, isMatched: false } : card
                ),
                matched: [],
            };

        case 'TICK':
            return {
                ...state,
                timeLeft: state.timeLeft - 1,
                gameOver: state.timeLeft <= 1,
            };

        default:
            return state;
    }
}
