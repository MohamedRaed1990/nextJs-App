

export default async function PostsDetails({params}){
    const postId = params.postId;
    await new Promise ((resolve)=>{
        setTimeout(()=>{
            resolve();
        },2000);
    });
    const response =  await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`,
        {
            next:{
                revalidate:120,
            },
        }
    );
    const post = await response.json();
    console.log(`========= ${params.postId}`);
    const load = (<div><h1>Loading ...</h1></div>)
    return (
        <>
            <div>Post Details</div>
            <div>{post.title}</div>    
                    
        </>
    );
}
