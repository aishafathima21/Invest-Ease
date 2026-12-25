import React from 'react';

function Hero() {
    return ( 
        <div className='container-fluid' id="supportHero">
            <div className=' p-5 'id='supportWrapper'>
                <h4>Support Portal</h4>
                <a href="">Track Tickets</a>
            </div>

             <div className='row p-5 mt-3'>
                <div className='col-6 p-3'>
                    <h1 className='fs-3'>
                        Search for an answer or browse help topics to create a ticket
                    </h1>
                    <input placeholder='Eg.how do i activate F&O' />
                    <br />
                    <a href="">Track account opening</a>
                    <a href="">Track segement activation</a>
                    <a href="">Intraday margins</a>
                     <a href="">Kite user manual</a>

                </div>
                <div className='col-1'></div>
                 <div className='col-5 p-3'>
                    <h1 className='fs-3'>
                       Featured
                    </h1>
                    <ol style={{lineHeight:2.5}}>
                        <li>
                            <a href="">Current Takeovers and Delisting -January 2024</a>
                        </li>
                         <li>
                            <a href="">Latest Intraday leverages -MIS & CO</a>
                        </li>

                    </ol>
                    </div>
            </div>

       </div>
     );
}

export default Hero;