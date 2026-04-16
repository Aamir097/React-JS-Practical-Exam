import React from 'react'

const StudentForm = () => {
    return (
        <div className="container">
            <div className="row">
                <div className="col-md-6">
                    <form > 
                        <h2>Student List</h2>
                        <div className="mb-3 mt-5">
                            <label htmlFor="exampleInputStdname" className="form-label">Student Name</label>
                            <input type="text" className="form-control" id="Stdname" />
                        </div>
                          <div className="mb-3">
                            <label htmlFor="exampleInputRollNo" className="form-label">Roll No</label>
                            <input type="text" className="form-control" id="rollno" />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="exampleInputClass" className="form-label">Class</label>
                            <input type="text" className="form-control" id="class" />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="exampleInputAddress" className="form-label">Address</label>
                            <input type="text" className="form-control" id="Address" />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="exampleInputAddress" className="form-label">Contact No</label>
                            <input type="text" className="form-control" id="Address" />
                        </div>
                    </form>

                </div>
            </div>
        </div>
    )
}

export default StudentForm 