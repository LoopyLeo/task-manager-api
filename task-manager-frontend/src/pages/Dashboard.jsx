import { useEffect, useState } from "react";
import API from "../api";

function Dashboard() {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTasks = async () => {
            try {
                const res = await API.get("/tasks");

                console.log("TASKS:", res.data); // 🔥 DEBUG

                setTasks(res.data);
            } catch (err) {
                console.error("ERROR:", err.response?.data || err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchTasks();
    }, []);

    return (
        <div style={{ padding: "20px" }}>
            <h2>Dashboard</h2>

            {/*  Loading state */}
            {loading && <p>Loading tasks...</p>}

            {/*  No tasks */}
            {!loading && tasks.length === 0 && (
                <p>No tasks found. Create one </p>
            )}

            {/*  Show tasks */}
            {tasks.map((task) => (
                <div key={task._id}>
                    <h3>{task.title}</h3>
                    <p>Status: {task.status}</p>
                </div>
            ))}
        </div>
    );
}

export default Dashboard;