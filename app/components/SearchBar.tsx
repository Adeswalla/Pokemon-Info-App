"use client";
import React from 'react'

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSearch: () => void;
}

export default function SearchBar({ value, onChange, onSearch }: SearchBarProps) {

  // This function handles the input change and calls the onChange prop

  function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    onChange(e.target.value);
  }

  

  return (
    <div className='flex justfy-center px-110 pt-25'>
        <input 
          className='w-100 h-10 border-2 border-solid border-black rounded-md' 
          type="text" 
          value={value}
          // Any of these can be used below
          // onChange={(e) => onChange(e.target.value)}
          onChange={handleInputChange}
          placeholder='Enter the pokemon name here'/>

        <button 
        className='border-2 border-solid border-black bg-gray-300 rounded-md cursor-pointer' 
          onClick={onSearch} 
          type="submit">
            Click Me
        </button>
    </div>
  )
}