
import React from 'react'
function Input(props) {
  return (
    <div className="relative">
            <props.icon className="absolute left-3 top-3 text-gray-300" size={20} />
            <input
              type={props.type}
              name={props.name}
              placeholder={props.placeholder}
              value={props.value}
              onChange={props.onChange}
              className="w-full pl-10 pr-3 py-2 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
            />
    </div>
  )
}

export default Input