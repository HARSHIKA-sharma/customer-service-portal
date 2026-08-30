import React from "react";
import { useState, useEffect } from 'react';
import { connect } from 'react-redux';
import { Navigate } from 'react-router-dom';

import { Button, Form, Col, Row } from 'react-bootstrap';
import '../css/style.css';
import { loginAction } from '../actions/action';
import Spinner from './Spinner';

function Login(props) {
    const [isValid, setIsValid] = useState(false);
    const [login, setLogin] = useState({ username: "", password: "" });
    const [loading, setLoading] = useState(false);

    const onFnf = () => {
        alert("This functionality is yet to be implemented.");
    };

    const handleLoginChange = (e) => {
        let tempLogin = Object.assign({}, login, { [e.target.name]: e.target.value });
        setLogin(tempLogin);
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        setLoading(true);
        props.login(login);
    };

    // Stop the spinner once we get a response (success or failure)
    useEffect(() => {
        if (loading) setLoading(false);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [props.authState, props.loginFailed]);

    useEffect(() => {
        if (!isValid) {
            document.body.style.background = "url('/Images/bg2.jpg') no-repeat center center fixed";
            document.body.style.backgroundSize = "cover";
        }
    }, [isValid]);

    return (
        <>
            {props.authState ? <Navigate to="/purchasedItems" /> : <div className="form-layout">
                <div className={"panel-heading"}>
                    <div className="panel-heading-left">
                        <h3>Sign up now</h3>
                        <p>Get access to your orders and chat for support.</p>
                    </div>
                    <div className="panel-heading-right">
                        <span className="glyphicon glyphicon-pencil"></span>
                    </div>
                </div>
                <div id="divLogin" className={"bgImage panel-body"}>

                    {props.loginFailed && (
                        <div className="login-error">Invalid username or password. Please try again.</div>
                    )}

                    {loading ? <Spinner /> : (
                        <Form horizontal="true" onSubmit={handleSubmit}>
                            <Form.Group controlId="formHorizontalUsername" className="mb-2">
                                <Col sm={12}>
                                    <Form.Control size="lg" name="username" className="input-lg" onChange={handleLoginChange} type="text" placeholder="Enter Username" autoComplete='off' />
                                </Col>
                            </Form.Group>

                            <Form.Group controlId="formHorizontalPassword" className="mb-2">
                                <Col sm={12}>
                                    <Form.Control size="lg" name="password" className="input-lg" onChange={handleLoginChange} type="password" placeholder="Password" autoComplete='off' />
                                </Col>
                            </Form.Group>

                            <Form.Group as={Row}>
                                <Col sm={4}>
                                    <Button className="ml1 ms-4" variant="success" type="submit"> Sign in </Button>
                                </Col>
                                <Col sm={8}>
                                    <Button className="ms-5" variant="link" onClick={onFnf}> Terms and Conditions </Button>
                                </Col>
                            </Form.Group>
                        </Form>
                    )}
                </div>
            </div>}
        </>
    );
}

const mapStateToProps = (state) => {
    return {
        authState: state.login.isAuthed,
        loginFailed: state.login.loginFailed
    }
};

const mapDispatchToProps = (dispatch) => {
    return {
        login: (data) => dispatch(loginAction(data))
    }
};

export default connect(mapStateToProps, mapDispatchToProps)(Login);