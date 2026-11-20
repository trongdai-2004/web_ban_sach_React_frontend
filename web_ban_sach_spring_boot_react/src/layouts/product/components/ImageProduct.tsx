import React, { useEffect, useState } from "react";

import BookModel from "../../../models/BookModel";
import ImageModel from "../../../models/ImageModel";
import { getAllImageOneBook, getOneImageOneBook } from "../../../api/ImageAPI";
import { Link } from "react-router-dom";
import { Carousel } from "react-responsive-carousel";


interface ImageProduct {
    bookId: number;
}

const ImageProduct: React.FC<ImageProduct> = (props) => {


    const bookID: number = props.bookId;

    const [listImage, setListImage] = useState<ImageModel[]>([]);

    const [LoadingData, setLoadingData] = useState(true);

    const [error, setError] = useState(null);
    const [image, setImageCurrentlySelected] = useState<ImageModel | null>(null);


    const selectImage = (image: ImageModel) => {
        setImageCurrentlySelected(image);
    }
    useEffect(() => {
        getAllImageOneBook(bookID).then(
            list => {
                setListImage(list);
                if (list.length > 0) {
                    setImageCurrentlySelected(list[0]);
                }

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



    // console.log(listImage[0]);

    return (
        <div className="w-100">
            {/* ẢNH SẢN PHẨM CHÍNH */}
            <div
                className="d-flex justify-content-center align-items-center bg-white rounded-3 border p-3"
                style={{ height: "380px" }}
            >
                {image && (
                    <img
                        src={image.image_data}
                        alt="Ảnh bìa sách"
                        className="img-fluid"
                        style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "contain"
                        }}
                    />
                )}
            </div>

            {/* DANH SÁCH ẢNH NHỎ */}
            <div className="d-flex justify-content-center gap-2 mt-3 flex-wrap">
                {listImage.map((item, index) => (
                    <div
                        key={index}
                        onClick={() => selectImage(item)}
                        className={`border rounded-2 p-2 ${image === item
                                ? "border-danger border-2"
                                : "border-light"
                            }`}
                        style={{
                            width: "75px",
                            height: "85px",
                            cursor: "pointer"
                        }}
                    >
                        <img
                            src={item.image_data}
                            alt={`Ảnh ${index + 1}`}
                            className="w-100 h-100"
                            style={{ objectFit: "contain" }}
                        />
                    </div>
                ))}
            </div>
        </div>
    );

}



export default ImageProduct;