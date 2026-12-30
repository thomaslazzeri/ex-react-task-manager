import { createContext } from "react";
import useTasks from "../hooks/useTasks";

const GlobalContext = createContext();

const GlobalProvider = ({ children }) => {
    const { tasks, isLoading, error, addTask, removeTask, updateTask } = useTasks();

    return (
        <GlobalContext.Provider value={{ tasks, isLoading, error, addTask, removeTask, updateTask }}>
            {children}
        </GlobalContext.Provider>
    );
};

export { GlobalContext, GlobalProvider };