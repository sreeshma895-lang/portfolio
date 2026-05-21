import React, { useEffect, useState } from "react";
import axios from "axios";
import { Showdata } from "./Showdata";

function Data() {
  const [users, setUsers] = useState([]);

  // Fetch Users
  const fetchUsers = async () => {
    try {
      const response = await axios.get(
        "https://jsonplaceholder.typicode.com/photos"
      );

      setUsers(response.data);

    } catch (error) {
      console.log("Error:", error);
    }
  };

  // useEffect
  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div>
      <Showdata photo={users} />
    </div>
  );
}

export default Data;