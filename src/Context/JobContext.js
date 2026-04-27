import React,{useContext,createContext, useState, Children} from 'react';

const JobContext=createContext();

export const JobProvider=({ children })=>{
    const[job,setJob]=useState([
        {
         "id": "1",
         "title": "Delivery Executive",
         "company": "Swiggy",
         "location": "Bangalore",
         "salary": "₹15,000 - ₹25,000",
         "description": "Deliver food orders in your area."
        } ,{
         "id": "2",
         "title": "Delivery Executive",
         "company": "Swiggy",
         "location": "Bangalore",
         "salary": "₹15,000 - ₹25,000",
         "description": "Deliver food orders in your area."
        },
        {
         "id": "3",
         "title": "Delivery Executive",
         "company": "Zomato",
         "location": "Bangalore",
         "salary": "₹15,000 - ₹25,000",
         "description": "Deliver food orders in your area."
        },
        {
         "id": "4",
         "title": "Delivery Executive",
         "company": "Bisto",
         "location": "ranchi",
         "salary": "₹15,000 - ₹25,000",
         "description": "Deliver food orders in your area."
            
        },
        {
        "id": "5",
         "title": "Delivery Executive",
         "company": "only",
         "location": "Chennai",
         "salary": "₹15,000 - ₹25,000",
         "description": "Deliver food orders in your area."
        },
        {
        "id": "6",
         "title": "Delivery Executive",
         "company": "Swiggy",
         "location": "pune",
         "salary": "₹15,000 - ₹25,000",
         "description": "Deliver food orders in your area."
        }
    ])

    const getJobSearch=(searchText)=>{
        if (!searchText)return job;
        return job.filter((item)=>{
            const itemData=`${item.title} ${item.company} ${item.location} ${item.salary}`.toLowerCase();
            return  itemData.includes(searchText.toLowerCase());
        })
    }




    return(
        <JobContext.Provider value={{job,getJobSearch}}>
            {children}
        </JobContext.Provider>

    )
}

 export const useJob=()=>useContext(JobContext)
