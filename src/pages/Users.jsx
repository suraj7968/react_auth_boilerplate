import { useEffect, useState } from "react";
import { getUsersApi } from "../features/auth/authService";

export default function Users() {
  const [users, setUsers] = useState([]);

  useEffect(()=>{
    getUsersApi().then(res=>setUsers(res.data));
  },[]);

  return (
    <div>
      <h2>Users</h2>
      {users.map(u=> <p key={u.id}>{u.email}</p>)}
    </div>
  );
}
