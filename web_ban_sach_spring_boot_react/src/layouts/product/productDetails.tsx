import React, { useEffect, useState } from "react";

import { Link, useParams } from "react-router-dom";
import { getBookById } from "../../api/BookAPI";
import BookModel from "../../models/BookModel";
import imageProduct from "./components/ImageProduct";
import ImageProduct from "./components/ImageProduct";
import ReviewProduct from "./components/ReviewProduct";
import renderRating from "../utils/RatingStar";
import numberFormat from "../utils/NumberFormat";


const ProductDetails: React.FC = () => {
    // lấy mã sách từ url
    const { bookId } = useParams();


    let bookIdNumber = 0;

    try {
        bookIdNumber = parseInt(bookId + '');
        if (Number.isNaN(bookIdNumber))
            bookIdNumber = 0;

    } catch (error) {
        bookIdNumber = 0;

        console.error("Lỗi khi chuyển đổi bookId sang số:", error);
    }
    // khai báo

    const [book, setBook] = useState<BookModel | null>(null);
    const [loadingData, setLoadingData] = useState(true);

    const [error, setError] = useState(null);



    useEffect(() => {
        getBookById(bookIdNumber)
            .then((book) => {
                setBook(book);
                setLoadingData(false);
            }

            )
            .catch((error) => {
                setError(error.message);
                setLoadingData(false);
            })

    }, [bookId]
    )
    if (loadingData) {

        return (
            <div>
                <h1>Đang tải dữ liệu...</h1>
            </div>
        )
    }

    if (error) {

        return (
            <div>
                <h1>Gặp lỗi khi tải dữ liệu: {error}</h1>
            </div>
        );
    }

    if (!book) {
        return (
            <div>
                <h1>Sách không tồn tại !</h1>
            </div>
        );

    }

    // console.log(listImage[0]);
    return (
        <div className = "container">

            <div className="row mt-4 mb-4" >
                <div className="col-4">
                    <ImageProduct bookId = {bookIdNumber}/>
                </div>

                <div className="col-8">
                    <div className = "row">
                        <div className="col-8">
                            <h1>
                                {book.book_name}
                            </h1>
                            <h4>
                                {renderRating(book.average_rating?book.average_rating:0)}

                            </h4>
                             <h4>
                                {numberFormat(book.price)} VNĐ

                            </h4>
                            <h5>
                            {book.description}
                                </h5>
                        </div>
                        <div className="col-4">
                            Phần Đặt hàng
                        </div>
                    </div>
                </div>

            </div>

            <div className="row mt-4 mb-4" >
                <ReviewProduct bookId = {bookIdNumber}/>

            </div>
        </div>

    );
}

export default ProductDetails;