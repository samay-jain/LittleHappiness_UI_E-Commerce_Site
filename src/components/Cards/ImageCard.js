import React from 'react'
import "./ImageCard.css"
export default function ImageCard(props) {
    const cardImage = props.cardImage;
  return (
    <div className='imageCardParentContainer'>
        <img className='imageCardDisplayImage' src={cardImage} alt='imageOfCard'/>
    </div>
  )
}
