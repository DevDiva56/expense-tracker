import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import API from "../utilities/api";
import { Bar, Pie } from "react-chartjs-2";
import { useNavigate } from "react-router-dom";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend);

function Dashboard() {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [budget, setBudget] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const currentMonth = new Date().toISOString().slice(0, 7);

  useEffect(() => {
    const fetchBudget = async () => {
      try {
        setLoading(true);
        setError("");
        const res = await API.get(`/budget/${encodeURIComponent(currentMonth)}`);
        setBudget(res.data);
      } catch (err) {
        if (err.response) {
          if (err.response.status === 401) {
            setError("Unauthorized. Please sign in again.");
            localStorage.removeItem("token");
          } else if (err.response.status === 404) {
            // No budget exists for this month — not really an "error"
            setBudget(null);
          } else {
            setError(err.response.data?.message || `Error ${err.response.status}`);
          }
        } else {
          setError("Network error or server not reachable");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchBudget();
  }, [currentMonth]);

  // Prepare chart data if budget exists
  const categoryData = budget?.categories
    ? {
        labels: Object.keys(budget.categories),
        datasets: [
          {
            label: "Spending by Category",
            data: Object.values(budget.categories),
            backgroundColor: [
              "#FF6380",
              "#36A2EB",
              "#FFCE56",
              "#4BC0C0",
              "#9966FF",
              "#FF9F40",
            ],
          },
        ],
      }
    : null;

  const dailyData = budget?.dailySpending
    ? {
        labels: Object.keys(budget.dailySpending),
        datasets: [
          {
            label: "Daily Expenses",
            data: Object.values(budget.dailySpending),
            backgroundColor: "#36A2EB",
          },
        ],
      }
    : null;

  return (
    <div>
      <h1>Dashboard</h1>
      <h2>Welcome {user?.email}</h2>

      <button onClick={() => navigate("/budget/create")}>Create / Update Budget</button>

      {loading ? (
        <p>Loading budget...</p>
      ) : error ? (
        <p style={{ color: "red" }}>{error}</p>
      ) : budget ? (
        <div>
          <h3>Budget Summary for {currentMonth}</h3>
          <p>Total Budget: ${budget.totalAmount}</p>
          <p>Total Spent: ${budget.totalSpent || 0}</p>
          <p>Remaining: ${budget.totalAmount - (budget.totalSpent || 0)}</p>

          <h4>Category-Wise Spending</h4>
          <ul>
            {budget.categories &&
              Object.entries(budget.categories).map(([category, amount]) => (
                <li key={category}>
                  {category}: ${amount}
                </li>
              ))}
          </ul>

          {/* Optional charts */}
          {categoryData && <Pie data={categoryData} />}
          {dailyData && <Bar data={dailyData} />}
        </div>
      ) : (
        <p>
          No budget set for this month. Click "Create / Update Budget" to add your budget.
        </p>
      )}
    </div>
  );
}

export default Dashboard;
