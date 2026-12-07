"use client";
import {createContext,useContext} from "react";
import type {Role} from "@/lib/types";
export const RoleContext=createContext<Role|null>(null);
export const useRole=()=>useContext(RoleContext);
export function RoleProvider({role,children}:{role:Role|null;children:React.ReactNode}){return <RoleContext.Provider value={role}>{children}</RoleContext.Provider>}
