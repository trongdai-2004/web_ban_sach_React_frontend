import React, { useState } from "react"
import { Form } from "react-router-dom"



const Login = () => {

    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')


    const handleLogin = () => {
        const loginRequest = {
            username: username,
            password: password
        };

        fetch('http://localhost:8080/account/login',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(loginRequest)
            }

        ).then(
            (response) => {
                if (response.ok) {
                    return response.json();

                } else {
                    throw new Error("Đằn nhập thất bại !")
                }
            }


        ).then(
            (data) => {

                // Xử lý đăng nhập thành công
                const { jwt } = data;
                // lưu token vào localstorge hoặc cookie
                localStorage.setItem('token', jwt);

                // điều hướng đến trang chính hoặc thực hiện các tác vụ sau đăng nhập
                setError('Đăng nhập Thành công');


            }
        ).catch((error) => {
            // xử lý lỗi đăg nhập
            console.error('Đăng nhập thất bại: ', error);
            setError('Đăng nhập thất bại. Vui lòng kiểm tra lại tên đăng nhập và mật khẩu.');
        }
        )

    }
    return (
        <div className="container">

            <div className="form-signin">
                <h1 className="h3 mb-3 font-weight-normal">
                    Đăng Nhập
                </h1>

                <label className="sr-only">Tên đăng nhập</label>
                <input
                    type="Username"
                    id="Username"
                    className="form-control mb-2"
                    placeholder="Email address"
                    required
                    autoFocus
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />

                <label className="sr-only">Password</label>
                <input
                    type="password"
                    id="inputPassword"
                    className="form-control mb-2"
                    placeholder="Password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <div className="checkbox mb-3">
                    <label>
                        <input type="checkbox" value="remember-me" /> Remember me
                    </label>
                </div>

                <button
                    className="btn btn-lg btn-primary btn-block"
                    type="button"
                    onClick={handleLogin}
                >
                    Đăng Nhập
                </button>
                {error && <div style={{ color: 'red' }}>{error} </div>}
            </div>
        </div>
    );

}


export default Login