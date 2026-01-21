import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Dashboard() {
  const { user } = useContext(AuthContext);

  return (
    <div>
      <h1>Welcome {user?.email}</h1>
      <p>You are logged in.</p>
    </div>
  );
}

export default Dashboard;
