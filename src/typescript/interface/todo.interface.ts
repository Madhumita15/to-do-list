

export interface Todo{
    id: number
    task: string
    checked: boolean
}



export interface TodoListProps{
    handleClick: (id:number)=> void
    handleEdit: (id: number)=> void
    handleDelete: (id: number)=> void
    todoList: Todo[]
}