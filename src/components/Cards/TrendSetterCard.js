import React from 'react'
import "./TrendSetterCard.css"
export default function TrendSetterCard(props) {
    const image1 = props.trendImg1;
    const image2 = props.trendImg2;
    const image3 = props.trendImg3;
    const image4 = props.trendImg4;
    const image5 = props.trendImg5;
    const image6 = props.trendImg6;
  return (
    <div className='trendSetterCardParentContainer'>
      <div className='trendSetterCardParentColumn'>
        <div className='trendSetterCardRow'>
            <h4>{props.title}</h4>
        </div>
        <div className='trendSetterCardRow'>
            <img className='trendSetterCardImage' src={image1} alt='trendSetterCardImage'/>
            <img className='trendSetterCardImage' src={image2} alt='trendSetterCardImage'/>
            <img className='trendSetterCardImage' src={image3} alt='trendSetterCardImage'/>
        </div>
        <div className='trendSetterCardRow'>
            <img className='trendSetterCardImage' src={image4} alt='trendSetterCardImage'/>
            <img className='trendSetterCardImage' src={image5} alt='trendSetterCardImage'/>
            <img className='trendSetterCardImage' src={image6} alt='trendSetterCardImage'/>
        </div>
      </div>
    </div>
  )
}
