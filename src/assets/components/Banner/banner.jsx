import React from 'react';
import { MdArrowRightAlt } from 'react-icons/md';
import { TiTick } from 'react-icons/ti';
import bannerImg from '../../../assets/Images/banner.png'
const Banner = () => {
    return (
        <section className='border-b border-gray-200 mt-24'>
            <div className=' w-11/12 lg:w-9/12 mx-auto'>
                <div className='flex flex-col gap-18 md:flex-row justify-between'>
                    <div className='space-y-5'>
                        <p className='text-red-400 w-50 bg-red-100 border border-red-500 p-3 rounded-full font-bold'>✨ Frontier AI Models</p>
                        <h2 className='text-4xl md:text-5xl font-bold text-red-600'>One Subscription.</h2>
                        <h2 className='text-4xl md:text-5xl font-bold bg-linear-to-r from-red-500 to-yellow-500 bg-clip-text text-transparent'>All the AIs You Need</h2>
                        <p className='text-black/80 leading-7 lg:w-96'>Experience the full spectrum of frontier intelligence — all the most advanced AI models, unified under a single, powerful subscription.</p>
                        <button className='bg-red-600 text-white p-5 text-xl font-bold rounded-2xl flex items-center gap-5 hover:bg-red-500 cursor-pointer'>Get Unlimited Access <MdArrowRightAlt className='text-xl'></MdArrowRightAlt></button>
                        <div className='flex items-center gap-6'>
                            <p className='flex items-center gap-1'><TiTick></TiTick>50+ Frontier Models</p>
                            <p className='flex items-center gap-1'><TiTick></TiTick>No Usage Limits</p>
                            <p className='flex items-center gap-1'><TiTick></TiTick>Cancel Anytime</p>
                        </div>
                    </div>
                    <div>
                        <img className='w-96' src={bannerImg} alt="" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Banner;