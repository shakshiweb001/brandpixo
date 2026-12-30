import { createContext, useContext } from 'react';

export const EnquiryContext = createContext({ open: () => {}, close: () => {} });
export const useEnquiry = () => useContext(EnquiryContext);
