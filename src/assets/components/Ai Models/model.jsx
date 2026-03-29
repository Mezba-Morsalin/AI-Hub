import React, { use, useState } from 'react';
import AiModel from './ai-model';
import Cart from './cart';

const Model = ({ models }) => {
    const useData = use(models);
    const [select , setSelect] = useState(true);
    const [selectAi, setSelectAi] = useState([])

    return (
        <section className='w-11/12 lg:w-10/12 mx-auto mt-24'>
            <div className='flex flex-col justify-center items-center space-y-6'>
                <div className='flex gap-3'>
                    <button onClick={() => setSelect(true)} className={`${select ? "btn bg-linear-to-r from-[#f73394] to-red-500 text-white font-bold px-14 py-2 rounded-full" : "bg-gray-200 text-black font-bold px-14 py-2 rounded-full btn"}`}>
                        Models
                    </button>
                    <button onClick={() => setSelect(!true)} className={`${select ? "btn bg-gray-200 text-black font-bold px-14 py-2 rounded-full" : "btn bg-linear-to-r from-[#f73394] to-red-500 text-white font-bold px-14 py-2 rounded-full"}`}>
                        Cart ({selectAi.length})
                    </button>
                </div>

                {select ? <div>
                    <h2 className='text-3xl lg:text-5xl font-bold text-center'>
                    Choose Your AI Model
                </h2>
                <p className='text-black/50 text-center'>One subscription gives you access to all frontier AI models</p>
                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-10'>
                    {
                        useData.map(aiModel => (
                            <AiModel key={aiModel.id} aiModel={aiModel} selectAi ={selectAi} setSelectAi = {setSelectAi}>
                            </AiModel>
                        ))
                    }
                </div>
                </div> : <Cart selectAi ={selectAi} setSelectAi = {setSelectAi}></Cart>}

            </div>
        </section>
    );
};

export default Model;