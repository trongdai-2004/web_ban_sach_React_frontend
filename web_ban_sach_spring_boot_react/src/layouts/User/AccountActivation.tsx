import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

function AccountActivation() {

    const { email, activationCode } = useParams();

    const [isActivated, setIsActivated] = useState(false);
    const [message, setMessage] = useState("");

    useEffect(() => {

        if (email && activationCode) {
            handleAccountActivation(email, activationCode);
        } else {
            setMessage("Đường dẫn kích hoạt không hợp lệ");
        }

    }, [email, activationCode]);

    const handleAccountActivation = async (
        email: string,
        activationCode: string
    ) => {

        try {

            const url: string =
                `http://localhost:8080/account/activate?email=${encodeURIComponent(email)}&activationCode=${encodeURIComponent(activationCode)}`;

            const response = await fetch(url, {
                method: "GET"
            });

            if (response.ok) {
                setIsActivated(true);
            } else {
                setMessage(await response.text());
            }

        } catch (error) {
            console.error(error);
            setMessage("Lỗi kết nối đến máy chủ");
        }
    }

    return (
        <div className="container mt-5">
            <h1>Kích hoạt tài khoản</h1>

            {isActivated
                ? (
                    <p className="text-success">
                        Tài khoản của bạn đã được kích hoạt thành công.
                    </p>
                )
                : (
                    <p className="text-danger">
                        {message}
                    </p>
                )
            }
        </div>
    )
}

export default AccountActivation;