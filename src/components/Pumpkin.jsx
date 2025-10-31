import React from 'react';
import styled from "styled-components";
import {motion} from "framer-motion";

const Pumpkin = ({click}) => {

    return (
        <>
            <Img
                whileHover={{scale: 1.2}}
                whileTap={{scale: 1.5, rotate: 180}}
                onClick={click}
            >

            </Img>
        </>
    );
};

const Img = styled(motion.div)`
    width: 100px;
    height: 100px;
    background-color: #BA5624;
    border-radius: 20px;
`;

export default Pumpkin;