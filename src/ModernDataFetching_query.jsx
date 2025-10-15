import { useState } from "react"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
function ModernDataFetching() {
    const [page, setPage] = useState(1)
    const [title, setTitle] = useState("")
    const [completed, setCompleted] = useState("")
    const queryClient = useQueryClient()

    

    const { data, error, isLoading } = useQuery({
        queryFn: async () => {
            const res = await fetch(`https://jsonplaceholder.typicode.com/todos?_page=${page}&_limit=2`)
            if (!res.ok) {
                throw new Error(`HTTPs error! status: ${res.status}`)
            }
            return res.json()
        },
        queryKey: ['todos', page]
    })

    const addTodoMutation = useMutation({
        mutationFn: async (newTodo) => {
            const res = await fetch(`https://jsonplaceholder.typicode.com/todos`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newTodo),
            })
            if (!res.ok) throw new Error("Failed to add todo")
            return res.json()
        },
        onSuccess: (newTodo) => {
            queryClient.setQueryData(["todos", page], (oldTodos) => {
                console.log(newTodo)
                return [...(oldTodos || []), newTodo]
            })
        },
    })

    function addTodo() {   
        if (!title.trim()) return; // prevent empty todos
        addTodoMutation.mutate({ title: title,
             completed: completed,
              userId: 1, 
            })

    }

    

    return (
        <div className="w-full h-screen bg-slate-200">
            <h1 className="text-4xl font-bold text-center">Fetching Data</h1>
            <button className="bg-green-700 text-white p-5 m-8" onClick={() => setPage(page + 1)}>next page ({page})</button>
            <button className="bg-blue-600 text-white p-3 m-4"
                onClick={addTodo}>
                Add Todo
            </button>

            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} />
            <input type="text" value={completed} onChange={(e) => setCompleted(e.target.value)} />

            <div className="w-[50%] wrap-break-word mx-auto break-all ">
                {isLoading ? <div>Loading...</div> : ''}
                {error ? <div>Something went wrong, please try again</div> : ''}
                {data?.map(dat => {
                    return <pre className="whitespace-pre-wrap break-words bg-slate-50" key={dat.id}>{JSON.stringify(dat, null, 2)}</pre>
                })}
            </div>
        </div>
    )
}
export default ModernDataFetching