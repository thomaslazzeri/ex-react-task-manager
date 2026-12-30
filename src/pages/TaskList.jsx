import { useContext, useState, useEffect, useMemo } from "react";
import { GlobalContext } from "../contexts/GlobalContext";
import TaskRow from "../components/TaskRow";

const statusOrder = {
    "To do": 1,
    "Doing": 2,
    "Done": 3,
};

const TaskList = () => {
    const { tasks, isLoading, error } = useContext(GlobalContext);

    const [searchQuery, setSearchQuery] = useState("");
    const [debouncedQuery, setDebouncedQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState("ALL");
    const [sortBy, setSortBy] = useState("createdAt");
    const [sortDirection, setSortDirection] = useState("desc");

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedQuery(searchQuery.trim().toLowerCase());
        }, 300);

        return () => clearTimeout(timer);
    }, [searchQuery]);

    const hasActiveFilters = searchQuery.trim() !== "" || statusFilter !== "ALL";

    const handleResetFilters = () => {
        setSearchQuery("");
        setDebouncedQuery("");
        setStatusFilter("ALL");
    };

    const handleSort = (column) => {
        if (sortBy === column) {
            setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"));
        } else {
            setSortBy(column);
            setSortDirection("asc");
        }
    };

    const filteredAndSortedTasks = useMemo(() => {
        const filtered = tasks.filter((task) => {
            const matchesTitle = task.title.toLowerCase().includes(debouncedQuery);
            const matchesStatus = statusFilter === "ALL" || task.status === statusFilter;
            return matchesTitle && matchesStatus;
        });

        const sorted = [...filtered].sort((a, b) => {
            let comparison = 0;

            if (sortBy === "title") {
                comparison = a.title.localeCompare(b.title, "it", { sensitivity: "base" });
            } else if (sortBy === "status") {
                comparison = (statusOrder[a.status] || 99) - (statusOrder[b.status] || 99);
            } else if (sortBy === "createdAt") {
                comparison = new Date(a.createdAt) - new Date(b.createdAt);
            }

            return sortDirection === "asc" ? comparison : -comparison;
        });

        return sorted;

    }, [tasks, debouncedQuery, statusFilter, sortBy, sortDirection]);

    const getSortIndicator = (column) => {
        if (sortBy !== column) return "";
        return sortDirection === "asc" ? " ↑" : " ↓";
    };

    if (isLoading) {
        return <p>Caricamento task in corso...</p>
    }

    if (error) {
        return <p style={{ color: "red" }}>{error}</p>
    }

    return (
        <div>
            <h1>Lista dei Task</h1>

            <div style={{ display: "flex", gap: "12px", marginBottom: "16px", flexWrap: "wrap" }}>
                <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cerca per nome..."
                />

                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                >
                    <option value="ALL">Tutti gli stati</option>
                    <option value="To do">To do</option>
                    <option value="Doing">Doing</option>
                    <option value="Done">Done</option>
                </select>

                {hasActiveFilters && (
                    <button type="button" onClick={handleResetFilters}>
                        Reset filtri
                    </button>
                )}

                <span>
                    {filteredAndSortedTasks.length} / {tasks.length} task
                </span>
            </div>

            <table>
                <thead>
                    <tr>
                        <th style={{ cursor: "pointer" }} onClick={() => handleSort("title")}>
                            Nome{getSortIndicator("title")}
                        </th>
                        <th style={{ cursor: "pointer" }} onClick={() => handleSort("status")}>
                            Stato{getSortIndicator("status")}
                        </th>
                        <th style={{ cursor: "pointer" }} onClick={() => handleSort("createdAt")}>
                            Data di Creazione{getSortIndicator("createdAt")}
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {filteredAndSortedTasks.length === 0 ? (
                        <tr>
                            <td colSpan={3}>Nessun task trovato.</td>
                        </tr>
                    ) : (
                        filteredAndSortedTasks.map((task) => (
                            <TaskRow key={task.id} task={task} />
                        ))
                    )}
                </tbody>
            </table>
        </div>);
};

export default TaskList;