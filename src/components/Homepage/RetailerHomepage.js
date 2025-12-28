import React from 'react'
import "./RetailerHomepage.css"
import RetailerProductList from '../retailer/products/RetailerProductList'

export default function RetailerHomepage() {
  return (
    <div className='retailerHomepageParentContainer'>
      <div className='retailerHomepageRightColumn'>
        <RetailerProductList/>
      </div>
    </div>
  )
}
