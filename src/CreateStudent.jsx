import { useState, useRef } from "react";
import { ToastContainer, toast } from "react-toastify"
import axios from "axios"

function CreateStudent() {
    const rRno = useRef();
    const rName = useRef();
    const rMarks = useRef();
    const rFile = useRef();

    const [formData, setFormData] = useState({
        rno: "",
        name: "",
        marks: "",
        file: null,
        isSubmitting: false
    })

    const handleChange = (event) => {
        const { name, value, type, files } = event.target;

        setFormData(prev => ({
            ...prev,
            [name]:  type === "file" ? files[0] : value
        }));
    };



    const create = (event) => {
        event.preventDefault();

        if (!validation()) {
            return
        }

        setFormData(prev => ({
            ...prev,
            error: "",
            isSubmitting: true
        }));


        let rno = parseInt(formData.rno);
        let name = formData.name;
        let marks = parseFloat(formData.marks);
        let file = formData.file;

        let fdata = new FormData();
        fdata.append("rno",rno);
        fdata.append("name",name);
        fdata.append("marks",marks);
        fdata.append("file",file);

        let option = {headers : {"Content-Type":"multipart/form-data"}};

        let url = import.meta.env.VITE_BACKEND_SAVE_URL;
        axios.post(url, fdata, option)
            .then(res => {
                if(res.data.affectedRows === 1){
                toast.success("Data has been submited")}
                else if(res.data.errno === 1062){
                    toast.error("already exists");  
                }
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
                <h1>Create Student Record</h1>
                <ToastContainer />
                <form onSubmit={create}>
                    <div className="form-control">
                        <label htmlFor="rno">Roll no</label>
                        <input type="number" name="rno" id="rno" placeholder="Enter Roll no" onChange={handleChange} ref={rRno} value={formData.rno} />
                    </div>

                    <div className="form-control">
                        <label htmlFor="name">Name</label>
                        <input type="text" name="name" id="name" placeholder="Enter Name" onChange={handleChange} ref={rName} value={formData.name} />
                    </div>

                    <div className="form-control">
                        <label htmlFor="marks">Marks</label>
                        <input type="text" name="marks" id="marks" placeholder="Enter Marks" onChange={handleChange} ref={rMarks} value={formData.marks} />
                    </div>

                    <div className="form-control">
                        <label htmlFor="file">Choose File</label>
                        <input type="file" name="file" id="file" ref={rFile} onChange={handleChange}/>
                    </div>

                    <button type="submit" disabled={formData.isSubmitting}>{formData.isSubmitting ? "Creating Record..." : "Create Record"}</button>
                </form>
            </div>
        </>
    )

    function validation() {
        const inputs = [
            ["rno", "Roll No", rRno],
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

        // if (formData.file === null || formData.file.size > (1*1024*1024)){
        //     toast.error("File is empty or it's size is more than 1MB");
        //     rFile.current.focus()
        //     return false;
        // }

        return true;
    }

} export default CreateStudent;