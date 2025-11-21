import React from "react";

const UserCard = ({ name, age, city }) => {
  return (
    <div className="user-card">
      <h3>{name}</h3>
      <p>Age: {age}</p>
      <p>City: {city}</p>
    </div>
  );
};

export default UserCard;
