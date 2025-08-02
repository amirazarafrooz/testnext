import React from 'react';
import notfound from '@/app/not-found';


const page = ({params}: {params: {productId: string, reviewId: string}}) => {
    return (
        <div>
            {
            parseInt(params.reviewId) > 1000 ? 
            notfound()
            : 
            <div>
                review {params.reviewId} for product {params.productId}
            </div>
            }
        </div>
    );
};

export default page;