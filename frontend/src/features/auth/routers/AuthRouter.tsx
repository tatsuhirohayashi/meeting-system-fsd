import { Route, Routes } from "react-router";
import { LoginPage, SignUpPage } from "../../../pages";
import { NAVIGATION_LIST } from "../../../shared/constants/navigation";

export const AuthRouter = () => {
    return (
        <Routes>
            <Route index path={NAVIGATION_LIST.LOGIN} element={<LoginPage />} />
            <Route path={NAVIGATION_LIST.SIGNUP} element={<SignUpPage />} />
        </Routes>
    );
};