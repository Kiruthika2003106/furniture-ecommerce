import React, { Component } from "react";

class LoginForm extends Component {
  constructor(props) {
    super(props);

    this.state = {
      email: "",
      password: "",
      errors: {},
    };
  }

  validate = () => {
    const errors = {};

    if (!this.state.email.trim()) {
      errors.email = "Email is required";
    }

    if (!this.state.password.trim()) {
      errors.password = "Password is required";
    }

    return errors;
  };

  handleChange = (e) => {
    this.setState({
      [e.target.name]: e.target.value,
    });
  };

  handleSubmit = (e) => {
    e.preventDefault();

    const errors = this.validate();
    if (Object.keys(errors).length > 0) {
      this.setState({ errors });
      return;
    }

    alert("Login Successful!");
    this.setState({ email: "", password: "", errors: {} });
  };

  render() {
    return (
      <div className="login-container">
        <div className="login-box">
          <h2 className="text-center mb-4">Login</h2>
          <p>Please login using account detail bellow.</p>

          <form onSubmit={this.handleSubmit}>
            
            <div className="form-group mb-3">
              
              <input
                type="email"
                name="email"
                placeholder="Email"
                className={`form-control ${this.state.errors.email ? "error" : ""}`}
                value={this.state.email}
                onChange={this.handleChange}
              />
              {this.state.errors.email && (
                <small className="login-error-text">{this.state.errors.email}</small>
              )}
            </div>

           
            <div className="form-group mb-3">
             
              <input
                type="password"
                name="password"
                placeholder="Password"
                className={`form-control ${this.state.errors.password ? "error" : ""}`}
                value={this.state.password}
                onChange={this.handleChange}
              />
              {this.state.errors.password && (
                <small className="error-text">{this.state.errors.password}</small>
              )}
            </div>
            <a href="/">Forget Password?</a>
            <a href="/">Create Account</a>
            <button type="submit" className=" bg-black text-light px-4  mt-2">
              Login
            </button>
          </form>
        </div>
      </div>
    );
  }
}


export default LoginForm;
