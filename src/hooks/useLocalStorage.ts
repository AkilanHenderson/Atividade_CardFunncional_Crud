import { useEffect, useState, type Dispatch, type SetStateAction } from "react";



export function useLocalStorage<T>(
    key: string, 
    initialValue: T): [T, Dispatch<SetStateAction<T>>] {
  
const [value, setValue] = useState<T>(() => {
    try{
        const saved = localStorage.getItem(key);
        if(saved !== null){
            return JSON.parse(saved) as T;
        } 
    } catch (error) {
        console.error("Nao foi possivel recuperar os dados:", error);
    }
    return initialValue;
})
useEffect(() => {
    try{
        localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        console.warn("Nao foi possivel salvar os dados:", error);
    }
}, [key, value]);

return [value, setValue];
}