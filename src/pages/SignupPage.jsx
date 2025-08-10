
import { useState } from "react";
import Button from "../components/Button";
import { useNavigate } from "react-router-dom";
import Input from "../components/Input";
import AuthCard from "../components/AuthCard";
import axios from "axios";

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate(); 

  const handleSignup = async(e) => {
    e.preventDefault();

    try {
      const response = await axios.post("http://127.0.0.1:8000/users", {
        email,
        password,
        name,
      });


      navigate("/");
    } catch (error) {
      console.error(error);
      alert("Invalid login credentials");
    }
  };

  return (
    <AuthCard title="Sign Up">
      <form onSubmit={handleSignup}>
        <Input label="Name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your name" />
        <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email" />
        <Input label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password" />
        <Button type="submit">Sign Up</Button>
        <Button
          type="button"
          onClick={() => navigate("/")}
          className="w-full mt-4 bg-dark text-light py-2 rounded-lg hover:opacity-90 transition"
        >
          Go to Login
        </Button>
      </form>
    </AuthCard>
  );
}
