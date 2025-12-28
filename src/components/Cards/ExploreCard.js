import React from 'react'
import "./ExploreCard.css"
export default function ExploreCard(props) {

    const img1 = props.img1;
    const img2 = props.img2;
    const img3 = props.img3;
    
  return (
    <div className='exploreCardParentContainer'>
      <div className='exploreCardParentColumn'>
        <div className='exploreCardRow'>
            <h4>{props.title}</h4>
        </div>
        <div className='exploreCardRow'>
            <img src={img1} className='exploreCardImage' alt='exploreCardImage'/>
            <img src={img2} className='exploreCardImage' alt='exploreCardImage'/>
            <img src={img3} className='exploreCardImage' alt='exploreCardImage'/>
        </div>
      </div>
    </div>
  )
}
