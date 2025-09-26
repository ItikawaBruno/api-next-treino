import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import Link from "next/link";

export default function(){

  const isAdmin = true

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
    </div>
  )
}