import { Button, Form, Input, Select } from "antd";
import { useState, useContext } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../../Context/AuthContext"; // ✅ import AuthContext

const { Option } = Select;

const initialState = {
  Username: "",
  email: "",
  password: "",
  confirmpassword: "",
  role: "",
};

const Register = () => {
  const [state, setState] = useState(initialState);
  const { login } = useContext(AuthContext); // ✅ get login function
  const navigate = useNavigate();

  const handleChange = (e) =>
    setState((s) => ({ ...s, [e.target.name]: e.target.value }));

  const handleSelect = (value) => setState((s) => ({ ...s, role: value }));

  const handleSubmit = async () => {
    let { Username, email, password, confirmpassword, role } = state;

    Username = Username.trim();
    email = email.trim();
    password = password.trim();
    confirmpassword = confirmpassword.trim();

    if (Username.length < 3) {
      return window.notify("Please enter full name", "error");
    }

    if (!role) {
      return window.notify("Please select a role", "error");
    }

    if (password !== confirmpassword) {
      return window.notify("Password does not match", "error");
    }

    try {
      const { data } = await axios.post("http://localhost:8000/register", {
        username: Username,
        email,
        password,
        role,
      });

      console.log("Server Response:", data);
      window.notify("Registered Successfully!", "success");

      // ✅ Navigate based on role
      if (role === "ngo") {
        navigate("/dashboard/ngo-dashboard");
      } else if (role === "donor") {
        navigate("/dashboard/donor-dashboard");
      } else {
        navigate("/"); // fallback
      }

      // Clear form
      setState(initialState);
    } catch (err) {
      console.error("Error:", err.response?.data || err.message);
      window.notify(err.response?.data?.msg || "Something went wrong", "error");
    }
  };

  return (
    <div className="register-page page d-flex justify-content-center align-items-center">
      <div className="container d-flex justify-content-center align-items-center">
        <div className="bg-light shadow rounded">
          <div className="todo-back-color text-center">
            <h1>Register</h1>
          </div>

          <div className="p-3">
            <Form layout="vertical" onFinish={handleSubmit}>
              <Form.Item label="Username">
                <Input
                  style={{ width: "300px" }}
                  placeholder="Username"
                  name="Username"
                  value={state.Username}
                  onChange={handleChange}
                />
              </Form.Item>

              <Form.Item label="Email">
                <Input
                  style={{ width: "300px" }}
                  placeholder="Email"
                  name="email"
                  value={state.email}
                  onChange={handleChange}
                />
              </Form.Item>

              <Form.Item label="Select Role">
                <Select
                  style={{ width: "300px" }}
                  placeholder="Choose NGO or Donor"
                  value={state.role}
                  onChange={handleSelect}
                >
                  <Option value="ngo">NGO</Option>
                  <Option value="donor">Donor</Option>
                </Select>
              </Form.Item>

              <Form.Item label="Password">
                <Input.Password
                  style={{ width: "300px" }}
                  placeholder="Password"
                  name="password"
                  value={state.password}
                  onChange={handleChange}
                />
              </Form.Item>

              <Form.Item label="Confirm Password">
                <Input.Password
                  style={{ width: "300px" }}
                  placeholder="Confirm Password"
                  name="confirmpassword"
                  value={state.confirmpassword}
                  onChange={handleChange}
                />
              </Form.Item>

              <Form.Item>
                <Button type="primary" htmlType="submit" block>
                  Register
                </Button>
              </Form.Item>
            </Form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
