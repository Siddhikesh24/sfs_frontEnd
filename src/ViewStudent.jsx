import { useState, useEffect } from "react";
import axios from "axios";
import {ToastContainer,toast} from "react-toastify"
import {saveAs} from "file-saver"
import deleteIcon from "./assets/delete.png";
import editIcon from "./assets/edit.png";
import downloadIcon from "./assets/file.png";
import {useNavigate} from "react-router-dom"

function ViewStudent(){
    const [info,setInfo]=useState([]);
    const nav = useNavigate();

    const show = ()=>{
        let url = import.meta.env.VITE_BACKEND_VIEW_URL
        axios.get(url).then(res => {
            setInfo(res.data);
        }).catch(err=>{
            toast.error("server issue" + err);        
        })
    }

    useEffect(()=>{
        show()
    },[])

    const ds = (rno)=>{
        if(window.confirm("Are you sure?")){
            let data = {data:{rno:rno}};
            let url = import.meta.env.VITE_BACKEND_DELETE_URL;
            axios.delete(url,data).then(res=>{
                alert("record Deleted!");
                show();
            }).catch(error=>{
                console.log(error);
            })
        }
    }

    const us = (rno,name,marks)=>{
        nav("/editstudent",{state:{rno,name,marks}});
    }

    const dn = (rno,file,mime)=>{
        const bytes = new Uint8Array(file.data);
        const blob = new Blob([bytes],{type:mime});
        saveAs(blob,"student_" + rno +"." + mime.split("/")[1])
    }

    return(
        <>
            <ToastContainer/>
            <table className="reviews-table">
                <thead>
                    <tr>
                        <th>Roll No</th>
                        <th>Name</th>
                        <th>Marks</th>
                        <th>Delete</th>
                        {/* <th>Edit</th> */}
                        <th>Download</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        info.map((e)=>(
                            <tr key={e.rno}>
                                <td>{e.rno}</td>
                                <td>{e.name}</td>
                                <td>{e.marks}</td>
                                <td><img src={deleteIcon} alt="Delete student" onClick={()=>{ds(e.rno);}}/></td>
                                {/* <td><img src={editIcon} alt="Edit student" onClick={()=>{us(e.rno,e.name,e.marks);}}/></td> */}
                                <td><img src={downloadIcon} alt="Edit student" onClick={()=>{dn(e.rno,e.file,e.mime);}}/></td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>  
        </>
    )
}export default ViewStudent;