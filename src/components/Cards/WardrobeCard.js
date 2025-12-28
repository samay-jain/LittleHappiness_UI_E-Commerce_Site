import React from 'react'
import "./WardrobeCard.css"
export default function WardrobeCard(props) {
    const name = props.name;
    const img1 = props.wrImage1;
    const img2 = props.wrImage2;
    const img3 = props.wrImage3;
    const img4 = props.wrImage4;
    const img5 = props.wrImage5;
    const img6 = props.wrImage6;
    const img7 = props.wrImage7;
    const img8 = props.wrImage8;
    const img9 = props.wrImage9;
    const img10 = props.wrImage10;
    const img11 = props.wrImage11;
    const img12 = props.wrImage12;
  return (
    <div className='wardrobeCardParentContainer'>
      <div className='wardrobeCardParentColumn'>

        <div className='wardrobeCardRow'>
            <h4>{name}' Wardrobe</h4>
        </div>
        <div className='wardrobeCardRow'>
            <img className='wardrobeImg' src={img1} alt='wardrobeImg'/>
            <img className='wardrobeImg' src={img2} alt='wardrobeImg'/>
            <img className='wardrobeImg' src={img3} alt='wardrobeImg'/>
            <img className='wardrobeImg' src={img4} alt='wardrobeImg'/>
        </div>
        <div className='wardrobeCardRow'>
            <img className='wardrobeImg' src={img5} alt='wardrobeImg'/>
            <img className='wardrobeImg' src={img6} alt='wardrobeImg'/>
            <img className='wardrobeImg' src={img7} alt='wardrobeImg'/>
            <img className='wardrobeImg' src={img8} alt='wardrobeImg'/>
        </div>
        <div className='wardrobeCardRow'>
            <img className='wardrobeImg' src={img9} alt='wardrobeImg'/>
            <img className='wardrobeImg' src={img10} alt='wardrobeImg'/>
            <img className='wardrobeImg' src={img11} alt='wardrobeImg'/>
            <img className='wardrobeImg' src={img12} alt='wardrobeImg'/>
        </div>

      </div>
    </div>
  )
}
