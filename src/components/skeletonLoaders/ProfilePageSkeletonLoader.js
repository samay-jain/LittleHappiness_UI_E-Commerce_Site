import "./ProfilePageSkeletonLoader.css"

const ProfilePageSkeletonLoader = () => {
    return (
      <div className="profilePageSkeletonContainer">
        <div className="profilePageSkeletonRow">
          <div className="profilePageSkeletonColumn">
            <div className="profilePageSkeletonCard profilePageSkeletonCardLeft">
              <div className="profilePageSkeletonImageContainer">
                <div className="profilePageSkeletonPicture"></div>
              </div>
              <div className="profilePageSkeletonInfo">
                <div className="profilePageSkeletonTitle"></div>
                
                <div className="profilePageSkeletonAddressRow">
                  <div className="profilePageSkeletonInput"></div>
                  <div className="profilePageSkeletonInput"></div>
                </div>
                
                <div className="profilePageSkeletonAddressRow">
                  <div className="profilePageSkeletonInput"></div>
                  <div className="profilePageSkeletonInput"></div>
                </div>
              </div>
              <div className="profilePageSkeletonButtons">
                <div className="profilePageSkeletonBtn"></div>
                <div className="profilePageSkeletonBtn"></div>
              </div>
            </div>
          </div>
          <div className="profilePageSkeletonColumn">
            <div className="profilePageSkeletonCard profilePageSkeletonCardRight">
              <div className="profilePageSkeletonCardContent">
                <div className="profilePageSkeletonTitle"></div>
                
                <div className="profilePageSkeletonAddressRow">
                  <div className="profilePageSkeletonInput profilePageSkeletonFullWidth"></div>
                </div>
                
                <div className="profilePageSkeletonAddressRow">
                  <div className="profilePageSkeletonInput profilePageSkeletonHalfWidth"></div>
                  <div className="profilePageSkeletonInput profilePageSkeletonHalfWidth"></div>
                </div>
                
                <div className="profilePageSkeletonAddressRow">
                  <div className="profilePageSkeletonInput profilePageSkeletonHalfWidth"></div>
                  <div className="profilePageSkeletonInput profilePageSkeletonHalfWidth"></div>
                </div>
                <div className="profilePageSkeletonAddressRow">
                  <div className="profilePageSkeletonInput profilePageSkeletonFullWidth"></div>
                </div>
              </div>
            </div>
            <div className="profilePageSkeletonCard profilePageSkeletonCardRight">
              <div className="profilePageSkeletonCardContent">
                <div className="profilePageSkeletonTitle"></div>
                <div className="profilePageSkeletonAddressRow">
                  <div className="profilePageSkeletonInput"></div>
                  <div className="profilePageSkeletonInput"></div>
                </div>
                <div className="profilePageSkeletonAddressRow">
                  <div className="profilePageSkeletonInput profilePageSkeletonFullWidth"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };
  
  export default ProfilePageSkeletonLoader;
  