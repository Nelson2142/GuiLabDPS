"use client"
import React, {use, useState}from "react"
import Todo from "./todo"


const Form = () => {
    const [todo, setTodo] = useState([
        {todo:"todo 1"},
                {todo:"todo 2"},

                        {todo:"todo 3"}

    ]
    )
    return (
    <>
        {
            todo.map((value,index)=>(<Todo todo={value.todo}/>))
        }
    </>
    )
}
export default Form