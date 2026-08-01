const inputs = [
  {
    type: "text",
    name: "name",
    placeholder: "Name",
    errorMessage: "Name shouldn't include any special character",
  },
  {
    type: "text",
    name: "lastName",
    placeholder: "Last Name",
    errorMessage: "Last Name shouldn't include any special character",
  },
  {
    type: "email",
    name: "email",
    placeholder: "Email",
    errorMessage: "It should be a valid email address!",
  },
  {
    type: "number",
    name: "phone",
    placeholder: "Phone",
    errorMessage: "It should be a valid Phone Number",
  },
];
export default inputs;
