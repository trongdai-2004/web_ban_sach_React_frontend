import React, { useEffect, useState } from "react";

import BookModel from "../../../models/BookModel";
import ImageModel from "../../../models/ImageModel";
import { getAllReviewOneBook } from "../../../api/ReviewAPI";
import ReviewModel from "../../../models/ReviewModel";
import { Star, StarFill, Stars } from "react-bootstrap-icons";
import renderRating from "../../utils/RatingStar";



interface ReviewProduct {
    bookId: number;
}

const ReviewProduct: React.FC<ReviewProduct> = (props) => {


    const bookID: number = props.bookId;

    const [listReview, setListReview] = useState<ReviewModel[]>([]);

    const [LoadingData, setLoadingData] = useState(true);

    const [error, setError] = useState(null);

    useEffect(() => {
        getAllReviewOneBook(bookID).then(
            listReview => {
                setListReview(listReview);


                setLoadingData(false);
            }
        ).catch(
            error => {
                setError(error.message);
            }

        )

    }, [] // chỉ gọi 1 lần 
    )


   


    if (LoadingData) {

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
        )
    }



    // console.log(listReview[0]);

    return (
        <div className="container mt-2 mb-2 text-center">
            <h4>Đánh giá sản phẩm</h4>

            {
                listReview.map((review, index) => (
                    <div className = "row mt-2 mb-2">

                        <div className = "col-4 text-end">
                            <p>{renderRating(review.ratingScore?review.ratingScore:0)}</p>
                        </div>
                        <div className = "col-8">
                            <p>{review.Feedback}</p>
                        </div>
                    </div>
                )
                )
            }
            
           
        </div>
    );

}



export default ReviewProduct;