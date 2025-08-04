import React from 'react';
import styled from 'styled-components';

const CardWrapper = styled.div`
    width: 80px;
    height: 100px;  
    cursor: pointer;
    perspective: 1000px;
`;

const CardInner = styled.div`
    trasition: transform 0.6s;
    transform-style: preserve-3d;
    transform: ${({flipped}) => (flipped ? 'rotateY(180deg)' : 'none')};
`;

const Face = styled.div`
    position: absolute;
    width: 100%;
    height: 100%;
    backface-visibility: hidden;
`;

const Front = styled(Face)`
    background : #f8f8f8;   
`;

const Back = styled(Face)`
    background: #444;    
    transform: rotateY(180deg);
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
`;

export const Card = ({ card, onClick }) => {
    <CardWrapper onClick= {onClick}>
        <CardInner flipped={card.isFlipped || card.isMatched}>
            <Front/>
            <Back>
                {card.type === 'wildcard' ? '*' : card.type === 'trap' ? '0' : card.value}
            </Back>
        </CardInner>
    </CardWrapper>
}