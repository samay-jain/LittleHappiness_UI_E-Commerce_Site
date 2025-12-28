import React from 'react'
import "./ImageGridCard.css"

export default function imageGridCard(props) {
  return (
    <div className='imageGridCardParent'>
      <div className='imageGridCardRow'>
        <img className='imageGridCardImage' src={`data:image/png;base64,${props.image1}`}alt='productImage1'/>

        <img className='imageGridCardImage' src={`data:image/png;base64,${props.image2}`}alt='productImage1'/>

        <img className='imageGridCardImage' src={`data:image/png;base64,${props.image3}`}alt='productImage1'/>

        <img className='imageGridCardImage' src={`data:image/png;base64,${props.image4}`}alt='productImage1'/>
      </div>
    </div>
  )
}
