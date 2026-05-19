import { User } from 'lucide-react';
import { ShoppingBag } from 'lucide-react';

export default function Navbar(){
    return(
        <>
        <nav className='bg-black text-white w-full z-10 fixed slide-down'>
            <div className="max-w-7xl mx-auto">
                <div className="flex items-center justify-between h-16">

                <div className="hidden md:flex items-center gap-9">
                    <a href="#" className="p-4 text-sm">HOME</a>
                    <a href="#" className="p-4 text-sm">ABOUT</a>
                    <a href="#" className="p-4 text-sm">SHOP</a>
                </div>

                <div className="text-4xl text-bold text-white flex-shrink-0 gothic">DRIP</div>

                <div className="hidden md:flex items-center gap-10">
                    <a href="#" className="p-4 text-sm"><User className="inline"/></a>
                    <a href="#" className="p-4 text-sm"><ShoppingBag className="inline"/></a>
                    <a href="#" className="p-4 text-sm">SHOP</a>
                </div>
            </div>
            </div>
        </nav>
        </>
    );
}