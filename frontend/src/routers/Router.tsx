import { BrowserRouter } from "react-router";
import { AuthProvider } from "../features/auth/contexts/AuthContext";
import { AuthRouter } from "../features/auth/routers";
import { MeetingRouter } from "../features/meetings/routers";

export const Router = () => {
    return (
        <BrowserRouter>
            <AuthProvider>
                <AuthRouter />
                <MeetingRouter />
            </AuthProvider>
        </BrowserRouter>
    );
};