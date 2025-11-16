import React from 'react'

function Select(props) {

  return (
    <div className="relative">
            <select 
            name={props.name}
            onChange={props.onChange} 
            value={props.value}
            className="w-full pr-3 py-2 rounded-lg bg-white/20 text-gray-300 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]">
              <option value="">{props.placeholder}</option>
              {props.options.map((option,i)=>(
                <option key={i} value={option.value}>{option.label}</option>
              ))}
            </select>
          </div>
  )
}

export default Select