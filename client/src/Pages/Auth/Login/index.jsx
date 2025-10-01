import { Button, Form, Input } from "antd";
import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../../../Context/AuthContext";

const initialState = { email: "", password: "" };

const Login = () => {
  const [state, setState] = useState(initialState);
  const { login } = useContext(AuthContext); // ✅ get login from context
  const navigate = useNavigate();

  const handleChange = (e) =>
    setState((s) => ({ ...s, [e.target.name]: e.target.value }));

  const handleSubmit = async () => {
    let { email, password } = state;
    email = email.trim();
    password = password.trim();

    if (email.length < 3) {
      return alert("Enter correct email");
    }

    try {
      const { data } = await axios.post("http://localhost:8000/login", {
        email,
        password,
      });

      console.log("Login success:", data);

      if (!data.token) {
        return window.notify("No token received from server", "error");
      }

      // ✅ Save token into context + localStorage
      login(data.token);

      window.notify("Login Successfully!", "success");

      // ✅ redirect after login
      navigate("/");

    } catch (err) {
      console.error("Login error:", err.response?.data || err.message);
      window.notify(
        err.response?.data?.msg || "Something went wrong",
        "error"
      );
    }
  };

  return (
    <div className="register-page page d-flex justify-content-center align-items-center">
      <div className="container d-flex justify-content-center align-items-center">
        <div className="bg-light shadow rounded overflow-hidden">
          {/* Header */}
          <div className="todo-back-color text-center p-3">
            <h1>Login</h1>
          </div>

          {/* Form */}
          <div className="p-3">
            <Form layout="vertical" onFinish={handleSubmit}>
              <Form.Item label="Email" name="email" rules={[{ required: true }]}>
                <Input
                  style={{ width: "300px" }}
                  placeholder="Email"
                  name="email"
                  onChange={handleChange}
                />
              </Form.Item>

              <Form.Item label="Password" name="password" rules={[{ required: true }]}>
                <Input.Password
                  style={{ width: "300px" }}
                  placeholder="Password"
                  name="password"
                  onChange={handleChange}
                />
              </Form.Item>

              <Form.Item>
                <Button type="primary" htmlType="submit" block>
                  Login
                </Button>
                <div className="mt-2 fs-6 d-flex justify-content-center align-items-center">
                  <p>
                    Don’t have an account?{" "}
                    <Link
                      to="/auth/register"
                      className="fw-bold text-decoration-none"
                    >
                      Register
                    </Link>
                  </p>
                </div>
              </Form.Item>
            </Form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
