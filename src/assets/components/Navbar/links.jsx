import React from 'react';

const Links = ({navLink}) => {
    return (
        <li><a className='btn hover:bg-red-500 hover:text-white' href={navLink.url}>{navLink.name}</a></li>
    );
};

export default Links;