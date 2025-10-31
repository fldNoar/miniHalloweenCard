import React, {useState} from 'react';
import styled from "styled-components";
import Card from "./Card";
import Pumpkin from "./Pumpkin";
import Decor from "./Decor";

const HalloweenCard = () => {

    const [isClicked, setIsClicked] = useState(false);

    return (
        <Container>
            <Decor />
            {!isClicked ?
                (<Pumpkin setPumpkinClick={setIsClicked}/>) :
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
    background: #301934;
`;


export default HalloweenCard;