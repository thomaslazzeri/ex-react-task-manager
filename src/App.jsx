import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import TaskList from "./pages/TaskList.jsx";
import AddTask from "./pages/AddTask.jsx";
import "./App.css"

const App = () => {
    return (
        <BrowserRouter>
            <nav>
                <NavLink to="/">Lista dei Task</NavLink>
                <NavLink to="/add">Aggiungi Task</NavLink>
            </nav>
            <Routes>
                <Route path="/" element={<TaskList />} />
                <Route path="/add" element={<AddTask />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;