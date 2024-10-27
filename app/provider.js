"use client";
import { useUser } from "@clerk/nextjs";
import React, { useEffect, useState } from "react";
import axios from "axios";
import {UserDetailContext} from "../app/_context/UserDetailContext"
function Provider({ children }) {
  const { user } = useUser();
  const [userDetail,setUserDetail]=useState([])
  useEffect(() => {
    if (user) verifyUser();
  }, [user]);

  const verifyUser = async () => {
    try {
      const dataResult = await axios.post("/api/verify-user", { user });
      setUserDetail(dataResult.data.result);
    } catch (error) {
      console.error("Verification error:", error);
    }
  };

  return( 
    <UserDetailContext value={{userDetail,setUserDetail}}>
  <div>
    {children}
    </div>
    </UserDetailContext>
    )
  ;
}

export default Provider;
