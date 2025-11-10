import TweetMain from "@/components/tweet-main";
import UploadSourceWindow from "@/components/upload-source";




export default function App(){

  return(
    <div>
      <div className=" absolute top-1/2 right-1/2 transform translate-x-1/2">
        <UploadSourceWindow />
      </div>
      <TweetMain />
    </div>
  )
}