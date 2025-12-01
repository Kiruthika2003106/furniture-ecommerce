import React, { Component } from "react";
import "./Contact.css";

class ContactUs extends Component {
  constructor(props) {
    super(props);

    this.state = {
      name: "",
      email: "",
      subject: "",
      message: "",
      errors: {},
      submitStatus: null,
    };
  }

  validate = () => {
    const errors = {};

    if (!this.state.name.trim()) errors.name = "Name is required";
    if (!this.state.email.trim()) {
      errors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(this.state.email)) {
      errors.email = "Invalid email format";
    }
    if (!this.state.subject.trim()) errors.subject = "Subject is required";
    if (!this.state.message.trim()) errors.message = "Message is required";

    return errors;
  };

  handleChange = (event) => {
    this.setState({
      [event.target.name]: event.target.value,
    });
  };

  handleSubmit = (event) => {
    event.preventDefault();

    const errors = this.validate();

    if (Object.keys(errors).length > 0) {
      this.setState({ errors });
      return;
    }

    // Clear errors
    this.setState({ errors: {}, submitStatus: "success" });

    // Reset form values
    this.setState({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  render() {
    return (
      <div className="contact-page  py-5">

        <form className="contact-form" onSubmit={this.handleSubmit} noValidate>
          
         <div>
          <div className="name">
            
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={this.state.name}
              onChange={this.handleChange}
              className={this.state.errors.name ? "error" : ""}
            />
            
          </div>

         
          <div className="mail">
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={this.state.email}
              onChange={this.handleChange}
              className={this.state.errors.email ? "error" : ""}
            />
          
          </div>
          </div>

          
          <div className="sub">
           
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={this.state.subject}
              onChange={this.handleChange}
              className={this.state.errors.subject ? "error" : ""}
            />
            
          </div>

          <div className="msg">
           
            <textarea
              name="message"
              rows="5"
              placeholder="Type Your Message"
              value={this.state.message}
              onChange={this.handleChange}
              className={this.state.errors.message ? "error" : ""}
            />
            
          </div>

          
          <button type="submit" className="btn-submit">
            Send Message
          </button>

         
          {this.state.submitStatus === "success" && (
            <p className="submit-success">Message sent successfully!</p>
          )}
        </form>
      </div>
    );
  }
}

export default ContactUs;
