import Todo from "../components/todo"
import Link from "next/link";

export const metadata = {
        title : "posts page",
    }
export default  async function PostPage(){
    
    const response =  await fetch('https://jsonplaceholder.typicode.com/posts',
        {
            next:{
                revalidate:120,
            },
        }
    );
    const posts = await response.json();

    const postJsx = posts.map((post)=>{
        return (
            <Link href={`/posts/${post.id}`} style={{width:"90%"}}>
                <div style={{marginTop:"20px" , background:"grey",padding:"20px"}}>
                    <h1 style={{marginBottom:"20px"}}>{post.title}</h1>
                    <p>{post.body}</p>
                </div>
            </Link>
        );
    })

    return (
        
            <div style={{display:"flex",justifyContent:"center",alignItems:"center",flexDirection:"column",textAlign:"center"}}>
            {/* <h1>السلام عليكم ورحمة الله وبركاته</h1>
            <h2>{posts.title}</h2>
            <p>{posts.body}</p>
            <div>
                <Todo/>
            </div> */}
                {postJsx}
            </div>
        
    );
}