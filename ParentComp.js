import { useState } from "react";
import ChildComp1 from "./ChildComp1";
import ChildComp2 from "./ChildComp2";
import ChildComp3 from "./ChildComp3";


export default function ParentComp()
{
    //Child 1
    let name="Neha;"


    //Child 2
    const [username,setUsername]=useState("Riya");
    const [email,setEmail]=useState("r@gmail.com");

    //child 3
    const [emp,setEmp]=useState({
        "eid":101,
        "ename":"pooja",
        "dept":"Sales",
        "salary":200000

                                })

        //child 4
        const [allProduct,setAllProduct]=useState([
            {"pid":121,"pname":"pen","cost":30},
            {"pid":122,"pname":" ink pen","cost":40},
            {"pid":123,"pname":" ball pen","cost":50},
            {"pid":124,"pname":" gel pen","cost":60},


                             ]);

    
    return<div>
        <h2>Parent Comp</h2>
        <ChildComp1 name={name}></ChildComp1>
        <ChildComp2 uname={username} mail={email}></ChildComp2>
        <ChildComp3 employee={emp}></ChildComp3>
      
    </div>
}