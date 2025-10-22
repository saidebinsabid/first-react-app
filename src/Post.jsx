import React, { use } from 'react';

const Post = ({fetchPost}) => {
    const allPost = use(fetchPost);
    // console.log(allPost);
    return (
        <div>
            <h1>Total Post: {allPost.length}</h1>
        </div>
    );
};

export default Post;