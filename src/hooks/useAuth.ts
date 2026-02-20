import { useUser } from "@/store/features/user/useUser";
const useAuth = () => {
  const { logoutUser } = useUser();

  const handleLogout = async () => await logoutUser();

  return {
    handleLogout,
  };
};

export default useAuth;
