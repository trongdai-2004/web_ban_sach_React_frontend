import React, { useEffect, useState } from "react";

import BookModel from "../../../models/BookModel";
import ImageModel from "../../../models/ImageModel";
import { getAllImageOneBook, getOneImageOneBook } from "../../../api/ImageAPI";
import { Link } from "react-router-dom";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";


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
            <style>{`
        .product-carousel .slide img {
            width: 100%;
            height: 430px;
            object-fit: contain;
        }

        .product-carousel .thumbs-wrapper {
            margin: 20px 0;
        }

        .product-carousel .thumbs {
            display: flex;
            justify-content: center;
            padding: 0;
        }

        .product-carousel .thumb {
            height: 132px;
            padding: 4px;
            border: 3px solid transparent;
            cursor: pointer;
        }

        .product-carousel .thumb img {
            width: 100%;
            height: 100%;
            object-fit: contain;
        }

        .product-carousel .thumb.selected {
            border: 3px solid #333;
        }

        .product-carousel .thumb:hover {
            border: 3px solid #888;
        }

        .product-carousel .control-dots .dot {
            width: 9px;
            height: 9px;
            box-shadow: none;
        }
    `}</style>

            {listImage.length > 0 && (
                <Carousel
                    className="product-carousel"
                    showArrows={false}
                    showStatus={false}
                    showIndicators={true}
                    showThumbs={true}
                    thumbWidth={90}
                    infiniteLoop={true}
                    autoPlay={false}
                    swipeable={true}
                    selectedItem={
                        image ? Math.max(0, listImage.indexOf(image)) : 0
                    }
                    onChange={(index: number) => {
                        selectImage(listImage[index]);
                    }}
                >
                    {listImage.map((item, index) => (
                        <div key={index}>
                            <img
                                src={item.image_data}
                                alt={`Ảnh sách ${index + 1}`}
                            />
                        </div>
                    ))}
                </Carousel>
            )}
        </div>
    );

}






export default ImageProduct;