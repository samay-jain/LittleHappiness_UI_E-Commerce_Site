import "./AddressPageSkeletonLoader.css"

const AddressPageSkeletonLoader = () => {
    return (
      <div className="addressPageSkeletonContainer">
        <div className="addressPageSkeletonContentWrapper">
          <div className="addressPageSkeletonCardsContainer">
            <div className="addressPageSkeletonCardsHeadingContainer">
                <div className="addressPageSkeletonCardsHeading"></div>
            </div>
            
            <div className="addressPageSkeletonCards">
              {[...Array(4)].map((_, index) => (
                <div className="addressPageSkeletonCard" key={index}>
                  <div className="addressPageSkeletonText addressPageSkeletonTitle"></div>
                  <div className="addressPageSkeletonText addressPageSkeletonSubText subtext1"></div>
                  <div className="addressPageSkeletonText addressPageSkeletonSubText subtext2"></div>
                  <div className="addressPageSkeletonText addressPageSkeletonSubText subtext3"></div>
                  <div className="addressPageSkeletonText addressPageSkeletonSubText subtext4"></div>
                  <div className="addressPageSkeletonAddressCardBtnContainer">
                    <div className="addressPageSkeletonButton"></div>
                    <div className="addressPageSkeletonButton"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
  
          <div className="addressPageSkeletonFormContainer">
            <div className="addressPageSkeletonText addressPageSkeletonFormHeading"></div>
            <div className="addressPageSkeletonInput"></div>
            <div className="addressPageSkeletonInput"></div>
            <div className="addressPageSkeletonInput"></div>
            <div className="addressPageSkeletonInput"></div>
            <div className="addressPageSkeletonInput"></div>
            <div className="addressPageSkeletonInput"></div>
            <div className="addressPageSkeletonFormBtnHolder">
              <div className="addressPageSkeletonButton"></div>
              <div className="addressPageSkeletonButton"></div>
            </div>
          </div>
        </div>
      </div>
    );
  };
  
  export default AddressPageSkeletonLoader;
  