import { useContext, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { GlobalContext } from "../contexts/GlobalContext";
import Modal from "../components/Modal";

const symbols = "!@#$%^&*()-_=+[]{}|;:'\\\",.<>?/`~";

const TaskDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { tasks, isLoading, removeTask, updateTask } = useContext(GlobalContext);

    const task = tasks.find((t) => String(t.id) === String(id));

    const [isEditOpen, setIsEditOpen] = useState(false);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [status, setStatus] = useState("To do");
    const [error, setError] = useState("");

    if (isLoading) {
        return <p>Caricamento task...</p>
    }

    if (!task) {
        return (
            <div>
                <h1>Task non trovato</h1>
                <Link to="/">Torna alla lista</Link>
            </div>
        );
    }

    const openEditModal = () => {
        setTitle(task.title);
        setDescription(task.description || "");
        setStatus(task.status);
        setError("");
        setIsEditOpen(true);
    };

    const handleEditSubmit = async (e) => {
        e.preventDefault();

        const trimmedTitle = title.trim();
        if (!trimmedTitle) {
            setError("Il nome del task non può essere vuoto.");
            return;
        }

        if (trimmedTitle.split("").some((char) => symbols.includes(char))) {
            setError("Il nome del task non può contenere simboli speciali.");
            return;
        }

        setError("");

        try {
            await updateTask(task.id, {
                title: trimmedTitle,
                description,
                status,
            });
            setIsEditOpen(false);
            alert("Task aggiornato con successo!");
        } catch (err) {
            alert(err.message);
        }
    };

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

            <div style={{ display: "flex", gap: "8px" }}>
                <button type="button" onClick={openEditModal}>
                    Modifica Task
                </button>
                <button type="button" onClick={handleDeleteClick}>
                    Elimina Task
                </button>
            </div>

            <Modal
                isOpen={isEditOpen}
                title="Modifica Task"
                onClose={() => setIsEditOpen(false)}
            >
                <form onSubmit={handleEditSubmit}>
                    <div>
                        <label>Nome</label>
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Nome del task"
                        />
                        {error && <p style={{ color: "red" }}>{error}</p>}
                    </div>

                    <div>
                        <label>Descrizione</label>
                        <textarea value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Descrizione"
                        />
                    </div>

                    <div>
                        <label>Stato</label>
                        <select value={status} onChange={(e) => setStatus(e.target.value)}>
                            <option value="To do">To do</option>
                            <option value="Doing">Doing</option>
                            <option value="Done">Done</option>
                        </select>
                    </div>

                    <div style={{ marginTop: "12px", display: "flex", gap: "8px" }}>
                        <button type="submit">Salva modifiche</button>
                        <button type="button" onClick={() => setIsEditOpen(false)}>
                            Annulla
                        </button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default TaskDetail;