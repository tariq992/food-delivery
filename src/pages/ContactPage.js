import React, { useState } from "react";
import styled from "styled-components";
import emailjs from "emailjs-com";

const ContactPage = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    preferredTime: "",
    message: "",
  });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("Sending...");

    emailjs
      .send(
        "service_1zjlvar",
        "template_igsb0aa",
        form,
        "HEiwAG8e9-HBp3_tE"
      )
      .then(
        () => {
          setStatus("Message sent successfully!");
          setForm({
            name: "",
            email: "",
            phone: "",
            address: "",
            preferredTime: "",
            message: "",
          });
        },
        (error) => {
          console.error(error);
          setStatus("Failed to send message. Please try again.");
        }
      );
  };

  return (
    <Container>
      <FormContainer>
        <Title>Contact Us</Title>
        <Description>
          Have a question, feedback, or need help with your food order? Fill out the form
          and we’ll get back to you shortly.
        </Description>
        <Form onSubmit={handleSubmit}>
          <Input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <Input
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            required
          />
          <Input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
            required
          />
          <Input
            type="text"
            name="address"
            placeholder="Delivery Address"
            value={form.address}
            onChange={handleChange}
            required
          />
          <Input
            type="time"
            name="preferredTime"
            placeholder="Preferred Delivery Time"
            value={form.preferredTime}
            onChange={handleChange}
          />
          <TextArea
            name="message"
            rows="5"
            placeholder="Your Message or Special Instructions"
            value={form.message}
            onChange={handleChange}
          />
          <Button type="submit">Send Message</Button>
          <Status>{status}</Status>
        </Form>
      </FormContainer>
    </Container>
  );
};

export default ContactPage;

// Styled Components
const Container = styled.div`
  min-height: 100vh;
  display: flex;
  background: #fff;
  align-items: center;
  justify-content: center;
  padding: 20px;
`;

const FormContainer = styled.div`
  background: #d3b7b71a;
  padding: 40px;
  border: 3px solid #7461611a;
  box-shadow: 0 10px 30px #9282821a;
  max-width: 600px;
  width: 100%;
`;

const Title = styled.h2`
  margin-bottom: 10px;
  text-align: center;
  font-size: 30px;
  color: #333;
`;

const Description = styled.p`
  text-align: center;
  margin-bottom: 20px;
  font-size: 16px;
  color: #666;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
`;

const Input = styled.input`
  padding: 12px 16px;
  margin-bottom: 15px;
  border: 1px solid #ccc;
  border-radius: 8px;
  font-size: 16px;
`;

const TextArea = styled.textarea`
  padding: 12px 16px;
  border: 1px solid #ccc;
  border-radius: 8px;
  resize: none;
  font-size: 16px;
  margin-bottom: 15px;
`;

const Button = styled.button`
  background: #e72b2bff;
  color: white;
  padding: 14px;
  border: none;
  border-radius: 8px;
  font-size: 17px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.3s ease;
  &:hover {
    background: #b32222ff;
  }
`;

const Status = styled.p`
  margin-top: 10px;
  font-size: 14px;
  color: #333;
  text-align: center;
`;
