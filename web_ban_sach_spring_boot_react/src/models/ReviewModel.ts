class ReviewModel{
    review_id: number;
    ratingScore?: number;
    Feedback?: string;
    
    


    constructor(
        review_id: number,
        ratingScore?: number,
        Feedback?: string,
           
    ){
        this.review_id = review_id;
        this.ratingScore = ratingScore;
        this.Feedback = Feedback;
    
    }
}

export default ReviewModel;