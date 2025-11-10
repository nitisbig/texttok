import { Reply, Share, ThumbsUp } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "./ui/card";


export default function TweetCard({tweet}: {tweet:string}){
    return (

        <Card >
            <CardHeader>
                <CardTitle>Nitesh</CardTitle>
            </CardHeader>
            <CardContent>
                <p className=" w-full">{tweet}</p>
            </CardContent>
            <CardFooter className="flex justify-between">
                    <Button variant={'ghost'}><ThumbsUp />Like</Button>
                    <Button variant={'ghost'}> <Reply/>  Comment</Button>
                    <Button variant={'ghost'}> <Share /> Share</Button>
            </CardFooter>
        </Card>

    )
}