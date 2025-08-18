import Link from "next/link";
export default function Articles(){
    return (
        <div>
            <h2>Hello Every Body</h2>
            <Link href="/posts">
                <button>take me to the posts pages</button>
            </Link>
        </div>
    );
}