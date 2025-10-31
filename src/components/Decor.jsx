import React from 'react';
import styled from "styled-components";
import web1 from '../assets/web1.svg';
import bat from '../assets/bat.svg';
import hat from '../assets/hat.svg';
import drink from '../assets/drink.svg';
import cake from '../assets/cake.svg';
import head from '../assets/head.svg';
import {motion} from "framer-motion";

const Decor = () => {
    return (
        <Background>
            <Img1 src={web1} alt="" animate={{scale: [0, 1], transition: {delay: 0.5}}} />
            <Img3 src={bat} alt="" animate={{scale: [0, 1], transition: {delay: 1}}} />
            <Img4 src={hat} alt="" animate={{scale: [0, 1], transition: {delay: 1.5}}} />
            <Img5 src={drink} alt="" animate={{scale: [0, 1], transition: {delay:2}}} />
            <Img6 src={cake} alt="" animate={{scale: [0, 1], transition: {delay: 2.5}}} />
            <Img7 src={head} alt="" animate={{scale: [0, 1], transition: {delay: 3}}} />
        </Background>
    );
};

const Background = styled.div`
    position: absolute;
    width: 100vw;
    height: 100vh;
`;

const Img1 = styled(motion.img)`
    width: 600px;
    height: 600px;
    position: absolute;
    top: -200px;
    right: -140px;
`;

const Img3 = styled(motion.img)`
    position: absolute;
    width: 200px;
    height: 200px;
    rotate: 20deg;
`;
const Img4 = styled(motion.img)`
    position: absolute;
    bottom: 20px;
    right: 20px;
    width: 100px;
    height: 100px;
    rotate: -20deg;
`;

const Img5 = styled(motion.img)`
    position: absolute;
    bottom: 100px;
    width: 100px;
    height: 100px;
    rotate: 20deg;
`;

const Img6 = styled(motion.img)`
    position: absolute;
    bottom: 120px;
    left: 50%;
    width: 100px;
    height: 100px;
    rotate: 20deg;
`;

const Img7 = styled(motion.img)`
    position: absolute;
    top: 240px;
    right: 20px;
    width: 100px;
    height: 100px;
    rotate: 20deg;
`;

export default Decor;