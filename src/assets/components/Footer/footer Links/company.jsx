import React from 'react';

const Company = ({companyLink}) => {
    return (
         <li><a className='text-white/50 hover:text-red-400' href={companyLink.path}>{companyLink.name}</a></li>
    );
};

export default Company;