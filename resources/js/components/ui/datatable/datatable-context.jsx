import { createContext, useContext } from 'react';

export const DatatableContext = createContext({
    isLoading: false,
    setIsLoading: null,
});

export const useDatatableContext = () => {
    const context = useContext(DatatableContext);
    if (!context) {
        throw new Error('useDatatableContext must be used within a DatatableProvider');
    }
    return context;
}
