import React, { useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';

const  AiModel = ({aiModel, selectAi, setSelectAi}) => {
    const [subscribe, setSubscribe] = useState(false);
   const handleSubscribe = () => {
    const isFound = selectAi.find((item) => item.id === aiModel.id);

    if (isFound) {
        toast.error(`${aiModel.title} already in cart!`);
        return;
    } else {
        toast.success(`${aiModel.title} has been added to cart`);
        setSelectAi([...selectAi, aiModel]);
        setSubscribe(true);
    }
};
    return (
        <div className='flex flex-col gap-6 shadow shadow-gray-300 rounded-2xl'>
            <div className='bg-gray-300 p-14 rounded-t-2xl relative '>
                <img className='h-40 mx-auto hover:scale-110 transition-transform duration-300 ease-in-out' src={aiModel.image} alt="" />
                <p className={ aiModel.status === "popular" ? "bg-red-500 text-white p-2 rounded-full w-44 text-center absolute top-3 right-2 font-semibold" : 
                    aiModel.status === "favourite" ? "bg-orange-500 text-white p-2 rounded-full w-44 absolute top-3 right-2 font-semibold text-center"
                    : "bg-yellow-400 text-white p-2 rounded-full w-44 absolute top-3 right-2 font-semibold text-center"}>{aiModel.status === "popular" ? `🔥 ${aiModel.status.toUpperCase()}` 
                    : aiModel.status === "favourite" ? `❤️ ${aiModel.status.toUpperCase()}` : `⭐ ${aiModel.status.toUpperCase()}`}
                </p>
            </div>
            <div className='space-y-3 px-8 pb-8'>
                <h3 className='font-bold text-2xl'>{aiModel.title}</h3>
            <p className='text-black/50 leading-7'>{aiModel.description}</p>
            <p className={aiModel.price > 0 ? 'font-bold text-xl' : 'text-green-500 font-bold text-xl'}>{aiModel.price > 0 ? `$ ${aiModel.price}/ month` : `Free`}</p>
            <button onClick={() => handleSubscribe()}  className={ subscribe ? " w-full p-4 text-xl bg-gray-200 text-black/20 rounded-2xl font-bold" :'bg-red-600 text-white p-4 text-xl font-bold rounded-2xl  hover:bg-red-500 cursor-pointer w-full'}><span className='text-center'>{subscribe ? "Subscribed" : "Subscribe"}</span></button>
            </div>
             <Toaster></Toaster>
        </div>
       
    );
};

export default AiModel;