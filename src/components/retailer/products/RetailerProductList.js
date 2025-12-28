import React, {useState} from 'react'
import "./RetailerProductList.css"
import { deleteRequest, generateHeaders, getRequest } from '../../utils/ApiHelper';
import { ENDPOINTS } from '../../config/Endpoints';
import Constants from '../../utils/Constants';
import editIcon from "../../../images/editIcon.png"
import deleteIcon from "../../../images/bin.png"
import ProductVariantListModal from '../modals/ProductVariantListModal';
import AddUpdateProductVariant from '../modals/AddUpdateProductVariant';
import AddProduct from '../../products/AddProduct';
import { deleteWarningAlert } from '../../utils/SentAlert';
import EditProductModal from './../modals/EditProductModal';

export default function RetailerProductList() {

    const [productsData, setProductsData] = useState(null);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [selectedProductVariant, setSelectedProductVariant] = useState(null);
    const [addNewProductVariant, setAddNewProductVariant] = useState(false);
    const [showAddNewProduct, setShowAddNewProduct] = useState(false);
    const [productToEdit, setProductToEdit] = useState(null);

    const getAllProducts = async() => {
        const response = await getRequest(ENDPOINTS.PRODUCT.GET_ALL_ADDED_BY_RETAILER, generateHeaders(sessionStorage.getItem(Constants.TOKEN)));
        setProductsData(response?.data);
    }

    if(!productsData) {
        getAllProducts();
    }

    const deleteProduct = async(productId) => {
        await deleteRequest(`${ENDPOINTS.PRODUCT.DELETE_PRODUCT}?id=${productId}`, generateHeaders(sessionStorage.getItem(Constants.TOKEN)));
        setProductsData(productsData.filter(product=> product.id!==productId));
    }


//   return (
//     <div className='retailerProductListParentContainer'>
//         <div className='retailerProductListProductHeadingAndBtnContainer'>
//             <h3 className='retailerProductListProductListHeading'>List of All Products</h3>
//             <button className='retailerProductListAddNewProductBtn' onClick={()=>setShowAddNewProduct(true)}>Add new product</button>
//         </div>
        
//         {
//             selectedProduct && <ProductVariantListModal productVariants={selectedProduct} setSelectedProduct={setSelectedProduct} setSelectedProductVariant={setSelectedProductVariant} setAddNewProductVariant={setAddNewProductVariant} getAllProducts={getAllProducts}/>
//         }

//         {
//             (selectedProductVariant || addNewProductVariant) && <AddUpdateProductVariant productId={selectedProduct?.id} productVariant={selectedProductVariant} setSelectedProductVariant={setSelectedProductVariant} setAddNewProductVariant={setAddNewProductVariant} getAllProducts={getAllProducts} setSelectedProduct={setSelectedProduct}/>
//         }

//         {
//             showAddNewProduct && <AddProduct setShowAddNewProduct={setShowAddNewProduct} getAllProducts={getAllProducts}/>
//         }
//         {
//             productToEdit && <EditProductModal productToEdit={productToEdit} setProductToEdit={setProductToEdit} getAllProducts={getAllProducts}/>
//         }
//       {productsData?.map((item) => (
//         <div key={item.id} className="retailerProductListItem">
//             <div className="retailerProductListItemDetails" onClick={()=>{setSelectedProduct(item)}}>
//                 <img
//                     src={`data:image/png;base64,${item?.productAgeColorImages[0]?.image?.image}`}
//                     alt="Product Thumbnail"
//                     className="retailerProductListItemImage"
//                 />
//                 <div className="retailerProductListItemInfo">
//                     <h2 className="retailerProductListItemName">{item?.name}</h2>
//                     <div className="retailerProductListBrandAndDescriptionDiv">
//                         <p className="retailerProductListItemBrand">Brand: {item?.brand}</p>
//                         <p className="retailerProductListItemDescription">Description: {item?.description?.length>100? item?.description?.substring(0, 100)+"...": item?.description}</p>
//                     </div>

//                     <p className="retailerProductListItemVariant">
//                         This product has&nbsp;
//                         {item?.productAgeColorImages?.length}&nbsp;variants
//                     </p>
//                 </div>
//                 <div className="retailerProductListIconsDiv">
//                     <img src={editIcon} alt="EditIcon" className="retailerProductListItemRemove" onClick={(e)=>{
//                         e.stopPropagation();
//                         setProductToEdit(item);
//                     }}/>
//                     <img src={deleteIcon} alt="BinImage" className="retailerProductListItemRemove" onClick={(e)=>{
//                         e.stopPropagation();
//                         deleteWarningAlert(deleteProduct, item.id);
//                     }} />
//                 </div>
//             </div>
//         </div>
//         ))}
//     </div>
//   )
// }


return (
    <div className='retailerProductListParentContainer'>
        <div className='retailerProductListProductHeadingAndBtnContainer'>
            <h3 className='retailerProductListProductListHeading'>List of All Products</h3>
            <button className='retailerProductListAddNewProductBtn' onClick={() => setShowAddNewProduct(true)}>
                Add product
            </button>
        </div>

        {selectedProduct && (
            <ProductVariantListModal
                productVariants={selectedProduct}
                setSelectedProduct={setSelectedProduct}
                setSelectedProductVariant={setSelectedProductVariant}
                setAddNewProductVariant={setAddNewProductVariant}
                getAllProducts={getAllProducts}
            />
        )}

        {(selectedProductVariant || addNewProductVariant) && (
            <AddUpdateProductVariant
                productId={selectedProduct?.id}
                productVariant={selectedProductVariant}
                setSelectedProductVariant={setSelectedProductVariant}
                setAddNewProductVariant={setAddNewProductVariant}
                setSelectedProduct={setSelectedProduct}
                getAllProducts={getAllProducts}
            />
        )}

        {showAddNewProduct && <AddProduct setShowAddNewProduct={setShowAddNewProduct} getAllProducts={getAllProducts}/>}
        {productToEdit && <EditProductModal productToEdit={productToEdit} setProductToEdit={setProductToEdit} getAllProducts={getAllProducts}/>}

        <table className='productTable'>
            <thead>
                <tr>
                    <th>Image</th>
                    <th>Name</th>
                    <th>Brand</th>
                    <th>Description</th>
                    <th>Variants</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {productsData?.map((item) => (
                    <tr key={item.id} onClick={()=>setSelectedProduct(item)}>
                        <td>
                            <img
                                src={`data:image/png;base64,${item?.productAgeColorImages[0]?.image?.image}`}
                                alt='Product'
                                className='productImage'
                            />
                        </td>
                        <td>{item?.name}</td>
                        <td>{item?.brand}</td>
                        <td>{item?.description?.length > 100 ? `${item.description.substring(0, 100)}...` : item.description}</td>
                        <td>{item?.productAgeColorImages?.length}</td>
                        <td>
                            <div className='retailerProductListIconsDiv'>
                                <img
                                    src={editIcon}
                                    alt='Edit'
                                    className='retailerProductListItemRemove'
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setProductToEdit(item)
                                    }}
                                />
                                <img
                                    src={deleteIcon}
                                    alt='Delete'
                                    className='retailerProductListItemRemove'
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        deleteWarningAlert(deleteProduct, item.id)
                                    }}
                                />
                            </div>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);
}
