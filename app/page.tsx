import Image from "next/image";
import FileUploadComponent from "./components/file-uplaod";
import ChatComponent from "./components/chat";


export default function Home() {
  return (
    <div>
     <div className="min-h-screen w-screen flex">
      <div className="w-[25vw] min-h-screen p-4 flex justify-center items-center">
        <FileUploadComponent/>
      </div>
      <div className="w-[70vw] min-h-screen border-l-2">
        <ChatComponent/>
      </div>
     </div>
    </div>
  );
}
