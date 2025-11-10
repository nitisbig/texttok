'use client'

import TweetCard from "@/components/tweet-card"
import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import { useParams } from "next/navigation"

type TweetData  = {
    index: number,
    chapter: string,
    tweets: string[]
}

export default function Tweet(){
    const params = useParams()
    const id = params.id

    const {data, isPending, error} = useQuery<TweetData[]>({
        queryKey: ['tweet'],
        queryFn: async()=>{
            const res = await axios.get('http://127.0.0.1:8000/')
            return res.data.tweet_data as TweetData[]
        }
    })
  

    function getById(id: number): TweetData | undefined{
        return data?.find((item)=>item.index === id)
    }
    console.log(getById(2))
    const tweet = getById(Number(id))

    if (isPending) return <div>tweets are loading...</div>
    if (error) return 
    return(
        <div className=" mx-9 flex flex-col justify-center items-center">
            {tweet?.chapter}
            {tweet?.tweets.map((item, id)=>(
                <div className="py-1 w-1/2" key={id}>
                    <TweetCard tweet={item} />
                </div>
            ))}
        </div>
    )
}