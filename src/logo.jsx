import React from 'react';
import logo from './ideas/logo3.png';
export default function Logo() {
    return (
        <div className="flex items-center">
            <img
                src= {logo}
                alt="Website Logo"
                className="h-10 w-auto rounded-full"
            />

        </div>
    );
}