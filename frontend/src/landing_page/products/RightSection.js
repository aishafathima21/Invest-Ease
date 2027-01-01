import React from 'react';

function RightSection({
     productName,
    productDescription,
    learnMore,
    imageURL,
}) {
    return (
         <div className="container mt-5">
            <div className="row">
                <div className="col-6 p-5 mt-5">
                     <h1>{productName}</h1>
                    <p>{productDescription}</p>
                     {learnMore && <a href={learnMore} style={{textDecoration:"none"}}>Learn More  <i className="fa-solid fa-arrow-right-long"></i></a>}
                </div>
                <div className="col-6 ">
                    <img src={imageURL} alt={productName}></img>
                </div>
            </div>
            </div>

     );
}

export default RightSection;
