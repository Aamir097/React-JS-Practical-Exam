import React from 'react'
import { Routes, Route } from 'react-router-dom'
import StudentForm from './components/StudentForm'

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/add" element={<StudentForm />} />
    </Routes>
  )
}
const Login = () => {
  return (
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="col mt-5">
            <form>
              <div className="mb-3 col-md-9">
                <label className="form-label">Email</label>
                <input type="email" className="form-control" />
              </div>

              <div className="mb-3 col-md-9">
                <label className="form-label">Password</label>
                <input type="password" className="form-control" />
              </div>

              <a href="/add" className="btn btn-primary">
                Go to Add Student
              </a>

            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App 