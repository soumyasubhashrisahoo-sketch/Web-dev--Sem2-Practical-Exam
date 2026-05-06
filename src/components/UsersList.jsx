import React, { useEffect, useState } from "react";

function UsersList() {
  const [details, setdetails] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setdetails(data));
  }, []);

  return (
    <div className="details">
      {details.map((details) => (
        <div key={details.id} className="card">
          <h3>{details.name}</h3>
          <p>Email: {details.email}</p>
          <p>Website: {details.website}</p>
        </div>
      ))}
    </div>
  );
}

export default UsersList;