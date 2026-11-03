import React from "react";
import Banner from "./components/Banner";
import Carousel from "./components/Carousel";

import ListProduct from "../product/ListProduct";
import { useParams } from "react-router-dom";

interface HomePageProps {
    searchKeywords: string
}


function HomePage({ searchKeywords }: HomePageProps) {

    const {categoryId} = useParams();
    let CategoryIdNumber = 0
    try {
        CategoryIdNumber = parseInt(categoryId+''); // NaN
    } catch (error) {
        CategoryIdNumber = 0;
        console.error("Erroor", error);
    }
    if (Number.isNaN(CategoryIdNumber))
        CategoryIdNumber = 0;

    return (
        <div>
            <Banner />
            <Carousel />
            <ListProduct searchKeywords={searchKeywords} categoryId={CategoryIdNumber} />
        </div>
    );
}

export default HomePage;