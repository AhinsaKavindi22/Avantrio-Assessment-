export const generateCards = () => {
    const logos = ['js', 'python', 'java', 'csharp', 'ruby', 'php', 'go', 'swift'];
    let cards = [];

    logos.forEach((logo, index) => {
        cards.push(
            {
                id: index * 2,
                value: logo,
                type: 'regular',
                isFlipped: false,
                isMatched: false,
            },
            {
                id: index * 2 + 1,
                value: logo,
                type: 'regular',
                isFlipped: false,
                isMatched: false,
            }
        ); // Duplicate for matching pairs
    }
    );

    cards.push(
        {
            id: 100,
            value: 'wildcard',
            type: 'wild',
            isFlipped: false,
            isMatched: false,
        },
       
    );

    cards.push(
        {
            id: 101,
            value: 'trap',
            type: 'trap',
            isFlipped: false,
            isMatched: false,
        }
    );

    return cards.sort(() => 0.5 - Math.random()); // Shuffle cards
}