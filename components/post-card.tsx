
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@radix-ui/react-avatar"
import Link from "next/link"
import { Button } from "./ui/button"
import { Heart, MessageCircle } from "lucide-react"

export default function PostCard({post, isLike, likeLoading, setIsLike, setLikeLoading}:{post:any}){

    

    return(
        <Card className="mt-3">
  <CardHeader>
    <div className="flex items-center space-x-4">
        <Avatar className="flex">
            <AvatarImage src={post.author.image || ""} className="rounded-[360px] fit cover h-14 w-14"/>
            <AvatarFallback>{post.author.name?.[0] || "A"}</AvatarFallback>
        </Avatar>
        <div className="flex flex-col items-start">
            <p className="font-bold">{post.author.name}</p>
            <p className="font-extralight text-[12px]">{new Date(post.createAt).toLocaleDateString()}</p>
        </div>
    </div>
    <CardTitle className="text-xl flex">
        <Link href={`/posts/${post.id}`}>
        {post.title}</Link>
    </CardTitle>
  </CardHeader>
  <CardContent className="flex">
    <p>Card Content</p>
  </CardContent>
  <CardFooter className="flex items-center space-x-4">
    <Button variant="outline"><Heart onClick={() => {setIsLike(!isLike);setLikeLoading(!likeLoading)}} className={`${likeLoading ? "animate-pulse" : isLike ? "text-red-500 fill-red-500" :""}`}/><span>10</span></Button>
    <Button variant="outline"><MessageCircle/><span>5</span></Button>
  </CardFooter>
</Card>
    );
    
}