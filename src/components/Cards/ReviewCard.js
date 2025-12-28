import { Star } from "lucide-react";
import "./ReviewCard.css";

const ReviewCard = (props) => {
  const review = props.review;
  
  return (
    <div className="reviewCardContainer">
      <div className="reviewCardHeader">
        <div>
          <h3 className="reviewCardName">{review.user.name}</h3>
          <div className="reviewCardStars">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={18}
                className={i < review.rating ? "reviewCardsStarFilled" : "reviewCardsStarEmpty"}
                fill={i < review.rating ? "#ed54a4" : "none"}
              />
            ))}
          </div>
        </div>
      </div>
      <p className="reviewCardComment">{review.comment}</p>
    </div>
  );
};

export default ReviewCard;