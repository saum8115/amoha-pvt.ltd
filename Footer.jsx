import React from 'react';
export default function Footer(){
return (
<footer className="bg-slate-200 text-sm py-6 mt-2">
<div className="max-w-6xl mx-auto px-4 text-center">
{new Date().getFullYear()} © copyright <p className='font-semibold'> Amoha Automotives Pvt.Ltd.</p> All Rights Reserved
</div>
</footer>
);
}