import React, { useState } from "react";

const api_server = "https://fordemo-ot4j.onrender.com";

export default function App() {
  const [screen, setScreen] = useState("login");
  const [users, setUsers] = useState([]);
  const [loginData, setLoginData] = useState({ username: "", password: "" });
  const [registerData, setRegisterData] = useState({ username: "", password: "" });
  const [updateData, setUpdateData] = useState({ id: "", username: "", password: "" });
  const [deleteId, setDeleteId] = useState("");

  const login = async () => {
    try {
      const res = await fetch(`${api_server}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(loginData),
      });
      if (!res.ok) throw new Error("Login failed");
      const data = await res.json();
      alert(JSON.stringify(data) + " logged in!");
    } catch {
      alert("Login failed. Try again...");
    }
  };

  const register = async () => {
    try {
      const res = await fetch(`${api_server}/users`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(registerData),
      });
      if (!res.ok) throw new Error("Register failed");
      const data = await res.json();
      alert(JSON.stringify(data) + " registered!");
      setScreen("login");
    } catch {
      alert("Register failed. Try again...");
    }
  };

  const updateUser = async () => {
    try {
      const res = await fetch(`${api_server}/users/${updateData.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: updateData.username, password: updateData.password }),
      });
      if (!res.ok) throw new Error("Update failed");
      const data = await res.json();
      alert(JSON.stringify(data) + " updated!");
      setScreen("login");
    } catch {
      alert("Update failed. Try again...");
    }
  };

  const deleteUser = async () => {
    try {
      const res = await fetch(`${api_server}/users/${deleteId}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Delete failed");
      alert("User deleted!");
      setScreen("login");
    } catch {
      alert("Delete failed. Try again...");
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await fetch(`${api_server}/users`);
      const data = await res.json();
      setUsers(data.users || []);
      setScreen("users");
    } catch {
      alert("Failed to load users.");
    }
  };

  const Input = ({ ...props }) => (
    <input {...props} className="w-full border rounded px-3 py-2 mb-2" />
  );
  const Button = ({ children, ...props }) => (
    <button {...props} className="w-full bg-blue-500 hover:bg-blue-600 text-white rounded px-3 py-2 mb-2">
      {children}
    </button>
  );
  const Card = ({ children }) => (
    <div className="border rounded-lg shadow p-4 mb-4">{children}</div>
  );

  return (
    <div className="p-6 max-w-md mx-auto">
      <div className="flex justify-between mb-4">
        <Button onClick={fetchUsers}>All Users</Button>
        {screen !== "login" && (
          <button
            onClick={() => setScreen("login")}
            className="bg-gray-500 hover:bg-gray-600 text-white rounded px-3 py-2"
          >
            Login
          </button>
        )}
      </div>

      {screen === "login" && (
        <Card>
          <h1 className="text-xl mb-3">Login</h1>
          <Input
            placeholder="Username"
            value={loginData.username}
            onChange={(e) => setLoginData({ ...loginData, username: e.target.value })}
          />
          <Input
            type="password"
            placeholder="Password"
            value={loginData.password}
            onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
          />
          <Button onClick={login}>Login</Button>
          <p>
            Not registered?{" "}
            <span
              className="text-blue-600 cursor-pointer"
              onClick={() => setScreen("register")}
            >
              Register
            </span>
          </p>
          <p>
            Or{" "}
            <span
              className="text-blue-600 cursor-pointer"
              onClick={() => setScreen("update")}
            >
              Update
            </span>{" "}
            /{" "}
            <span
              className="text-blue-600 cursor-pointer"
              onClick={() => setScreen("delete")}
            >
              Delete
            </span>
          </p>
        </Card>
      )}

      {screen === "register" && (
        <Card>
          <h1 className="text-xl mb-3">Register</h1>
          <Input
            placeholder="Username"
            value={registerData.username}
            onChange={(e) => setRegisterData({ ...registerData, username: e.target.value })}
          />
          <Input
            type="password"
            placeholder="Password"
            value={registerData.password}
            onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
          />
          <Button onClick={register}>Register</Button>
        </Card>
      )}

      {screen === "users" && (
        <Card>
          <h1 className="text-xl mb-3">All Users</h1>
          {users.length === 0 ? (
            <p>No users found.</p>
          ) : (
            <ul className="list-disc pl-5">
              {users.map((user) => (
                <li key={user._id}>{user.username}</li>
              ))}
            </ul>
          )}
        </Card>
      )}

      {screen === "update" && (
        <Card>
          <h1 className="text-xl mb-3">Update User</h1>
          <Input
            placeholder="_id"
            value={updateData.id}
            onChange={(e) => setUpdateData({ ...updateData, id: e.target.value })}
          />
          <Input
            placeholder="New Username"
            value={updateData.username}
            onChange={(e) => setUpdateData({ ...updateData, username: e.target.value })}
          />
          <Input
            type="password"
            placeholder="New Password"
            value={updateData.password}
            onChange={(e) => setUpdateData({ ...updateData, password: e.target.value })}
          />
          <Button onClick={updateUser}>Update</Button>
        </Card>
      )}

      {screen === "delete" && (
        <Card>
          <h1 className="text-xl mb-3">Delete User</h1>
          <Input
            placeholder="_id"
            value={deleteId}
            onChange={(e) => setDeleteId(e.target.value)}
          />
          <Button onClick={deleteUser}>Delete</Button>
        </Card>
      )}
    </div>
  );
}

