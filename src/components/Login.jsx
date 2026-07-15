import React, { useState, useEffect } from 'react';
import { Form, FormGroup, Label, Input, Button, FormFeedback } from 'reactstrap';
import { useNavigate } from 'react-router-dom';

const initialForm = {
  email: '',
  password: '',
  terms: false,
};

const errorMessages = {
  email: 'Please enter a valid email address',
  password:
    'Password must be at least 8 characters and include an uppercase letter, a lowercase letter, a number, and a special character',
};

// Basic email pattern
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// "Strong" password: min 8 chars, at least one lowercase, one uppercase, one digit, one special char
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

export default function Login() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({ email: '', password: '' });
  const [isValid, setIsValid] = useState(false);
  const navigate = useNavigate();

  const handleChange = (event) => {
    let { name, value, type } = event.target;
    value = type === 'checkbox' ? event.target.checked : value;
    setForm({ ...form, [name]: value });
  };

  useEffect(() => {
    const isEmailValid = emailRegex.test(form.email);
    const isPasswordValid = passwordRegex.test(form.password);

    setErrors({
      email: form.email.length === 0 || isEmailValid ? '' : errorMessages.email,
      password:
        form.password.length === 0 || isPasswordValid ? '' : errorMessages.password,
    });

    setIsValid(isEmailValid && isPasswordValid && form.terms);
  }, [form]);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!isValid) return;

    // In a real app this would call the backend. For this exercise,
    // a valid form simply navigates to the success page.
    navigate('/success');
  };

  return (
    <Form onSubmit={handleSubmit} data-testid="login-form">
      <FormGroup>
        <Label for="exampleEmail">Email</Label>
        <Input
          id="exampleEmail"
          name="email"
          placeholder="Enter your email"
          type="email"
          onChange={handleChange}
          value={form.email}
          invalid={!!errors.email}
        />
        {errors.email && <FormFeedback>{errors.email}</FormFeedback>}
      </FormGroup>
      <FormGroup>
        <Label for="examplePassword">Password</Label>
        <Input
          id="examplePassword"
          name="password"
          placeholder="Enter your password"
          type="password"
          onChange={handleChange}
          value={form.password}
          invalid={!!errors.password}
        />
        {errors.password && <FormFeedback>{errors.password}</FormFeedback>}
      </FormGroup>
      <FormGroup check className="mb-3">
        <Input
          id="terms"
          name="terms"
          checked={form.terms}
          type="checkbox"
          onChange={handleChange}
        />{' '}
        <Label htmlFor="terms" check>
          I agree to terms of service and privacy policy
        </Label>
      </FormGroup>
      <FormGroup className="text-center p-4">
        <Button color="primary" disabled={!isValid} data-testid="login-button">
          Sign In
        </Button>
      </FormGroup>
    </Form>
  );
}
