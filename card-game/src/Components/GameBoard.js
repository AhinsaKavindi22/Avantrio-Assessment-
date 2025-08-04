import React from "react";
import styled from "styled-components";
import { Card } from "./Card";

const Grid = styled.div`
    display: grid;
    grid-template-columns: repeat(4, 90px);
    gap: 10px;
    justify-content: center;
`;

export const GameBoard = ({ cards, onCardClick }) => (
    <Grid>
        {cards.map(card => (
            <Card key={card.id} card={card} onClick={() => onCardClick(card)} />
        ))}
    </Grid>
);

