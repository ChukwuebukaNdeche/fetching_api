import { useState, useEffect, useRef } from "react"
function FetchData() {
    const [datas, setDatas] = useState([])
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState()
    const [page, setPage] = useState(0)

    const abortControllerRef = useRef(null)
    useEffect(() => {
        const fetchTodos = async () => {
            if (abortControllerRef.current) {
                abortControllerRef.current.abort();
            }
            abortControllerRef.current = new AbortController()
            setIsLoading(true)
            try {
                const res = await fetch(`https://jsonplaceholder.typicode.com/todos?page=${page}`, {
                    signal: abortControllerRef.current.signal,
                })
                if (!res.ok) {
                    throw new Error(`HTTPs error! status: ${res.status}`)
                }
                const data = await res.json()
                setDatas(data)
            } catch (err) {
                if (err.name === 'AbortError') {
                    console.log('aborted');
                    return;
                }
                
                setError(err)
            } finally {
                setIsLoading(false)
            }
        }
        fetchTodos()

    }, [page])



    return (
        <div className="w-full h-screen bg-slate-200">
            <h1 className="text-4xl font-bold text-center">Fetching Data</h1>
            <button className="bg-green-700 text-white p-5 m-8" onClick={() => setPage(page + 1)}>next page ({page})</button>
            
            <div className="w-[50%] wrap-break-word mx-auto break-all ">
                {isLoading ? <div>Loading...</div> : ''}
                {error ? <div>Something went wrong, please try again</div> : ''}
                {datas.map(data => {
                    return <pre className="whitespace-pre-wrap break-words bg-slate-50" key={data.id}>{JSON.stringify(data, null, 2)}</pre>
                })}
            </div>
        </div>
    )
}
export default FetchData