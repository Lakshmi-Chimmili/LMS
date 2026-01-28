import { useState } from "react";

export default function Login() {
  const [show, setShow] = useState(false);

  return (
    <div className="page login-bg">
      <form className="card">
        <h2>Login</h2>
        <input type="email" placeholder="Email" required />
        <input
          type={show ? "text" : "password"}
          placeholder="Password"
          required
        />
        <label className="show">
          <input type="checkbox" onChange={() => setShow(!show)} /> Show
          password
        </label>
        <button>Login</button>
      </form>
    </div>
  );
}
