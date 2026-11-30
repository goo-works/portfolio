import { createContext, useContext, useCallback, useState } from "react";

type UIContextProps = {
  formatRelativeTime: (timestamp: number) => string;
  isDarkMode: boolean;
  setIsDarkMode: React.Dispatch<React.SetStateAction<boolean>>
}

const UIContext = createContext<UIContextProps | null>(null);

export function UIProvider({ children } : { children: React.ReactNode } ) {

  const formatRelativeTime = useCallback((timestamp: number) => {

    const now = new Date();
    const past = new Date(timestamp);
    const diffMs = now.getTime() - past.getTime();

    const diffSec = Math.floor(diffMs / 1000);
    const diffMin = Math.floor(diffSec / 60);
    const diffHour = Math.floor(diffMin / 60);
    const diffDay = Math.floor(diffHour / 60);

    if(diffSec < 60) return "今";
    if(diffMin < 60) return `${diffMin}分前`;
    if(diffHour < 24) return `${diffHour}時間前`;
    if(diffDay < 7) return `${diffDay}日前`;

    const yyyy = past.getFullYear();
    const mm = String(past.getMonth() + 1).padStart(2, "0");
    const dd = String(past.getDate()).padStart(2, "0");

    return `${yyyy}-${mm}-${dd}`;

  },[]);

  const [isDarkMode, setIsDarkMode] = useState<boolean>(false)


  return (
    <UIContext.Provider
    value={{
      formatRelativeTime,
      isDarkMode,
      setIsDarkMode
    }}
    >
      {children}
    </UIContext.Provider>
  )

}

export function useUI() {
  const context = useContext(UIContext);
  if(!context) throw new Error('useUIはUIProviderの中で使ってください');
  return context;
}