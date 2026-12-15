
import React from "react";

const Register = () => {
  return (
    <>
      <h1>Welcome to the Registration Page</h1>

      <form>
        <label>Name:</label><input type="text" name="uname" placeholder="Enter your name" /> <p></p>

        <label>Password:</label> <input type="password" name="psw" placeholder="Enter password" /><p></p>

        <label>Email:</label>  <input type="email" name="mail" placeholder="Enter email" /> <p></p>

        <label>Address:</label>  <input type="text" name="address" placeholder="Enter address" /> <p></p>

        <input type="submit" value="Register" />
      </form>
    </>
  );
};

export default Register;
