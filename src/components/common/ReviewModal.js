import React from 'react'
import "./ReviewModal.css"
import { Star } from "lucide-react";
import { formatDateTime } from '../utils/Validations';

export default function ReviewModal(props) {
    const review = props.review;
    const customerName = review.user.name;
    const comment = review.comment;
    const imageURL = `data:image/png;base64,${review.images.image}`;
    const reviewDate = review.createdOn;

    const handleClose = () => {
        props.setSelectedReview(null);
    };

    return (
        <div className='reviewModalParentContainer'>
            <div className='reviewModalBox'>
                

                <button className='reviewModalCloseButton' onClick={handleClose}>{window.LABELS.COMMONLY_USED.CLOSE_WINDOW_CROSS_SYMBOL}</button>
                <div className='reviewModalLeftImageSpace'>
                    <h3 className='reviewModalHeading'>{window.LABELS.REVIEW_MODAL.HEADING}</h3>
                    <img src={imageURL} alt='reviewImage' />
                </div>
                <div className='reviewModalRightTextSpace'>
                    <h3 className="reviewCardName">{customerName}</h3>
                    <p className="reviewCardComment">{window.LABELS.REVIEW_MODAL.REVIEWED_ON} {formatDateTime(reviewDate)}</p>
                    <div className="reviewCardStars">
                        {[...Array(5)].map((_, i) => (
                            <Star
                                key={i}
                                size={18}
                                className={i < review.rating ? "reviewCardStarFilled" : "reviewCardStarEmpty"}
                                fill={i < review.rating ? "#FBBF24" : "none"}
                            />
                        ))}
                    </div>
                    <p className="reviewCardComment">{comment}</p>
                </div>
            </div>
        </div>
    )
}
