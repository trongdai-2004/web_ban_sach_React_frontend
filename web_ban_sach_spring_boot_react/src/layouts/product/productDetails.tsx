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

    const [quantity, setQuantity] = useState(1);


    const increaseQuantity = () => {

        const inventorQuantity = (book && book.quantity ? book.quantity : 0);

        if (quantity < inventorQuantity) {
            setQuantity(quantity + 1);
        }
    }

    const reduceQuantity = () => {
        if (quantity > 1) {
            setQuantity(quantity - 1);
        }
    }


      const handleByNow = () => {
       
    }
      const handleAddCart = () => {
        
    }




    const handleQuantityChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const quantityNew = parseInt(event.target.value);
        const inventoryQuantity = (book && book.quantity ? book.quantity : 0);

        if (!isNaN(quantityNew) && quantityNew >= 1 && quantityNew <= inventoryQuantity) {
            setQuantity(quantityNew);
        }
    }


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
        <div className="container">

            <div className="row mt-4 mb-4" >
                <div className="col-4">
                    <ImageProduct bookId={bookIdNumber} />
                </div>

                <div className="col-8">
                    <div className="row">
                        <div className="col-8">
                            <h1>
                                {book.book_name}
                            </h1>
                            <h4>
                                {renderRating(book.average_rating ? book.average_rating : 0)}

                            </h4>
                            <h4>
                                {numberFormat(book.price)} VNĐ

                            </h4>
                            <h5>
                                {book.description}
                            </h5>
                        </div>
                        <div className="col-4">
                            <div>
                                <div className="mt-2">số lượng</div>
                                <div className="d-flex align-items-center">
                                    <button className="btn btn-outline-secondary me-2" onClick={reduceQuantity}>-</button>
                                    <input
                                        className="form-control text-center"
                                        type="number"
                                        value={quantity}
                                        min={1}
                                        onChange={handleQuantityChange}

                                    />
                                    <button className="btn btn-outline-secondary ms-2" onClick={increaseQuantity}>+</button>




                                </div>

                                {
                                    book.price && (
                                        <div className="mt-2 text-center" >
                                            số tiền tạm tính <br />

                                            <h4>{numberFormat(quantity * book.price)}  VND</h4>
                                        </div>

                                    )
                                }

                                   <button className="btn btn-outline-secondary mt-2 w-100" onClick = {handleByNow}>
                                    Mua ngay
                                </button>

                                <button className="btn btn-danger mt-2 w-100" onClick = {handleAddCart}>
                                    Thêm vào giỏ hàng
                                </button>
                     
                            </div>
                        </div>
                    </div>
                </div>

            </div>

            <div className="row mt-4 mb-4" >
                <ReviewProduct bookId={bookIdNumber} />

            </div>
        </div>

    );
}

export default ProductDetails;