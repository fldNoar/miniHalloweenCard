import React from 'react';
import {motion} from "framer-motion";
import styled from "styled-components";

const Card = () => {
    return (
        <Paper
            initial={{opacity: 0, y: 100}}
            animate={{opacity: 1, y: 0}}
        >

            <Title>Happy Halloween, UAHAHAHAH!</Title>
            <Paragraph>Hello, my dear. I hasten to congratulate you on this wonderful Halloween evening. I want you to have a great time with your friends. Create a witches’ sabbath, fly through the night over all the disagreeable people and bring them troubles. Let them remember this evening for a long time. I love you very much.</Paragraph>
            <Cancel
                whileHover={{scale: 1.1}}
            >Close</Cancel>
        </Paper>
    );
};

const Paper = styled(motion.div)`
    position: relative;
    background-color: #fff;
    max-width: 500px;
    padding: 30px 20px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    font-family: "Creepster", system-ui;
    font-weight: 400;
    font-style: normal;
`;

const Title = styled.h1`
    font-size: 40px;
    margin-bottom: 10px;
`;

const Paragraph = styled.p`
    font-size: 20px;
    line-height: 1.6;
`;

const Cancel = styled(motion.button)`
    padding: 8px 15px;
    font-family: "Creepster", system-ui;
    background: transparent;
    border: 2px solid black;
    border-radius: 15px;
`;

export default Card;