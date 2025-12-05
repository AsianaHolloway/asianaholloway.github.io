import React from "react";

const StyleContext = React.createContext({
  isDark: false,
  changeTheme: () => {}
});

export const StyleProvider = ({ value, children }) => {
  return (
    <StyleContext.Provider value={value}>
      {children}
    </StyleContext.Provider>
  );
};

export default StyleContext;
