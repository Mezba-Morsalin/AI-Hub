import React from 'react';

const Legal = ({legalLink}) => {
    return (
        <li><a className='text-white/50 hover:text-red-400' href={legalLink.path}>{legalLink.name}</a></li>
    );
};

export default Legal;