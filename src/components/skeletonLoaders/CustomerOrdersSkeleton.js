import "./CustomerOrdersSkeleton.css"

const CustomerOrdersSkeleton = () => {
return (
<div className="customerOrdersSkeletonContainer">
    <h2 className="customerOrdersSkeletonH2Heading">Loading Orders...</h2>
    
    <div className="customerOrdersSkeletonFilterBar">
    <div className="customerOrdersSkeletonSearchInput"></div>
    <div className="customerOrdersSkeletonSortSelect"></div>
    <div className="customerOrdersSkeletonDatePicker"></div>
    </div>
    
    <div className="customerOrdersSkeletonList">
    {[...Array(3)].map((_, index) => (
        <div key={index} className="customerOrdersSkeletonOrderCard">
        <div className="customerOrdersSkeletonOrderDetails">
            <div className="customerOrdersSkeletonText customerOrdersSkeletonID"></div>
            <div className="customerOrdersSkeletonText customerOrdersSkeletonTotal"></div>
        </div>
        <div className="customerOrdersSkeletonOrderDate"></div>
        <div className="customerOrdersSkeletonShippingAddress"></div>

        <div className="customerOrdersSkeletonProductsAndInvoiceContainer">
            <div className="customerOrdersSkeletonProductsPurchased"></div>
            <div className="customerOrdersSkeletonDownloadBtn"></div>
        </div>
        
        <div className="customerOrdersSkeletonProductsContainer">
            {[...Array(4)].map((_, idx) => (
            <div key={idx} className="customerOrdersSkeletonProductCard">
                <div className="customerOrdersSkeletonProductImage"></div>
            </div>
            ))}
        </div>
        </div>
        ))}
    </div>
</div>
);
};
export default CustomerOrdersSkeleton;
  