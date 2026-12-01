import React, { useEffect, useState } from "react";

import BookModel from "../../../models/BookModel";
import ImageModel from "../../../models/ImageModel";
import { getAllImageOneBook, getOneImageOneBook } from "../../../api/ImageAPI";
import { Link } from "react-router-dom";
import renderRating from "../../utils/RatingStar";
import numberFormat from "../../utils/NumberFormat";

interface BookPropsInterface {
    book: BookModel;
}

const BookProps: React.FC<BookPropsInterface> = (props) => {


    const bookID:number = props.book.book_id;
    const [listImage, setListImage] = useState<ImageModel[]>([]);

    const [LoadingData, setLoadingData] = useState(true);

    const [error, setError] = useState(null);

    useEffect(() =>{
        getOneImageOneBook(bookID).then(
            imageData =>{
                setListImage(imageData);
                setLoadingData(false);
            }
        ).catch(
            error =>{
                setError(error.message);
            }

        )

    },[] // chỉ gọi 1 lần 
    )

   


    
    if(LoadingData) {

        return (
            <div>
                <h1>Đang tải dữ liệu...</h1>
            </div>
        )
    }

     if(error) {

        return (
            <div>
                <h1>Gặp lỗi khi tải dữ liệu: {error}</h1>
            </div>
        )
    }

    let imageData:string = " ";
    if (listImage[0] && listImage[0].image_data){
        imageData = listImage[0].image_data;
    }

    // console.log(listImage[0]);
    return (
        <div className="col-md-3 mt-2">
            <div className="card">
                <Link to = {`/book/${props.book.book_id}`} >
                 <img
                    src={imageData}
                    className="card-img-top"
                    alt={props.book.book_name}
                    style={{ height: '200px' }}
                />
                </Link>
                
                <div className="card-body">
                    <Link to = {`/book/${props.book.book_id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                        <h5 className="card-title">{props.book.book_name}</h5>
                    </Link>

                        <p className="card-text">{props.book.description}</p>
                    
                    <div className="price row">
                        <span className="original-price col-6 text-end">
                            <del>{numberFormat(props.book.original_price)}</del>
                        </span>

                        <span className="discounted-price col-6 text-end">
                            <strong>{numberFormat(props.book.price)}</strong>
                        </span>
                    </div>

                    <div className="row mt-2" role="group">
                        <div className="col-6">
                           {renderRating(props.book.average_rating?props.book.average_rating:0)}
                        </div>

                        <div className="col-6 text-end">
                             <a
                                href="#"
                                className="btn btn-secondary btn-block me-2"
                            >
                                <i className="fas fa-heart"></i>
                            </a>
                            <button className="btn btn-danger btn-block">
                                <i className="fas fa-shopping-cart"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default BookProps;