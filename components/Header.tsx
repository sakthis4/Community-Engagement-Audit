
import React from 'react';

const Logo = () => (
    <svg width="100" height="40" viewBox="0 0 150 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-10 w-auto text-gray-700">
        <path d="M75 5L105 45H45L75 5Z" stroke="currentColor" strokeWidth="5" strokeLinejoin="round"/>
        <path d="M60 30L75 5L90 30" stroke="currentColor" strokeWidth="5" strokeLinejoin="round" fill="none"/>
        <path d: "M20 50L75 5" stroke="rgba(107, 114, 128, 0.5)" strokeWidth="3" strokeLinejoin="round"/>
        <path d: "M130 50L75 5" stroke="rgba(107, 114, 128, 0.5)" strokeWidth="3" strokeLinejoin="round"/>
    </svg>
);


const Header: React.FC = () => {
  return (
    <header className="bg-white p-4 border-b border-gray-200">
      <div className="container mx-auto flex items-center space-x-4">
        <Logo />
        <div>
          <h1 className="text-sm font-semibold text-gray-500 tracking-wider">The</h1>
          <h1 className="text-xl font-bold text-gray-800">GrandView</h1>
          <h1 className="text-sm font-semibold text-gray-500 tracking-wider">Group</h1>
        </div>
      </div>
    </header>
  );
};

export default Header;
