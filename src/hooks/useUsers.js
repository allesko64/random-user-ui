import { useState, useEffect } from "react";

export function useUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        setError(null);
        const url = "https://api.freeapi.app/api/v1/public/randomusers?page=1&limit=10";
        const options = { 
          method: "GET", 
          headers: { accept: "application/json" } 
        };
        const response = await fetch(url, options);
        
        if (!response.ok) {
          throw new Error(`API error: ${response.status}`);
        }
        
        const data = await response.json();
        setUsers(data.data.data);
      } catch (err) {
        setError(err.message || "Failed to fetch users");
        console.error("Error fetching users:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  return { users, loading, error };
}
