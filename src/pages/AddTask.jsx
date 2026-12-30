import { useState, useRef, useContext } from "react";
import { GlobalContext } from "../contexts/GlobalContext";

const symbols = "!@#$%^&*()-_=+[]{}|;:'\\\",.<>?/`~";

const AddTask = () => {
    const { addTask } = useContext(GlobalContext);

    const [title, setTitle] = useState("");
    const [error, setError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const descriptionRef = useRef();
    const statusRef = useRef();

    const handleSubmit = async (e) => {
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
        setIsSubmitting(true);

        const newTask = {
            title: trimmedTitle,
            description: descriptionRef.current.value,
            status: statusRef.current.value,
        };

        try {
            await addTask(newTask);
            alert("Task creato con successo!");
            setTitle("");
            descriptionRef.current.value = "";
            statusRef.current.value = "To do";
        } catch (err) {
            alert(err.message);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div>
            <h1>Aggiungi Task</h1>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Nome</label>
                    <input type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Nome del task"
                        disabled={isSubmitting}
                    />
                    {error && <p style={{ color: "red" }}>{error}</p>}
                </div>

                <div>
                    <label>Descrizione</label>
                    <textarea ref={descriptionRef}
                        placeholder="Descrizione"
                        disabled={isSubmitting}
                    />
                </div>

                <div>
                    <label>Stato</label>
                    <select ref={statusRef}
                        defaultValue="To do"
                        disabled={isSubmitting}
                    >
                        <option value="To do">To do</option>
                        <option value="Doing">Doing</option>
                        <option value="Done">Done</option>
                    </select>
                </div>

                <button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? "Salvataggio..." : "Aggiungi Task"}
                </button>
            </form>
        </div>
    );
};

export default AddTask;