import { memo } from "react";
import { Link } from "react-router-dom";

const colors = {
    "To do": "#ffcdd2",
    "Doing": "#fff9c4",
    "Done": "#c8e6c9",
}

const TaskRow = memo(({ task }) => {
    return (
        <tr>
            <td>
                <Link to={`/task/${task.id}`}>{task.title}</Link>
            </td>
            <td style={{ backgroundColor: colors[task.status] }}>{task.status}</td>
            <td>{new Date(task.createdAt).toLocaleDateString("it-IT")}</td>
        </tr>
    );
});

export default TaskRow;