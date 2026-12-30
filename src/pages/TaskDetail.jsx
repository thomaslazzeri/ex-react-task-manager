import { useContext } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { GlobalContext } from "../contexts/GlobalContext";

const TaskDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { tasks, removeTask } = useContext(GlobalContext);

    const task = tasks.find((t) => String(t.id) === String(id));

    if (!task) {
        return (
            <div>
                <h1>Task non trovato</h1>
                <Link to="/">Torna alla lista</Link>
            </div>
        );
    }

    const handleDeleteClick = async () => {
        const confirmed = window.confirm("Vuoi davvero eliminare questo task?");
        if (!confirmed) return;

        try {
            await removeTask(task.id);
            alert("Task eliminato con successo!");
            navigate("/");
        } catch (err) {
            alert(err.message);
        }
    };

    return (
        <div>
            <h1>{task.title}</h1>
            <p><strong>Descrizione:</strong> {task.description || "Nessuna descrizione"}</p>
            <p><strong>Stato:</strong> {task.status}</p>
            <p>
                <strong>Data di creazione:</strong>{" "}
                {new Date(task.createdAt).toLocaleDateString("it-IT")}
            </p>
            <button type="button" onClick={handleDeleteClick}>
                Elimina Task
            </button>
        </div>
    );
};

export default TaskDetail;