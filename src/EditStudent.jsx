import { useState, useRef } from "react";
import { ToastContainer, toast } from "react-toastify"
import axios from "axios"
import { useLocation, useNavigate } from "react-router-dom"
function EditStudent() {
    const rName = useRef();
    const rMarks = useRef();
    
    const loc = useLocation();
    const nav = useNavigate();

    const [formData, setFormData] = useState({
        rno: loc.state.rno,
        name: loc.state.name,
        marks: loc.state.marks,
        isSubmitting: false
    })

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const us = (event) => {
        event.preventDefault();
        if (!validation()) {
            return
        }

        setFormData(prev => ({
            ...prev,
            isSubmitting: true
        }));

        let rno = parseInt(formData.rno);
        let name = formData.name;
        let marks = parseFloat(formData.marks);

        let data = { rno, name, marks }
        let url = import.meta.env.VITE_BACKEND_UPDATE_URL;
        axios.put(url, data)
            .then(res => {
                alert("record updateed")
                nav("/viewstudent")
                setFormData(prev => ({
                    ...prev,
                    isSubmitting: false
                }));
            })
            .catch(err => {
                toast.error("some issue" + err);
                setFormData(prev => ({
                    ...prev,
                    isSubmitting: false
                }));
            })

    }
    return (
        <>
            <div className="container">
                <h1>Update Student Record</h1>
                <ToastContainer />
                <form onSubmit={us}>
                    <div className="form-control">
                        <label htmlFor="rno">Roll no</label>
                        <input type="number" name="rno" id="rno" placeholder="Enter Roll no" value={formData.rno} onChange={handleChange} readOnly />
                    </div>

                    <div className="form-control">
                        <label htmlFor="name">Name</label>
                        <input type="text" name="name" id="name" placeholder="Enter Name" onChange={handleChange} ref={rName} value={formData.name} />
                    </div>

                    <div className="form-control">
                        <label htmlFor="marks">Marks</label>
                        <input type="text" name="marks" id="marks" placeholder="Enter Marks" onChange={handleChange} ref={rMarks} value={formData.marks} />
                    </div>

                    <button type="submit" disabled={formData.isSubmitting}>{formData.isSubmitting ? "Updating Record..." : "Update Record"}</button>
                </form>
            </div>
        </>
    )

    function validation() {
        const inputs = [
            ["name", "Name", rName],
            ["marks", "Marks", rMarks]
        ];

        for (const [id, label, ref] of inputs) {
            const input = document.getElementById(id);
            if (input.value.trim() === "") {
                toast.error(`Please enter ${label}`);
                ref.current.focus();
                return false;
            }
        }

        return true;
    }
} export default EditStudent;