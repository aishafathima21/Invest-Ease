import React from 'react';

function Hero({ query, onSearch }) {
    return (
        <div className='container-fluid' id="supportHero">
            <div className=' p-5 'id='supportWrapper'>
                <h4>Support Portal</h4>
                <a href="/login">Login</a>
            </div>

             <div className='row p-5 mt-3'>
                <div className='col-6 p-3'>
                    <h1 className='fs-3'>
                        Search or browse help topics
                    </h1>
                    <input type="search" aria-label="Search help topics" placeholder="Search for a topic" value={query} onChange={e => onSearch(e.target.value)} />
                    <br />
                    <span className="me-3">Track account opening</span>
                    <span className="me-3">Track segment activation</span>
                    <a href="/pricing">Intraday margins</a>
                     <span className="me-3">Kite user manual</span>

                </div>
                <div className='col-1'></div>
                 <div className='col-5 p-3'>
                    <h1 className='fs-3'>
                       Featured
                    </h1>
                    <ol style={{lineHeight:2.5}}>
                        <li>
                            <span className="me-3">Current Takeovers and Delisting -January 2024</span>
                        </li>
                         <li>
                            <span className="me-3">Latest Intraday leverages -MIS & CO</span>
                        </li>

                    </ol>
                    </div>
            </div>

       </div>
     );
}

export default Hero;
