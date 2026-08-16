import { useContext } from "react";
import { AuthContext } from "../services/auth.context";
import { login, register, logout } from "../services/auth.api";

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error("useAuth must be used within an AuthProvider");

    const { user, setUser, loading, setLoading } = context;

    const handleLogin = async ({ email, password }) => {
        setLoading(true);
        let data = null;
        try {
            data = await login({ email, password });
            setUser(data.user ?? data);
        } catch (err) {
            // rethrow so callers (components) can handle and read server message
            throw err;
        } finally {
            setLoading(false);
        }
        return data;
    };

    const handleRegister = async ({ username, email, password }) => {
        setLoading(true);
        let data = null;
        try {
            data = await register({ username, email, password });
            setUser(data.user ?? data);
        } catch (err) {
            throw err;
        } finally {
            setLoading(false);
        }
        return data;
    };

    const handleLogout = async () => {
        setLoading(true);
        await logout();
        setUser(null);
        setLoading(false);
    };

    return { user, loading, handleLogin, handleRegister, handleLogout };
};
