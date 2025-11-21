import React, { useState, useEffect } from "react";
import UserCard from "./UserCard";
import { users } from "../users";

const UserList = () => {
  const [userList, setUserList] = useState([]);

  // Load users when component mounts
  useEffect(() => {
    setUserList(users);
  }, []);

  return (
    <div className="user-grid">
      {userList.map((user) => (
        <UserCard 
          key={user.id} 
          name={user.name} 
          age={user.age} 
          city={user.city} 
        />
      ))}
    </div>
  );
};

export default UserList;
