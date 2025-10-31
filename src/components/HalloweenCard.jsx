import React, {useState} from 'react';
import styled from "styled-components";
import Card from "./Card";
import Pumpkin from "./Pumpkin";

const HalloweenCard = () => {

    const [isClicked, setIsClicked] = useState(false);

    function handleClick() {
        setTimeout(() => setIsClicked(true), 1000);
    }

    return (
        <Container>
            {!isClicked ?
                (<Pumpkin click={handleClick}/>) :
                (<Card />)
            }
        </Container>
    );
};

const Container = styled.div`
    position: relative;
    height: 100vh;
    width: 100vw;
    display: flex;
    justify-content: center;
    align-items: center;
    overflow: hidden;
    background: #1a1a1a;
`;


export default HalloweenCard;