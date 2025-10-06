import './css/App.css';
import {useState} from "react";
import HabitTable from "./components/HabitTable";
import CreateUserForm from "./components/CreateUserForm";
import LoginForm from "./components/LoginForm";
import {AppBar,Drawer} from '@mui/material';

import {BrowserRouter, Link, Route, Routes} from "react-router-dom";
import AuthActions from "./actions/AuthActions";
import {StyledButton, StyledDrawer} from "./components/styles"

function App(props) {
    //AuthActions.logout();
    //console.log(AuthActions.getCurrentUser());
    //const [user, setUser] = useState();                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           AuthActions.getCurrentUser());
    const [loggedIn, setLoggedIn] = useState(AuthActions.getCurrentUser() !== null);

    const logInUser = () => {
        //setUser(username);
        setLoggedIn(AuthActions.getCurrentUser() !== null);
    }
    const logOutUser = () => {
        AuthActions.logout();
        setLoggedIn(AuthActions.getCurrentUser() !== null);
    }

  return (
    <div className="App">
        <header className="App-header" position="fixed">Habit Tracker</header>
        <BrowserRouter>
            <div className="Nav-container">
                <Drawer variant="permanent" anchor="left" classes={{root:"Nav-container"}} PaperProps={{ className: "Nav-container" }}>
                    <Link to="/auth/create-account" >
                        <StyledButton>Create Account</StyledButton>
                    </Link>
                    <Link to="/auth/login">
                        <StyledButton>Login</StyledButton>
                    </Link>
                    <Link to="/home">
                        <StyledButton>Home</StyledButton>
                    </Link>
                    <Link to="/auth/login">
                        <StyledButton onClick={logOutUser}>Log Out</StyledButton>
                    </Link>
                </Drawer>
            </div>
            <div className="Content-container">
                <Routes>
                    <Route path="/auth/create-account" element={<CreateUserForm/>}/>
                    <Route  path="/auth/login" exact element={<LoginForm logInUser = {logInUser} loggedIn={loggedIn}/>}/>
                    <Route path="/home" element={<HabitTable loggedIn = {loggedIn} logOutUser={logOutUser}/>}/>
                </Routes>
            </div>
        </BrowserRouter>
    </div>

  );
}

export default App;