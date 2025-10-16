import { useState } from "react"

export const uselocalstorage = (key,intialValue)=>{

    let storedValue = localStorage.getItem(key)

    let [value,setValue] = useState(storedValue ? JSON.parse(storedValue) : intialValue)

    function dataStored(newValue) {
        setValue(newValue)
        localStorage.setItem(key,JSON.stringify(newValue))
    }

    return [value,dataStored]
}