import Image from "next/image";
import { drupal } from "@/lib/drupal";

export default async function FooterBlock() {

  const footerBlock = await drupal.getResource("block_content--manual_users","8ee66927-18e0-47e5-b523-134f804a6b79",{
    params: {
      include: "field_block_background,field_user,field_user.field_background,field_user.field_user_image",
    },
  });

  const footerBackground = footerBlock?.field_block_background?.image_style_uri[footerBlock.image_display_styles.field_block_background];

  const footerUsers = footerBlock?.field_user || [];

  return (
    <footer className="bg-cover bg-bottom w-full py-6 px-20 " style={{backgroundImage: `url(${footerBackground})`}}>
      <div className="container grid grid-cols-3 gap-2 mx-auto">
        {footerUsers.map((user: any) => {
          const userName = user.field_user_name||"";
          const userImage = {src: user.field_user_image.image_style_uri[user.image_display_styles.field_user_image]||"",
            width: user.field_user_image.resourceIdObjMeta.width,
            height: user.field_user_image.resourceIdObjMeta.height,
            alt: user.field_user_image.resourceIdObjMeta.alt
          };
          const userBackground = {src: user.field_background.image_style_uri[user.image_display_styles.field_background]||"",
            width: user.field_background.resourceIdObjMeta.width,
            height: user.field_background.resourceIdObjMeta.height,
            alt: user.field_background.resourceIdObjMeta.alt
          }
          

          return (
            <UserCards key={user.id} userName={userName} userImage={userImage} userBackground={userBackground} />
          );
        }
        )}
      </div>
    </footer>
  )
}

export function UserCards({userName, userImage, userBackground}: {userName: string, userImage: any, userBackground: any})
{
  return (<div className="flex items-center bg-cover p-4 rounded-lg" style={{backgroundImage: `url(${userBackground.src})`}}>

    <div className="w-full p-3 overflow-hidden bg-white bg-opacity-80 rounded-lg">
      <div className="flex items-center space-x-4">
        <Image 
        src={userImage.src} 
        alt={userImage.alt} 
        width={userImage.width} 
        height={userImage.height} 
        className="rounded-full w-20 h-20 border-4 border-gray-900" />
        <div>
          <h2 className="text-4xl font-semibold text-gray-900">{userName}</h2>
        </div>
      </div>
    </div>   
  
  </div>);
}