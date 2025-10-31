import React, {useState} from 'react';
import styled from "styled-components";
import {motion} from "framer-motion";
import pumpkin from '../assets/pumpkin.svg';

const Pumpkin = ({setPumpkinClick}) => {
    const [clicked, setClicked] = useState(false);

    function handlePumpkinClick() {
        setClicked(true);
        setTimeout(() => setPumpkinClick(true), 1000);
    }

    return (
        <>
            <Img
                src={pumpkin}
                alt='Pumpkin'
                whileHover={{scale: 1.2}}
                initial={{scale: 1}}
                animate={ clicked ? {scale: [1.5, 1], rotate: 720, transition: {duration: 0.5}} : {}}
                onClick={handlePumpkinClick}
            >

            </Img>
        </>
    );
};

const Img = styled(motion.img)`
    width: 192px;
    height: 154.5px;
    z-index: 1000;
`;

export default Pumpkin;