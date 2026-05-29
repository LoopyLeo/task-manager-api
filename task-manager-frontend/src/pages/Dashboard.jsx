import { useEffect, useState } from "react";
import API from "../api";

function Dashboard() {
    const [tasks, setTasks] = useState([]);

    useEffect(() => {
        const fetchTasks = async () => {
            try {
                const res = await API.get("/tasks", {
                    headers: {
                        Authorization: localStorage.getItem("token"),
                    },
                });

                setTasks(res.data);
            } catch (err) {
                console.error(err);
            }
        };

        fetchTasks();
    }, []);

    return (
        <div>
            <h2>Dashboard</h2>

            {tasks.length === 0 ? (
                <p>No tasks yet</p>
            ) : (
                tasks.map((task) => (
                    <div key={task._id}>
                        <h4>{task.title}</h4>
                        <p>{task.description}</p>
                        <p>Status: {task.status}</p>
                    </div>
                ))
            )}
        </div>
    );
}

export default Dashboard;