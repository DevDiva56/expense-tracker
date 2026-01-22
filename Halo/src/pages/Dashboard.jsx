import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import API from "../utilities/api"
import { Bar, Pie } from "react-chartjs-2"

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend)


function Dashboard() {
  const { user } = useContext(AuthContext);
  const [budget, setBudget] =useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const currentMonth = new Date().toISOString() .slice(0,7)

  // useEffect(()=>{
  //   const fetchBudget = async () =>{

  //     try{
  //       setLoading(true)
  //       const res =await API.get(`/budget/${currentMonth}`)
  //       setBudget (res.data)
  //       setLoading (false)
  //     }
  //     catch (error){
  //       setError(error.response?.data?.message || "Failed to load budget");
  //       setLoading(false);
  //     }
  //   }
  
  //   fetchBudget()
  // }, [currentMonth] );

  // if (loading) return <p>Loading budget...</p>;
  // if (error) return <p>Error: {error}</p>;

  useEffect(() => { const fetchBudget = async () => 
    { try { setLoading(true); setError(null); const res = await API.get(`/budget/${encodeURIComponent(currentMonth)}`); 
    setBudget(res.data); } catch (err) { if (err.response) { if (err.response.status === 401) 
      { setError("Unauthorized. Please sign in again."); 
    localStorage.removeItem("token"); } 
    else { setError(err.response.data?.message || `Error ${err.response.status}`); } } 
    else { setError("Network error or server not reachable"); } } 
    finally { setLoading(false); } };
    fetchBudget(); }, [currentMonth]);

   const categoryData = budget?.categories
    ? {
        labels: Object.keys(budget.categories),
        datasets: [
          {
            label: "Spending by Category",
            data: Object.values(budget.categories),
            backgroundColor: [
              "#FF6384",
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
      <p>You are logged in.</p>

      {budget?(

        <div>
      <h3>Budget Summary for {currentMonth}</h3>
          <p>Total Budget: ${budget.totalBudget}</p>
          <p>Total Spent: ${budget.totalSpent}</p>
          <p>Remaining: ${budget.totalBudget - budget.totalSpent}</p>
         

         <h4>Category-Wise Spending</h4>
          <ul>
            {budget.categories &&
              Object.entries(budget.categories).map(([category, amount]) => (
                <li key={category}>
                  {category}: ${amount}
                </li>
              ))}
          </ul>
        </div>
      ): (
        <p>No budget set for this month </p>
      )}

    </div>
  );
}

export default Dashboard;
