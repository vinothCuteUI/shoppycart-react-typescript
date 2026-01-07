import { useCallback } from "react"
import { useSearchParams } from "react-router"

export function useUrlFilter(){

    const [searchParams, setSearchParams] = useSearchParams()
    const getValues = useCallback((key: string): string[] => {
        const raw = (searchParams.get(key) ?? '').split(',').filter(Boolean)
        return raw || []
    },[searchParams])

    const toggleValue = useCallback((key: string, value: string) => {
        const currentValue = getValues(key);
        const exists = currentValue.includes(value)

        const update: string[] = exists ? currentValue.filter(c => c !== value) : [...currentValue, value];
        const newParams = new URLSearchParams(searchParams);
        if(update.length === 0){
            newParams.delete(key)
        }else{
            newParams.set(key, update.join(","))
        }
        setSearchParams(newParams)
    }, [searchParams, setSearchParams, getValues])


    const clear = useCallback(() => {
        setSearchParams(new URLSearchParams());
    }, [setSearchParams])

    return {searchParams, getValues, toggleValue, clear}
}