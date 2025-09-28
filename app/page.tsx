'use client'
import AuthButton from "@/components/auth-button";
import PostCard  from "@/components/post-card";
import { Button } from "@/components/ui/button";
import { dummyPosts } from "@/dummy-post";
import { PlusCircle } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function(){

  const isAdmin = true
  const posts = dummyPosts
  const loading = false

  const [ likeLoading, setLikeLoading ] = useState(true)
    const [ isLike, setIsLike ] = useState(false)
    const [ isComment, setIsComment ] = useState(false)

  return(
    <div>
      <header>
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold">
            simple blog
          </Link>
          <div className="flex items-center space-x-4">
            {
              isAdmin && (
                <Button asChild>
                  <Link href="/admin/create">
                    <PlusCircle className="h-4 w-4 mr-2">
                      new post
                    </PlusCircle>
                  </Link>
                </Button>
              )
            }
            <AuthButton/>
          </div>
        </div>
      </header>
      <main className="container mx-auto px-4 py-8">
        <div className="text-center">
        <h1 className="max-w-2xl font-bld"> Welcome to simple Blog</h1>
        <p className="text-muted-foreground">A clean, functional blog focused on great content</p>
            {
      loading ? (
        <div className="text-center">Loading posts...</div>
      ) : posts.length === 0 ? (
        <div className="text-center text-muted-foreground">No posts yet. {isAdmin && "Create your first post!"}</div>
      ):(
        <div className="spacce-y-6">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} isLike={isLike} setIsLike={setIsLike} likeLoading={likeLoading} setLikeLoading={likeLoading}/>
          ))}
        </div>
      )
    }
        </div>
      </main>
    </div>


  )
}