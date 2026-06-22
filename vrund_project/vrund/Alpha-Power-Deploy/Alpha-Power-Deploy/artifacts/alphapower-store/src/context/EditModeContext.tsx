import { createContext, useContext } from 'react';

interface EditModeContextType {
  isEditMode: boolean;
}

export const EditModeContext = createContext<EditModeContextType>({ isEditMode: false });

export function useEditMode() {
  return useContext(EditModeContext);
}
