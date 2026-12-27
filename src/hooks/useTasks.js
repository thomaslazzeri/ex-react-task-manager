import { useState, useEffect } from "react";

const useTasks = () => {
    const [tasks, setTasks] = useState([]);

    useEffect(() => {
        const fetchTasks = async () => {
            try {
                const response = await fetch(`${import.meta.env.VITE_API_URL}/tasks`);
                const data = await response.json();
                setTasks(data);
            } catch (error) {
                console.error(error);
            }
        };

        fetchTasks();
    }, []);

    const addTask = () => { };
    const removeTask = () => { };
    const updateTask = () => { };

    return { tasks, addTask, removeTask, updateTask };
};

export default useTasks;