import { useState } from "react";
import Button from "../components/Button";
import Input from "../components/Input";
import AuthCard from "../components/AuthCard";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("http://127.0.0.1:8000/login", {
        email,
        password,
      });

      login(response.data.access_token);

      navigate("/home");
    } catch (error) {
      console.error(error);
      alert("Invalid login credentials");
    }
    console.log({ email, password });
  };

  return (
    <AuthCard title="Login">
      <form onSubmit={handleLogin}>
        <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email" />
        <Input label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password" />
        <Button type="submit">Login</Button>
      </form>
      <Button
        type="button"
        onClick={() => navigate("/signup")}
        className="w-full mt-4 bg-dark text-light py-2 rounded-lg hover:opacity-90 transition"
      >
        Go to Signup
      </Button>
    </AuthCard>
  );
}
