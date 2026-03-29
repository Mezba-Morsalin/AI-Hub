import React from 'react';
import footerImg from '../../Images/logo.png'
import Product from './footer Links/product';
import Company from './footer Links/company';
import Legal from './footer Links/legal';
const productLinks = [
  {
    "id": 1,
    "name": "Models",
    "path": "/models"
  },
  {
    "id": 2,
    "name": "Pricing",
    "path": "/pricing"
  },
  {
    "id": 3,
    "name": "Features",
    "path": "/features"
  },
  {
    "id": 4,
    "name": "API",
    "path": "/api"
  }
]
const companyLinks = [
  {
    "id": 1,
    "name": "About Us",
    "path": "/about"
  },
  {
    "id": 2,
    "name": "Blog",
    "path": "/blog"
  },
  {
    "id": 3,
    "name": "Careers",
    "path": "/careers"
  },
  {
    "id": 4,
    "name": "Contact",
    "path": "/contact"
  }
]
const legalLinks = [
  {
    "id": 1,
    "name": "Privacy Policy",
    "path": "/privacy-policy"
  },
  {
    "id": 2,
    "name": "Terms of Service",
    "path": "/terms"
  },
  {
    "id": 3,
    "name": "Cookie Settings",
    "path": "/cookies"
  }
]
const Footer = () => {
    return (
        <section className='bg-[#09090b] mt-28'>
            <div className='w-10/12 mx-auto space-y-10'>
            <div className='grid md:grid-cols-2 lg:grid-cols-4 gap-12 border-b border-gray-400 py-12'>
                <div className='text-center'>
                    <a className='flex items-center  gap-2.5' href="#">
                        <img className='w-12' src={footerImg} alt="" />
                        <h1 className='font-bold text-2xl text-white'>Ai Hub</h1></a>
                        <p className='text-white/50 lg:text-left leading-8 mt-3'>One subscription. Access to all frontier AI models in a single powerful platform.</p>
                </div>
                <ul className='space-y-3 text-center'>
                    <h4 className='text-red-400 font-bold text-2xl mb-5'>Product</h4>
                    {
                        productLinks.map(productLink => <Product key={productLink.id} productLink = {productLink}></Product>)
                    }
                </ul>
                <ul className='space-y-3 text-center'>
                    <h4 className='text-red-400 font-bold text-2xl mb-5'>Company</h4>
                    {
                        companyLinks.map(companyLink => <Company key={companyLink.id} companyLink = {companyLink}></Company>)
                    }
                </ul>
                <ul className='space-y-3 text-center'>
                    <h4 className='text-red-400 font-bold text-2xl mb-5'>Legal</h4>
                    {
                        legalLinks.map(legalLink => <Legal key={legalLink.id} legalLink = {legalLink}></Legal>)
                    }
                </ul>
            </div>
            <div className='flex flex-col md:flex-row justify-between pb-5'>
                <p className='text-white/50 text-center md:text-left mb-2'>&copy; 2026 AI Hub. All rights reserved.</p>
                <a className='text-white/50 hover:text-red-400  text-center md:text-left' href="#">Made with ❤️ for AI enthusiasts</a>
            </div>
            </div>
        </section>
    );
};

export default Footer;