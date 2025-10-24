import React from "react";
import Header from "./Header";
import TodosLogic from "./TodosLogic";
import Navbar from "./NavBar";
import Modal from "./Modal";
import UncontrolledForm from "./UncontrolledForm";
import Form from "./Form";
import Form1 from "./Form1";
function TodoApp() {
  return (
    <>
      <Header />
      <TodosLogic />
      {/*  
      <Navbar />
      <Modal />
      <UncontrolledForm />
      <Form />
      <Form1 />*/}
    </>
  );
}

export default TodoApp;
