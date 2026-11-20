import React from "react";

import { my_request } from "./Request";
import ReviewModel from "../models/ReviewModel";


async function getReviewOneBook(endpoint: string): Promise<ReviewModel[]> {

    const result:ReviewModel[] = [];
   
    // gọi hàm request để truy vấn đến endpoint
    const response = await my_request(endpoint);

    // lấy ra json Sách

    const responseData = response._embedded.reviews;

    // console.log(responseData);

    for(const key in responseData) {

        result.push({
            review_id: responseData[key].reviewId,
            ratingScore: responseData[key].ratingScore,
            Feedback: responseData[key].Feedback,
            
            
     
        })
    }

    return result;


}


export async function getAllReviewOneBook(book_id: number): Promise<ReviewModel[]> {
     const endpoint:string = `http://localhost:8080/book/${book_id}/listReview`; 
     return getReviewOneBook(endpoint);

}

export async function getOneReviewOneBook(book_id: number): Promise<ReviewModel[]> {
     const endpoint:string = `http://localhost:8080/book/${book_id}/listReview?sort=reviewID,asc?page=0&size=1`; 
     return getReviewOneBook(endpoint);

}


