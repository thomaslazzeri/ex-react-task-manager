import { useContext } from "react";
import { useParams, Link } from "react-router-dom";
import { GlobalContext } from "../contexts/GlobalContext";

const TaskDetail = () => {
    const { id } = useParams();
    const { tasks } = useContext(GlobalContext);

    const task = tasks.find((t) => String(t.id) === String(id));

    if (!task) {
        return (
            <div>
                <h1>Task non trovato</h1>
                <Link to="/">Torna alla lista</Link>
            </div>
        );
    }

    const handleDeleteClick = () => {
        console.log("Elimino task");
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