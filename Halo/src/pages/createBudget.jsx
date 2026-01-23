import { useState } from "react";
import API from "../utilities/api";
import { useNavigate } from "react-router-dom";

const CreateBudget = () => {
  const navigate = useNavigate()

  const [month, setMonth] = useState("")
  const [totalAmount, setTotalAmount] = useState("")
  const [categories, setCategories] = useState({
    food: "",
    transport: "",
    shopping: "",
    bills: "",
    misc: "",
  });

  // Handle input change for categories
  const handleCategoryChange = (e) => {
    setCategories({
      ...categories,
      [e.target.name]: e.target.value,
    });
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Convert category values to numbers
      const numericCategories = {};
      for (const key in categories) {
        numericCategories[key] = Number(categories[key]) || 0;
      }

      await API.post("/budget/create", {
        month,
        totalAmount: Number(totalAmount),
        categories: numericCategories,
      });

      // Redirect to Dashboard after success
      navigate("/dashboard");
    } catch (error) {
      console.error("CREATE BUDGET ERROR:", error);
      alert(
        error.response?.data?.message || "Failed to create budget. Try again."
      );
    }
  };

  return (
    <div>
      <h2>Create / Update Monthly Budget</h2>

      <form onSubmit={handleSubmit}>
        {/* Month */}
        <input
          type="month"
          value={month}
          onChange={(e) => setMonth(e.target.value)}
          required
        />

        {/* Total Budget */}
        <input
          type="number"
          placeholder="Total Budget"
          value={totalAmount}
          onChange={(e) => setTotalAmount(e.target.value)}
          required
        />

        <h4>Category Allocation (optional)</h4>

        {Object.keys(categories).map((cat) => (
          <input
            key={cat}
            name={cat}
            placeholder={cat.charAt(0).toUpperCase() + cat.slice(1)}
            type="number"
            value={categories[cat]}
            onChange={handleCategoryChange}
          />
        ))}

        <button type="submit">Save Budget</button>
      </form>
    </div>
  );
};

export default CreateBudget;
