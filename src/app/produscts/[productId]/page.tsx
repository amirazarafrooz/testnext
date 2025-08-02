import React from 'react';

const page = ({params}: {params: {productId: string}}) => {

    return (
        <div>
            product {params.productId}
        </div>
    );
};

export default page;