import { UserContext } from "../main";

const AuthProvider = ({ children }) => {
  const userDate = {
    name: "John Doe",
    email: "demo@gmail.com",
  };
  return (
    <UserContext.Provider value={{ userDate }}>{children}</UserContext.Provider>
  );
};

export default AuthProvider;
