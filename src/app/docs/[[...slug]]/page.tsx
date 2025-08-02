import React from 'react';

const page = ({params} : {params: {slug: string[]}})  => {
    return (
       <div>
        {params.slug?.length === 2 ? 
        
    <div>viewing docs for feature {params.slug[0]} and accept {params.slug[1]} </div>
    : params.slug?.length === 1 ?  <div> viewing docs for feature {params.slug[0]} </div>: null}
       </div>
    );
};

export default page;