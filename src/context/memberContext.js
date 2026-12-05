import { createContext, useContext } from 'react'

export const MemberContext = createContext(null)

export const useMember = () => useContext(MemberContext)
