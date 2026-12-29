import { useState, useRef } from "react";

const symbols = "!@#$%^&*()-_=+[]{}|;:'\\\",.<>?/`~";

const AddTask = () => {
    const [title, setTitle] = useState("");
    const [error, setError] = useState("");
    const descriptionRef = useRef();
    const statusRef = useRef();

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!title.trim()) {
            setError("Il nome del task non può essere vuoto.");
            return;
        }

        if (title.split("").some((char) => symbols.includes(char))) {
            setError("Il nome del task non può contenere simboli speciali.");
            return;
        }

        setError("");

        const newTask = {
            title: title,
            description: descriptionRef.current.value,
            status: statusRef.current.value,
        };

        console.log(newTask);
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
                    />
                    {error && <p style={{ color: "red" }}>{error}</p>}
                </div>

                <div>
                    <label>Descrizione</label>
                    <textarea ref={descriptionRef} placeholder="Descrizione" />
                </div>

                <div>
                    <label>Stato</label>
                    <select ref={statusRef} defaultValue="To do">
                        <option value="To do">To do</option>
                        <option value="Doing">Doing</option>
                        <option value="Done">Done</option>
                    </select>
                </div>

                <button type="submit">Aggiungi Task</button>

            </form>
        </div>
    );
};

export default AddTask;