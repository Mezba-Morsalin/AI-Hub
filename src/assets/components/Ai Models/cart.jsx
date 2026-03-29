import toast, { Toaster } from "react-hot-toast";
import { IoBagCheckOutline } from "react-icons/io5";
import { MdDeleteForever } from "react-icons/md";

const Cart = ({ selectAi, setSelectAi }) => {
    const total = selectAi.reduce((sum ,num) => sum + num.price, 0)
    const handleSelect = (selected) => {
        const filterSelected = selectAi.filter(filterSelect => filterSelect.title != selected.title)
        setSelectAi(filterSelected);
        toast.success(`${selected.title} has been removed from the cart`);
    }
    const handlePayment = () => {
    if (selectAi.length === 0) {
        toast.error("Please select a card first!");
        return;
    }

    setSelectAi([]);
    toast.success("Payment Successful 🎉");
}
    return (
        <div className='space-y-5'>
            <Toaster></Toaster>
            <h2 className='font-bold text-4xl md:text-5xl text-center my-14'>Your Cart</h2>

            {selectAi.length === 0 ? (
                <div className="text-center">
                    <h2 className="text-2xl font-semibold mb-4">No Active Subscriptions 🤖</h2>
                    <p className="text-gray-600">
                        You haven’t subscribed to any AI Models yet.<br />
                        Explore available plans and unlock powerful AI features.
                    </p>
                </div>
            ) : (
                selectAi.map((selected, index) => (
                    <div key={index} className="bg-gray-200 rounded-2xl p-4 flex flex-col md:flex-row justify-between items-center gap-4 text-center lg:text-left">
                        <img className="w-24" src={selected.image} alt={selected.title} />
                        <div className="flex-1 px-4">
                            <h3 className="font-bold text-2xl">{selected.title}</h3>
                            <p className="text-black/50">{selected.description}</p>
                        </div>
                        <p className={selected.price > 0 ? "font-bold text-xl" : "text-green-500 font-bold text-xl"}>
                            {selected.price > 0 ? `$ ${selected.price}` : `Free`}
                        </p>

                        <button onClick={() => handleSelect(selected)} className="text-red-500 ml-4 cursor-pointer">
                            <MdDeleteForever className="text-3xl" />
                        </button>
                    </div>
                    
                ))
            )}
            <div className=" flex justify-between bg-black text-white p-5 mt-5 rounded-lg text-3xl font-bold">
            <div>Total</div>
            <div>$ {total}</div>
          </div>
            <div className="mt-5 text-center">
                <button onClick={()=> handlePayment()}
            className="btn mt-5 bg-red-500 text-white text-2xl p-4  rounded-full"
          >
            Proceed to Checkout <IoBagCheckOutline className=" text-2xl"></IoBagCheckOutline>
          </button>
            </div>
        </div>
    );
};

export default Cart;