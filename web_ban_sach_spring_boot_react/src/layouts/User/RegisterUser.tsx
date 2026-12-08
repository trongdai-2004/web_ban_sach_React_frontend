import { useState } from "react";

function RegisterUser() {

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [lastName, setLastName] = useState("");
    const [firstname, setFirstname] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [password, setPassword] = useState("");
    const [resetPassword, setResetPassword] = useState("");
    const [gender, setGender] = useState("M");

    // các biến báo lỗi 

    const [errorUserName, setErrorUserName] = useState("");
    const [errorEmail, setErrorEmail] = useState("");

    const [errorPassword, setErrorPassword] = useState("");
    const [errorResetPassword, setErrorResetPassword] = useState("");
    const [message, setMessage] = useState("");


    // xử lý thông tin 
    const handleSubmit = async (e: React.FormEvent) => {
        setErrorUserName("");
        setErrorEmail("");
        setErrorPassword("");
        setErrorResetPassword("");

        // tránh click liên tục
        e.preventDefault();

        //kiểm tra điều kiện và gián kết quả vào biến
        const isUserNameExists = !await checkUserName(username);
        const isEmailExists = !await checkEmail(email);
        const isPasswordInvalid = !await checkPassword(password);
        const isResetPasswordInvalid = !checkResetPassword(resetPassword);


        if (isUserNameExists && isEmailExists && isPasswordInvalid && isResetPasswordInvalid) {
            try {
                const url = 'http://localhost:8080/account/register';

                const response = await fetch(url, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',

                    },
                    body: JSON.stringify({
                        userName: username,
                        email: email,
                        lastName: lastName,
                        firstName: firstname,
                        phoneNumber: phoneNumber,
                        password: password,
                        gender: gender,
                        activated:0,
                        activationCode: ""
                    })
                }
                );

                if (response.ok) {
                    setMessage("Đăng ký thành công");
                } else {
                    setMessage("Đăng ký thất bại");
                }
            } catch (error) {
                setMessage("Đăng ký thất bại");
            }

        }
    }



    // kiểm tra tên đăng nhập   

    const checkUserName = async (userName: string) => {

        // endpoint kiểm tra trùng lặp
        const url = `http://localhost:8080/user/search/existsByUserName?userName=${userName}`;
        // call api
        try {
            const response = await fetch(url);


            const data = await response.text();
            if (data === "true") {
                setErrorUserName("Tên người dùng đã tồn tại");
                return true;
            }
            return false;

        } catch (error) {
            console.error("Lỗi khi kiểm tra trùng lặp tên người dùng:", error);
            return false;
        }
    }

    const handleChangeUsername = (e: React.ChangeEvent<HTMLInputElement>) => {
        // thay đổi giá trị 
        setUsername(e.target.value);

        // kiềm tra trùng lặp
        setErrorUserName("");

        // kiểm tra sự tồn tại
        return checkUserName(e.target.value);
        ///////////////////////////////////////////////////////////////
        // kiểm tra email

    }

    const checkEmail = async (email: string) => {

        // endpoint kiểm tra trùng lặp
        const url = `http://localhost:8080/user/search/existsByEmail?email=${email}`;
        // call api
        try {
            const response = await fetch(url);


            const data = await response.text();
            if (data === "true") {
                setErrorEmail("Email đã tồn tại");
                return true;
            }
            return false;

        } catch (error) {
            console.error("Lỗi khi kiểm tra trùng lặp email:", error);
            return false;
        }
    }

    const handleChangeEmail = (e: React.ChangeEvent<HTMLInputElement>) => {
        // thay đổi giá trị 
        setEmail(e.target.value);

        // kiềm tra trùng lặp
        setErrorEmail("");

        // kiểm tra sự tồn tại
        return checkEmail(e.target.value);


    }



    const checkPassword = async (password: string) => {
        const passwordRegex = /^(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;
        if (!passwordRegex.test(password)) {
            setErrorPassword("Mật khẩu phải có ít nhất 8 ký tự và bao gồm ít nhất 1 ký tự đặc biệt (!@#$%^&*)");
            return true;
        } else {
            setErrorPassword(""); // Mật khẩu hợp lệ
            return false;
        }

    }

    const handleChangePassword = (e: React.ChangeEvent<HTMLInputElement>) => {
        // thay đổi giá trị 
        setPassword(e.target.value);

        // kiềm tra trùng lặp
        setErrorPassword("");

        // kiểm tra sự tồn tại
        return checkPassword(e.target.value);


    }

    // kiểm tra mật khẩu lặp lại 

    const checkResetPassword = (resetPassword: string) => {
        if (resetPassword !== password) {
            setErrorResetPassword("Mật khẩu không trùng khớp.");
            return true;
        } else {
            setErrorResetPassword(""); // Mật khẩu trùng khớp
            return false;
        }

    }

    const handleChangeResetPassword = (e: React.ChangeEvent<HTMLInputElement>) => {
        // thay đổi giá trị 
        setResetPassword(e.target.value);

        // kiềm tra trùng lặp
        setErrorResetPassword("");

        // kiểm tra sự tồn tại
        return checkResetPassword(e.target.value);


    }





    return (
        <div className="container">
            <h1 className="mt-5 text-center">Đăng ký tài khoản</h1>
            <div className="mb-3 col-md-6 col-12   mx-auto">
                <form onSubmit={handleSubmit} className="form">
                    <div className="mb-3">
                        <label htmlFor="username" className="form-label">Tên người dùng</label>
                        <input
                            type="text"
                            id="username"
                            className="form-control"
                            value={username}
                            onChange={handleChangeUsername}


                        />
                        <div style={{ color: 'red' }}> {errorUserName}</div>
                    </div>


                    <div className="mb-3">
                        <label htmlFor="email" className="form-label">Email</label>
                        <input
                            type="text"
                            id="email"
                            className="form-control"
                            value={email}
                            onChange={handleChangeEmail}


                        />

                        <div style={{ color: 'red' }}> {errorEmail}</div>
                    </div>


                    <div className="mb-3">
                        <label htmlFor="password" className="form-label">Mật khẩu</label>
                        <input
                            type="password"
                            id="password"
                            className="form-control"
                            value={password}
                            onChange={handleChangePassword}


                        />

                        <div style={{ color: 'red' }}> {errorPassword}</div>
                    </div>



                    <div className="mb-3">
                        <label htmlFor="password" className="form-label"> nhập lại Mật khẩu</label>
                        <input
                            type="password"
                            id="resetPassword"
                            className="form-control"
                            value={resetPassword}
                            onChange={handleChangeResetPassword}


                        />

                        <div style={{ color: 'red' }}> {errorResetPassword}</div>
                    </div>


                    <div className="mb-3">
                        <label htmlFor="lastName" className="form-label">Họ và tên đệm</label>
                        <input
                            type="text"
                            id="lastName"
                            className="form-control"
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}

                        />


                    </div>


                    <div className="mb-3">
                        <label htmlFor="firstName" className="form-label">Tên</label>
                        <input
                            type="text"
                            id="firstName"
                            className="form-control"
                            value={firstname}
                            onChange={(e) => setFirstname(e.target.value)}

                        />


                    </div>


                    <div className="mb-3">
                        <label htmlFor="phoneNumber" className="form-label">Số điện thoại</label>
                        <input
                            type="text"
                            id="phoneNumber"
                            className="form-control"
                            value={phoneNumber}
                            onChange={(e) => setPhoneNumber(e.target.value)}

                        />


                    </div>


                    <div className="mb-3">
                        <label htmlFor="gender" className="form-label">Giới tính</label>
                        <input
                            type="text"
                            id="gender"
                            className="form-control"
                            value={gender}
                            onChange={(e) => setGender(e.target.value)}

                        />


                    </div>

                    <div className="text-center">
                        <button type="submit" className="btn btn-primary">Đăng Ký</button>
                        <div style={{ color: 'green' }}> {message}</div>

                    </div>




                </form>

            </div>

        </div>
    );

}

export default RegisterUser;