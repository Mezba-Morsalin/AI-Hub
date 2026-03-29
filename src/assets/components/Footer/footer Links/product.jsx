import React from 'react';

const Product = ({productLink}) => {
    return (
        <li><a className='text-white/50 hover:text-red-400' href={productLink.path}>{productLink.name}</a></li>
    );
};

export default Product;