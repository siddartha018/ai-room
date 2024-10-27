// UserDetailContext.js
"use client";
import React, { createContext, useState } from 'react';

export const UserDetailContext = createContext();

export function UserDetailProvider({ children }) {
    const [userDetail, setUserDetail] = useState({ credits: 8 }); // Initialize with default values

    return (
        <UserDetailContext.Provider value={[userDetail, setUserDetail]}>
            {children}
        </UserDetailContext.Provider>
    );
}
