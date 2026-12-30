import { useState, useEffect } from "react";

const useTasks = () => {
    const [tasks, setTasks] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchTasks = async () => {
            setIsLoading(true);
            setError(null);
            try {
                const response = await fetch(`${import.meta.env.VITE_API_URL}/tasks`);
                if (!response.ok) {
                    throw new Error("Impossibile caricare i task dal server.");
                }
                const data = await response.json();
                setTasks(data);
            } catch (error) {
                console.error(error);
                setError(error.message || "Errore di rete durante il caricamento.");
            } finally {
                setIsLoading(false);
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

    return { tasks, isLoading, error, addTask, removeTask, updateTask };
};

export default useTasks;