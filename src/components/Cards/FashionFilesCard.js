import React from 'react'
import "./FashionFilesCard.css"
export default function FashionFilesCard(props) {
    const title = props.title;
    const image1 = props.img1;
    const image2 = props.img2;
    const image3 = props.img3;
    const image4 = props.img4;
  return (
    <div className='fashionFilesCardParentContainer'>
        <h4>{title}</h4>
        <div className='fashionFilesCardRow'>
            <div className='fashionFilesCardColumn'>
                <img className='fashionFilesCardImage' src={image1} alt='fashionImage1'/>
                <img className='fashionFilesCardImage' src={image2} alt='fashionImage2'/>
            </div>
            <div className='fashionFilesCardColumn'>
                <img className='fashionFilesCardImage' src={image3} alt='fashionImage3'/>
                <img className='fashionFilesCardImage' src={image4} alt='fashionImage4'/>
            </div>
        </div>
    </div>
  )
}
