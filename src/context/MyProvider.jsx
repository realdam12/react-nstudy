import React,{Children, useState} from 'react'
import { MyContext } from './Mycontext'

export const MyProvider = ({children}) => {
    const [value,setValue]=useState("Hello Context!")
  return (
    <MyContext.Provider value={{value,setValue}}>
        {children}
    </MyContext.Provider>
  )
}

export default MyProvider