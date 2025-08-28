import{ useMemo } from "react";

export default function UserList() {
  const users = [
    { id: 1, name: "An", age: 11 },
    { id: 2, name: "Bình", age: 30 },
    { id: 3, name: "Chi", age: 28 },
    { id: 4, name: "Dung", age: 16 },
    { id: 5, name: "Hùng", age: 19 },
  ];


  const filteredUsers = useMemo(() => {
    return users.filter((user) => user.age > 18);
  }, [users]);

  return (
    <div>
      <h2>Danh sách người dùng trên 18 tuổi</h2>
      <ul>
        {filteredUsers.map((user) => (
          <li key={user.id}>
            {user.name} - {user.age} tuổi
          </li>
        ))}
      </ul>
    </div>
  );
}
