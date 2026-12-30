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

    const addTask = async (newTask) => {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/tasks`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(newTask),
        });
        const data = await response.json();

        if (!data.success) {
            throw new Error(data.message || "Errore durante la creazione del task");
        }

        setTasks((prev) => [...prev, data.task]);
        return data.task;
    };

    const removeTask = async (taskId) => {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/tasks/${taskId}`, {
            method: "DELETE",
        });
        const data = await response.json();

        if (!data.success) {
            throw new Error(data.message || "Errore durante l'eliminazione del task");
        }

        setTasks((prev) => prev.filter((t) => String(t.id) !== String(taskId)));
    };

    const updateTask = async (taskId, updateData) => {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/tasks/${taskId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updateData),
        });
        const data = await response.json();

        if (!data.success) {
            throw new Error(data.message || "Errore durante l'aggiornamento del task");
        }

        setTasks((prev) =>
            prev.map((t) => (String(t.id) === String(taskId) ? data.task : t))
        );
        return data.task;
    };

    return { tasks, addTask, removeTask, updateTask };
};

export default useTasks;